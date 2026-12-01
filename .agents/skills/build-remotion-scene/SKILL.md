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
   - Read `brand/tokens.json` and `studio/ARCHITECTURE.md`.
   - Note: During Phase 1 (before `studio/` npm initialization), produce the exact Remotion composition spec and scene timing map; once Phase 2 initializes `studio/`, implement and render the TypeScript/React composition directly.
2. **Load Audio & Word Timestamps**:
   - Locate the gitignored audio take (`audio/`) and its word-level timestamp JSON (Whisper output for real voice, or ElevenLabs alignment JSON for AI Shorts).
   - Map `storyboard.json` scene `startSec`/`durationSec` and `captionHighlightWords` to exact frame ranges (`fps = 30` or `60` per `tokens.json`).
3. **Assemble Branded Components**:
   - Reuse `BrandCanvas`, `PixelCorners`, `CodeWindow`, `DiagramNode`, `PixelChus`, and `CaptionTrack` importing tokens from `brand/tokens.json`.
   - **Shorts (`1080×1920`)**: Enforce YouTube Shorts safe zones (`top: 180px`, `bottom: 340px`, `right: 140px` clear of interactive elements) and burned-in captions.
   - **Long-form (`1920×1080`)**: Export self-contained explainer scenes on `#FFFDF5` OR transparent ProRes/WebM overlays for NLE timeline drop-in.
4. **Update Project & Verify**:
   - Record `remotionCompositionId` in `project.json` and set `stage` to `"packaging"`.
   - Verify no hardcoded off-brand colors, clipped captions, or safe-zone collisions on key frames.
