---
name: repo-hygiene-audit
description: >-
  Runs the Repo Steward pre-commit and pre-push audit against the workspace
  to enforce 02-public-repo-safety.md, verify .gitignore and cross-IDE adapters,
  validate JSON and studio checks, and draft Conventional Commit messages.
  Use before committing milestones or pushing Gate 3 deliverables.
---

# Repo Hygiene Audit

Executes **Repo Steward** (`.agents/roles/repo-steward.md`) against the working tree before milestones or **Gate 3** publishing.

## Steps

1. **Git State & Ignore Verification**:
   - Run `git status --short` and `git diff --stat`.
   - Confirm `private/`, `studio/out/`, `node_modules/`, `.DS_Store`, `.env`, and heavy media binaries (`.mp4`, `.mov`, `.wav`, `.mp3`, `.psd`, etc.) are ignored (`git check-ignore`).
   - Confirm `studio/.env.example` and curated brand/reference PNGs & SVGs remain trackable, and `references/` has no unintended edits.
2. **Public-Repo Safety Scan** (`.agents/rules/02-public-repo-safety.md`):
   - Scan candidate tracked/untracked files (excluding `node_modules/`, `.git/`, `private/`, `studio/out/`) for secret patterns (OpenAI/GitHub/Google/Slack token prefixes, PEM private key headers, or credentials JSON).
   - Check `studio/` and `demos/` for hardcoded local machine paths (`/Users/<user>/` or `C:\Users\`).
   - Flag any candidate file larger than 2 MB so Chus can review before committing.
3. **Automated Quality & Schema Checks**:
   - Validate all JSON files (`brand/tokens.json`, `studio/package.json`, `content/templates/*.json`, and any `content/**/project.json`).
   - Run `cd studio && npm run typecheck && npm run test:lib`.
4. **Cross-IDE Adapter Drift Check**:
   - Verify `CLAUDE.md`, `GEMINI.md`, and `.cursor/rules/studio.mdc` remain thin pointers to `AGENTS.md` and `.agents/` without duplicated rules.
   - Confirm `.claude/skills` symlink resolves cleanly to `../.agents/skills`.
5. **Report & Pause for Chus**:
   - Present a crisp `PASS` / `BLOCKED` audit checklist, list any warnings or files > 2 MB, and draft Conventional Commit message(s) (`feat:`, `fix:`, `content:`, `brand:`, `studio:`, `demo:`, `docs:`, `chore:`).
   - **Stop and wait**: Never run `git commit` or `git push` until Chus explicitly approves.
