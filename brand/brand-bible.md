# Build with Chus — Brand Bible

> **Tagline**: *Stay curious. Learn by building.*
> **Mission**: Demystify how real software, AI coding agents, Git, and development workflows actually work—for product managers, UX/UI designers, founders, and curious builders.

---

## 1. Strategic Positioning & Audience Personas

| Persona | What They Already Know | What Stops Them | What We Give Them |
| :--- | :--- | :--- | :--- |
| **Product Manager** | Roadmaps, specs, user flows, AI prompt tools | Engineering jargon feels like a black box ("merge conflict", "API contract", "agent loop") | Clear visual mental models so they collaborate and build prototypes with confidence |
| **UX/UI Designer** | Components, tokens, Figma, user empathy | Handoff friction, Git workflows, knowing how code executes UI state | Practical bridges from design systems to real running software |
| **Founder / Builder** | Product vision, no-code/AI builders | Hitting the ceiling when AI-generated code breaks or needs architecture | Foundational engineering intuition—no CS degree required |

---

## 2. Visual Identity System

Our visual language is derived directly from [`brand/assets/identity/`](assets/identity/) (`01_avatar.png`, `02_youtube_banner_2560x1440.png`, `03_x_banner_1500x500.png`), canonicalized in [`brand/assets/logos/`](assets/logos/), and encoded in [`tokens.json`](tokens.json).

### Color Grammar
- **Primary Canvas (`#FFFDF5` Warm Cream)**: Default background for diagrams, explainers, and banners. Feels editorial, calm, and legible—never harsh pure white `#FFFFFF` or dark-mode slop.
- **Primary Ink (`#1E1B3A`)**: Headlines, diagram borders, the **"B"** in the BC mark, and high-contrast text.
- **Electric Indigo (`#6D5DF6`) & Hoodie Violet (`#8173FC`)**: Brand energy, active nodes, the **"C"** in the BC mark, stepped pixel corner motifs.
- **Spark Cyan (`#22D3EE`)**: Strictly reserved for **one focal highlight per frame**—active data packet, current step indicator, key word underline, or the pixel spark between `B` and `C`.
- **Slate Code Window (`#333750`)**: Dark contrast container for code blocks, terminal commands, and IDE frames placed *on top* of the `#FFFDF5` cream canvas.
- **Soft Lavender (`#C4B5FD`) & Surface (`#F3F1FE`)**: Connectors, secondary cards, vertical dividers, subtle grid backgrounds.

### Signature Visual Motifs
1. **Stepped Pixel Corners**: Crisp indigo (`#6D5DF6`) staircase pixel blocks at opposing corners paired with a single floating `#22D3EE` cyan pixel.
2. **The BC Monogram**: Canonical `452×331` interlocking pixel mark ([`brand/assets/logos/`](assets/logos/)) pairing a blocky `B` (`#1E1B3A` on light surfaces, `#FFFDF5` on dark surfaces) with an `#6D5DF6` `C` holding a `#22D3EE` cyan center pixel. Keep Pixel-Art Chus (`01_avatar.png`) as the YouTube and X profile avatar; use `yt-watermark-badge-150.png` as the YouTube video watermark (custom start `0:05` so it stays legible over both cream explainers and dark code windows), `bc-avatar-dark-bg-800.png` for `demos/` favicons/app badges, and `bc-lockup-horizontal-on-light.png` / `-on-dark.png` for docs and video outros.
3. **Code Window Anatomy**: Rounded `#333750` container, `#1E1B3A` top bar with 3 subtle pixel/dot controls, crisp monospace syntax, active line highlighted with `#6D5DF6`/`#22D3EE`.
4. **Pixel-Art Chus**: Used sparingly as a guide/narrator character (`pixel-character-guide.md`), never cluttering dense diagrams.

---

## 3. Format & Composition Rules

### YouTube Shorts (`1080×1920`, 9:16)
- **Default canvas**: `#FFFDF5` cream with subtle `#E6E5E1` pixel/dot grid or `#F3F1FE` cards.
- **Safe zones**: Keep all text, captions, and diagrams inside `top >= 180px`, `bottom <= 1560px` (`360px` bottom clearance), `left >= 72px`, `right <= 930px` (`150px` right clearance for YouTube UI icons).
- **One focal concept per beat**: Big readable typography (`>= 56px` headlines, `>= 48px` captions), clean arrows, max 3–5 boxes on screen at once.

### Long-Form (`1920×1080`, 16:9)
- **Hybrid flow**: Real screen recordings / IDE + Chus talking head + modular Remotion explainer scenes on `#FFFDF5` + transparent lower-thirds/callouts (`#1E1B3A` pill with `#22D3EE` accent dot).
- **Code legibility**: Minimum `24px–28px` equivalent font size inside code windows; highlight only 1–4 lines at a time.

### Thumbnails (`1280×720`)
- **3-Element Maximum**:
  1. Pixel-art Chus pose (left or right third) *or* bold focal icon.
  2. One ultra-clean visual prop (a 2-node diagram, mini code diff, or Git branch sketch).
  3. **2–4 words max** in high-contrast display type (`#1E1B3A` on `#FFFDF5`, or `#FFFDF5` on `#1E1B3A` with `#22D3EE` emphasis).
- **Mobile legibility test**: Every thumbnail must be immediately readable shrunk to `168×94px`.
- **Bottom-right clearance**: Keep `180×90px` at bottom-right free of critical text (YouTube's timestamp badge sits there).

---

## 4. Visual Do's & Don'ts

- **DO** leave generous `#FFFDF5` breathing room around diagrams.
- **DO** use `#22D3EE` cyan like a laser pointer (5–10% of the frame), not wallpaper.
- **DON'T** use purple-pink cyberpunk gradients, glowing neon blobs, or stock 3D corporate illustrations.
- **DON'T** put full paragraphs on screen—show the mental model, speak the nuance.
