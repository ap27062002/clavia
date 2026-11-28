---
name: legal-brain-build-loop
description: AI Factory loop. Builds one Legal Brain ticket from the book in full (feature or bug), verifies it on the local dev server in a headless browser (fix and re-verify once), checks for regressions (full suite, build, and the screens the diff touches), runs a code review and fixes every finding, re-checks, and only then opens one draft PR with screenshots. Never merges and never moves tickets.
---

# legal-brain-build-loop

Runs on AI Factory (loop `e_6b0b103709ddfd3dc5532c86`), started by the Frontend Router for an `LB-` UI ticket, by
`legal-brain-triage-loop` once it has a confirmed root cause, by `legal-brain-sweep-loop`, or by hand. Its
definition is `loop.json` next to this file.

| stage | steps |
|---|---|
| setup | `setup` runs `.claude/lb-loops/scripts/sandbox-setup.sh`: bun installs `app/` from `app/bun.lock`, headless Chromium, and a first start of the Vite dev server; it stops the run when `.loop/setup.json` is not green |
| build | `decide` (solvable, needs PM, needs backend, already fixed, duplicate; short path or full line) → `build` → `checks` |
| verify on the dev server | `verify` → `verify_fix` + `verify_again` when it failed |
| regression | `regression_plan` (screens the diff could break) → `regression` (tsc -b, oxlint, full vitest, vite build) → `regression_browser` → `regression_fix` |
| review | `review` (severity per finding) → `review_fix` → `final_checks` → `final_verify` |
| PR | only when every gate is green: `pr_candidate` → `pr_branch` → `pr_text` (with the proof) → `create_pr` (draft) |
| CI | `ci_wait` (`ci-wait.sh`, polls the PR's checks each minute, up to 30 min) → `ci_fix` when checks fail or the PR conflicts with main → `ci_push` (same branch) → `ci_wait_again`; never merges |

A dev server does not live from one loop step to the next, so there is no dev server stage. Each browser step runs
`bash .loop/dev.sh <route>` at its start (Vite on 127.0.0.1:5173, proxying `/api` and `/auth` to QA through
`app/.env`) and again when the port stops answering. When `.loop/setup.json` or `.loop/dev.sh` is missing the sandbox
was replaced, and the step runs the setup script again first. The check stages run
`.claude/lb-loops/scripts/sandbox-checks.sh`. Long commands run in the background and are polled, because the sandbox
kills a command that prints nothing for 5 minutes. Every agent step starts with the same sandbox rules: never ask in
chat, never hand work to another agent, never push or open a PR (only `pr_branch` pushes).

The browser steps sign in as the QA test users in `.claude/lb-loops/qa-users.json`, by AI Factory secret name only
(Agent Secrets, Sign in to a website, `qa.unifyapps.com`), picking them from the book's `who_may`, and delete any
record they create. Playwright is the main way: `pw-login.mjs <secret>` runs in one Bash command with that secret and
signs in on the dev server's own `/login`, and `pw-check.mjs` opens a route with the saved session, takes the
screenshot and lists console errors and failed requests (both in `.claude/lb-loops/scripts/`). The step's own browser
tools are the fallback. Neither is proven in the sandbox yet. A check that needs an automation not on QA yet is
reported as not run, never as a pass. Each run follows
`.claude/commands/lb-build-loop.md` (worker part), after reading `.claude/lb-loops/references/legal-brain.md`. A
one-way door stops the run with a PM question. With `dryRun` true (the default) it opens no PR.
