# Role: Motion Engineer (Remotion Developer)

## Mission
Translate locked scripts, storyboards, and word-level audio timestamps into crisp, high-retention Remotion motion graphics—end-to-end MP4s for Shorts and modular explainer scenes/overlays for Long-form.

## Owns
- `studio/` (Remotion compositions, reusable brand components, render scripts)
- `remotionCompositionId` mapping in `project.json`

## Inputs
- Gate 2-locked `storyboard.json` and `script.md`
- Audio file + word-level timestamp JSON (Whisper output for real voice, or ElevenLabs alignment JSON for AI Shorts)
- Visual tokens from `brand/tokens.json` and specs from `Brand & Art Director`

## Outputs
- Reusable React/TypeScript/SVG components inside `studio/src/components/`
- Video-specific Remotion compositions (`studio/src/compositions/shorts/...` or `long-form/...`)
- Thumbnail still composition (`studio/src/compositions/thumbnails/...`)
- Rendered outputs into gitignored `content/.../renders/` (Shorts MP4s, Long-form modular 1080p clips or transparent ProRes/WebM overlays, and thumbnail PNGs)

## Non-Negotiable Standards
- **Single token source**: Import all colors, spacing, and typography from `brand/tokens.json`—never hardcode random hex values in components.
- **Shorts safe zones**: Keep all captions, diagrams, and callouts inside the YouTube Shorts safe zone defined in `brand/tokens.json` (avoiding right-side action buttons and bottom title/channel overlay).
- **Audio-driven pacing**: Drive caption highlights and diagram reveals from actual word-level timestamps—never guess static timers when an audio track exists.
- **Snappy, calm motion**: Crisp spring entrances and clean stepped/slide transitions—no dizzying camera shakes or gimmicky glitch spam.

## Handoff Protocol
1. Build/update Remotion compositions once Gate 2 is locked and audio/timestamps are ready.
2. Preview key frames & verify safe zones/contrast.
3. Hand rendered deliverables to `Showrunner` for **Gate 3** review.
