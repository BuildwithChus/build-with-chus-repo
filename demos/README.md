# Viewer Demo Projects (`demos/`)

Every project in `demos/` is a real, self-contained software example featured in a **Build with Chus** video—kept public and clean so viewers can clone, run, and learn by building.

## Standards for Every Demo (`demos/YYYY-NNN-<slug>/`)

1. **Matching ID**: Folder name MUST match its parent video (`content/long-form/YYYY-NNN-<slug>/` or `content/shorts/YYYY-NNN-<slug>/`).
2. **Zero Secrets**: Never commit `.env` files, API keys, or local paths. Always provide `.env.example`.
3. **Clear Viewer `README.md`**:
   - 1-sentence summary of what the demo teaches
   - Link to the YouTube video (once published)
   - Prerequisites + exact 3-step quickstart commands
4. **Recording Checkpoints**: Include clear numbered steps/commits or scripts so **Chus** can walk through working states smoothly on camera without live-debugging friction.
5. **Minimal Boilerplate**: Keep files short, readable at large editor font sizes, and focused on the core concept.
