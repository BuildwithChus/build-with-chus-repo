---
name: build-remotion-scene
description: >-
  Maps a Gate 2-locked storyboard.json and word-level audio timestamp JSON into Remotion
  compositions in studio/ for end-to-end Shorts MP4s or modular Long-form scenes and
  transparent overlays. Use during production after Gate 2 approval.
---

# Build Remotion Scene

Executes **Motion Engineer** (`.agents/roles/motion-engineer.md`) inside `studio/`.

## Precondition Check

- Confirm `gates.gate2_script.approved === true` in `project.json` and `critic-review.md` shows `Verdict: PASS`.

## Steps

1. **Check Studio Architecture & Tokens**:
   - Read `brand/tokens.json`, `studio/ARCHITECTURE.md`, `studio/PRODUCTION-DEFAULTS.md`, and `.agents/skills/remotion-best-practices/SKILL.md` (if installed).
   - Implement and render the TypeScript/React composition directly in `studio/src/compositions/` and register it in `studio/src/Root.tsx` using `calculateTimedDuration`.
2. **Load Audio & Word Timestamps**:
   - Locate the gitignored audio take (`audio/`) and its `timestamps.json` generated via `generate-voice-and-timestamps`.
   - Map `storyboard.json` scene `startSec`/`durationSec` and `captionHighlightWords` to exact frame ranges (`fps = 30` per `tokens.json`).
   - Wire `<AudioTrack>` (normalized voiceover + optional ducked music bed + subtle `@remotion/sfx` cues) and `@remotion/transitions` (`TransitionSeries`) where scenes transition.
3. **Assemble Branded Components**:
   - Reuse `BrandCanvas`, `PixelCorners`, `CodeWindow`, `DiagramNode`, `PixelChus`, `AudioTrack`, and `CaptionTrack` importing tokens from `brand/tokens.json`.
   - **Shorts (`1080×1920`)**: Enforce YouTube Shorts safe zones (`top: 180px`, `bottom: 360px`, `right: 150px` clear of interactive elements) and burned-in captions.
   - **Long-form (`1920×1080`)**: Export self-contained explainer scenes on `#FFFDF5` OR transparent ProRes 4444 `.mov` overlays (`--codec=prores --prores-profile=4444 --pixel-format=yuva444p10le`) for DaVinci Resolve timeline drop-in.
4. **Update Project & Verify**:
   - Record `remotionCompositionId` in `project.json` and set `stage` to `"packaging"`.
   - Verify no hardcoded off-brand colors, clipped captions, or safe-zone collisions on key frames.
