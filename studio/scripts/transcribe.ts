import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  normalizeWhisperTimestamps,
  timestampsToSrt,
  type AudioTimestampFile,
  type WhisperInput,
} from "../src/lib/timestamps.ts";

interface CliArgs {
  inputPath: string;
  outputDir: string;
  modelPath?: string;
  normalize: boolean;
  language: string;
  noGpu: boolean;
}

function printUsage(): void {
  console.error(
    [
      "Usage:",
      "  npm run audio:transcribe -- <inputAudioPath> <outputDir> [options]",
      "",
      "Options:",
      "  --model <path>       Override whisper.cpp GGML model path",
      "  --language <lang>    Spoken language code (default: en)",
      "  --no-normalize       Skip -14 LUFS loudness normalization",
      "  --no-gpu             Disable Metal/GPU acceleration in whisper-cli",
    ].join("\n"),
  );
}

function parseArgs(argv: string[]): CliArgs {
  const positionals: string[] = [];
  let modelPath: string | undefined;
  let normalize = true;
  let language = "en";
  let noGpu = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--model") {
      modelPath = argv[i + 1];
      i += 1;
    } else if (arg === "--language") {
      language = argv[i + 1] ?? "en";
      i += 1;
    } else if (arg === "--no-normalize") {
      normalize = false;
    } else if (arg === "--no-gpu") {
      noGpu = true;
    } else if (arg === "-h" || arg === "--help") {
      printUsage();
      process.exit(0);
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      positionals.push(arg);
    }
  }

  if (positionals.length < 2) {
    printUsage();
    process.exit(1);
  }

  return {
    inputPath: path.resolve(positionals[0]),
    outputDir: path.resolve(positionals[1]),
    modelPath: modelPath ? path.resolve(modelPath) : undefined,
    normalize,
    language,
    noGpu,
  };
}

function loadStudioDotEnv(): void {
  const envPath = path.resolve(import.meta.dirname, "..", ".env");
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, "utf-8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key] && value) {
      process.env[key] = value;
    }
  }
}

function resolveModelPath(explicitModel?: string): string {
  const defaultModel = path.join(
    os.homedir(),
    ".cache",
    "whisper",
    "ggml-base.en.bin",
  );
  const candidate =
    explicitModel ??
    (process.env.WHISPER_MODEL_PATH
      ? path.resolve(process.env.WHISPER_MODEL_PATH)
      : defaultModel);

  if (!fs.existsSync(candidate)) {
    console.error(
      [
        `Whisper model not found at: ${candidate}`,
        "Download ggml-base.en.bin with:",
        "  mkdir -p ~/.cache/whisper && curl -L -o ~/.cache/whisper/ggml-base.en.bin https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-base.en.bin",
      ].join("\n"),
    );
    process.exit(1);
  }

  return candidate;
}

function resolveExecutable(name: string): string {
  const dirs = [
    ...(process.env.PATH ?? "").split(path.delimiter).filter(Boolean),
    "/opt/homebrew/bin",
    "/usr/local/bin",
    "/usr/bin",
  ];
  for (const dir of dirs) {
    const candidate = path.join(dir, name);
    try {
      fs.accessSync(candidate, fs.constants.X_OK);
      return candidate;
    } catch {
      // Ignore unreadable PATH entries
    }
  }
  return name;
}

function probeDurationSec(ffprobeBin: string, audioPath: string): number {
  const stdout = execFileSync(
    ffprobeBin,
    [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=noprint_wrappers=1:nokey=1",
      audioPath,
    ],
    { encoding: "utf-8" },
  ).trim();
  const parsed = Number.parseFloat(stdout);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Could not probe valid duration from ${audioPath}: ${stdout}`);
  }
  return Number(parsed.toFixed(3));
}

function main(): void {
  loadStudioDotEnv();
  const args = parseArgs(process.argv.slice(2));

  if (!fs.existsSync(args.inputPath)) {
    throw new Error(`Input audio not found: ${args.inputPath}`);
  }

  const ffmpegBin = resolveExecutable("ffmpeg");
  const ffprobeBin = resolveExecutable("ffprobe");
  const whisperBin = resolveExecutable("whisper-cli");
  const modelPath = resolveModelPath(args.modelPath);
  fs.mkdirSync(args.outputDir, { recursive: true });

  const normalizedPath = path.join(args.outputDir, "voice-normalized.wav");
  const audioForTiming = args.normalize ? normalizedPath : args.inputPath;

  if (args.normalize) {
    execFileSync(
      ffmpegBin,
      [
        "-y",
        "-i",
        args.inputPath,
        "-af",
        "loudnorm=I=-14:TP=-1.5:LRA=11",
        "-ar",
        "48000",
        "-ac",
        "2",
        normalizedPath,
      ],
      { stdio: "inherit" },
    );
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "bwc-whisper-"));
  const tmpWav = path.join(tmpDir, "whisper-16k.wav");
  const tmpPrefix = path.join(tmpDir, "whisper-out");
  const tmpJson = `${tmpPrefix}.json`;

  try {
    execFileSync(
      ffmpegBin,
      [
        "-y",
        "-i",
        audioForTiming,
        "-ar",
        "16000",
        "-ac",
        "1",
        "-c:a",
        "pcm_s16le",
        tmpWav,
      ],
      { stdio: "inherit" },
    );

    const whisperArgs = [
      "-m",
      modelPath,
      "-l",
      args.language,
      "-ml",
      "1",
      "-sow",
      "-oj",
      "-f",
      tmpWav,
      "-of",
      tmpPrefix,
    ];

    if (args.noGpu) {
      execFileSync(whisperBin, [...whisperArgs, "-ng"], { stdio: "inherit" });
    } else {
      try {
        execFileSync(whisperBin, whisperArgs, { stdio: "inherit" });
      } catch {
        console.warn("whisper-cli GPU run failed; retrying with --no-gpu (-ng)...");
        execFileSync(whisperBin, [...whisperArgs, "-ng"], { stdio: "inherit" });
      }
    }

    const rawWhisper = JSON.parse(
      fs.readFileSync(tmpJson, "utf-8"),
    ) as WhisperInput;
    const words = normalizeWhisperTimestamps(rawWhisper);
    const durationSec = probeDurationSec(ffprobeBin, audioForTiming);

    const payload: AudioTimestampFile = {
      durationSec,
      source: "whisper-cli",
      words,
    };

    const timestampsPath = path.join(args.outputDir, "timestamps.json");
    fs.writeFileSync(
      timestampsPath,
      `${JSON.stringify(payload, null, 2)}\n`,
      "utf-8",
    );

    const srtPath = path.join(args.outputDir, "captions.srt");
    fs.writeFileSync(srtPath, timestampsToSrt(words), "utf-8");

    console.log(
      [
        "Transcription complete:",
        `  Words:      ${words.length}`,
        `  Duration:   ${durationSec}s`,
        args.normalize ? `  Audio:      ${normalizedPath}` : undefined,
        `  Timestamps: ${timestampsPath}`,
        `  Subtitles:  ${srtPath}`,
      ]
        .filter(Boolean)
        .join("\n"),
    );
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
