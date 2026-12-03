---
name: legal-brain-build-loop
description: AI Factory loop. Builds one Legal Brain ticket from the book in full (feature or bug). Screens are built to match the repo's prototype (prototype/), measured with proto.mjs. Verifies it on the local dev server in a headless browser (fix and re-verify once). Checks for regressions (full suite, build, and the screens the diff touches). Runs a code review, fixes every finding, and re-checks. Only then opens one draft PR with screenshots and the prototype parity table. Never merges. Comments on its ticket and moves it to Dev Review, Dev Blocked or Dev Todo.
---

# legal-brain-build-loop

Runs on AI Factory (loop `e_6b0b103709ddfd3dc5532c86`). Started by:
- the Frontend Router, for an `LB-` UI ticket;
- `legal-brain-triage-loop`, once it has a confirmed root cause;
- `legal-brain-sweep-loop`;
- or by hand.

Its definition is `loop.json` next to this file.

| stage | steps |
|---|---|
| setup | `setup` runs `.claude/lb-loops/scripts/sandbox-setup.sh`: bun installs `app/` from `app/bun.lock`, headless Chromium, and a first start of the Vite dev server. It stops the run when `.loop/setup.json` is not green |
| build | `decide_facts` (script: earlier PRs and open PRs with their files) → `decide` (solvable, needs PM, needs backend, already fixed, duplicate; short path or full line) → `build_slice` (slice files and book change, by `references/recipes/`) → `design` (prototype markup and CSS written down, accepted differences, before any code) → `design_gate` (`scripts/gate.py design`) → `build` (code and look check) → `build_push` (saves the work on `chore/loop-<runId>-wip`, so a stopped run keeps it) |
| verify on the dev server | `verify` → `verify_gate` (`scripts/gate.py verify`: every check has a source and a screenshot, every "in" ask has a check, pass agrees with the checks) → `verify_fix` + `verify_again` → `again_gate` when it failed. Later steps read the gate's pass, never the agent's alone |
| review | `diff_context` → `review` (one read of the diff: findings by severity, and the regression areas it could break) |
| regression | `regression` (book check, tsc -b, oxlint, full vitest, vite build; the one test run) → `regression_browser` (reuses verify's sign-in and dev server) → `regression_fix` → `review_fix` → `final_checks` (only when a fix changed code after `regression`) → `final_verify` |
| PR | only when every gate is green: `pr_candidate` → `pr_branch` → `pr_text` (with the proof) → `create_pr` (draft) |
| ticket | `ticket_note` (always runs: comment, links, status, and the run report; QA sign-in down → Dev Blocked) → `ticket_comment` → `ticket_link` → `ticket_status` |
| CI | `ci_wait` (`ci-wait.sh`, polls the PR's checks each minute, up to 30 min) → `ci_fix` when checks fail or the PR conflicts with main → `ci_push` (same branch) → `ci_wait_again`. Never merges |

## Dev server

A dev server does not live from one loop step to the next, so there is no dev server stage.
- `verify` runs `bash .loop/dev.sh <route>` once; later browser steps reuse its server and sign-in, and run dev.sh again only when the port stops answering.
  This starts Vite on 127.0.0.1:5173. It proxies `/api` and `/auth` to QA through `app/.env`.
- `.loop/setup.json` or `.loop/dev.sh` missing means the sandbox was replaced. The step runs the setup script again first.
- The check stages run `.claude/lb-loops/scripts/sandbox-checks.sh`.
- Long commands run in the background and are polled. The sandbox kills a command that prints nothing for 5 minutes.

Every agent step starts with the same sandbox rules: never ask in chat, never hand work to another agent,
never push or open a PR (only `pr_branch` pushes).

## Browser and users

- The browser steps sign in as the QA test users in `.claude/lb-loops/qa-users.json`, by AI Factory secret name only
  (Agent Secrets, Sign in to a website, `qa.unifyapps.com`). They pick users from the book's `who_may`.
- They delete any record they create.
- Playwright is the main way. Both scripts are in `.claude/lb-loops/scripts/`:
  - `pw-login.mjs <secret>` runs in one Bash command with that secret. It signs in on the dev server's own `/login`.
  - `pw-check.mjs` opens a route with the saved session, takes the screenshot, and lists console errors and failed requests.
- The step's own browser tools are the fallback. Neither is proven in the sandbox yet.
- A check that needs an automation not on QA yet is reported as not run, never as a pass.

## Each run

Each step follows its file in `.claude/lb-loops/steps/build/`, written for a small model (DeepSeek Flash): see `steps/README.md`.
A one-way door stops the run with a PM question. With `dryRun` false (the default) it opens its PR.
