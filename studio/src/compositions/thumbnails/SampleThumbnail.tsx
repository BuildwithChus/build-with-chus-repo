import React from "react";
import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { grid, palette, themes } from "../../tokens.ts";
import { FONTS } from "../../fonts.ts";
import { BrandCanvas } from "../../components/BrandCanvas.tsx";
import { BrandWordmark } from "../../components/BrandWordmark.tsx";
import { DiagramArrow, DiagramNode } from "../../components/DiagramNode.tsx";
import { PixelChus } from "../../components/PixelChus.tsx";
import { SafeZoneOverlay } from "../../components/SafeZoneOverlay.tsx";

export const sampleThumbnailSchema = z.object({
  theme: z.enum(["light", "dark"]),
  eyebrow: z.string(),
  headlineLine1: z.string(),
  headlineLine2: z.string(),
  accentWord: z.string(),
  leftNodeLabel: z.string(),
  rightNodeLabel: z.string(),
  showChus: z.boolean(),
  showSafeZone: z.boolean(),
});

export type SampleThumbnailProps = z.infer<typeof sampleThumbnailSchema>;

export const SampleThumbnail: React.FC<SampleThumbnailProps> = ({
  theme,
  eyebrow,
  headlineLine1,
  headlineLine2,
  accentWord,
  leftNodeLabel,
  rightNodeLabel,
  showChus,
  showSafeZone,
}) => {
  const activeTheme = themes[theme];

  return (
    <BrandCanvas theme={theme} showDotGrid showPixelCorners cornerSize={20}>
      <AbsoluteFill
        style={{
          padding: "56px 68px 56px 104px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 36,
        }}
      >
        {/* Left Anchor: Headline + 2-Node Visual Prop */}
        <div
          style={{
            flex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <BrandWordmark theme={theme} size="sm" showName={false} />
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 22,
                fontWeight: 700,
                color: palette.electricIndigo,
                backgroundColor:
                  theme === "light" ? palette.lavenderSurface : palette.slateCodeWindow,
                border: `2px solid ${palette.electricIndigo}`,
                padding: "6px 16px",
                borderRadius: grid.borderRadius.pill,
              }}
            >
              {eyebrow}
            </span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 1.04,
                color: activeTheme.textPrimary,
                letterSpacing: "-0.03em",
              }}
            >
              {headlineLine1}
            </span>
            <span
              style={{
                fontFamily: FONTS.sans,
                fontSize: 78,
                fontWeight: 700,
                lineHeight: 1.04,
                color: activeTheme.textPrimary,
                letterSpacing: "-0.03em",
              }}
            >
              {headlineLine2}{" "}
              <span
                style={{
                  backgroundColor: palette.electricIndigo,
                  color: palette.creamCanvas,
                  padding: "2px 18px",
                  borderRadius: 10,
                  borderBottom: `6px solid ${palette.sparkCyan}`,
                }}
              >
                {accentWord}
              </span>
            </span>
          </div>

          {/* Ultra-Clean 2-Node Prop */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <DiagramNode label={leftNodeLabel} variant="default" width={260} />
            <DiagramArrow direction="right" length={44} active />
            <DiagramNode label={rightNodeLabel} variant="active" width={260} />
          </div>
        </div>

        {/* Right Anchor: Pixel Chus (kept above bottom-right duration zone) */}
        {showChus && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              paddingBottom: 40,
            }}
          >
            <PixelChus size={340} framed />
          </div>
        )}
      </AbsoluteFill>

      <SafeZoneOverlay format="thumbnail" visible={showSafeZone} />
    </BrandCanvas>
  );
};
