import React from "react";
import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { grid, palette } from "../../tokens.ts";
import { FONTS } from "../../fonts.ts";
import { BrandCanvas } from "../../components/BrandCanvas.tsx";
import { BrandWordmark } from "../../components/BrandWordmark.tsx";
import { DiagramArrow, DiagramNode } from "../../components/DiagramNode.tsx";

const xStepSchema = z.object({
  label: z.string(),
  sublabel: z.string(),
});

export const sampleXCardSchema = z.object({
  kicker: z.string(),
  title: z.string(),
  steps: z.array(xStepSchema).length(3),
  takeaway: z.string(),
});

export type SampleXCardProps = z.infer<typeof sampleXCardSchema>;

export const SampleXCard: React.FC<SampleXCardProps> = ({
  kicker,
  title,
  steps,
  takeaway,
}) => {
  return (
    <BrandCanvas theme="light" showDotGrid showPixelCorners cornerSize={24}>
      <AbsoluteFill
        style={{
          padding: "76px 116px",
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
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.12,
            color: palette.primaryInk,
            letterSpacing: "-0.02em",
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
            variant="active"
            width={400}
          />
          <DiagramArrow direction="right" length={52} active />
          <DiagramNode
            label={steps[2].label}
            sublabel={steps[2].sublabel}
            variant="dark"
            width={400}
          />
        </div>

        <div
          style={{
            backgroundColor: palette.lavenderSurface,
            border: `${grid.strokeWidth.diagram}px solid ${palette.electricIndigo}`,
            borderRadius: grid.borderRadius.card,
            padding: "22px 28px",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              backgroundColor: palette.sparkCyan,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: FONTS.sans,
              fontSize: 26,
              fontWeight: 600,
              color: palette.primaryInk,
            }}
          >
            {takeaway}
          </span>
        </div>
      </AbsoluteFill>
    </BrandCanvas>
  );
};
