import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { grid, motion, palette } from "../tokens.ts";
import { FONTS } from "../fonts.ts";

export interface DiagramNodeProps {
  label: string;
  sublabel?: string;
  variant?: "default" | "active" | "indigo" | "dark";
  enterFrame?: number;
  animated?: boolean;
  width?: number | string;
}

export const DiagramNode: React.FC<DiagramNodeProps> = ({
  label,
  sublabel,
  variant = "default",
  enterFrame = 0,
  animated,
  width = 320,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const shouldAnimate = animated ?? durationInFrames > 1;

  const progress = shouldAnimate
    ? spring({
        frame: Math.max(0, frame - enterFrame),
        fps,
        config: motion.springs.snappy,
      })
    : 1;

  const scale = interpolate(progress, [0, 1], [0.9, 1]);
  const opacity = interpolate(progress, [0, 0.45], [0, 1], {
    extrapolateRight: "clamp",
  });

  const styleByVariant = {
    default: {
      bg: palette.creamCanvas,
      border: palette.primaryInk,
      title: palette.primaryInk,
      sub: palette.mutedInk,
      dot: palette.electricIndigo,
    },
    active: {
      bg: palette.lavenderSurface,
      border: palette.electricIndigo,
      title: palette.primaryInk,
      sub: palette.mutedInk,
      dot: palette.sparkCyan,
    },
    indigo: {
      bg: palette.electricIndigo,
      border: palette.primaryInk,
      title: palette.creamCanvas,
      sub: palette.lavenderSurface,
      dot: palette.sparkCyan,
    },
    dark: {
      bg: palette.primaryInk,
      border: palette.electricIndigo,
      title: palette.creamCanvas,
      sub: palette.softLavender,
      dot: palette.sparkCyan,
    },
  }[variant];

  return (
    <div
      style={{
        width,
        backgroundColor: styleByVariant.bg,
        border: `${grid.strokeWidth.diagram}px solid ${styleByVariant.border}`,
        borderRadius: grid.borderRadius.card,
        padding: "18px 22px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        boxShadow:
          variant === "active"
            ? `0 8px 0 ${palette.electricIndigo}`
            : `0 6px 0 ${palette.primaryInk}`,
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 12,
            height: 12,
            backgroundColor: styleByVariant.dot,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 24,
            fontWeight: 700,
            color: styleByVariant.title,
            lineHeight: 1.2,
          }}
        >
          {label}
        </span>
      </div>
      {sublabel && (
        <span
          style={{
            fontFamily: FONTS.sans,
            fontSize: 17,
            fontWeight: 500,
            color: styleByVariant.sub,
            paddingLeft: 22,
            lineHeight: 1.35,
          }}
        >
          {sublabel}
        </span>
      )}
    </div>
  );
};

export interface DiagramArrowProps {
  direction?: "right" | "down";
  length?: number;
  active?: boolean;
  enterFrame?: number;
  animated?: boolean;
}

export const DiagramArrow: React.FC<DiagramArrowProps> = ({
  direction = "right",
  length = 48,
  active = false,
  enterFrame = 0,
  animated,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const shouldAnimate = animated ?? durationInFrames > 1;

  const progress = shouldAnimate
    ? spring({
        frame: Math.max(0, frame - enterFrame),
        fps,
        config: motion.springs.snappy,
      })
    : 1;

  const color = active ? palette.sparkCyan : palette.electricIndigo;
  const isHorizontal = direction === "right";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: progress,
        width: isHorizontal ? length : 24,
        height: isHorizontal ? 24 : length,
      }}
    >
      {isHorizontal ? (
        <svg width={length} height={24} viewBox={`0 0 ${length} 24`}>
          <line
            x1="0"
            y1="12"
            x2={length - 12}
            y2="12"
            stroke={color}
            strokeWidth={4}
          />
          <polygon
            points={`${length - 14},4 ${length},12 ${length - 14},20`}
            fill={color}
          />
        </svg>
      ) : (
        <svg width={24} height={length} viewBox={`0 0 24 ${length}`}>
          <line
            x1="12"
            y1="0"
            x2="12"
            y2={length - 12}
            stroke={color}
            strokeWidth={4}
          />
          <polygon
            points={`4,${length - 14} 12,${length} 20,${length - 14}`}
            fill={color}
          />
        </svg>
      )}
    </div>
  );
};
