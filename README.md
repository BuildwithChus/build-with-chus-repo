<p align="left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/assets/logos/bc-lockup-horizontal-on-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="brand/assets/logos/bc-lockup-horizontal-on-light.png">
    <img alt="Build with Chus" src="brand/assets/logos/bc-lockup-horizontal-on-light.png" width="420">
  </picture>
</p>

# Build with Chus — Agentic YouTube Studio

> **You don't need to be a software developer to start building with AI. But understanding how software works makes you a better builder.**

Welcome to the open studio behind [**Build with Chus**](https://www.youtube.com/@BuildwithChus). This monorepo powers our entire YouTube (Shorts + Long-form) and X production workflow—built in public so anyone can see how a solo creator runs a consistent media pipeline alongside an AI agent crew.

---

## How the Studio Works

- **Human Director**: **Chus** (topic selection, voiceover/camera recording, final taste, and 3 hard approval gates).
- **9-Agent Specialist Crew**: Showrunner, Strategist, Scriptwriter, Anti-Hype & Clarity Critic, Brand & Art Director, Motion Engineer, Demo Builder, Distribution Lead, and Repo Steward.
- **3 Hard Director Gates**:
  1. **Gate 1 — Brief & Packaging Lock**: Title options, thumbnail concept, target persona, and 1-sentence hook (`brief.md`).
  2. **Gate 2 — Script & Storyboard Lock**: Spoken script, visual beat sheet (`storyboard.json`), and a mandatory `PASS` from the Anti-Hype & Clarity Critic (`critic-review.md`).
  3. **Gate 3 — Pre-Publish Review**: Rendered video/scenes, programmatic thumbnail, YouTube metadata, and X launch thread (`metadata.md`).

---

## Repository Structure

```text
.
├── AGENTS.md              # Canonical studio operating manual
├── CLAUDE.md / GEMINI.md  # Thin IDE adapters (multi-IDE compatible)
├── .agents/               # Rules, 9 specialist role specs, 8 workflow skills
├── .github/               # CI workflow, viewer issue forms & PR template
├── brand/                 # Visual tokens (tokens.json), Brand Bible, logos, voice & character guides
├── content/               # Content backlog, series pillars, templates, shorts/ & long-form/
├── studio/                # Remotion v4 video, overlay & programmatic thumbnail engine
├── demos/                 # Clean, runnable viewer demo projects used in videos
└── references/            # Initial brand identity PNGs (preserved)
```

---

## For Viewers Looking for Video Code

If you came from a YouTube video looking for the code we built on-screen, head straight to [`demos/`](demos/). Each folder matches the video ID (`YYYY-NNN-<slug>`) and includes its own setup instructions.

---

## Roadmap

- **Phase 1 (Complete)**: Agentic Studio Foundation — multi-IDE agent configs, Brand Bible & extracted design tokens, content templates/schemas, and Remotion architecture spec.
- **Phase 2 (Complete)**: Remotion v4 TypeScript studio initialized in [`studio/`](studio/) wired to `brand/tokens.json`, with reusable brand components, timeline utilities, and starter compositions (Short, Long-form scene, transparent overlay, Thumbnail, and X Card).

---

## License

- **Code, Studio & Demos** (`studio/`, `demos/`, `.agents/`): Licensed under the [MIT License](LICENSE).
- **Brand Assets & Video Scripts** (`brand/assets/`, `references/`, `content/`): © 2026 Build with Chus — All Rights Reserved. See [`LICENSE`](LICENSE) for details.
