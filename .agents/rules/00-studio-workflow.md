# Rule 00: Studio Workflow & Director Gates

## 1. The 3 Hard Director Gates

Chus is the sole human Director. Agents work autonomously between gates and **MUST STOP** and request explicit approval at each gate:

1. **Gate 1 — Brief & Packaging Lock**
   - Required before any scripting or demo building begins.
   - Artifact: `brief.md` (3 title options, 2 thumbnail concepts, target persona, 1-sentence hook, format rationale).
   - Action: Set `gates.gate1_brief.approved = true` in `project.json` only after Chus confirms.
2. **Gate 2 — Script & Storyboard Lock**
   - Required before voice recording, Remotion scene implementation, or thumbnail rendering.
   - Artifacts: `script.md`, `storyboard.json`, demo spec (if applicable), **AND** `critic-review.md` with `Verdict: PASS`.
   - Never ask Chus to review Gate 2 if `critic-review.md` is missing or shows `REVISE`.
3. **Gate 3 — Pre-Publish Review**
   - Required before publishing to YouTube or X.
   - Artifacts: Final video/scenes, thumbnail still, `metadata.md` (YouTube + X copy).

## 2. Production State Machine

Track `stage` in `project.json` and update `content/backlog.md` on every transition:

`idea` → `brief_draft` → `gate1_review` → `scripting` (and/or `demo_building`) → `critic_review` → `gate2_review` → `audio` → `production` → `packaging` → `gate3_review` → `published`

## 3. Packaging-First Discipline

Every video starts with the **viewer promise** (title + thumbnail concept + hook), never with a bare outline. If a concept cannot earn a clear, honest, curiosity-sparking title without hype, rework or drop it at Gate 1.

## 4. Folder & ID Naming Convention

- Format: `YYYY-NNN-<slug>` (e.g., `2026-001-how-git-actually-works`).
- Shorts live in `content/shorts/YYYY-NNN-<slug>/`.
- Long-form videos live in `content/long-form/YYYY-NNN-<slug>/`.
- Matching viewer demos (if any) live in `demos/YYYY-NNN-<slug>/`.
- All lowercase, hyphenated ASCII slugs. Always scaffold from `content/templates/`.
