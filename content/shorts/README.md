# YouTube Shorts Pipeline (`9:16` — `1080×1920`)

Each Short lives in `content/shorts/YYYY-NNN-<slug>/` and is scaffolded from [`../templates/`](../templates/) via `.agents/skills/new-video-project/SKILL.md`.

## Tracked Files per Short
- `project.json` — Stage state, Gate 1/2/3 approvals, `voiceMode` (`real` | `ai-cloned`), `remotionCompositionId`
- `brief.md` — Gate 1 packaging brief
- `script.md` — Tight 45–60s spoken script (~110–150 words, 2–3s hook)
- `storyboard.json` — Scene-by-scene visual cues synced to word-level timestamps
- `critic-review.md` — Anti-Hype & Clarity Critic scorecard (`PASS` required before Gate 2)
- `metadata.md` — Gate 3 YouTube Shorts title/tags/comment + X post

## Gitignored Local Subfolders (Created Only During Production)
- `audio/` — Voice take (`.wav`/`.mp3`) + timestamp JSON (`timestamps.json`)
- `renders/` — Final `1080×1920` `.mp4` and preview frames
