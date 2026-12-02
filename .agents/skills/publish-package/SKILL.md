---
name: publish-package
description: >-
  Prepares complete YouTube metadata (final titles, A/B variants, description, chapters,
  tags, pinned comment), native X launch post/thread, and Shorts spin-off pitches in
  metadata.md. Use during packaging before Director Gate 3.
---

# Publish Package (Gate 3 Prep)

Executes **Distribution Lead** (`.agents/roles/distribution-lead.md`) to prepare the final launch package.

## Steps

1. **Gather Final Inputs**:
   - Read `brief.md`, `script.md`, `storyboard.json`, and `demos/<id>/README.md` (if a demo exists).
   - Confirm final video runtime/chapters (for Long-form) and final thumbnail specs.
2. **Draft YouTube Packaging in `metadata.md`**:
   - **Primary Title + 2 A/B Alternatives** (strictly anti-hype per `brand/voice-and-anti-hype.md`).
   - **Description**: Strong 2-line preview hook, direct link to `demos/<id>/` in this public repo, concise bullet takeaways, and accurate resource links.
   - **Chapters / Timestamps** (Long-form, starting at `00:00`).
   - **Tags & Pinned Comment** (ask a concrete builder question to spark comments).
3. **Draft Native X Launch Post / Thread**:
   - Summarize the core mental model visually in the post itself (pair with the `1600×900` X visual card), with the YouTube link placed naturally.
4. **Extract Shorts Spin-Offs (Long-form only)**:
   - Propose 2–3 standalone 45–60s Short ideas derived from the Long-form video and log them with **Showrunner** in `content/backlog.md`.
5. **Prepare Gate 3 Review**:
   - Confirm `renders/captions.srt` is generated from `audio/timestamps.json` via `npm run audio:srt` inside `studio/` (clean English YouTube CC file for search indexing, accessibility, and auto-translate).
   - Update `project.json` `stage` to `"gate3_review"` and sync `content/backlog.md`.
   - Present final render/scenes, thumbnail PNG, `renders/captions.srt`, and `metadata.md` to **Chus** for **Gate 3** approval.
