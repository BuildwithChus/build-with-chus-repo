import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  frameToSec,
  getActiveWordIndex,
  groupWordsIntoLines,
  normalizeElevenLabsAlignment,
  normalizeWhisperTimestamps,
  secToFrame,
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
