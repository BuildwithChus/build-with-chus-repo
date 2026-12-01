---
name: anti-hype-audit
description: >-
  Runs the dedicated Anti-Hype and Clarity Critic against brief.md, script.md, and
  storyboard.json to score Anti-Hype Integrity, Non-Dev Clarity, and Technical Accuracy,
  writing critic-review.md. Use before unlocking Director Gate 2.
---

# Anti-Hype & Clarity Audit

Executes **Anti-Hype & Clarity Critic** (`.agents/roles/anti-hype-critic.md`) as an adversarial quality gate before Chus reviews **Gate 2**.

## Steps

1. **Gather Artifacts**:
   - Read `brief.md`, `script.md`, `storyboard.json`, and `demos/<id>/README.md` (if present).
   - Read `brand/voice-and-anti-hype.md` for banned phrases and scoring rubric.
2. **Score the 3 Mandatory Axes (1–5)**:
   - **Anti-Hype Integrity**: Zero clickbait, zero fake urgency, zero exaggerated AI claims.
   - **Non-Dev Clarity**: Smart PMs, UX/UI designers, and founders can follow every beat; every new term gets a concrete mental model.
   - **Technical Accuracy**: Analogies remain technically truthful and match real software/demo behavior.
3. **Audit Storyboard Pacing**:
   - Flag any scene with overcrowded visuals, >1 concept per beat, or missing visual payoff.
4. **Write `critic-review.md`**:
   - Record scores, blockers, and concrete **line-by-line rewrite proposals** (cite exact beat/line numbers).
   - Set `Verdict: PASS` ONLY if all 3 axes score `>= 4` and blockers = 0; otherwise set `Verdict: REVISE`.
5. **Route Verdict**:
   - If `REVISE`: Set `project.json` `stage` to `"scripting"` and return to **Scriptwriter** for revision.
   - If `PASS`: Set `project.json` `stage` to `"gate2_review"`, update `content/backlog.md`, and present `script.md`, `storyboard.json`, and `critic-review.md` to **Chus** for **Gate 2**.
