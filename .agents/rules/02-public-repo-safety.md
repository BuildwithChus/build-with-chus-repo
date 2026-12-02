# Rule 02: Public Repo Safety & Hygiene

This is a **public "Build in Public" monorepo**. Treat every tracked file as visible to the entire internet.

## 1. Never Commit Secrets or Private Data

- NEVER write API keys, ElevenLabs/YouTube/OpenAI/Anthropic tokens, OAuth JSONs, private emails, local home-directory credentials, or analytics CSV dumps into tracked files.
- Use `.env.example` with empty placeholder values in `studio/` or `demos/`.
- Store personal scratch notes, unredacted transcripts, raw footage, voice takes, and rendered exports strictly in `private/` or gitignored media paths (`raw/`, `renders/`, `audio/`).

## 2. Demo Code Standards (`demos/`)

- Every demo in `demos/YYYY-NNN-<slug>/` must be self-contained, runnable from its own `README.md`, and safe for viewers to clone.
- Never hardcode secrets or personal machine paths (`/Users/<user>/...`) inside `demos/` or `studio/` source code.
- Prefer minimal dependencies and clear commit/branch checkpoints for live recording.

## 3. Git & Binary Discipline

- Never force-add gitignored `.mp4`, `.mov`, `.wav`, `.mp3`, `.psd`, or `node_modules/` directories.
- Tracked binary assets belong in `brand/assets/` (curated PNGs/SVGs) or `references/`.
