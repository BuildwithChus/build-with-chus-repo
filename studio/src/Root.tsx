import React from "react";
import { Composition, Folder, Still } from "remotion";
import { formats } from "./tokens.ts";
import {
  SampleShort,
  sampleShortSchema,
} from "./compositions/shorts/SampleShort.tsx";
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
  SampleXCard,
  sampleXCardSchema,
} from "./compositions/x-cards/SampleXCard.tsx";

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
          defaultProps={{
            hookTitle: "Git Isn't Magic.\nIt's Snapshots.",
            seriesBadge: "60s Fundamentals",
            showSafeZone: false,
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
      </Folder>
    </>
  );
};
