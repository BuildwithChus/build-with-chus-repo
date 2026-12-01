import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { grid, motion, palette } from "../../tokens.ts";
import { FONTS } from "../../fonts.ts";

export const sampleLowerThirdSchema = z.object({
  eyebrow: z.string(),
  title: z.string(),
  subtitle: z.string(),
});

export type SampleLowerThirdProps = z.infer<typeof sampleLowerThirdSchema>;

export const SampleLowerThirdOverlay: React.FC<SampleLowerThirdProps> = ({
  eyebrow,
  title,
  subtitle,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: motion.springs.snappy,
  });

  const exit = spring({
    frame: Math.max(0, frame - (durationInFrames - 20)),
    fps,
    config: motion.springs.snappy,
  });

  const translateX = interpolate(enter - exit, [0, 1], [-80, 0]);
  const opacity = interpolate(enter - exit, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "transparent",
        justifyContent: "flex-end",
        alignItems: "flex-start",
        padding: 72,
      }}
    >
      <div
        style={{
          backgroundColor: palette.primaryInk,
          border: `3px solid ${palette.electricIndigo}`,
          borderLeft: `10px solid ${palette.sparkCyan}`,
          borderRadius: grid.borderRadius.card,
          padding: "20px 30px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          boxShadow: "0 16px 36px rgba(30, 27, 58, 0.35)",
          transform: `translateX(${translateX}px)`,
          opacity,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 10, height: 10, backgroundColor: palette.sparkCyan }} />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              fontWeight: 700,
              color: palette.sparkCyan,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </span>
        </div>
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 34,
            fontWeight: 700,
            color: palette.creamCanvas,
            lineHeight: 1.15,
          }}
        >
          {title}
        </span>
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 20,
            fontWeight: 500,
            color: palette.softLavender,
          }}
        >
          {subtitle}
        </span>
      </div>
    </AbsoluteFill>
  );
};
