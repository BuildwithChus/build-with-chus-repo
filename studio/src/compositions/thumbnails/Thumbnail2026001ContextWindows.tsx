import React from "react";
import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { formats, grid, palette } from "../../tokens.ts";
import { FONTS } from "../../fonts.ts";
import { BrandCanvas } from "../../components/BrandCanvas.tsx";
import { BrandWordmark } from "../../components/BrandWordmark.tsx";
import { PixelChus } from "../../components/PixelChus.tsx";
import { SafeZoneOverlay } from "../../components/SafeZoneOverlay.tsx";
import {
  MiniOverloadedWhiteboard,
  PixelNotEqual,
} from "../../components/WhiteboardArt.tsx";

export const thumbnail2026001Schema = z.object({
  eyebrow: z.string(),
  headlineTop: z.string(),
  accentWord: z.string(),
  boardBadge: z.string(),
  showSafeZone: z.boolean().default(false),
});

export type Thumbnail2026001Props = z.infer<typeof thumbnail2026001Schema>;

export const Thumbnail2026001ContextWindows: React.FC<Thumbnail2026001Props> = ({
  eyebrow,
  headlineTop,
  accentWord,
  boardBadge,
  showSafeZone,
}) => {
  return (
    <BrandCanvas theme="dark" showDotGrid showPixelCorners cornerSize={24}>
      <AbsoluteFill
        style={{
          paddingTop: formats.shortThumbnail.safeZonePx.top,
          paddingBottom: formats.shortThumbnail.safeZonePx.bottom,
          paddingLeft: 80,
          paddingRight: 80,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Top Row: Brand Mark + Series Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
          }}
        >
          <BrandWordmark theme="dark" size="sm" showName={false} />
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 26,
              fontWeight: 700,
              color: palette.sparkCyan,
              backgroundColor: palette.slateCodeWindow,
              border: `2px solid ${palette.electricIndigo}`,
              padding: "8px 22px",
              borderRadius: grid.borderRadius.pill,
            }}
          >
            {eyebrow}
          </span>
        </div>

        {/* Anchor 1: Massive 3-Word Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.pixelDisplay,
              fontSize: 112,
              lineHeight: 1.05,
              color: palette.creamCanvas,
              letterSpacing: "-0.02em",
              display: "inline-flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            <span>{headlineTop}</span>
            <PixelNotEqual size={88} color={palette.sparkCyan} />
          </span>
          <span
            style={{
              display: "inline-block",
              fontFamily: FONTS.pixelDisplay,
              fontSize: 118,
              lineHeight: 1.05,
              backgroundColor: palette.electricIndigo,
              color: palette.creamCanvas,
              padding: "10px 34px",
              borderRadius: grid.borderRadius.card,
              borderBottom: `10px solid ${palette.sparkCyan}`,
            }}
          >
            {accentWord}
          </span>
        </div>

        {/* Anchor 2: Focal Overloaded Whiteboard Card */}
        <div
          style={{
            width: "100%",
            maxWidth: 860,
            backgroundColor: palette.slateCodeWindow,
            border: `4px solid ${palette.electricIndigo}`,
            borderRadius: grid.borderRadius.codeWindow,
            padding: "24px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          <MiniOverloadedWhiteboard width={490} height={168} />
          <div
            style={{
              backgroundColor: palette.primaryInk,
              border: `4px solid ${palette.sparkCyan}`,
              borderRadius: grid.borderRadius.card,
              padding: "18px 24px",
              fontFamily: FONTS.mono,
              fontSize: 34,
              fontWeight: 700,
              color: palette.sparkCyan,
              textAlign: "center",
              lineHeight: 1.15,
              whiteSpace: "pre-line",
              flexShrink: 0,
            }}
          >
            {boardBadge}
          </div>
        </div>

        {/* Anchor 3: Pixel Chus aha-idea pose clear of bottom 360px Shorts shelf overlay */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <PixelChus pose="aha-idea" size={400} framed />
        </div>
      </AbsoluteFill>

      <SafeZoneOverlay format="shortThumbnail" visible={showSafeZone} />
    </BrandCanvas>
  );
};
