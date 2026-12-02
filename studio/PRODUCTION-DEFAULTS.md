# Studio Production Defaults (macOS)

Canonical recording, NLE, and audio defaults for **Build with Chus**.

## 1. Long-Form Capture & NLE (`16:9`, 1920×1080 @ 30fps)

- **Screen Recording**: **Screen Studio** or **OBS**
  - Canvas/output: `1920×1080` (or `3840×2160` downscaled cleanly to 1080p) at `30fps`.
  - Code & terminal legibility: `18–22px` font size, clean desktop, notifications silenced.
- **NLE**: **DaVinci Resolve** (`1920×1080`, `30fps` timeline)
  - **Standalone explainer scenes**: Render H.264 `.mp4` on `#FFFDF5` warm cream (`SampleLongExplainer` pattern).
  - **Transparent overlays / lower thirds**: Render **ProRes 4444 `.mov`** with alpha (`--codec=prores --prores-profile=4444 --pixel-format=yuva444p10le`, `SampleLowerThirdOverlay` pattern) for direct DaVinci Resolve timeline drop-in.

## 2. YouTube Shorts (`9:16`, 1080×1920 @ 30fps)

- Rendered end-to-end to H.264 `.mp4` in Remotion.
- Audio wired through `<AudioTrack>` (normalized voiceover + optional ducked music bed + subtle UI SFX cues).
- Duration driven dynamically from real audio / `timestamps.json` via `calculateTimedDuration` in `Root.tsx`.
- Keep YouTube Shorts safe zones clear (`top: 180px`, `bottom: 360px`, `left: 72px`, `right: 150px` per `brand/tokens.json`).

## 3. Audio Mastering & Word Timestamps

- **Loudness target**: `-14 LUFS` integrated, `-1.5 dBTP` true peak, `48kHz` stereo WAV (`-14 LUFS` MP3 for ElevenLabs).
- **Real voice (default)**: Record raw take to gitignored `content/<format>/<id>/audio/voice-raw.wav` and run `npm run audio:transcribe` inside `studio/` (uses local `whisper-cli` + `~/.cache/whisper/ggml-base.en.bin`).
- **Optional AI/cloned voice**: Populate `studio/.env` from `studio/.env.example` and run `npm run audio:tts` inside `studio/` to generate audio + `audio/timestamps.json` via ElevenLabs.
- **YouTube Subtitles (`.srt`)**: Both `audio:transcribe` and `audio:tts` auto-emit `audio/captions.srt`; export or regenerate `renders/captions.srt` anytime via `npm run audio:srt -- <timestamps.json> <captions.srt>` for clean YouTube CC upload (search indexing, accessibility, and auto-translate).
