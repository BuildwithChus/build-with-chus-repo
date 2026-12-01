import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { grid, motion, palette } from "../tokens.ts";
import { FONTS } from "../fonts.ts";

export interface CodeWindowProps {
  filename: string;
  lines: string[];
  highlightLines?: number[];
  revealFromFrame?: number;
  framesPerLine?: number;
  animated?: boolean;
  fontSize?: number;
  style?: React.CSSProperties;
}

export const CodeWindow: React.FC<CodeWindowProps> = ({
  filename,
  lines,
  highlightLines = [],
  revealFromFrame = 0,
  framesPerLine = 6,
  animated,
  fontSize = 24,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const shouldAnimate = animated ?? durationInFrames > 1;

  const enter = shouldAnimate
    ? spring({
        frame: Math.max(0, frame - revealFromFrame),
        fps,
        config: motion.springs.snappy,
      })
    : 1;

  const translateY = interpolate(enter, [0, 1], [24, 0]);
  const opacity = interpolate(enter, [0, 0.5], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        backgroundColor: palette.slateCodeWindow,
        borderRadius: grid.borderRadius.codeWindow,
        border: `${grid.strokeWidth.diagram}px solid ${palette.primaryInk}`,
        overflow: "hidden",
        boxShadow: `0 16px 40px rgba(30, 27, 58, 0.16)`,
        transform: `translateY(${translateY}px)`,
        opacity,
        ...style,
      }}
    >
      {/* Window Chrome */}
      <div
        style={{
          backgroundColor: palette.primaryInk,
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <div style={{ width: 12, height: 12, backgroundColor: palette.electricIndigo }} />
          <div style={{ width: 12, height: 12, backgroundColor: palette.softLavender }} />
          <div style={{ width: 12, height: 12, backgroundColor: palette.sparkCyan }} />
        </div>
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: Math.max(14, fontSize * 0.72),
            color: palette.softLavender,
            fontWeight: 500,
          }}
        >
          {filename}
        </span>
        <div style={{ width: 48 }} />
      </div>

      {/* Code Lines */}
      <div
        style={{
          padding: "20px 0",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {lines.map((line, index) => {
          const lineNumber = index + 1;
          const isHighlighted = highlightLines.includes(lineNumber);
          const lineStart = revealFromFrame + index * framesPerLine;
          const lineOpacity =
            !shouldAnimate || framesPerLine <= 0
              ? 1
              : interpolate(frame, [lineStart, lineStart + 6], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });

          return (
            <div
              key={lineNumber}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "4px 24px",
                backgroundColor: isHighlighted
                  ? "rgba(109, 93, 246, 0.25)"
                  : "transparent",
                borderLeft: isHighlighted
                  ? `4px solid ${palette.sparkCyan}`
                  : "4px solid transparent",
                opacity: lineOpacity,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: fontSize * 0.85,
                  color: palette.mutedInk,
                  width: 38,
                  flexShrink: 0,
                  userSelect: "none",
                }}
              >
                {lineNumber}
              </span>
              <pre
                style={{
                  margin: 0,
                  fontFamily: FONTS.mono,
                  fontSize,
                  lineHeight: 1.45,
                  color: isHighlighted ? palette.creamCanvas : palette.lavenderSurface,
                  fontWeight: isHighlighted ? 700 : 400,
                  whiteSpace: "pre-wrap",
                }}
              >
                {line || " "}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
};
