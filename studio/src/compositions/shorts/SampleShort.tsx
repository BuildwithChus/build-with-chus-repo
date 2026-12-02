import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { z } from "zod";
import { formats, grid, palette } from "../../tokens.ts";
import { FONTS } from "../../fonts.ts";
import { AudioTrack, type SfxCue } from "../../components/AudioTrack.tsx";
import { BrandCanvas } from "../../components/BrandCanvas.tsx";
import { BrandWordmark } from "../../components/BrandWordmark.tsx";
import { PixelChus } from "../../components/PixelChus.tsx";
import { DiagramArrow, DiagramNode } from "../../components/DiagramNode.tsx";
import { CodeWindow } from "../../components/CodeWindow.tsx";
import { CaptionTrack } from "../../components/CaptionTrack.tsx";
import { SafeZoneOverlay } from "../../components/SafeZoneOverlay.tsx";
import type { WordTimestamp } from "../../lib/timestamps.ts";

export const sampleShortSchema = z.object({
  hookTitle: z.string(),
  seriesBadge: z.string(),
  showSafeZone: z.boolean(),
  voiceSrc: z.string().optional(),
  musicSrc: z.string().optional(),
  sfxEnabled: z.boolean().default(false),
  durationSec: z.number().positive().optional(),
});

export type SampleShortProps = z.infer<typeof sampleShortSchema>;

const TRANSITION_FRAMES = 12;

const SAMPLE_SFX_CUES: SfxCue[] = [
  { frame: 0, type: "ding", volume: 0.28 },
  { frame: 45, type: "whoosh", volume: 0.3 },
  { frame: 120, type: "switch", volume: 0.25 },
];

const MOCK_WORDS: WordTimestamp[] = [
  { word: "Git", startSec: 0.0, endSec: 0.35 },
  { word: "isn't", startSec: 0.36, endSec: 0.65 },
  { word: "magic.", startSec: 0.66, endSec: 1.05 },
  { word: "Every", startSec: 1.15, endSec: 1.45 },
  { word: "commit", startSec: 1.46, endSec: 1.9 },
  { word: "is", startSec: 1.92, endSec: 2.1 },
  { word: "just", startSec: 2.12, endSec: 2.38 },
  { word: "a", startSec: 2.4, endSec: 2.52 },
  { word: "snapshot", startSec: 2.54, endSec: 3.1 },
  { word: "of", startSec: 3.12, endSec: 3.3 },
  { word: "your", startSec: 3.32, endSec: 3.55 },
  { word: "project.", startSec: 3.56, endSec: 4.0 },
  { word: "Save", startSec: 4.15, endSec: 4.5 },
  { word: "early,", startSec: 4.52, endSec: 4.9 },
  { word: "rollback", startSec: 4.95, endSec: 5.45 },
  { word: "safely.", startSec: 5.48, endSec: 5.95 },
];

export const SampleShort: React.FC<SampleShortProps> = ({
  hookTitle,
  seriesBadge,
  showSafeZone,
  voiceSrc,
  musicSrc,
  sfxEnabled,
}) => {
  const safe = formats.short.safeZonePx;

  return (
    <BrandCanvas theme="light" showDotGrid showPixelCorners cornerSize={26} animatedCorners>
      <AudioTrack
        voiceSrc={voiceSrc}
        musicSrc={musicSrc}
        sfxCues={SAMPLE_SFX_CUES}
        sfxEnabled={sfxEnabled}
      />

      {/* Safe content frame */}
      <AbsoluteFill
        style={{
          paddingTop: safe.top,
          paddingBottom: safe.bottom + 90,
          paddingLeft: safe.left,
          paddingRight: safe.right,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Persistent Top Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 36,
          }}
        >
          <BrandWordmark theme="light" size="sm" showName />
          <div
            style={{
              backgroundColor: palette.lavenderSurface,
              border: `2px solid ${palette.electricIndigo}`,
              borderRadius: grid.borderRadius.pill,
              padding: "6px 16px",
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: palette.electricIndigo,
            }}
          >
            {seriesBadge}
          </div>
        </div>

        <div style={{ position: "relative", flex: 1 }}>
          <TransitionSeries>
            {/* Scene 1: Hook (0 - 45 effective, +12 overlap = 57) */}
            <TransitionSeries.Sequence durationInFrames={45 + TRANSITION_FRAMES}>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 44,
                  textAlign: "center",
                }}
              >
                <h1
                  style={{
                    margin: 0,
                    fontFamily: FONTS.sans,
                    fontSize: 68,
                    fontWeight: 700,
                    lineHeight: 1.12,
                    color: palette.primaryInk,
                  }}
                >
                  {hookTitle}
                </h1>
                <PixelChus size={260} framed callout="Think in snapshots, not diffs" />
              </div>
            </TransitionSeries.Sequence>

            <TransitionSeries.Transition
              presentation={fade()}
              timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
            />

            {/* Scene 2: Mental Model Diagram (45 - 120 effective, +12 overlap = 87) */}
            <TransitionSeries.Sequence durationInFrames={75 + TRANSITION_FRAMES}>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 20,
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.pixelDisplay,
                    fontSize: 28,
                    color: palette.electricIndigo,
                    marginBottom: 12,
                  }}
                >
                  HOW A COMMIT WORKS
                </span>
                <DiagramNode
                  label="1. Working Files"
                  sublabel="Your current edits in the folder"
                  variant="default"
                  enterFrame={0}
                  width={680}
                />
                <DiagramArrow direction="down" length={44} enterFrame={10} />
                <DiagramNode
                  label="2. Snapshot (Commit)"
                  sublabel="Immutable saved state of every file"
                  variant="active"
                  enterFrame={18}
                  width={680}
                />
                <DiagramArrow direction="down" length={44} active enterFrame={28} />
                <DiagramNode
                  label="3. Branch Pointer"
                  sublabel="Just a movable sticky note on a commit"
                  variant="dark"
                  enterFrame={36}
                  width={680}
                />
              </div>
            </TransitionSeries.Sequence>

            <TransitionSeries.Transition
              presentation={slide({ direction: "from-right" })}
              timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
            />

            {/* Scene 3: Real Command (120 - 180) */}
            <TransitionSeries.Sequence durationInFrames={60}>
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 32,
                }}
              >
                <h2
                  style={{
                    margin: 0,
                    fontFamily: FONTS.sans,
                    fontSize: 46,
                    fontWeight: 700,
                    color: palette.primaryInk,
                  }}
                >
                  Create a checkpoint before AI edits:
                </h2>
                <CodeWindow
                  filename="terminal"
                  fontSize={28}
                  highlightLines={[2]}
                  lines={[
                    "git add .",
                    'git commit -m "Working baseline"',
                    "git log --oneline -n 3",
                  ]}
                />
              </div>
            </TransitionSeries.Sequence>
          </TransitionSeries>
        </div>
      </AbsoluteFill>

      <CaptionTrack
        words={MOCK_WORDS}
        highlightWords={["Git", "commit", "snapshot", "rollback"]}
        bottomOffsetPx={safe.bottom + 20}
      />

      <SafeZoneOverlay format="short" visible={showSafeZone} />
    </BrandCanvas>
  );
};
