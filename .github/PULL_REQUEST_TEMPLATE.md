## Summary

<!-- Briefly describe what this PR fixes or improves. -->

## Linked Issue or Demo

<!-- e.g., Fixes #12 or updates `demos/2026-001-.../` -->

## Hygiene Checklist

- [ ] No secrets, API keys, or `.env` files included (only `.env.example` placeholders if needed)
- [ ] No heavy media binaries (`.mp4`, `.mov`, `.wav`, `.mp3`, etc.) or `private/` files added
- [ ] No hardcoded local machine paths inside `studio/` or `demos/`
- [ ] If `studio/` changed: `cd studio && npm run typecheck && npm run test:lib` passed
- [ ] If `demos/` changed: verified the demo's `README.md` quickstart steps work
