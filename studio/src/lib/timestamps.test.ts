import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  formatSrtTimestamp,
  frameToSec,
  getActiveWordIndex,
  getDurationInFramesFromTimestamps,
  groupWordsIntoLines,
  normalizeElevenLabsAlignment,
  normalizeWhisperTimestamps,
  secToFrame,
  splitEmDashWords,
  timestampsToSrt,
} from "./timestamps.ts";
import {
  getActiveScene,
  getTotalDurationInFrames,
  storyboardSchema,
} from "./storyboard.ts";

describe("timestamps utilities", () => {
  it("converts between seconds and frames", () => {
    assert.equal(secToFrame(2.5, 30), 75);
    assert.equal(frameToSec(75, 30), 2.5);
  });

  it("normalizes Whisper segments and top-level words", () => {
    const fromSegments = normalizeWhisperTimestamps({
      segments: [
        {
          words: [
            { word: " Git ", start: 0.1, end: 0.4 },
            { word: "snapshots", start: 0.45, end: 0.9 },
          ],
        },
      ],
    });

    assert.deepEqual(fromSegments, [
      { word: "Git", startSec: 0.1, endSec: 0.4 },
      { word: "snapshots", startSec: 0.45, endSec: 0.9 },
    ]);

    const fromWords = normalizeWhisperTimestamps({
      words: [{ text: "hello", startSec: 1.0, endSec: 1.3 }],
    });
    assert.deepEqual(fromWords, [{ word: "hello", startSec: 1.0, endSec: 1.3 }]);
  });

  it("normalizes whisper-cli -ml 1 -sow -oj and -ojf token outputs", () => {
    const fromSplitWords = normalizeWhisperTimestamps({
      transcription: [
        { text: "[_BEG_]", offsets: { from: 0, to: 0 } },
        { text: " Git", offsets: { from: 120, to: 420 } },
        { text: " snapshots.", offsets: { from: 450, to: 980 } },
      ],
    });
    assert.deepEqual(fromSplitWords, [
      { word: "Git", startSec: 0.12, endSec: 0.42 },
      { word: "snapshots.", startSec: 0.45, endSec: 0.98 },
    ]);

    const fromOjfTokens = normalizeWhisperTimestamps({
      transcription: [
        {
          text: " Git snapshots.",
          offsets: { from: 0, to: 1000 },
          tokens: [
            { text: "[_BEG_]", offsets: { from: 0, to: 0 } },
            { text: " Git", offsets: { from: 100, to: 380 } },
            { text: " snap", offsets: { from: 400, to: 650 } },
            { text: "shots", offsets: { from: 650, to: 950 } },
            { text: ".", offsets: { from: 950, to: 990 } },
            { text: "[_TT_100]", offsets: { from: 990, to: 1000 } },
          ],
        },
      ],
    });
    assert.deepEqual(fromOjfTokens, [
      { word: "Git", startSec: 0.1, endSec: 0.38 },
      { word: "snapshots.", startSec: 0.4, endSec: 0.99 },
    ]);
  });

  it("computes composition duration in frames from explicit or inferred audio duration", () => {
    const words = [
      { word: "Context", startSec: 0.1, endSec: 0.6 },
      { word: "window.", startSec: 0.65, endSec: 1.2 },
    ];
    assert.equal(
      getDurationInFramesFromTimestamps(words, 30, { durationSec: 2.5 }),
      75,
    );
    assert.equal(
      getDurationInFramesFromTimestamps(words, 30),
      Math.ceil((1.2 + 0.35) * 30),
    );
    assert.equal(
      getDurationInFramesFromTimestamps([], 30, { minFrames: 90 }),
      90,
    );
  });

  it("converts ElevenLabs character alignment into word timestamps", () => {
    const chars = ["G", "i", "t", " ", "r", "u", "n"];
    const starts = [0.0, 0.08, 0.16, 0.24, 0.3, 0.38, 0.46];
    const ends = [0.08, 0.16, 0.24, 0.3, 0.38, 0.46, 0.55];

    const words = normalizeElevenLabsAlignment({
      characters: chars,
      character_start_times_seconds: starts,
      character_end_times_seconds: ends,
    });

    assert.deepEqual(words, [
      { word: "Git", startSec: 0.0, endSec: 0.24 },
      { word: "run", startSec: 0.3, endSec: 0.55 },
    ]);

    const dashChars = ["t", "o", "k", "e", "n", "s", "—", "t", "a", "k", "e", "s"];
    const dashStarts = dashChars.map((_, idx) => Number((idx * 0.05).toFixed(2)));
    const dashEnds = dashChars.map((_, idx) => Number(((idx + 1) * 0.05).toFixed(2)));
    const dashWords = normalizeElevenLabsAlignment({
      characters: dashChars,
      character_start_times_seconds: dashStarts,
      character_end_times_seconds: dashEnds,
    });
    assert.deepEqual(dashWords, [
      { word: "tokens—", startSec: 0.0, endSec: 0.35 },
      { word: "takes", startSec: 0.35, endSec: 0.6 },
    ]);
  });

  it("splits em-dash joined words proportionally", () => {
    const split = splitEmDashWords([
      { word: "tokens—takes", startSec: 21.4, endSec: 22.5 },
      { word: "sharp—that's", startSec: 48.0, endSec: 49.2 },
    ]);
    assert.equal(split.length, 4);
    assert.equal(split[0].word, "tokens—");
    assert.equal(split[1].word, "takes");
    assert.equal(split[2].word, "sharp—");
    assert.equal(split[3].word, "that's");
    assert.ok(split[0].endSec > split[0].startSec);
    assert.equal(split[0].endSec, split[1].startSec);
  });

  it("breaks caption chunks on sentence punctuation and long pauses", () => {
    const sentenceBreak = groupWordsIntoLines(
      [
        { word: "full.", startSec: 4.3, endSec: 4.8 },
        { word: "Picture", startSec: 5.0, endSec: 5.4 },
      ],
      40,
    );
    assert.equal(sentenceBreak.length, 2);

    const pauseBreak = groupWordsIntoLines(
      [
        { word: "The", startSec: 38.0, endSec: 38.1 },
        { word: "fix?", startSec: 38.2, endSec: 38.7 },
        { word: "Summarize", startSec: 39.25, endSec: 39.8 },
      ],
      40,
    );
    assert.equal(pauseBreak.length, 2);
  });

  it("finds active word index and groups caption lines", () => {
    const words = [
      { word: "Git", startSec: 0.0, endSec: 0.3 },
      { word: "is", startSec: 0.35, endSec: 0.5 },
      { word: "just", startSec: 0.55, endSec: 0.8 },
      { word: "snapshots", startSec: 0.85, endSec: 1.3 },
    ];

    assert.equal(getActiveWordIndex(words, 0.4), 1);
    assert.equal(getActiveWordIndex(words, 1.0), 3);

    const chunks = groupWordsIntoLines(words, 14);
    assert.equal(chunks.length, 2);
    assert.equal(
      chunks[0].words.map((w) => w.word).join(" "),
      "Git is just",
    );
    assert.equal(
      chunks[1].words.map((w) => w.word).join(" "),
      "snapshots",
    );
  });

  it("formats SRT timestamps cleanly including minute and hour rollover", () => {
    assert.equal(formatSrtTimestamp(0), "00:00:00,000");
    assert.equal(formatSrtTimestamp(1.358), "00:00:01,358");
    assert.equal(formatSrtTimestamp(59.9999), "00:01:00,000");
    assert.equal(formatSrtTimestamp(3661.045), "01:01:01,045");
  });

  it("exports non-overlapping SRT cues from word timestamps", () => {
    assert.equal(timestampsToSrt([]), "");

    const srt = timestampsToSrt(
      [
        { word: "Your", startSec: 0.0, endSec: 0.25 },
        { word: "AI", startSec: 0.26, endSec: 0.5 },
        { word: "starts", startSec: 0.51, endSec: 0.9 },
        { word: "focused.", startSec: 0.91, endSec: 1.5 },
        { word: "Keep", startSec: 1.4, endSec: 1.7 },
        { word: "it", startSec: 1.71, endSec: 1.9 },
        { word: "clean.", startSec: 1.91, endSec: 2.3 },
      ],
      { maxCharsPerLine: 26 },
    );

    assert.equal(
      srt,
      [
        "1",
        "00:00:00,000 --> 00:00:01,400",
        "Your AI starts focused.",
        "",
        "2",
        "00:00:01,400 --> 00:00:02,300",
        "Keep it clean.",
        "",
      ].join("\n"),
    );
  });
});

describe("storyboard utilities", () => {
  it("parses storyboard and resolves active scene + duration", () => {
    const parsed = storyboardSchema.parse({
      projectId: "2026-002-git-is-just-snapshots",
      format: "short",
      fps: 30,
      theme: "light",
      scenes: [
        {
          sceneId: "scene-01",
          beatRef: "Hook",
          startSec: 0,
          durationSec: 2,
          layout: "title-card",
          narration: "Git is not magic.",
          visualElements: ["Title card"],
        },
        {
          sceneId: "scene-02",
          beatRef: "Model",
          startSec: 2,
          durationSec: 4,
          layout: "diagram",
          narration: "It stores snapshots.",
          visualElements: ["Nodes"],
        },
      ],
    });

    assert.equal(getTotalDurationInFrames(parsed.scenes, 30), 180);
    assert.equal(getActiveScene(parsed.scenes, 15, 30)?.sceneId, "scene-01");
    assert.equal(getActiveScene(parsed.scenes, 90, 30)?.sceneId, "scene-02");
    assert.equal(getActiveScene(parsed.scenes, 200, 30), null);
  });
});
