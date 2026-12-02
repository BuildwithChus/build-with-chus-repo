import {
  getDurationInFramesFromTimestamps,
  type WordTimestamp,
} from "./timestamps.ts";

export interface TimedDurationOptions {
  durationSec?: number;
  words?: WordTimestamp[];
  fallbackFrames: number;
  fps: number;
  padSec?: number;
}

export function calculateTimedDuration({
  durationSec,
  words,
  fallbackFrames,
  fps,
  padSec,
}: TimedDurationOptions): number {
  const hasExplicitDuration =
    typeof durationSec === "number" && Number.isFinite(durationSec) && durationSec > 0;
  const hasWords = Array.isArray(words) && words.length > 0;

  if (!hasExplicitDuration && !hasWords) {
    return fallbackFrames;
  }

  return getDurationInFramesFromTimestamps(words ?? [], fps, {
    durationSec: hasExplicitDuration ? durationSec : undefined,
    padSec,
    minFrames: 1,
  });
}
