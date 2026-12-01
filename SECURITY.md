# Security Policy

## Reporting a Vulnerability or Accidental Secret Exposure

Because this is a public "Build in Public" monorepo, please **do not** open a public GitHub issue for security vulnerabilities or suspected secret/credential exposure.

Instead, report it privately using **GitHub Private Vulnerability Reporting** under this repository's **Security** tab (**Report a vulnerability**).

## Repo Hygiene Expectations

- Never commit real API keys, OAuth tokens, `.env` files, or private analytics exports.
- Use `.env.example` with empty placeholder values inside `studio/` and `demos/`.
- Keep personal scratch notes and raw recordings inside gitignored paths (`private/`, `raw/`, `renders/`, `audio/`).
