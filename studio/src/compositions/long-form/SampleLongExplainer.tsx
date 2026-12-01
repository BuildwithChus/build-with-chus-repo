import React from "react";
import { AbsoluteFill } from "remotion";
import { z } from "zod";
import { formats, grid, palette } from "../../tokens.ts";
import { FONTS } from "../../fonts.ts";
import { BrandCanvas } from "../../components/BrandCanvas.tsx";
import { BrandWordmark } from "../../components/BrandWordmark.tsx";
import { DiagramArrow, DiagramNode } from "../../components/DiagramNode.tsx";
import { CodeWindow } from "../../components/CodeWindow.tsx";
import { SafeZoneOverlay } from "../../components/SafeZoneOverlay.tsx";

export const sampleLongExplainerSchema = z.object({
  chapterLabel: z.string(),
  headline: z.string(),
  showSafeZone: z.boolean(),
});

export type SampleLongExplainerProps = z.infer<typeof sampleLongExplainerSchema>;

export const SampleLongExplainer: React.FC<SampleLongExplainerProps> = ({
  chapterLabel,
  headline,
  showSafeZone,
}) => {
  const safe = formats.longForm.safeZonePx;

  return (
    <BrandCanvas theme="light" showDotGrid showPixelCorners cornerSize={20} animatedCorners>
      <AbsoluteFill
        style={{
          paddingTop: Math.max(safe.top, 96),
          paddingBottom: Math.max(safe.bottom, 108),
          paddingLeft: Math.max(safe.left, 120),
          paddingRight: Math.max(safe.right, 120),
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                color: palette.electricIndigo,
                textTransform: "uppercase",
              }}
            >
              {chapterLabel}
            </span>
            <h1
              style={{
                margin: 0,
                fontFamily: FONTS.sans,
                fontSize: 52,
                fontWeight: 700,
                color: palette.primaryInk,
                letterSpacing: "-0.02em",
              }}
            >
              {headline}
            </h1>
          </div>
          <BrandWordmark theme="light" size="sm" showName />
        </div>

        {/* Horizontal 4-Step Loop Diagram */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <DiagramNode
            label="1. Read Context"
            sublabel="Inspect files & tests"
            variant="default"
            enterFrame={5}
            width={320}
          />
          <DiagramArrow direction="right" length={40} enterFrame={15} />
          <DiagramNode
            label="2. Plan Edit"
            sublabel="Choose minimal diff"
            variant="indigo"
            enterFrame={22}
            width={320}
          />
          <DiagramArrow direction="right" length={40} active enterFrame={32} />
          <DiagramNode
            label="3. Run Checks"
            sublabel="Typecheck & unit tests"
            variant="active"
            enterFrame={40}
            width={320}
          />
          <DiagramArrow direction="right" length={40} enterFrame={50} />
          <DiagramNode
            label="4. Verify Diff"
            sublabel="Human reviews output"
            variant="dark"
            enterFrame={58}
            width={320}
          />
        </div>

        {/* Code Trace Window */}
        <div style={{ display: "flex", gap: 28, alignItems: "stretch" }}>
          <CodeWindow
            filename="agent-loop.ts"
            revealFromFrame={35}
            framesPerLine={6}
            fontSize={22}
            highlightLines={[3, 4]}
            style={{ flex: 1 }}
            lines={[
              "const context = await readAffectedFiles(repo);",
              "const patch = await model.proposeEdit(context);",
              "const result = await runChecks('npm test');",
              "if (!result.ok) return retryWithError(result.stderr);",
              "return requestDirectorApproval(patch);",
            ]}
          />
          <div
            style={{
              width: 440,
              backgroundColor: palette.lavenderSurface,
              border: `${grid.strokeWidth.diagram}px solid ${palette.electricIndigo}`,
              borderRadius: grid.borderRadius.card,
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.pixelDisplay,
                fontSize: 22,
                color: palette.electricIndigo,
              }}
            >
              KEY TAKEAWAY
            </span>
            <p
              style={{
                margin: 0,
                fontFamily: FONTS.sans,
                fontSize: 24,
                fontWeight: 600,
                lineHeight: 1.4,
                color: palette.primaryInk,
              }}
            >
              Agents aren't guessing blindly—reliable tools force a feedback
              loop against real tests before you review.
            </p>
          </div>
        </div>
      </AbsoluteFill>

      <SafeZoneOverlay format="longForm" visible={showSafeZone} />
    </BrandCanvas>
  );
};
