import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { grid, palette } from "../tokens.ts";
import { FONTS } from "../fonts.ts";
import {
  frameToSec,
  getActiveWordIndex,
  groupWordsIntoLines,
  splitEmDashWords,
  type WordTimestamp,
} from "../lib/timestamps.ts";

export interface CaptionTrackProps {
  words: WordTimestamp[];
  highlightWords?: string[];
  maxCharsPerLine?: number;
  fontSize?: number;
  bottomOffsetPx?: number;
}

export const CaptionTrack: React.FC<CaptionTrackProps> = ({
  words,
  highlightWords = [],
  maxCharsPerLine = 26,
  fontSize = 44,
  bottomOffsetPx = 380,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (words.length === 0) return null;

  const splitWords = splitEmDashWords(words);
  const timeSec = frameToSec(frame, fps);
  const activeIdx = getActiveWordIndex(splitWords, timeSec);
  const chunks = groupWordsIntoLines(splitWords, maxCharsPerLine);

  const activeChunk =
    chunks.find(
      (chunk) => timeSec >= chunk.startSec && timeSec <= chunk.endSec,
    ) ??
    chunks.find((chunk) =>
      chunk.words.some((w) => w.globalIndex === activeIdx),
    ) ??
    chunks.find((chunk, idx) => {
      const nextChunk = chunks[idx + 1];
      const upperBound = nextChunk
        ? Math.min(chunk.endSec + 0.35, nextChunk.startSec)
        : chunk.endSec + 0.35;
      return timeSec >= chunk.startSec && timeSec < upperBound;
    });

  if (!activeChunk) return null;

  const normalizedHighlights = new Set(
    highlightWords.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, "")),
  );

  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        right: 110,
        bottom: bottomOffsetPx,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          maxWidth: 780,
          backgroundColor: palette.primaryInk,
          border: `${grid.strokeWidth.diagram}px solid ${palette.electricIndigo}`,
          borderRadius: grid.borderRadius.card,
          padding: "14px 24px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px 12px",
          boxShadow: "0 10px 30px rgba(30, 27, 58, 0.25)",
        }}
      >
        {activeChunk.words.map((item) => {
          const isActive = item.globalIndex === activeIdx;
          const cleanWord = item.word.toLowerCase().replace(/[^a-z0-9]/g, "");
          const isKeyword = normalizedHighlights.has(cleanWord);

          return (
            <span
              key={item.globalIndex}
              style={{
                fontFamily: FONTS.sans,
                fontSize,
                fontWeight: 700,
                lineHeight: 1.2,
                padding: "2px 8px",
                borderRadius: 6,
                backgroundColor: isActive ? palette.electricIndigo : "transparent",
                color: isActive
                  ? palette.creamCanvas
                  : isKeyword
                    ? palette.sparkCyan
                    : palette.creamCanvas,
                borderBottom:
                  isKeyword && !isActive
                    ? `3px solid ${palette.sparkCyan}`
                    : "3px solid transparent",
              }}
            >
              {item.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
