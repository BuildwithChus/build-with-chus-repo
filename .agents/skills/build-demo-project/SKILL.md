---
name: build-demo-project
description: >-
  Executes Demo Builder after Gate 1 approval to scaffold, build, verify, and
  checkpoint a minimal, recording-ready software demo in demos/YYYY-NNN-slug/
  aligned with script.md and 02-public-repo-safety.md.
---

# Build Demo Project

Executes **Demo Builder** (`.agents/roles/demo-builder.md`) when a **Gate 1**-approved project requires a live software demo in `demos/`.

## Preconditions

- `gates.gate1_brief.approved === true` in `project.json`.
- Align on exact on-screen beats and commands with **Scriptwriter** (`script.md` / `storyboard.json`) so the demo matches what Chus explains on camera.

## Steps

1. **Scaffold `demos/<YYYY-NNN-slug>/`**:
   - Keep the directory tree small, scannable on 1080p screen recordings, and free of boilerplate.
   - Include a viewer-ready `README.md` (what it teaches, prerequisites, 3-step quickstart) and `.env.example` (if API keys are needed).
2. **Design Recording Checkpoints**:
   - Structure reproducible states (`step-1-start`, `step-2-working`, `step-3-final` scripts, branches, or commits) and list exact camera commands in `README.md` or `demo-spec.md` so Chus never has to live-debug on recording day.
   - Optimize for readable terminal output and clean `18–22px` editor visibility.
3. **Verify End-to-End & Safety**:
   - Run the exact 3-step quickstart commands from `README.md` in a clean shell to confirm they succeed.
   - Enforce `.agents/rules/02-public-repo-safety.md`: zero hardcoded secrets, zero local paths (`/Users/...`), and gitignored `node_modules/` / `.venv/` / `dist/`.
4. **Handoff**:
   - Confirm `demos/<YYYY-NNN-slug>/` path in `project.json` (`demoPath`) and notify **Scriptwriter** and **Anti-Hype & Clarity Critic** before **Gate 2**.
