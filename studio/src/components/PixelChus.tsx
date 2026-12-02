import React from "react";
import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { grid, motion, palette } from "../tokens.ts";
import { FONTS } from "../fonts.ts";

export type PixelChusPose =
  | "avatar"
  | "thinking"
  | "aha-idea"
  | "pointing-diagram";

const POSE_ASSET_MAP: Record<PixelChusPose, string> = {
  avatar: "brand/identity/01_avatar.png",
  thinking: "brand/poses/thinking.png",
  "aha-idea": "brand/poses/aha-idea.png",
  "pointing-diagram": "brand/poses/pointing-diagram.png",
};

export interface PixelChusProps {
  pose?: PixelChusPose;
  assetPath?: string;
  size?: number;
  framed?: boolean;
  callout?: string;
  enterFrame?: number;
  animated?: boolean;
}

export const PixelChus: React.FC<PixelChusProps> = ({
  pose,
  assetPath,
  size = 200,
  framed = true,
  callout,
  enterFrame = 0,
  animated,
}) => {
  const resolvedAssetPath =
    assetPath ?? (pose ? POSE_ASSET_MAP[pose] : POSE_ASSET_MAP.avatar);
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const shouldAnimate = animated ?? durationInFrames > 1;

  const progress = shouldAnimate
    ? spring({
        frame: Math.max(0, frame - enterFrame),
        fps,
        config: motion.springs.pop,
      })
    : 1;

  const scale = interpolate(progress, [0, 1], [0.85, 1]);
  const opacity = interpolate(progress, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      <div
        style={{
          width: size,
          height: size,
          borderRadius: framed ? grid.borderRadius.card : 0,
          border: framed
            ? `${grid.strokeWidth.highlight}px solid ${palette.primaryInk}`
            : "none",
          backgroundColor: framed ? palette.creamCanvas : "transparent",
          boxShadow: framed ? `8px 8px 0 ${palette.electricIndigo}` : "none",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img
          src={staticFile(resolvedAssetPath)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            imageRendering: "pixelated",
          }}
        />
      </div>

      {callout && (
        <div
          style={{
            backgroundColor: palette.primaryInk,
            color: palette.creamCanvas,
            fontFamily: FONTS.sans,
            fontSize: 18,
            fontWeight: 700,
            padding: "8px 16px",
            borderRadius: grid.borderRadius.pill,
            border: `2px solid ${palette.sparkCyan}`,
            whiteSpace: "nowrap",
          }}
        >
          {callout}
        </div>
      )}
    </div>
  );
};
