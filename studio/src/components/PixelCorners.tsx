import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { motion, palette } from "../tokens.ts";

export interface PixelCornersProps {
  size?: number;
  animated?: boolean;
}

export const PixelCorners: React.FC<PixelCornersProps> = ({
  size = 28,
  animated = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = animated
    ? spring({
        frame,
        fps,
        config: motion.springs.snappy,
      })
    : 1;

  const shift = interpolate(progress, [0, 1], [-size, 0]);
  const sparkOpacity = interpolate(progress, [0.4, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Top-left staircase blocks + cyan spark
  const topLeftBlocks = [
    { x: 0, y: 0, w: 1, h: 4, color: palette.electricIndigo },
    { x: 1, y: 1, w: 1, h: 3, color: palette.electricIndigo },
    { x: 2, y: 2, w: 1, h: 2, color: palette.electricIndigo },
    { x: 3, y: 3, w: 1, h: 1, color: palette.electricIndigo },
    { x: 2, y: 1, w: 1, h: 1, color: palette.softLavender },
  ];

  // Bottom-right staircase blocks
  const bottomRightBlocks = [
    { x: 3, y: 0, w: 1, h: 4, color: palette.electricIndigo },
    { x: 2, y: 1, w: 1, h: 3, color: palette.electricIndigo },
    { x: 1, y: 2, w: 1, h: 2, color: palette.electricIndigo },
    { x: 0, y: 3, w: 1, h: 1, color: palette.electricIndigo },
    { x: 1, y: 1, w: 1, h: 1, color: palette.softLavender },
  ];

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: size * 5,
          height: size * 5,
          transform: `translate(${shift}px, ${shift}px)`,
          pointerEvents: "none",
        }}
      >
        {topLeftBlocks.map((b, idx) => (
          <div
            key={`tl-${idx}`}
            style={{
              position: "absolute",
              left: b.x * size,
              top: b.y * size,
              width: b.w * size,
              height: b.h * size,
              backgroundColor: b.color,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: size * 4,
            top: size * 3,
            width: size,
            height: size,
            backgroundColor: palette.sparkCyan,
            opacity: sparkOpacity,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 0,
          right: 0,
          width: size * 5,
          height: size * 5,
          transform: `translate(${-shift}px, ${-shift}px)`,
          pointerEvents: "none",
        }}
      >
        {bottomRightBlocks.map((b, idx) => (
          <div
            key={`br-${idx}`}
            style={{
              position: "absolute",
              right: (3 - b.x) * size,
              bottom: (3 - b.y) * size,
              width: b.w * size,
              height: b.h * size,
              backgroundColor: b.color,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            right: size * 4,
            bottom: size * 3,
            width: size,
            height: size,
            backgroundColor: palette.sparkCyan,
            opacity: sparkOpacity,
          }}
        />
      </div>
    </>
  );
};
