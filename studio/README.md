# Studio — Remotion Video & Thumbnail Engine

This directory houses the **Remotion v4 (React / TypeScript)** studio wired directly to [`../brand/tokens.json`](../brand/tokens.json) and [`../brand/assets/`](../brand/assets/).

## Capabilities

1. **YouTube Shorts (`1080×1920`)**: End-to-end Code-to-MP4 rendering with word-timestamp-synced captions (`CaptionTrack`), diagrams (`DiagramNode`), code windows (`CodeWindow`), and pixel-art Chus callouts (`PixelChus`).
2. **Long-Form Assets (`1920×1080`)**: Modular explainer scenes on `#FFFDF5` warm cream (`SampleLongExplainer`) and transparent ProRes 4444 overlays (`SampleLowerThirdOverlay`) for NLE timeline drop-in.
3. **Programmatic Brand Stills**: `1280×720` YouTube thumbnails (`SampleThumbnail`) and `1600×900` X visual cards (`SampleXCard`).

## Commands

Run inside `studio/`:

```bash
npm install                    # Install dependencies
npm run studio                 # Open Remotion Studio preview in browser
npm run typecheck              # Type-check all compositions and utils
npm run test:lib               # Run unit tests for timestamps & storyboard utils
npm run audio:transcribe -- <audio> <outDir>  # Local whisper-cli + -14 LUFS normalize
npm run audio:tts -- <script> <outDir>        # ElevenLabs TTS + word alignment
npm run audio:srt -- <timestamps> <out.srt>   # Export clean English .srt for YouTube CC
npm run render:sample-thumb    # Render sample 1280x720 thumbnail to out/
npm run render:sample-xcard    # Render sample 1600x900 X card to out/
npm run render:sample-short    # Render sample 1080x1920 Short MP4 to out/
npm run render:sample-overlay  # Render sample transparent ProRes 4444 lower-third
```

See [`ARCHITECTURE.md`](./ARCHITECTURE.md) for the full component and audio-sync design, and [`PRODUCTION-DEFAULTS.md`](./PRODUCTION-DEFAULTS.md) for macOS recording, DaVinci Resolve, and audio loudness defaults.
