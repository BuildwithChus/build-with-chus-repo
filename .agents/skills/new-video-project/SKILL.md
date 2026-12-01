---
name: new-video-project
description: >-
  Scaffolds a new YouTube Short or Long-form video project folder from content/templates/,
  initializes project.json, and registers the project in content/backlog.md. Use when
  starting a new video idea or spinning off a Short from a Long-form video.
---

# New Video Project

Acts as **Showrunner** (`.agents/roles/showrunner.md`) to create a standardized, git-safe video project workspace.

## Steps

1. **Determine ID & Format**:
   - Inspect `content/shorts/` and `content/long-form/` plus `content/backlog.md` to pick the next sequential `YYYY-NNN-<slug>` ID (lowercase ASCII, hyphenated).
   - Confirm `format` (`short` or `long-form`), `series` (from `content/series/README.md`), and `voiceMode` (`real` for Long-form; `real` or `ai-cloned` for Shorts).
2. **Copy Templates**:
   - Target directory: `content/shorts/<id>/` or `content/long-form/<id>/`.
   - Copy all template files from `content/templates/` (`project.json`, `brief.md`, `script.md`, `storyboard.json`, `critic-review.md`, `metadata.md`).
   - Create gitignored subfolders locally only when needed (`raw/`, `audio/`, `renders/`), or document their paths.
3. **Initialize `project.json`**:
   - Populate `id`, `slug`, `format`, `series`, `voiceMode`, `stage: "idea"`, and `relatedContent`.
   - Keep all 3 Director Gates (`gate1_brief`, `gate2_script`, `gate3_publish`) set to `approved: false`.
4. **Update `content/backlog.md`**:
   - Add or update the row for `<id>` with status `idea` and link to the new folder.
5. **Verify**:
   - Confirm `project.json` and `storyboard.json` remain valid JSON and no secrets or binaries were added.
   - Recommend running `pitch-and-brief` next.
