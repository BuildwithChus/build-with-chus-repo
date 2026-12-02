import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { z } from "zod";
import { formats, grid, motion, palette } from "../../tokens.ts";
import { FONTS } from "../../fonts.ts";
import { AudioTrack, type SfxCue } from "../../components/AudioTrack.tsx";
import { BrandCanvas } from "../../components/BrandCanvas.tsx";
import { CaptionTrack } from "../../components/CaptionTrack.tsx";
import { PixelChus } from "../../components/PixelChus.tsx";
import { SafeZoneOverlay } from "../../components/SafeZoneOverlay.tsx";
import {
  PixelAppWindow,
  PixelIcon,
  PixelNotEqual,
  WhiteboardBlock,
  WhiteboardFrame,
} from "../../components/WhiteboardArt.tsx";
import {
  secToFrame,
  splitEmDashWords,
  type WordTimestamp,
} from "../../lib/timestamps.ts";

export const short2026001Schema = z.object({
  showSafeZone: z.boolean().default(false),
  voiceSrc: z.string().optional(),
  musicSrc: z.string().optional(),
  sfxEnabled: z.boolean().default(true),
  durationSec: z.number().positive().optional(),
  words: z
    .array(
      z.object({
        word: z.string(),
        startSec: z.number(),
        endSec: z.number(),
      }),
    )
    .optional(),
});

export type Short2026001Props = z.infer<typeof short2026001Schema>;

const TRANSITION_FRAMES = 6;
const WHITEBOARD_INNER_HEIGHT = 440;

// Clean static fallback for CI/fresh clones when gitignored local-audio/ is absent
const FALLBACK_WORDS: WordTimestamp[] = [
  { word: "Ever", startSec: 0, endSec: 0.221 },
  { word: "notice", startSec: 0.279, endSec: 0.499 },
  { word: "your", startSec: 0.522, endSec: 0.639 },
  { word: "AI", startSec: 0.708, endSec: 0.94 },
  { word: "starts", startSec: 1.022, endSec: 1.289 },
  { word: "focused,", startSec: 1.358, endSec: 2.009 },
  { word: "then", startSec: 2.206, endSec: 2.368 },
  { word: "halfway", startSec: 2.426, endSec: 2.717 },
  { word: "through", startSec: 2.752, endSec: 2.972 },
  { word: "breaks", startSec: 3.03, endSec: 3.309 },
  { word: "your", startSec: 3.332, endSec: 3.448 },
  { word: "own", startSec: 3.483, endSec: 3.587 },
  { word: "app?", startSec: 3.622, endSec: 3.959 },
  { word: "It", startSec: 4.528, endSec: 4.656 },
  { word: "isn't", startSec: 4.702, endSec: 4.934 },
  { word: "forgetting.", startSec: 4.981, endSec: 5.492 },
  { word: "Its", startSec: 5.561, endSec: 5.735 },
  { word: "whiteboard", startSec: 5.793, endSec: 6.327 },
  { word: "is", startSec: 6.525, endSec: 6.711 },
  { word: "just", startSec: 6.78, endSec: 7.001 },
  { word: "full.", startSec: 7.07, endSec: 7.488 },
  { word: "AI", startSec: 8.057, endSec: 8.313 },
  { word: "doesn't", startSec: 8.382, endSec: 8.661 },
  { word: "have", startSec: 8.707, endSec: 8.847 },
  { word: "permanent", startSec: 8.916, endSec: 9.311 },
  { word: "memory.", startSec: 9.369, endSec: 9.857 },
  { word: "Everything", startSec: 10.426, endSec: 10.809 },
  { word: "it", startSec: 10.855, endSec: 10.925 },
  { word: "sees", startSec: 10.971, endSec: 11.215 },
  { word: "right", startSec: 11.285, endSec: 11.424 },
  { word: "now", startSec: 11.471, endSec: 11.68 },
  { word: "fits", startSec: 11.784, endSec: 11.993 },
  { word: "on", startSec: 12.051, endSec: 12.132 },
  { word: "one", startSec: 12.225, endSec: 12.399 },
  { word: "whiteboard", startSec: 12.434, endSec: 12.922 },
  { word: "with", startSec: 12.98, endSec: 13.142 },
  { word: "limited", startSec: 13.247, endSec: 13.619 },
  { word: "space.", startSec: 13.654, endSec: 14.188 },
  { word: "That's", startSec: 14.849, endSec: 15.105 },
  { word: "its", startSec: 15.151, endSec: 15.291 },
  { word: "context", startSec: 15.349, endSec: 15.825 },
  { word: "window.", startSec: 15.86, endSec: 16.289 },
  { word: "Your", startSec: 16.649, endSec: 16.812 },
  { word: "rules,", startSec: 16.858, endSec: 17.288 },
  { word: "your", startSec: 17.346, endSec: 17.497 },
  { word: "files,", startSec: 17.555, endSec: 17.961 },
  { word: "and", startSec: 17.984, endSec: 18.077 },
  { word: "every", startSec: 18.158, endSec: 18.437 },
  { word: "message", startSec: 18.518, endSec: 18.855 },
  { word: "in", startSec: 18.89, endSec: 18.948 },
  { word: "the", startSec: 18.994, endSec: 19.064 },
  { word: "chat", startSec: 19.11, endSec: 19.424 },
  { word: "all", startSec: 19.726, endSec: 20.039 },
  { word: "take", startSec: 20.109, endSec: 20.318 },
  { word: "up", startSec: 20.353, endSec: 20.434 },
  { word: "space", startSec: 20.48, endSec: 20.782 },
  { word: "there.", startSec: 20.817, endSec: 21.142 },
  { word: "Once", startSec: 21.711, endSec: 21.966 },
  { word: "it", startSec: 22.001, endSec: 22.071 },
  { word: "gets", startSec: 22.117, endSec: 22.291 },
  { word: "crowded,", startSec: 22.338, endSec: 22.826 },
  { word: "your", startSec: 23.023, endSec: 23.162 },
  { word: "rules", startSec: 23.22, endSec: 23.522 },
  { word: "get", startSec: 23.569, endSec: 23.685 },
  { word: "buried", startSec: 23.743, endSec: 24.149 },
  { word: "and", startSec: 24.207, endSec: 24.3 },
  { word: "older", startSec: 24.404, endSec: 24.741 },
  { word: "messages", startSec: 24.799, endSec: 25.217 },
  { word: "fall", startSec: 25.287, endSec: 25.507 },
  { word: "off", startSec: 25.565, endSec: 25.705 },
  { word: "the", startSec: 25.74, endSec: 25.809 },
  { word: "edge.", startSec: 25.879, endSec: 26.262 },
  { word: "That's", startSec: 26.831, endSec: 27.133 },
  { word: "when", startSec: 27.156, endSec: 27.284 },
  { word: "it", startSec: 27.319, endSec: 27.388 },
  { word: "breaks", startSec: 27.446, endSec: 27.725 },
  { word: "what", startSec: 27.76, endSec: 27.876 },
  { word: "already", startSec: 27.934, endSec: 28.224 },
  { word: "worked.", startSec: 28.282, endSec: 28.712 },
  { word: "Start", startSec: 29.606, endSec: 29.85 },
  { word: "a", startSec: 29.884, endSec: 29.908 },
  { word: "fresh", startSec: 29.977, endSec: 30.221 },
  { word: "chat", startSec: 30.279, endSec: 30.535 },
  { word: "for", startSec: 30.593, endSec: 30.72 },
  { word: "each", startSec: 30.79, endSec: 30.976 },
  { word: "new", startSec: 31.045, endSec: 31.173 },
  { word: "task,", startSec: 31.22, endSec: 31.696 },
  { word: "and", startSec: 31.73, endSec: 31.881 },
  { word: "bring", startSec: 31.939, endSec: 32.113 },
  { word: "only", startSec: 32.183, endSec: 32.392 },
  { word: "a", startSec: 32.439, endSec: 32.473 },
  { word: "short", startSec: 32.543, endSec: 32.798 },
  { word: "summary.", startSec: 32.845, endSec: 33.333 },
  { word: "Keep", startSec: 33.901, endSec: 34.099 },
  { word: "the", startSec: 34.145, endSec: 34.215 },
  { word: "whiteboard", startSec: 34.25, endSec: 34.61 },
  { word: "clean,", startSec: 34.656, endSec: 34.981 },
  { word: "and", startSec: 35.004, endSec: 35.086 },
  { word: "your", startSec: 35.144, endSec: 35.271 },
  { word: "AI", startSec: 35.341, endSec: 35.655 },
  { word: "stays", startSec: 35.724, endSec: 36.003 },
  { word: "focused.", startSec: 36.072, endSec: 36.874 },
];

function findWordStartSec(
  words: WordTimestamp[],
  targetLower: string,
  minSec: number,
  fallbackSec: number,
): number {
  for (const w of words) {
    if (w.startSec < minSec) continue;
    const clean = w.word.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (clean === targetLower) {
      return w.startSec;
    }
  }
  return fallbackSec;
}

const CONTENT_COLUMN_STYLE: React.CSSProperties = {
  width: "100%",
  maxWidth: 752,
  margin: "0 auto",
};

const LOCKED_BOARD_TOP_PADDING = 220;

const Scene1Hook: React.FC<{
  breaksFrame: number;
  whiteboardFrame: number;
  fullFrame: number;
}> = ({ breaksFrame, whiteboardFrame, fullFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({
    frame,
    fps,
    config: motion.springs.snappy,
  });

  const tiltProgress = spring({
    frame: Math.max(0, frame - breaksFrame),
    fps,
    config: motion.springs.pop,
  });

  const barFill = interpolate(
    frame,
    [whiteboardFrame, Math.max(whiteboardFrame + 12, fullFrame + 10)],
    [22, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const barVisible = spring({
    frame: Math.max(0, frame - Math.max(12, whiteboardFrame - 18)),
    fps,
    config: motion.springs.snappy,
  });
  const isFull = barFill >= 98;

  return (
    <BrandCanvas theme="dark" showDotGrid showPixelCorners cornerSize={26} animatedCorners>
      <AbsoluteFill
        style={{
          paddingTop: formats.short.safeZonePx.top + 36,
          paddingBottom: formats.short.safeZonePx.bottom + 190,
          paddingLeft: 100,
          paddingRight: 100,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div
          style={{
            ...CONTENT_COLUMN_STYLE,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            transform: `scale(${interpolate(titleSpring, [0, 1], [0.92, 1])})`,
            opacity: titleSpring,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontFamily: FONTS.pixelDisplay,
              fontSize: 72,
              lineHeight: 1.12,
              color: palette.creamCanvas,
              letterSpacing: "-0.02em",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <span>CONTEXT</span>
              <PixelNotEqual size={60} color={palette.sparkCyan} />
            </span>
            <span
              style={{
                display: "inline-block",
                marginTop: 14,
                backgroundColor: palette.electricIndigo,
                color: palette.creamCanvas,
                padding: "6px 24px",
                borderRadius: 12,
                borderBottom: `7px solid ${palette.sparkCyan}`,
              }}
            >
              MEMORY
            </span>
          </h1>

          <PixelAppWindow
            width={500}
            height={196}
            brokenProgress={tiltProgress}
            theme="dark"
          />

          {/* Compact mini capacity bar filling rapidly to FULL */}
          <div
            style={{
              width: 480,
              opacity: barVisible,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <div
              style={{
                flex: 1,
                height: 22,
                backgroundColor: palette.slateCodeWindow,
                border: `3px solid ${isFull ? palette.sparkCyan : palette.electricIndigo}`,
                borderRadius: grid.borderRadius.pill,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${barFill}%`,
                  backgroundColor: isFull ? palette.sparkCyan : palette.electricIndigo,
                }}
              />
            </div>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                color: isFull ? palette.primaryInk : palette.softLavender,
                backgroundColor: isFull ? palette.sparkCyan : palette.slateCodeWindow,
                padding: "4px 14px",
                borderRadius: grid.borderRadius.pill,
              }}
            >
              {isFull ? "FULL" : `${Math.round(barFill)}%`}
            </span>
          </div>
        </div>

        <PixelChus pose="avatar" size={220} framed enterFrame={8} />
      </AbsoluteFill>
    </BrandCanvas>
  );
};

const Scene2WhiteboardModel: React.FC<{
  crossFrame: number;
  everythingFrame: number;
  limitedFrame: number;
  contextFrame: number;
}> = ({ crossFrame, everythingFrame, limitedFrame, contextFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const vaultEnter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: motion.springs.snappy,
  });

  const crossPop = spring({
    frame: Math.max(0, frame - crossFrame),
    fps,
    config: motion.springs.pop,
  });

  const vaultExit = interpolate(
    frame,
    [Math.max(crossFrame + 16, everythingFrame - 10), everythingFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const boardEnter = spring({
    frame: Math.max(0, frame - everythingFrame),
    fps,
    config: motion.springs.snappy,
  });

  const bracketPop = spring({
    frame: Math.max(0, frame - limitedFrame),
    fps,
    config: motion.springs.pop,
  });

  const showBoard = frame >= everythingFrame - 4;
  const boardTitle = frame >= contextFrame ? "CONTEXT WINDOW" : "WHITEBOARD";

  return (
    <BrandCanvas theme="light" showDotGrid showPixelCorners cornerSize={26} animatedCorners>
      <AbsoluteFill
        style={{
          paddingTop: LOCKED_BOARD_TOP_PADDING,
          paddingBottom: formats.short.safeZonePx.bottom + 190,
          paddingLeft: 100,
          paddingRight: 100,
        }}
      >
        {/* Beat 2A: Vault ("MEMORY") stamped out with bold indigo X */}
        {vaultExit > 0.02 && (
          <div
            style={{
              ...CONTENT_COLUMN_STYLE,
              height: 540,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
              opacity: vaultEnter * vaultExit,
              transform: `scale(${interpolate(vaultEnter, [0, 1], [0.9, 1])})`,
            }}
          >
            <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <PixelIcon type="vault" size={180} />
              {/* Bold indigo pixel-style X stamp */}
              <svg
                width={200}
                height={200}
                viewBox="0 0 20 20"
                shapeRendering="crispEdges"
                style={{
                  position: "absolute",
                  opacity: crossPop,
                  transform: `scale(${interpolate(crossPop, [0, 1], [1.35, 1])})`,
                }}
              >
                <line
                  x1="3"
                  y1="3"
                  x2="17"
                  y2="17"
                  stroke={palette.electricIndigo}
                  strokeWidth="2.8"
                  strokeLinecap="square"
                />
                <line
                  x1="17"
                  y1="3"
                  x2="3"
                  y2="17"
                  stroke={palette.electricIndigo}
                  strokeWidth="2.8"
                  strokeLinecap="square"
                />
              </svg>
            </div>

            <span
              style={{
                fontFamily: FONTS.pixelDisplay,
                fontSize: 48,
                color: palette.primaryInk,
                opacity: interpolate(crossPop, [0, 1], [1, 0.45]),
              }}
            >
              PERMANENT MEMORY
            </span>
          </div>
        )}

        {/* Beat 2B: Persistent empty Whiteboard enters at locked Y-position */}
        {showBoard && (
          <div
            style={{
              ...CONTENT_COLUMN_STYLE,
              opacity: boardEnter,
              transform: `translateY(${interpolate(boardEnter, [0, 1], [24, 0])}px) scale(${interpolate(boardEnter, [0, 1], [0.96, 1])})`,
            }}
          >
            <WhiteboardFrame
              title={boardTitle}
              percent={0}
              bracketProgress={bracketPop}
              height={WHITEBOARD_INNER_HEIGHT}
            >
              <div
                style={{
                  position: "relative",
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                {/* 3 subtle dashed empty-slot guides so the whiteboard looks genuinely empty */}
                {[92, 124, 154].map((slotHeight, idx) => (
                  <div
                    key={idx}
                    style={{
                      width: "100%",
                      height: slotHeight,
                      border: `2px dashed ${palette.softLavender}`,
                      borderRadius: grid.borderRadius.card,
                      opacity: 0.55,
                    }}
                  />
                ))}

                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: "none",
                  }}
                >
                  <div
                    style={{
                      backgroundColor: palette.primaryInk,
                      color: palette.sparkCyan,
                      border: `3px solid ${palette.sparkCyan}`,
                      borderRadius: grid.borderRadius.pill,
                      padding: "12px 28px",
                      fontFamily: FONTS.mono,
                      fontSize: 24,
                      fontWeight: 700,
                      opacity: bracketPop,
                      transform: `scale(${interpolate(bracketPop, [0, 1], [0.85, 1])})`,
                      boxShadow: `0 6px 0 ${palette.electricIndigo}`,
                    }}
                  >
                    LIMITED SPACE
                  </div>
                </div>
              </div>
            </WhiteboardFrame>
          </div>
        )}
      </AbsoluteFill>
    </BrandCanvas>
  );
};

const Scene3FillingWhiteboard: React.FC<{
  rulesFrame: number;
  filesFrame: number;
  chatFrame: number;
}> = ({ rulesFrame, filesFrame, chatFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rulesAnim = spring({
    frame: Math.max(0, frame - rulesFrame),
    fps,
    config: motion.springs.snappy,
  });
  const filesAnim = spring({
    frame: Math.max(0, frame - filesFrame),
    fps,
    config: motion.springs.snappy,
  });
  const chatAnim = spring({
    frame: Math.max(0, frame - chatFrame),
    fps,
    config: motion.springs.snappy,
  });

  const percent = interpolate(
    frame,
    [0, rulesFrame, filesFrame, chatFrame, chatFrame + 24],
    [10, 28, 56, 85, 85],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <BrandCanvas theme="light" showDotGrid showPixelCorners cornerSize={26} animatedCorners>
      <AbsoluteFill
        style={{
          paddingTop: LOCKED_BOARD_TOP_PADDING,
          paddingBottom: formats.short.safeZonePx.bottom + 190,
          paddingLeft: 100,
          paddingRight: 100,
        }}
      >
        <div style={CONTENT_COLUMN_STYLE}>
          <WhiteboardFrame
            title="WHITEBOARD"
            percent={percent}
            height={WHITEBOARD_INNER_HEIGHT}
          >
            <WhiteboardBlock
              label="Rules"
              icon="pin"
              variant="rules"
              height={92}
              opacity={interpolate(rulesAnim, [0, 0.45], [0, 1], { extrapolateRight: "clamp" })}
              transform={`translateY(${interpolate(rulesAnim, [0, 1], [20, 0])}px)`}
            />
            <WhiteboardBlock
              label="Files"
              icon="file"
              variant="files"
              height={124}
              opacity={interpolate(filesAnim, [0, 0.45], [0, 1], { extrapolateRight: "clamp" })}
              transform={`translateY(${interpolate(filesAnim, [0, 1], [20, 0])}px)`}
            />
            <WhiteboardBlock
              label="Chat"
              icon="chat"
              variant="chat"
              height={154}
              opacity={interpolate(chatAnim, [0, 0.45], [0, 1], { extrapolateRight: "clamp" })}
              transform={`translateY(${interpolate(chatAnim, [0, 1], [20, 0])}px)`}
            />
          </WhiteboardFrame>
        </div>
      </AbsoluteFill>
    </BrandCanvas>
  );
};

const Scene4CrowdingFalloff: React.FC<{
  crowdedFrame: number;
  buriedFrame: number;
  fallFrame: number;
  thatsFrame: number;
  breakFrame: number;
}> = ({ crowdedFrame, buriedFrame, fallFrame, thatsFrame, breakFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const percent = interpolate(
    frame,
    [0, Math.max(12, crowdedFrame + 18)],
    [85, 100],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const rulesOpacity = interpolate(
    frame,
    [Math.max(0, buriedFrame - 6), buriedFrame + 12],
    [1, 0.25],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const crowdEnter = spring({
    frame: Math.max(0, frame - crowdedFrame),
    fps,
    config: motion.springs.snappy,
  });

  const fallProgress = spring({
    frame: Math.max(0, frame - fallFrame),
    fps,
    config: { damping: 18, stiffness: 130, mass: 0.9 },
  });

  const consequenceEnter = spring({
    frame: Math.max(0, frame - thatsFrame),
    fps,
    config: motion.springs.snappy,
  });

  const breakPop = spring({
    frame: Math.max(0, frame - breakFrame),
    fps,
    config: motion.springs.pop,
  });

  const showConsequence = frame >= thatsFrame - 1;
  const connectorColor =
    breakPop > 0.35 ? palette.sparkCyan : palette.electricIndigo;
  const stemHeight = interpolate(consequenceEnter, [0, 0.75], [0, 46], {
    extrapolateRight: "clamp",
  });

  const fallX = interpolate(fallProgress, [0, 1], [0, 560]);
  const fallY = fallProgress * fallProgress * 280;
  const fallRot = interpolate(fallProgress, [0, 1], [0, 18]);
  const fallOpacity = interpolate(fallProgress, [0, 0.7, 1], [1, 0.45, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <BrandCanvas theme="light" showDotGrid showPixelCorners cornerSize={26} animatedCorners>
      <AbsoluteFill
        style={{
          paddingTop: LOCKED_BOARD_TOP_PADDING,
          paddingBottom: formats.short.safeZonePx.bottom + 190,
          paddingLeft: 100,
          paddingRight: 100,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <div style={CONTENT_COLUMN_STYLE}>
          <WhiteboardFrame
            title="WHITEBOARD"
            percent={percent}
            isFull={percent >= 98}
            overflowVisible
            height={WHITEBOARD_INNER_HEIGHT}
          >
            {/* Rules block gets visually buried/dimmed */}
            <WhiteboardBlock
              label="Rules"
              icon="pin"
              variant="rules"
              height={78}
              opacity={rulesOpacity}
            />

            {/* Files block */}
            <WhiteboardBlock
              label="Files"
              icon="file"
              variant="files"
              height={88}
            />

            {/* Slot 3: New Chat pushes Older Messages off the right rim (zero empty gap) */}
            <div style={{ position: "relative", height: 92, width: "100%" }}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: crowdEnter,
                  transform: `translateX(${interpolate(crowdEnter, [0, 1], [-120, 0])}px)`,
                }}
              >
                <WhiteboardBlock
                  label="New Chat"
                  icon="warning"
                  variant="noise"
                  height={92}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                }}
              >
                <WhiteboardBlock
                  label="Older Messages"
                  icon="chat"
                  variant="chat"
                  height={92}
                  opacity={fallOpacity}
                  transform={`translate(${fallX}px, ${fallY}px) rotate(${fallRot}deg)`}
                />
              </div>
            </div>

            {/* Slot 4: Extra Chat noise keeps board 100% jammed edge-to-edge */}
            <WhiteboardBlock
              label="More Chat"
              icon="warning"
              variant="noise"
              height={96}
              opacity={interpolate(crowdEnter, [0, 0.4], [0.4, 1], {
                extrapolateRight: "clamp",
              })}
            />
          </WhiteboardFrame>
        </div>

        {/* Visual consequence below: hidden during crowding/fall-off, then tethered on "That's when it breaks what already worked." */}
        {showConsequence && (
          <div
            style={{
              ...CONTENT_COLUMN_STYLE,
              marginTop: 26,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              opacity: interpolate(consequenceEnter, [0, 0.4], [0, 1], {
                extrapolateRight: "clamp",
              }),
            }}
          >
            <svg width={32} height={64} viewBox="0 0 32 64" shapeRendering="crispEdges">
              <rect x="14" y="0" width="4" height={stemHeight} fill={connectorColor} />
              <polygon
                points="6,44 16,64 26,44"
                fill={connectorColor}
                opacity={interpolate(consequenceEnter, [0.35, 0.8], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })}
              />
            </svg>
            <div
              style={{
                transform: `translateY(${interpolate(consequenceEnter, [0, 1], [-12, 0])}px) scale(${interpolate(consequenceEnter, [0, 1], [0.95, 1])})`,
              }}
            >
              <PixelAppWindow
                width={540}
                height={222}
                brokenProgress={breakPop}
                theme="light"
                title="YOUR APP"
              />
            </div>
          </div>
        )}
      </AbsoluteFill>
    </BrandCanvas>
  );
};

const Scene5CleanWhiteboard: React.FC<{
  freshFrame: number;
  summaryFrame: number;
  cleanFrame: number;
}> = ({ freshFrame, summaryFrame, cleanFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clutterOpacity = interpolate(
    frame,
    [freshFrame, freshFrame + 16],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const wiperProgress = interpolate(
    frame,
    [freshFrame, freshFrame + 22],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const summaryEnter = spring({
    frame: Math.max(0, frame - summaryFrame),
    fps,
    config: motion.springs.snappy,
  });

  const pillEnter = spring({
    frame: Math.max(0, frame - cleanFrame),
    fps,
    config: motion.springs.pop,
  });

  const emptyPercent = interpolate(
    frame,
    [freshFrame, freshFrame + 18],
    [100, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const summaryBump = interpolate(
    frame,
    [summaryFrame, summaryFrame + 14],
    [0, 15],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const percent = emptyPercent + summaryBump;

  return (
    <BrandCanvas theme="light" showDotGrid showPixelCorners cornerSize={26} animatedCorners>
      <AbsoluteFill
        style={{
          paddingTop: LOCKED_BOARD_TOP_PADDING,
          paddingBottom: formats.short.safeZonePx.bottom + 190,
          paddingLeft: 100,
          paddingRight: 100,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          alignItems: "center",
        }}
      >
        <div style={CONTENT_COLUMN_STYLE}>
          <WhiteboardFrame
            title={frame >= freshFrame ? "FRESH CHAT" : "WHITEBOARD"}
            percent={percent}
            wiperProgress={wiperProgress}
            height={WHITEBOARD_INNER_HEIGHT}
          >
            {/* Cluttered blocks swept away on "fresh" */}
            {clutterOpacity > 0.02 && (
              <div
                style={{
                  position: "absolute",
                  inset: 20,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  opacity: clutterOpacity,
                  transform: `scale(${interpolate(clutterOpacity, [0, 1], [0.88, 1])})`,
                  pointerEvents: "none",
                }}
              >
                <WhiteboardBlock label="Rules" icon="pin" variant="rules" height={78} opacity={0.35} />
                <WhiteboardBlock label="Files" icon="file" variant="files" height={88} />
                <WhiteboardBlock label="New Chat" icon="warning" variant="noise" height={92} />
                <WhiteboardBlock label="More Chat" icon="warning" variant="noise" height={96} />
              </div>
            )}

            {/* Single crisp Short Summary card drops in on "summary", leaving ~85% open space */}
            {frame >= summaryFrame - 2 && (
              <div
                style={{
                  opacity: summaryEnter,
                  transform: `translateY(${interpolate(summaryEnter, [0, 1], [-18, 0])}px) scale(${interpolate(summaryEnter, [0, 1], [0.94, 1])})`,
                }}
              >
                <WhiteboardBlock
                  label="Short Summary"
                  icon="summary"
                  variant="summary"
                  height={104}
                />
              </div>
            )}
          </WhiteboardFrame>
        </div>

        <div
          style={{
            ...CONTENT_COLUMN_STYLE,
            marginTop: 150,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              backgroundColor: palette.primaryInk,
              color: palette.creamCanvas,
              border: `4px solid ${palette.sparkCyan}`,
              borderRadius: grid.borderRadius.card,
              padding: "14px 30px",
              fontFamily: FONTS.sans,
              fontSize: 32,
              fontWeight: 700,
              lineHeight: 1.25,
              opacity: interpolate(pillEnter, [0, 0.45], [0, 1], {
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(pillEnter, [0, 1], [14, 0])}px) scale(${interpolate(pillEnter, [0, 1], [0.94, 1])})`,
              boxShadow: `0 6px 0 ${palette.electricIndigo}`,
            }}
          >
            Clean Whiteboard = Focused AI
          </div>

          <PixelChus
            pose="aha-idea"
            size={220}
            framed
            enterFrame={Math.max(12, summaryFrame)}
          />
        </div>
      </AbsoluteFill>
    </BrandCanvas>
  );
};

export const Short2026001ContextWindows: React.FC<Short2026001Props> = ({
  showSafeZone,
  voiceSrc,
  musicSrc,
  sfxEnabled,
  words,
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const activeWords = splitEmDashWords(
    words && words.length > 0 ? words : FALLBACK_WORDS,
  );

  // Beat boundaries aligned right before each sentence starts
  const s2Sec = findWordStartSec(activeWords, "ai", 7.8, 8.7) - 0.15;
  const s3Sec = findWordStartSec(activeWords, "your", s2Sec + 4.0, 18.65) - 0.15;
  const s4Sec = findWordStartSec(activeWords, "once", s3Sec + 3.0, 24.07) - 0.15;
  const s5Sec = findWordStartSec(activeWords, "start", s4Sec + 5.0, 32.4) - 0.15;

  const f2 = secToFrame(s2Sec, fps);
  const f3 = secToFrame(s3Sec, fps);
  const f4 = secToFrame(s4Sec, fps);
  const f5 = Math.max(f4 + 30, secToFrame(s5Sec, fps));

  // Scene 1 sub-cues
  const s1BreaksFrame = Math.max(18, secToFrame(findWordStartSec(activeWords, "breaks", 1.5, 3.48), fps));
  const s1WhiteboardFrame = Math.max(s1BreaksFrame + 15, secToFrame(findWordStartSec(activeWords, "whiteboard", 5.0, 6.87), fps));
  const s1FullFrame = Math.max(s1WhiteboardFrame + 15, secToFrame(findWordStartSec(activeWords, "full", 6.5, 7.86), fps));

  // Scene 2 sub-cues
  const crossFrame = Math.max(12, secToFrame(findWordStartSec(activeWords, "permanent", s2Sec, s2Sec + 1.2) - s2Sec, fps));
  const everythingFrame = Math.max(crossFrame + 22, secToFrame(findWordStartSec(activeWords, "everything", s2Sec, s2Sec + 2.7) - s2Sec, fps));
  const limitedFrame = Math.max(everythingFrame + 20, secToFrame(findWordStartSec(activeWords, "limited", s2Sec, s2Sec + 6.2) - s2Sec, fps));
  const contextFrame = Math.max(limitedFrame + 15, secToFrame(findWordStartSec(activeWords, "context", s2Sec, s2Sec + 8.2) - s2Sec, fps));

  // Scene 3 sub-cues
  const rulesFrame = Math.max(6, secToFrame(findWordStartSec(activeWords, "rules", s3Sec, s3Sec + 0.4) - s3Sec, fps));
  const filesFrame = Math.max(rulesFrame + 12, secToFrame(findWordStartSec(activeWords, "files", s3Sec, s3Sec + 1.1) - s3Sec, fps));
  const chatFrame = Math.max(filesFrame + 12, secToFrame(findWordStartSec(activeWords, "message", s3Sec, s3Sec + 2.3) - s3Sec, fps));

  // Scene 4 sub-cues
  const crowdedFrame = Math.max(8, secToFrame(findWordStartSec(activeWords, "crowded", s4Sec, s4Sec + 0.8) - s4Sec, fps));
  const buriedFrame = Math.max(crowdedFrame + 15, secToFrame(findWordStartSec(activeWords, "buried", s4Sec, s4Sec + 2.3) - s4Sec, fps));
  const fallFrame = Math.max(buriedFrame + 15, secToFrame(findWordStartSec(activeWords, "fall", s4Sec, s4Sec + 4.3) - s4Sec, fps));
  const breakFrame = Math.max(fallFrame + 18, secToFrame(findWordStartSec(activeWords, "breaks", s4Sec, s4Sec + 6.7) - s4Sec, fps));
  const thatsFrame = Math.max(
    fallFrame + 24,
    Math.min(
      breakFrame - 16,
      secToFrame(
        findWordStartSec(activeWords, "thats", s4Sec + 4.5, s4Sec + 5.85) - s4Sec,
        fps,
      ),
    ),
  );

  // Scene 5 sub-cues (Option A: fresh -> summary -> clean)
  const freshFrame = Math.max(12, secToFrame(findWordStartSec(activeWords, "fresh", s5Sec, s5Sec + 0.7) - s5Sec, fps));
  const summaryFrame = Math.max(freshFrame + 32, secToFrame(findWordStartSec(activeWords, "summary", s5Sec, s5Sec + 4.0) - s5Sec, fps));
  const cleanFrame = Math.max(summaryFrame + 20, secToFrame(findWordStartSec(activeWords, "clean", s5Sec, s5Sec + 6.0) - s5Sec, fps));

  const sfxCues: SfxCue[] = [
    { frame: 0, type: "ding", volume: 0.18 },
    { frame: f2, type: "whoosh", volume: 0.16 },
    { frame: f3, type: "switch", volume: 0.16 },
    { frame: f4, type: "whip", volume: 0.2 },
    { frame: f5, type: "whoosh", volume: 0.18 },
  ];

  return (
    <AbsoluteFill>
      <AudioTrack
        voiceSrc={voiceSrc}
        musicSrc={musicSrc}
        sfxCues={sfxCues}
        sfxEnabled={sfxEnabled}
      />

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={f2 + TRANSITION_FRAMES}>
          <Scene1Hook
            breaksFrame={s1BreaksFrame}
            whiteboardFrame={s1WhiteboardFrame}
            fullFrame={s1FullFrame}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={f3 - f2 + TRANSITION_FRAMES}>
          <Scene2WhiteboardModel
            crossFrame={crossFrame}
            everythingFrame={everythingFrame}
            limitedFrame={limitedFrame}
            contextFrame={contextFrame}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={f4 - f3 + TRANSITION_FRAMES}>
          <Scene3FillingWhiteboard
            rulesFrame={rulesFrame}
            filesFrame={filesFrame}
            chatFrame={chatFrame}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={f5 - f4 + TRANSITION_FRAMES}>
          <Scene4CrowdingFalloff
            crowdedFrame={crowdedFrame}
            buriedFrame={buriedFrame}
            fallFrame={fallFrame}
            thatsFrame={thatsFrame}
            breakFrame={breakFrame}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
        />

        <TransitionSeries.Sequence durationInFrames={Math.max(30, durationInFrames - f5)}>
          <Scene5CleanWhiteboard
            freshFrame={freshFrame}
            summaryFrame={summaryFrame}
            cleanFrame={cleanFrame}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <CaptionTrack
        words={activeWords}
        highlightWords={[
          "focused",
          "breaks",
          "forgetting",
          "whiteboard",
          "full",
          "permanent",
          "memory",
          "limited",
          "space",
          "context",
          "window",
          "rules",
          "files",
          "message",
          "chat",
          "crowded",
          "buried",
          "older",
          "edge",
          "task",
          "summary",
          "fresh",
          "clean",
        ]}
        bottomOffsetPx={formats.short.safeZonePx.bottom + 16}
      />

      <SafeZoneOverlay format="short" visible={showSafeZone} />
    </AbsoluteFill>
  );
};
