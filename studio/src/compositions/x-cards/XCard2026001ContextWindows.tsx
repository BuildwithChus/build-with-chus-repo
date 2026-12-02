import React from "react";
import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { grid, palette } from "../../tokens.ts";
import { FONTS } from "../../fonts.ts";
import { BrandCanvas } from "../../components/BrandCanvas.tsx";
import { BrandWordmark } from "../../components/BrandWordmark.tsx";
import { DiagramArrow, DiagramNode } from "../../components/DiagramNode.tsx";
import { PixelChus } from "../../components/PixelChus.tsx";

export const xCard2026001Schema = z.object({
  kicker: z.string(),
  title: z.string(),
  steps: z
    .array(
      z.object({
        label: z.string(),
        sublabel: z.string(),
      }),
    )
    .length(3),
  takeaway: z.string(),
});

export type XCard2026001Props = z.infer<typeof xCard2026001Schema>;

export const XCard2026001ContextWindows: React.FC<XCard2026001Props> = ({
  kicker,
  title,
  steps,
  takeaway,
}) => {
  return (
    <BrandCanvas theme="light" showDotGrid showPixelCorners cornerSize={18}>
      <AbsoluteFill
        style={{
          padding: "68px 110px 84px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <BrandWordmark theme="light" size="md" showName showTagline />
          <div
            style={{
              backgroundColor: palette.primaryInk,
              color: palette.sparkCyan,
              fontFamily: FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              padding: "10px 22px",
              borderRadius: grid.borderRadius.pill,
            }}
          >
            {kicker}
          </div>
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: FONTS.sans,
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.14,
            color: palette.primaryInk,
            letterSpacing: "-0.02em",
            textWrap: "balance",
          }}
        >
          {title}
        </h1>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <DiagramNode
            label={steps[0].label}
            sublabel={steps[0].sublabel}
            variant="default"
            width={400}
          />
          <DiagramArrow direction="right" length={52} />
          <DiagramNode
            label={steps[1].label}
            sublabel={steps[1].sublabel}
            variant="indigo"
            width={400}
          />
          <DiagramArrow direction="right" length={52} active />
          <DiagramNode
            label={steps[2].label}
            sublabel={steps[2].sublabel}
            variant="active"
            width={400}
          />
        </div>

        <div
          style={{
            backgroundColor: palette.lavenderSurface,
            border: `${grid.strokeWidth.diagram}px solid ${palette.electricIndigo}`,
            borderRadius: grid.borderRadius.card,
            padding: "18px 26px",
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <PixelChus pose="aha-idea" size={96} framed />
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 26,
              fontWeight: 700,
              color: palette.primaryInk,
              lineHeight: 1.3,
            }}
          >
            {takeaway}
          </span>
        </div>
      </AbsoluteFill>
    </BrandCanvas>
  );
};
