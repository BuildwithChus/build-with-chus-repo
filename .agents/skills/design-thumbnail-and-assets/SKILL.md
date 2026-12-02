---
name: design-thumbnail-and-assets
description: >-
  Specifies programmatic Remotion thumbnail still layouts (1280x720 for Long-form,
  1080x1920 vertical 9:16 for Shorts), X visual cards, and pixel-art Chus pose selections
  or generation prompts aligned with brand/tokens.json. Use after Gate 1/2 to prepare visual assets for production and Gate 3.
---

# Design Thumbnail and Visual Assets

Executes **Brand & Art Director** (`.agents/roles/brand-art-director.md`) to lock visual consistency.

## Steps

1. **Read Brand Specs**:
   - Load `brand/tokens.json`, `brand/brand-bible.md`, and `brand/pixel-character-guide.md`.
   - Use `brand/assets/logos/` as the canonical source for BC marks, horizontal lockups, and watermarks, matching `on-light` (`#1E1B3A` B) to `#FFFDF5` canvases and `on-dark` (`#FFFDF5` B) to `#1E1B3A` canvases.
   - Review the approved thumbnail concept in `brief.md` and `chusePose` requests in `storyboard.json`.
2. **Select or Request Pixel-Art Chus Poses**:
   - Check `brand/assets/poses/` for an existing transparent PNG pose.
   - If a new pose is needed, write an exact generation prompt using the template in `brand/pixel-character-guide.md` referencing `references/01_avatar.png` and `references/03_x_banner_1500x500.png` (never invent off-model colors or outfits).
3. **Specify Programmatic Thumbnail Composition (`1280×720` Long-form / `1080×1920` Shorts)**:
   - Enforce the **3-element max rule**: (1) Pixel Chus pose or focal icon, (2) 1 clean diagram/UI prop, (3) max 3–4 words in high contrast.
   - Use only `#FFFDF5` light canvas or `#1E1B3A` dark ink canvas with `#6D5DF6` / `#22D3EE` accents.
   - Keep clear zones open: bottom-right corner on Long-form (`180×90px` YouTube duration badge); bottom `360px` on Shorts (`9:16` Shorts shelf title/views overlay).
4. **Specify X Visual Card (`1600×900`)** (if launching on X):
   - Extract the cleanest single diagram/mental-model frame from `storyboard.json` into a clean branded card spec.
5. **Deliver Specs to Motion Engineer**:
   - Record final thumbnail props/copy in `metadata.md` and hand specs to `Motion Engineer` for rendering.
