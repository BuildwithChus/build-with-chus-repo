# Studio Remotion Architecture (Phase 2 Blueprint)

## 1. Planned `studio/` Directory Tree

```text
studio/
├── package.json
├── tsconfig.json
├── remotion.config.ts
├── README.md
├── ARCHITECTURE.md
└── src/
    ├── index.ts
    ├── Root.tsx                       # Registers Shorts, Long-form scenes, Thumbnails, X cards
    ├── tokens.ts                      # Imports ../../brand/tokens.json directly (zero hex duplication)
    ├── components/
    │   ├── BrandCanvas.tsx            # #FFFDF5 cream or #1E1B3A dark ink canvas + optional pixel dot grid
    │   ├── PixelCorners.tsx           # Stepped #6D5DF6 corner blocks + #22D3EE spark pixel
    │   ├── CodeWindow.tsx             # #333750 code window with line highlighting & typing reveal
    │   ├── DiagramNode.tsx            # Flowchart boxes, arrows, and active cyan (#22D3EE) pulses
    │   ├── PixelChus.tsx              # Renders curated poses from ../../brand/assets/poses/
    │   ├── CaptionTrack.tsx           # Word-level highlighted captions synced to timestamps.json
    │   └── SafeZoneOverlay.tsx        # Dev-only YouTube Shorts safe-zone guide toggle
    ├── lib/
    │   ├── timestamps.ts              # Normalizes Whisper & ElevenLabs alignment JSON -> frame cues
    │   └── storyboard.ts              # Typed loader for content/.../storyboard.json
    └── compositions/
        ├── shorts/                    # 1080x1920 end-to-end compositions
        ├── long-form/                 # 1920x1080 modular explainer clips & transparent overlays
        ├── thumbnails/                # 1280x720 <Still> compositions
        └── x-cards/                   # 1600x900 <Still> diagram cards
```

---

## 2. Audio-to-Timeline Synchronization

Both voice modes feed a unified `WordTimestamp[]` shape (`{ word: string, startSec: number, endSec: number }`):

1. **Real Voice (Long-form & optional Shorts)**:
   - Record `.wav`/`.mp3` into gitignored `content/<type>/<id>/audio/`.
   - Run local Whisper / whisper.cpp with `--output-json` (word-level timestamps) to generate `audio/timestamps.json`.
2. **AI / Cloned Voice (Fast Shorts)**:
   - Generate voiceover + character/word alignment JSON via API (API key stored strictly in gitignored `.env`).
   - Normalize alignment output into `audio/timestamps.json`.
3. **Remotion Binding**:
   - `CaptionTrack` highlights the active spoken word in `#22D3EE` or `#6D5DF6` using exact frame math (`Math.round(startSec * fps)`).
   - `storyboard.json` scenes snap transitions and diagram reveals to spoken anchor words.

---

## 3. Planned Render Workflows (Phase 2)

- **Short Full MP4 (`1080×1920`, H.264)**:
  `npx remotion render src/index.ts <CompositionId> ../content/shorts/<id>/renders/final.mp4`
- **Long-form Explainer Scene (`1920×1080`, H.264)**:
  `npx remotion render src/index.ts <SceneId> ../content/long-form/<id>/renders/<scene>.mp4`
- **Long-form Transparent Overlay (Alpha Channel)**:
  `npx remotion render src/index.ts <OverlayId> ../content/long-form/<id>/renders/<overlay>.mov --codec=prores --prores-profile=4444 --pixel-format=yuva444p10le`
- **Thumbnail Still (`1280×720`, PNG)**:
  `npx remotion still src/index.ts <ThumbId> ../content/<type>/<id>/renders/thumbnail.png`
