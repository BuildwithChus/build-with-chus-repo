---
name: pitch-and-brief
description: >-
  Runs the Strategist and Brand Art Director workflow to create a packaging-first
  brief.md with 3 title options, 2 thumbnail concepts, target persona, and 1-sentence
  hook, then pauses at Director Gate 1. Use when turning a backlog idea into an approved brief.
---

# Pitch and Brief (Gate 1 Prep)

Coordinates **Strategist** (`.agents/roles/strategist.md`) and **Brand & Art Director** (`.agents/roles/brand-art-director.md`) before any scripting starts.

## Steps

1. **Load Context**:
   - Read the target video's `project.json` and `brief.md`.
   - Read `brand/brand-bible.md` and `brand/voice-and-anti-hype.md`.
2. **Define Audience & Core Promise (Strategist)**:
   - Identify the primary persona (PM, UX/UI designer, founder, or curious builder).
   - Write a crisp 1-sentence takeaway ("After watching, you will understand...").
   - Decide whether a runnable viewer demo in `demos/` is needed (`yes`/`no` + scope).
3. **Draft Packaging First (Strategist + Brand Art Director)**:
   - Write **3 honest, high-curiosity title options** (zero banned hype words).
   - Design **2 distinct thumbnail concepts** using max 3 visual anchors and 2–4 words (`brand/brand-bible.md`).
   - Draft the **1-sentence spoken hook** (first 3s for Shorts, first 30s for Long-form).
4. **Quick Anti-Hype Self-Check**:
   - Verify titles and hook pass `.agents/rules/01-brand-and-voice.md`.
5. **Update State & Stop at Gate 1**:
   - Set `project.json` `stage` to `"gate1_review"` and sync `content/backlog.md`.
   - Present the 3 title options, 2 thumbnail concepts, and hook to **Chus** and wait for explicit **Gate 1** approval before starting `script-and-storyboard`.
