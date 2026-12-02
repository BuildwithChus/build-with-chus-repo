import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {
  normalizeElevenLabsAlignment,
  timestampsToSrt,
  type AudioTimestampFile,
  type ElevenLabsAlignmentInput,
} from "../src/lib/timestamps.ts";

interface CliArgs {
  inputPath: string;
  outputDir: string;
  voiceId?: string;
  modelId: string;
  speed: number;
  normalize: boolean;
  dryRun: boolean;
}

interface ElevenLabsTtsResponse {
  audio_base64: string;
  alignment?: ElevenLabsAlignmentInput;
  normalized_alignment?: ElevenLabsAlignmentInput;
}

function printUsage(): void {
  console.error(
    [
      "Usage:",
      "  npm run audio:tts -- <inputTextOrMarkdownFile> <outputDir> [options]",
      "",
      "Options:",
      "  --voice-id <id>      Override ELEVENLABS_VOICE_ID from studio/.env",
      "  --model-id <id>      ElevenLabs model ID (default: eleven_multilingual_v2)",
      "  --speed <number>     Speech speed multiplier (default: 1.06)",
      "  --no-normalize       Skip -14 LUFS loudness normalization",
      "  --dry-run            Print extracted spoken text & char count without calling API",
    ].join("\n"),
  );
}

function parseArgs(argv: string[]): CliArgs {
  const positionals: string[] = [];
  let voiceId: string | undefined;
  let modelId = "eleven_multilingual_v2";
  let speed = 1.06;
  let normalize = true;
  let dryRun = false;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--voice-id") {
      voiceId = argv[i + 1];
      i += 1;
    } else if (arg === "--model-id") {
      modelId = argv[i + 1] ?? modelId;
      i += 1;
    } else if (arg === "--speed") {
      const parsed = Number.parseFloat(argv[i + 1] ?? "");
      if (Number.isFinite(parsed) && parsed > 0) {
        speed = parsed;
      }
      i += 1;
    } else if (arg === "--no-normalize") {
      normalize = false;
    } else if (arg === "--dry-run") {
      dryRun = true;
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
    voiceId,
    modelId,
    speed,
    normalize,
    dryRun,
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

function extractSpokenText(inputPath: string): string {
  const raw = fs.readFileSync(inputPath, "utf-8");
  if (!inputPath.toLowerCase().endsWith(".md")) {
    return raw.trim();
  }

  const allLines = raw.split(/\r?\n/);
  const firstBeatIdx = allLines.findIndex((line) => /^##\s+/.test(line.trim()));
  const bodyLines = firstBeatIdx >= 0 ? allLines.slice(firstBeatIdx) : allLines;

  const paragraphs: string[] = [];
  let currentBlock: string[] = [];

  const flush = () => {
    if (currentBlock.length > 0) {
      paragraphs.push(currentBlock.join(" ").replace(/\s+/g, " ").trim());
      currentBlock = [];
    }
  };

  for (const line of bodyLines) {
    const trimmed = line.trim();
    if (!trimmed) {
      flush();
      continue;
    }
    if (trimmed.startsWith("#") || trimmed === "---" || trimmed.startsWith("- **")) {
      flush();
      continue;
    }

    const withoutQuote = trimmed.replace(/^>\s?/, "").trim();
    if (!withoutQuote) {
      flush();
      continue;
    }

    const cleaned = withoutQuote
      .replace(/\[[^\]]+\]/g, "")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/\*\*([^*]+)\*\*/g, "$1")
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/\s+/g, " ")
      .trim();

    if (cleaned) {
      currentBlock.push(cleaned);
    }
  }
  flush();

  return paragraphs.filter(Boolean).join(" ");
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

async function main(): Promise<void> {
  loadStudioDotEnv();
  const args = parseArgs(process.argv.slice(2));

  if (!fs.existsSync(args.inputPath)) {
    throw new Error(`Input text/script file not found: ${args.inputPath}`);
  }

  const spokenText = extractSpokenText(args.inputPath);
  if (!spokenText) {
    throw new Error(`No spoken text found in ${args.inputPath}`);
  }

  if (args.dryRun) {
    console.log(`Dry run (${spokenText.length} chars):\n\n${spokenText}`);
    return;
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  const voiceId = args.voiceId ?? process.env.ELEVENLABS_VOICE_ID;
  if (!apiKey || !voiceId) {
    console.error(
      [
        "Missing ELEVENLABS_API_KEY or ELEVENLABS_VOICE_ID.",
        "Copy studio/.env.example to studio/.env and populate both variables (or pass --voice-id).",
      ].join("\n"),
    );
    process.exit(1);
  }

  fs.mkdirSync(args.outputDir, { recursive: true });

  const endpoint = `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(
    voiceId,
  )}/with-timestamps?output_format=mp3_44100_128`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      text: spokenText,
      model_id: args.modelId,
      voice_settings: {
        stability: 0.42,
        similarity_boost: 0.75,
        style: 0.2,
        speed: args.speed,
        use_speaker_boost: true,
      },
    }),
  });

  if (!response.ok) {
    const errBody = await response.text();
    throw new Error(
      `ElevenLabs API failed (${response.status} ${response.statusText}): ${errBody}`,
    );
  }

  const data = (await response.json()) as ElevenLabsTtsResponse;
  if (!data.audio_base64) {
    throw new Error("ElevenLabs response missing audio_base64");
  }

  const rawAudioPath = path.join(args.outputDir, "voice-raw.mp3");
  fs.writeFileSync(rawAudioPath, Buffer.from(data.audio_base64, "base64"));

  const normalizedPath = path.join(args.outputDir, "voice-normalized.mp3");
  const finalAudioPath = args.normalize ? normalizedPath : rawAudioPath;

  const ffmpegBin = resolveExecutable("ffmpeg");
  const ffprobeBin = resolveExecutable("ffprobe");

  if (args.normalize) {
    const pass1 = spawnSync(
      ffmpegBin,
      [
        "-y",
        "-i",
        rawAudioPath,
        "-ac",
        "2",
        "-af",
        "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json",
        "-f",
        "null",
        "-",
      ],
      { encoding: "utf-8" },
    );
    if (pass1.status !== 0) {
      throw new Error(`ffmpeg loudnorm pass 1 failed: ${pass1.stderr}`);
    }
    const jsonMatch = pass1.stderr.match(/\{[\s\S]*?"input_i"[\s\S]*?\}/);
    let loudnormFilter = "loudnorm=I=-14:TP=-1.5:LRA=11";
    if (jsonMatch) {
      const stats = JSON.parse(jsonMatch[0]) as {
        input_i: string;
        input_tp: string;
        input_lra: string;
        input_thresh: string;
        target_offset: string;
        normalization_type?: string;
      };
      loudnormFilter =
        `loudnorm=I=-14:TP=-1.5:LRA=11` +
        `:measured_I=${stats.input_i}` +
        `:measured_TP=${stats.input_tp}` +
        `:measured_LRA=${stats.input_lra}` +
        `:measured_thresh=${stats.input_thresh}` +
        `:offset=${stats.target_offset}` +
        (stats.normalization_type === "linear" ? ":linear=true" : "");
    }
    execFileSync(
      ffmpegBin,
      [
        "-y",
        "-i",
        rawAudioPath,
        "-ac",
        "2",
        "-af",
        loudnormFilter,
        "-ar",
        "44100",
        "-b:a",
        "192k",
        normalizedPath,
      ],
      { stdio: "inherit" },
    );
  }

  const alignment = data.alignment ?? data.normalized_alignment;
  if (!alignment) {
    throw new Error("ElevenLabs response missing alignment payload");
  }

  const words = normalizeElevenLabsAlignment(alignment);
  const durationSec = probeDurationSec(ffprobeBin, finalAudioPath);

  const payload: AudioTimestampFile = {
    durationSec,
    source: "elevenlabs",
    audioFile: args.normalize ? "voice-normalized.mp3" : "voice-raw.mp3",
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
      "ElevenLabs TTS complete:",
      `  Words:      ${words.length}`,
      `  Duration:   ${durationSec}s`,
      `  Raw audio:  ${rawAudioPath}`,
      args.normalize ? `  Normalized: ${normalizedPath}` : undefined,
      `  Timestamps: ${timestampsPath}`,
      `  Subtitles:  ${srtPath}`,
    ]
      .filter(Boolean)
      .join("\n"),
  );
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
