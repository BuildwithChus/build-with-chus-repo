---
name: script-and-storyboard
description: >-
  Generates a spoken-word script (script.md) and frame-mapped storyboard.json from a
  Gate 1-approved brief.md, aligning demo checkpoints if needed. Use after Chus approves
  Gate 1 and before running anti-hype-audit.
---

# Script and Storyboard

Runs **Scriptwriter** (`.agents/roles/scriptwriter.md`)—and coordinates **Demo Builder** (`.agents/roles/demo-builder.md`) when `brief.md` calls for a live code demo.

## Precondition Check

- Confirm `gates.gate1_brief.approved === true` in `project.json`. If `false`, STOP and run `pitch-and-brief` / request Gate 1 approval from Chus first.

## Steps

1. **Align Demo Scope (if demo needed)**:
   - Update `project.json` `stage` to `"demo_building"` (or run in parallel with `"scripting"`).
   - Coordinate with **Demo Builder** to define `demos/<id>/` checkpoints (`step-1`, `step-2`, etc.) so `script.md` references real, verified screens and commands.
2. **Write `script.md`**:
   - Follow the channel arc: *Hook → Concrete Mental Model → Real Code/Tool → Practical Builder Takeaway*.
   - Target pacing: ~130–150 words/minute (Shorts: ~110–150 words total; Long-form: modular sections).
   - Explain technical terms on first use without talking down to builders.
3. **Build `storyboard.json`**:
   - Break every script beat into ordered scenes with `sceneId`, `beatRef`, `startSec`, `durationSec`, `layout`, `narration`, `visualElements`, `chusePose`, `audioCue`, and `captionHighlightWords`.
   - Keep **1 focal idea per scene** and respect Shorts/Long-form layouts in `brand/tokens.json`.
4. **Validate & Hand Off**:
   - Verify `storyboard.json` parses cleanly and total durations match the script word count budget.
   - Set `project.json` `stage` to `"critic_review"` and invoke `anti-hype-audit`.
