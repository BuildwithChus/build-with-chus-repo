import React from "react";
import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { grid, palette } from "../../tokens.ts";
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
    <BrandCanvas theme="dark" showDotGrid showPixelCorners cornerSize={18}>
      <AbsoluteFill
        style={{
          padding: "52px 64px 52px 114px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 32,
        }}
      >
        {/* Anchor 1 & 2: Bold 3-word Headline + Mini Overloaded Whiteboard Prop */}
        <div
          style={{
            flex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <BrandWordmark theme="dark" size="sm" showName={false} />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                color: palette.sparkCyan,
                backgroundColor: palette.slateCodeWindow,
                border: `2px solid ${palette.electricIndigo}`,
                padding: "6px 18px",
                borderRadius: grid.borderRadius.pill,
              }}
            >
              {eyebrow}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span
              style={{
                fontFamily: FONTS.pixelDisplay,
                fontSize: 82,
                lineHeight: 1.05,
                color: palette.creamCanvas,
                letterSpacing: "-0.02em",
                display: "inline-flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <span>{headlineTop}</span>
              <PixelNotEqual size={66} color={palette.sparkCyan} />
            </span>
            <div>
              <span
                style={{
                  display: "inline-block",
                  fontFamily: FONTS.pixelDisplay,
                  fontSize: 86,
                  lineHeight: 1.05,
                  backgroundColor: palette.electricIndigo,
                  color: palette.creamCanvas,
                  padding: "6px 24px",
                  borderRadius: 12,
                  borderBottom: `8px solid ${palette.sparkCyan}`,
                }}
              >
                {accentWord}
              </span>
            </div>
          </div>

          {/* Mini Overloaded Whiteboard Prop */}
          <div
            style={{
              backgroundColor: palette.slateCodeWindow,
              border: `3px solid ${palette.electricIndigo}`,
              borderRadius: grid.borderRadius.card,
              padding: "14px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
            }}
          >
            <MiniOverloadedWhiteboard width={340} height={116} />
            <div
              style={{
                backgroundColor: palette.primaryInk,
                border: `3px solid ${palette.sparkCyan}`,
                borderRadius: grid.borderRadius.card,
                padding: "12px 16px",
                fontFamily: FONTS.mono,
                fontSize: 26,
                fontWeight: 700,
                color: palette.sparkCyan,
                textAlign: "center",
                lineHeight: 1.15,
                whiteSpace: "pre-line",
              }}
            >
              {boardBadge}
            </div>
          </div>
        </div>

        {/* Anchor 3: Pixel Chus aha-idea pose lifted clear of bottom-right YT duration badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 72,
          }}
        >
          <PixelChus pose="aha-idea" size={340} framed />
        </div>
      </AbsoluteFill>

      <SafeZoneOverlay format="thumbnail" visible={showSafeZone} />
    </BrandCanvas>
  );
};
