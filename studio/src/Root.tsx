import React from "react";
import { Composition, Folder, Still, staticFile } from "remotion";
import { formats } from "./tokens.ts";
import { calculateTimedDuration } from "./lib/metadata.ts";
import type { AudioTimestampFile } from "./lib/timestamps.ts";
import {
  SampleShort,
  sampleShortSchema,
} from "./compositions/shorts/SampleShort.tsx";
import {
  Short2026001ContextWindows,
  short2026001Schema,
} from "./compositions/shorts/Short2026001ContextWindows.tsx";
import {
  SampleLongExplainer,
  sampleLongExplainerSchema,
} from "./compositions/long-form/SampleLongExplainer.tsx";
import {
  SampleLowerThirdOverlay,
  sampleLowerThirdSchema,
} from "./compositions/long-form/SampleLowerThirdOverlay.tsx";
import {
  SampleThumbnail,
  sampleThumbnailSchema,
} from "./compositions/thumbnails/SampleThumbnail.tsx";
import {
  Thumbnail2026001ContextWindows,
  thumbnail2026001Schema,
} from "./compositions/thumbnails/Thumbnail2026001ContextWindows.tsx";
import {
  SampleXCard,
  sampleXCardSchema,
} from "./compositions/x-cards/SampleXCard.tsx";
import {
  XCard2026001ContextWindows,
  xCard2026001Schema,
} from "./compositions/x-cards/XCard2026001ContextWindows.tsx";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Shorts">
        <Composition
          id="SampleShort"
          component={SampleShort}
          durationInFrames={180}
          fps={formats.short.fps}
          width={formats.short.width}
          height={formats.short.height}
          schema={sampleShortSchema}
          calculateMetadata={({ props }) => ({
            durationInFrames: calculateTimedDuration({
              durationSec: props.durationSec,
              fallbackFrames: 180,
              fps: formats.short.fps,
            }),
          })}
          defaultProps={{
            hookTitle: "Git Isn't Magic.\nIt's Snapshots.",
            seriesBadge: "60s Fundamentals",
            showSafeZone: false,
            sfxEnabled: false,
          }}
        />
        <Composition
          id="Short2026001ContextWindows"
          component={Short2026001ContextWindows}
          durationInFrames={1126}
          fps={formats.short.fps}
          width={formats.short.width}
          height={formats.short.height}
          schema={short2026001Schema}
          calculateMetadata={async ({ props }) => {
            try {
              const res = await fetch(
                staticFile("local-audio/2026-001/timestamps.json"),
              );
              if (res.ok) {
                const data = (await res.json()) as AudioTimestampFile;
                return {
                  durationInFrames: calculateTimedDuration({
                    durationSec: data.durationSec,
                    words: data.words,
                    fallbackFrames: 1126,
                    fps: formats.short.fps,
                    padSec: 0.65,
                  }),
                  props: {
                    ...props,
                    voiceSrc:
                      props.voiceSrc ??
                      `local-audio/2026-001/${data.audioFile ?? "voice-normalized.wav"}`,
                    durationSec: data.durationSec,
                    words: data.words,
                  },
                };
              }
            } catch {
              // CI / fresh clone without gitignored local-audio/ uses static fallback
            }
            return {
              durationInFrames: calculateTimedDuration({
                durationSec: props.durationSec,
                words: props.words,
                fallbackFrames: 1126,
                fps: formats.short.fps,
                padSec: 0.65,
              }),
            };
          }}
          defaultProps={{
            showSafeZone: false,
            sfxEnabled: true,
          }}
        />
      </Folder>

      <Folder name="Long-Form">
        <Composition
          id="SampleLongExplainer"
          component={SampleLongExplainer}
          durationInFrames={150}
          fps={formats.longForm.fps}
          width={formats.longForm.width}
          height={formats.longForm.height}
          schema={sampleLongExplainerSchema}
          defaultProps={{
            chapterLabel: "02 // How Coding Agents Work",
            headline: "The Agent Verification Loop",
            showSafeZone: false,
          }}
        />
        <Composition
          id="SampleLowerThirdOverlay"
          component={SampleLowerThirdOverlay}
          durationInFrames={120}
          fps={formats.longForm.fps}
          width={formats.longForm.width}
          height={formats.longForm.height}
          schema={sampleLowerThirdSchema}
          defaultProps={{
            eyebrow: "Mental Model",
            title: "Context Window != Memory",
            subtitle: "Everything the model sees must fit inside this prompt budget",
          }}
        />
      </Folder>

      <Folder name="Thumbnails">
        <Still
          id="SampleThumbnail"
          component={SampleThumbnail}
          width={formats.thumbnail.width}
          height={formats.thumbnail.height}
          schema={sampleThumbnailSchema}
          defaultProps={{
            theme: "light",
            eyebrow: "AI CODING AGENTS",
            headlineLine1: "How Agents",
            headlineLine2: "Actually",
            accentWord: "Edit",
            leftNodeLabel: "Read Context",
            rightNodeLabel: "Verify Diff",
            showChus: true,
            showSafeZone: false,
          }}
        />
        <Still
          id="Thumbnail2026001ContextWindows"
          component={Thumbnail2026001ContextWindows}
          width={formats.shortThumbnail.width}
          height={formats.shortThumbnail.height}
          schema={thumbnail2026001Schema}
          defaultProps={{
            eyebrow: "AI CODING AGENTS",
            headlineTop: "CONTEXT",
            accentWord: "MEMORY",
            boardBadge: "100%\nFULL",
            showSafeZone: false,
          }}
        />
      </Folder>

      <Folder name="X-Cards">
        <Still
          id="SampleXCard"
          component={SampleXCard}
          width={formats.xCard.width}
          height={formats.xCard.height}
          schema={sampleXCardSchema}
          defaultProps={{
            kicker: "MENTAL MODEL",
            title: "Git Isn't Magic. It's 3 Simple Pieces.",
            steps: [
              { label: "Working Tree", sublabel: "Your current local edits" },
              { label: "Commit", sublabel: "Immutable project snapshot" },
              { label: "Branch", sublabel: "Movable pointer to a commit" },
            ],
            takeaway:
              "Before letting an AI coding agent refactor files, take a snapshot commit so rollback takes 1 command.",
          }}
        />
        <Still
          id="XCard2026001ContextWindows"
          component={XCard2026001ContextWindows}
          width={formats.xCard.width}
          height={formats.xCard.height}
          schema={xCard2026001Schema}
          defaultProps={{
            kicker: "AI AGENTS · MENTAL MODEL",
            title: "Your AI Agent Doesn't Have Memory—It Has a Whiteboard",
            steps: [
              {
                label: "1. Fixed Whiteboard",
                sublabel: "Rules, files & every chat message share one limited space",
              },
              {
                label: "2. Crowding & Fall-Off",
                sublabel: "Rules get buried; older messages fall off the edge",
              },
              {
                label: "3. Fresh Chat + Summary",
                sublabel: "Start a fresh chat per task and bring only a short summary",
              },
            ],
            takeaway:
              "Keep the whiteboard clean, and your AI stays focused.",
          }}
        />
      </Folder>
    </>
  );
};
