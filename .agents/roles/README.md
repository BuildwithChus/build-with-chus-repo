# Build with Chus — 9-Agent Specialist Crew

This folder defines the 9 AI specialist roles that collaborate with **Chus** (the solo human Director) to take an idea from backlog to published YouTube Short, Long-form video, demo app, and X launch thread—while keeping the public monorepo clean and verified.

## Studio Pipeline & Gate Flow

```mermaid
flowchart TD
    D["Chus (Director): Idea or Goal"] --> SR["Showrunner"]
    SR --> ST["Strategist + Brand Art Director"]
    ST --> B["brief.md"]
    B --> G1{"GATE 1: Chus Approves Brief & Packaging"}
    G1 -- Revise --> ST
    G1 -- Approved --> SW["Scriptwriter"]
    G1 -- "Demo needed" --> DB["Demo Builder"]
    SW --> SS["script.md + storyboard.json"]
    DB --> DM["demos/YYYY-NNN-slug/"]
    SS --> AC["Anti-Hype & Clarity Critic"]
    DM --> AC
    AC --> CR["critic-review.md"]
    CR -- REVISE --> SW
    CR -- PASS --> G2{"GATE 2: Chus Locks Script & Storyboard"}
    G2 -- Revise --> SW
    G2 -- Approved --> AU["Audio: Real Voice or AI Shorts Voice + Timestamps"]
    AU --> ME["Motion Engineer (Remotion)"]
    BD["Brand & Art Director (Thumbnail Still + Poses)"] --> G3
    ME --> G3{"GATE 3: Chus Approves Render, Thumb & Metadata"}
    DL["Distribution Lead (metadata.md + X Thread)"] --> G3
    G3 -- Approved --> PUB["Published (YouTube + X)"]
```

## How to Invoke Roles

- **In Antigravity / Subagents**: Spawn a subagent (or `/swarm` member) and instruct it to read its role file in `.agents/roles/<role>.md`, `AGENTS.md`, and the active project's `project.json` before acting.
- **In Claude Code / Cursor**: Tell the assistant *"Act as the `<Role>` defined in `.agents/roles/<role>.md` for `content/<type>/<id>/`."*
- **Parallel Execution**: Between Gates 1 and 2, `Scriptwriter` and `Demo Builder` can run in parallel once the demo scope is agreed. Between Gates 2 and 3, `Motion Engineer`, `Brand & Art Director`, and `Distribution Lead` can run in parallel.

## Crew Roster

1. [`showrunner.md`](./showrunner.md) — Pipeline orchestrator & gatekeeper
2. [`strategist.md`](./strategist.md) — Audience fit, format selection & packaging-first briefs
3. [`scriptwriter.md`](./scriptwriter.md) — Spoken scripts & `storyboard.json` visual beats
4. [`anti-hype-critic.md`](./anti-hype-critic.md) — Mandatory QA for hype, clarity & technical truth
5. [`brand-art-director.md`](./brand-art-director.md) — Thumbnails, X cards, pixel-art Chus poses & token compliance
6. [`motion-engineer.md`](./motion-engineer.md) — Remotion scenes, timestamp sync, Short MP4s & Long-form overlays
7. [`demo-builder.md`](./demo-builder.md) — Runnable, recording-ready viewer demos in `demos/`
8. [`distribution-lead.md`](./distribution-lead.md) — YouTube metadata, X threads & Shorts spin-offs
9. [`repo-steward.md`](./repo-steward.md) — Git/GitHub hygiene, CI, public-repo safety & adapter sync
