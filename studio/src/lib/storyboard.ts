import { z } from "zod";

export const storyboardLayoutSchema = z.enum([
  "title-card",
  "diagram",
  "code-walkthrough",
  "screen-demo",
  "talking-head-pip",
  "pixel-chus-callout",
]);

export const storyboardSceneSchema = z.object({
  sceneId: z.string(),
  beatRef: z.string(),
  startSec: z.number().nonnegative(),
  durationSec: z.number().positive(),
  layout: storyboardLayoutSchema,
  narration: z.string(),
  visualElements: z.array(z.string()),
  chusePose: z.string().default("none"),
  audioCue: z.string().default("none"),
  captionHighlightWords: z.array(z.string()).default([]),
});

export const storyboardSchema = z.object({
  projectId: z.string(),
  format: z.enum(["short", "long-form"]),
  fps: z.number().int().positive().default(30),
  theme: z.enum(["light", "dark"]).default("light"),
  scenes: z.array(storyboardSceneSchema).min(1),
});

export type StoryboardScene = z.infer<typeof storyboardSceneSchema>;
export type Storyboard = z.infer<typeof storyboardSchema>;

export function getActiveScene(
  scenes: StoryboardScene[],
  frame: number,
  fps: number,
): StoryboardScene | null {
  const timeSec = frame / fps;
  for (const scene of scenes) {
    if (timeSec >= scene.startSec && timeSec < scene.startSec + scene.durationSec) {
      return scene;
    }
  }
  return null;
}

export function getTotalDurationInFrames(
  scenes: StoryboardScene[],
  fps: number,
): number {
  if (scenes.length === 0) return 0;
  const maxEndSec = Math.max(
    ...scenes.map((scene) => scene.startSec + scene.durationSec),
  );
  return Math.round(maxEndSec * fps);
}
