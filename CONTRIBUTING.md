# Contributing to Build with Chus

Thanks for checking out the open studio behind [**Build with Chus**](https://www.youtube.com/@BuildwithChus).

This repository is built in public so viewers can clone demo code, explore how our Remotion studio works, and follow along as a solo creator ships with an AI agent crew.

## Best Ways to Contribute

- **Report a bug in a viewer demo (`demos/`)**: Use the **Demo Bug Report** issue template and include the demo folder ID (for example `2026-001-slug`), your OS/runtime, and exact steps to reproduce.
- **Suggest a video topic**: Use the **Video Topic Idea** issue template to share a software or AI concept that feels confusing or over-hyped.
- **Submit a small fix PR**: Focused fixes for `demos/` or `studio/` bugs, broken setup docs, or typos are always welcome.

## Editorial & Brand Boundaries

- Video scripts, packaging, and series direction (`content/`), plus brand artwork and logos (`brand/`, `references/`), are maintained directly by Chus and the studio crew. Please open an issue to discuss ideas rather than submitting unsolicited script or brand-asset PRs.

## Pull Request Checklist

Before opening a pull request:

1. Keep changes small and focused on one bug or improvement.
2. If you changed `studio/`, run `cd studio && npm run typecheck && npm run test:lib`.
3. If you changed a demo in `demos/`, verify its `README.md` quickstart steps still run cleanly.
4. Follow [`.agents/rules/02-public-repo-safety.md`](.agents/rules/02-public-repo-safety.md): never include secrets, `.env` files, heavy media binaries, or hardcoded local machine paths.
