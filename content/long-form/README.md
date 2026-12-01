# Long-Form Pipeline (`16:9` — `1920×1080`)

Each Long-form video lives in `content/long-form/YYYY-NNN-<slug>/` and is scaffolded from [`../templates/`](../templates/) via `.agents/skills/new-video-project/SKILL.md`.

## Tracked Files per Long-Form Video
- `project.json` — Stage state, Gate 1/2/3 approvals, `demoPath`, `relatedContent` (spawned Shorts)
- `brief.md` — Gate 1 packaging brief (titles, thumbnail concepts, 30s hook, demo scope)
- `script.md` — Full modular script with screen-demo cues and visual explainer beats
- `storyboard.json` — Modular Remotion explainer scenes & overlay cues (`1920×1080`)
- `critic-review.md` — Anti-Hype & Clarity Critic scorecard (`PASS` required before Gate 2)
- `metadata.md` — Gate 3 YouTube chapters, description, demo link, X thread, and Shorts spin-offs

## Gitignored Local Subfolders (Created Only During Production)
- `raw/` — Camera talking-head clips and screen recordings
- `audio/` — Chus's real voice tracks + Whisper transcript/timestamps JSON
- `renders/` — Modular Remotion explainer MP4s, transparent ProRes/WebM overlays, final thumbnail PNG, and final NLE master export
