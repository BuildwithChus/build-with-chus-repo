import React from "react";
import { AbsoluteFill } from "remotion";
import { formats, palette } from "../tokens.ts";
import { FONTS } from "../fonts.ts";

export interface SafeZoneOverlayProps {
  format: "short" | "longForm" | "thumbnail" | "shortThumbnail";
  visible?: boolean;
}

export const SafeZoneOverlay: React.FC<SafeZoneOverlayProps> = ({
  format,
  visible = false,
}) => {
  if (!visible) return null;

  if (format === "thumbnail") {
    const badge = formats.thumbnail.durationBadgeClearBottomRightPx;
    return (
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            right: 20,
            bottom: 20,
            width: badge.width,
            height: badge.height,
            border: `3px dashed ${palette.sparkCyan}`,
            backgroundColor: "rgba(34, 211, 238, 0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONTS.mono,
            fontSize: 14,
            color: palette.primaryInk,
            fontWeight: 700,
          }}
        >
          YT DURATION
        </div>
      </AbsoluteFill>
    );
  }

  const safe = formats[format].safeZonePx;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: safe.top,
          bottom: safe.bottom,
          left: safe.left,
          right: safe.right,
          border: `3px dashed ${palette.sparkCyan}`,
          backgroundColor: "rgba(34, 211, 238, 0.05)",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 8,
            left: 12,
            fontFamily: FONTS.mono,
            fontSize: 16,
            fontWeight: 700,
            color: palette.electricIndigo,
            backgroundColor: palette.creamCanvas,
            padding: "2px 8px",
          }}
        >
          SAFE ZONE ({format})
        </span>
      </div>
    </AbsoluteFill>
  );
};
