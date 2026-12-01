import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { motion, palette } from "../tokens.ts";

export interface BrandMonogramProps {
  height?: number;
  theme?: "light" | "dark";
  animated?: boolean;
  enterFrame?: number;
  opacity?: number;
  style?: React.CSSProperties;
}

const VIEWBOX_WIDTH = 452;
const VIEWBOX_HEIGHT = 331;

const B_PATH =
  "M0 0H175V26H216V58H234V132H216V157H186V187H216V217H234V299H186V331H0Z M71 64H147V127H71Z M71 202H147V265H71Z";

const C_PATH =
  "M234 58H252V26H413V58H452V132H366V97H234Z M234 251H366V217H452V293H416V331H234Z";

export const BrandMonogram: React.FC<BrandMonogramProps> = ({
  height = 48,
  theme = "light",
  animated = false,
  enterFrame = 0,
  opacity = 1,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - enterFrame);

  const lockProgress = animated
    ? spring({
        frame: localFrame,
        fps,
        config: motion.springs.snappy,
      })
    : 1;

  const sparkProgress = animated
    ? spring({
        frame: Math.max(0, localFrame - 5),
        fps,
        config: motion.springs.pop,
      })
    : 1;

  const bOffsetX = interpolate(lockProgress, [0, 1], [-14, 0]);
  const cOffsetX = interpolate(lockProgress, [0, 1], [14, 0]);
  const sparkOpacity = interpolate(sparkProgress, [0, 0.5, 1], [0, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sparkScale = interpolate(sparkProgress, [0, 1], [0.2, 1]);

  const width = Math.round(height * (VIEWBOX_WIDTH / VIEWBOX_HEIGHT));
  const bColor = theme === "light" ? palette.primaryInk : palette.creamCanvas;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
      shapeRendering="crispEdges"
      style={{
        display: "block",
        flexShrink: 0,
        opacity,
        ...style,
      }}
    >
      <g transform={`translate(${cOffsetX}, 0)`}>
        <path fill={palette.electricIndigo} d={C_PATH} />
      </g>
      <g transform={`translate(${bOffsetX}, 0)`}>
        <path fill={bColor} fillRule="evenodd" d={B_PATH} />
      </g>
      <g
        transform={`translate(275, 172) scale(${sparkScale}) translate(-275, -172)`}
        opacity={sparkOpacity}
      >
        <rect
          x={253}
          y={150}
          width={44}
          height={44}
          fill={palette.sparkCyan}
        />
      </g>
    </svg>
  );
};
