---
name: generate-voice-and-timestamps
description: >-
  Generates normalized voiceover audio (-14 LUFS) and word-level timestamps.json
  for a Gate 2-approved Short or Long-form project using local whisper-cli (real voice)
  or optional ElevenLabs TTS-with-timestamps. Use during the audio stage after Gate 2.
---

# Generate Voice and Word Timestamps

Executes the `audio` stage right after **Director Gate 2** approval (`gates.gate2_script.approved === true`) and before **Motion Engineer** (`build-remotion-scene`) implements the Remotion timeline.

## Preconditions

- `project.json` has `gates.gate2_script.approved === true` and `critic-review.md` ends with `Verdict: PASS`.
- Output directory is the project's gitignored `audio/` folder: `content/<format>/<YYYY-NNN-slug>/audio/`.

## Mode A — Real Voice + Local `whisper-cli` (Default for Long-form & Real-Voice Shorts)

1. Confirm Chus's raw recording exists in `content/<format>/<YYYY-NNN-slug>/audio/` (e.g., `voice-raw.wav`, `.mp3`, or `.m4a`).
2. Run inside `studio/`:
   ```bash
   npm run audio:transcribe -- ../content/<format>/<YYYY-NNN-slug>/audio/voice-raw.wav ../content/<format>/<YYYY-NNN-slug>/audio
   ```
   - Uses `~/.cache/whisper/ggml-base.en.bin` by default (override via `--model` or `WHISPER_MODEL_PATH`).
   - Normalizes voiceover to `-14 LUFS` / `-1.5 dBTP` at `48kHz` (`voice-normalized.wav`).
   - Emits `audio/timestamps.json` (`{ durationSec, source: "whisper-cli", words }`) and `audio/captions.srt`.

## Mode B — Optional Fast Shorts via ElevenLabs TTS

1. Confirm `studio/.env` exists (copied from `studio/.env.example`) with `ELEVENLABS_API_KEY` and `ELEVENLABS_VOICE_ID`. Never print or commit keys.
2. Run inside `studio/`:
   ```bash
   npm run audio:tts -- ../content/shorts/<YYYY-NNN-slug>/script.md ../content/shorts/<YYYY-NNN-slug>/audio
   ```
   - Strips markdown headers/stage cues, calls ElevenLabs `with-timestamps`, normalizes to `-14 LUFS` (`voice-normalized.mp3`), and writes `audio/timestamps.json` (`{ durationSec, source: "elevenlabs", words }`) plus `audio/captions.srt`.

## Pre-Handoff Verification

1. Spot-check `audio/timestamps.json` for domain terms (`Git`, `Chus`, `API`, `LLM`, `context window`) and fix obvious homophone typos in `timestamps.json` without shifting `startSec`/`endSec`.
2. Export final English YouTube subtitles to `renders/captions.srt` (especially after any homophone edits in `timestamps.json`):
   ```bash
   npm run audio:srt -- ../content/<format>/<YYYY-NNN-slug>/audio/timestamps.json ../content/<format>/<YYYY-NNN-slug>/renders/captions.srt
   ```
3. Confirm `durationSec` matches the target pacing from `storyboard.json` (e.g. `<= 58s` for Shorts).
4. Update `project.json` (`stage: "production"`) and `content/backlog.md`, then hand off to **Motion Engineer** (`build-remotion-scene`).
