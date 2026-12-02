import fs from "node:fs";
import path from "node:path";
import {
  timestampsToSrt,
  type AudioTimestampFile,
} from "../src/lib/timestamps.ts";

interface CliArgs {
  timestampsPath: string;
  outputSrtPath: string;
  maxChars: number;
}

function printUsage(): void {
  console.error(
    [
      "Usage:",
      "  npm run audio:srt -- <timestampsJsonPath> <outputSrtPath> [options]",
      "",
      "Options:",
      "  --max-chars <number>  Max characters per subtitle cue (default: 42)",
    ].join("\n"),
  );
}

function parseArgs(argv: string[]): CliArgs {
  const positionals: string[] = [];
  let maxChars = 42;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--max-chars") {
      const parsed = Number.parseInt(argv[i + 1] ?? "", 10);
      if (Number.isFinite(parsed) && parsed > 0) {
        maxChars = parsed;
      }
      i += 1;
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
    timestampsPath: path.resolve(positionals[0]),
    outputSrtPath: path.resolve(positionals[1]),
    maxChars,
  };
}

function main(): void {
  const args = parseArgs(process.argv.slice(2));
  if (!fs.existsSync(args.timestampsPath)) {
    throw new Error(`Timestamps JSON file not found: ${args.timestampsPath}`);
  }

  const raw = JSON.parse(
    fs.readFileSync(args.timestampsPath, "utf-8"),
  ) as AudioTimestampFile;
  if (!Array.isArray(raw.words)) {
    throw new Error(`Invalid timestamps JSON (missing words array): ${args.timestampsPath}`);
  }

  const srt = timestampsToSrt(raw.words, { maxCharsPerLine: args.maxChars });
  fs.mkdirSync(path.dirname(args.outputSrtPath), { recursive: true });
  fs.writeFileSync(args.outputSrtPath, srt, "utf-8");

  const cueCount = srt ? srt.trim().split(/\n\n+/).length : 0;
  console.log(
    `SRT export complete: ${cueCount} cues -> ${args.outputSrtPath}`,
  );
}

main();
