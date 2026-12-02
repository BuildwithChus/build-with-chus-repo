# Build with Chus — Studio Operating Manual

> **"You don't need to be a software developer to start building with AI. But understanding how software works makes you a better builder."**
> Channel: [youtube.com/@BuildwithChus](https://www.youtube.com/@BuildwithChus) | Tagline: *Stay curious. Learn by building.*

This repository is the **canonical agentic studio** for a solo human Director (**Chus**) and a **9-agent AI specialist crew**. We build in public: scripts, brand tokens, Remotion motion templates, agent workflows, and viewer demo apps live here; raw footage, voice takes, rendered binaries, and secrets stay gitignored.

---

## Audience & Editorial Bar

- **Primary Audience**: Product managers, UX/UI designers, founders, and curious builders who build with AI and want to understand how real software actually works.
- **Voice**: Practical, clear, grounded, builder-to-builder. **No hype. No unnecessary complexity.**
- **Format Split**:
  - **Shorts (`9:16`, 1080×1920)**: Fast animated/diagram explainers rendered end-to-end to MP4 in Remotion; optional real or AI/cloned voiceover synced via word-level timestamps. English only.
  - **Long-form (`16:9`, 1920×1080)**: Real-world screen demos + talking head (or avatar) + modular Remotion explainer scenes/overlays; Chus's real recorded voice. English only.

---

## Monorepo Map

| Path | Purpose |
| :--- | :--- |
| [`.agents/`](.agents/) | **Single source of truth** for rules, 9 specialist roles, and workflow skills |
| [`.github/`](.github/) | GitHub Actions CI, viewer issue forms, and PR checklist |
| [`brand/`](brand/) | Visual & editorial identity: `tokens.json`, Brand Bible, voice guide, character sheet, assets |
| [`content/`](content/) | Production pipeline (`backlog.md`, `series/`, `shorts/`, `long-form/`, `templates/`) |
| [`studio/`](studio/) | Remotion v4 animation & programmatic thumbnail engine wired to `brand/tokens.json` |
| [`demos/`](demos/) | Clean, runnable, viewer-clonable software demos featured in videos |
| [`private/`](private/) | Gitignored local scratchpad, raw captures, analytics exports (never committed) |
| [`references/`](references/) | Original brand PNGs preserved untouched during Phase 1 |

---

## The 9-Agent Specialist Crew

| Role | Spec | Primary Responsibility |
| :--- | :--- | :--- |
| **Showrunner** | [`.agents/roles/showrunner.md`](.agents/roles/showrunner.md) | Orchestrates pipeline, updates `backlog.md` & `project.json`, enforces Director Gates |
| **Strategist** | [`.agents/roles/strategist.md`](.agents/roles/strategist.md) | Topic validation, audience lens, Shorts vs Long-form split, packaging-first `brief.md` |
| **Scriptwriter** | [`.agents/roles/scriptwriter.md`](.agents/roles/scriptwriter.md) | Spoken scripts (`script.md`), tight hooks, mental models, `storyboard.json` |
| **Anti-Hype & Clarity Critic** | [`.agents/roles/anti-hype-critic.md`](.agents/roles/anti-hype-critic.md) | Adversarial QA on hype, non-dev clarity & technical accuracy (`critic-review.md`) |
| **Brand & Art Director** | [`.agents/roles/brand-art-director.md`](.agents/roles/brand-art-director.md) | Thumbnails (`1280×720`), X cards, pixel-art Chus poses, `brand/tokens.json` compliance |
| **Motion Engineer** | [`.agents/roles/motion-engineer.md`](.agents/roles/motion-engineer.md) | Remotion scenes, word-timestamp caption/cue sync, Short MP4s & Long-form overlays |
| **Demo Builder** | [`.agents/roles/demo-builder.md`](.agents/roles/demo-builder.md) | Builds minimal, runnable, recording-ready projects in `demos/` |
| **Distribution Lead** | [`.agents/roles/distribution-lead.md`](.agents/roles/distribution-lead.md) | YouTube packaging (`metadata.md`), chapters, X launch threads, Shorts spin-offs |
| **Repo Steward** | [`.agents/roles/repo-steward.md`](.agents/roles/repo-steward.md) | Git/GitHub hygiene, CI, `02-public-repo-safety.md` audits, cross-IDE adapter sync |

---

## Production State Machine & 3 Hard Director Gates

```text
idea → brief_draft → [GATE 1: Chus approves Brief, Title & Thumbnail]
     → scripting (+ demo_building if needed) → critic_review (must PASS)
     → [GATE 2: Chus locks Script & Storyboard]
     → audio + production (Remotion / recording) + packaging
     → [GATE 3: Chus approves Final Render, Thumbnail & Metadata] → published
```

**Hard rules**:
1. Never start scripting before **Gate 1** (`brief.md`) is approved by Chus.
2. Never present a script for **Gate 2** without a `PASS` verdict in `critic-review.md`.
3. Never mark a project ready for publish before **Gate 3** (`metadata.md` + final assets) is approved.

---

## Quick Navigation

- **Rules**: [`.agents/rules/00-studio-workflow.md`](.agents/rules/00-studio-workflow.md) · [`.agents/rules/01-brand-and-voice.md`](.agents/rules/01-brand-and-voice.md) · [`.agents/rules/02-public-repo-safety.md`](.agents/rules/02-public-repo-safety.md)
- **Roles Index**: [`.agents/roles/README.md`](.agents/roles/README.md)
- **Skills**: [`.agents/skills/`](.agents/skills/) (`new-video-project`, `pitch-and-brief`, `script-and-storyboard`, `anti-hype-audit`, `design-thumbnail-and-assets`, `generate-voice-and-timestamps`, `build-demo-project`, `build-remotion-scene`, `remotion-best-practices`, `text-to-speech`, `sound-effects`, `music`, `voice-isolator`, `publish-package`, `repo-hygiene-audit`)
- **Brand**: [`brand/brand-bible.md`](brand/brand-bible.md) · [`brand/tokens.json`](brand/tokens.json) · [`brand/voice-and-anti-hype.md`](brand/voice-and-anti-hype.md) · [`brand/pixel-character-guide.md`](brand/pixel-character-guide.md)
- **Templates**: [`content/templates/`](content/templates/)

---

## Multi-IDE Portability Note

`AGENTS.md` and `.agents/` are the **single source of truth**. [`CLAUDE.md`](CLAUDE.md), [`GEMINI.md`](GEMINI.md), `.claude/skills`, and [`.cursor/rules/studio.mdc`](.cursor/rules/studio.mdc) are thin pointers/symlinks only — never duplicate rules or role definitions into those adapters.
