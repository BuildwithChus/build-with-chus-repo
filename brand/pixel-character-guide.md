# Pixel-Art Chus — Character Consistency Guide

Reference assets:
- Headshot avatar: [`assets/identity/01_avatar.png`](assets/identity/01_avatar.png)
- Desk coding scene: [`assets/identity/03_x_banner_1500x500.png`](assets/identity/03_x_banner_1500x500.png)

---

## 1. Visual Character Sheet (Locked Traits)

Every generated or edited pose of **Chus** MUST preserve these exact traits:

- **Style**: Crisp 2D retro-modern pixel art with clean `#1E1B3A` / dark pixel outlines, subtle cel-pixel shading, warm friendly proportions (consistent with `01_avatar.png` and `03_x_banner_1500x500.png`).
- **Hair**: Dark espresso-brown spiky/tousled hair, medium-short, dynamic tufts on top.
- **Eyes & Brows**: Warm hazel-amber eyes with a white catchlight; expressive thick dark eyebrows.
- **Face**: Light warm skin (`#FECBB6` base, `#BC7652` warm shadow), neat short facial stubble, friendly confident smirk or curious smile.
- **Outfit**:
  - Electric indigo / violet-blue zip hoodie or bomber jacket (`#6D5DF6` / `#8173FC`) with ribbed collar/cuffs.
  - Dark navy-ink crew-neck tee underneath (`#1E1B3A`).
- **Desk Props (when seated)**: Warm wood desk, dark slate laptop (`#333750`) with crisp `< / >` icon on lid, white mug with faint `#C4B5FD` steam, small terracotta potted green plant.
- **Background**: Transparent `RGBA` for reusable poses in `brand/assets/poses/`, or warm cream `#FFFDF5` for standalone renders.

---

## 2. Standardized Image-Generation Prompt Template

When generating a new pose in `brand/assets/poses/` (using `01_avatar.png` and `03_x_banner_1500x500.png` as visual references):

```text
Create a crisp 2D pixel-art character sprite matching the exact character design, pixel density, dark pixel outlines, hazel eyes, spiky dark brown hair, light stubble, and electric-indigo hoodie (#6D5DF6 / #8173FC) over a dark navy tee (#1E1B3A) from the reference images.

Pose & Expression: [INSERT SPECIFIC POSE, e.g., "waist-up pose pointing with right index finger toward the right side of the frame, curious confident smile"].
Framing: Clean silhouette, centered with generous padding, crisp unblurred pixel edges.
Background: Solid flat #FFFDF5 cream (or fully transparent background if supported), no scenery, no extra text, no watermarks.
```

---

## 3. Consistency Checklist Before Accepting a Pose

1. Does the hoodie match `#6D5DF6` / `#8173FC` (not neon blue, purple-pink, or red)?
2. Are hair shape, hazel eyes, and light stubble consistent with `01_avatar.png`?
3. Are pixel outlines crisp (no blurry painterly edges or photorealistic skin)?
4. Is the pose silhouette clean enough to overlay cleanly on `#FFFDF5` or `#1E1B3A` thumbnails?
