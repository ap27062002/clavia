---
description: The one build engine of the Legal Brain loops. Given an LB ticket and what to change, it makes the ticket's worktree and local server, starts the slice, writes the book and code change, verifies it in the browser, reviews it, opens the PR and merges it when every gate passes. Never writes to Atlas; it returns a result for the caller to close out. Called by lb-ticket-loop, lb-sweep-loop (worker and finish modes) and lb-triage-loop; run it directly only to build a change already decided, as /lb-build-loop LB-n "<what to change>".
argument-hint: <LB-n> "<what to change>" [--worker | --finish <PR>] [--qa] [--no-merge]
---

# lb-build-loop: from "what to change" to a merged PR

One engine, so every loop builds the same way and a lesson learned once (lb-improve-loop) fixes all of them.
`legal-brain.md` (next to this file) holds the facts, the rules that never bend, and the 7 merge gates.

## What the caller gives

- `LB-<n>`: the ticket (needed for the branch, the slice and the PR title).
- **The brief**: what to change, at which layer, and why: the verdict line from lb-ticket-loop, or lb-triage-loop's report
  (root cause, evidence, brothers to fix too). lb-build-loop does not re-decide whether the ticket is solvable; if the
  build shows the brief is wrong (the cause is elsewhere, a one-way door appears), it stops and returns that.
- Mode:
  - default (**full**): every stage below, browser included.
  - `--worker`: stages 1 to 4 and a **draft** PR. No dev server, no browser, no merge. Used by lb-sweep-loop's
    parallel workers, which run beside each other.
  - `--finish <PR>`: stages 5 to 7 on a PR a worker opened. Used by lb-sweep-loop's lead, one at a time.
- `--qa`: the local server talks to the QA tenant. `--no-merge`: stop at a green, verified PR.

## A parent ticket (one with sub-tickets)

The ticket has sub-tickets: build the shared part first, then the sub-tickets side by side on top of it. The AI Factory
build loop does this itself (its steps `parent_plan` and `fan_out`, in `.claude/lb-loops/steps/build/`); here, follow the
same two files:
1. `parent_plan.md`: is there a shared part (the parent's own text asks for something, or two or more sub-tickets need the
   same UI that does not exist yet)? Already in an open PR titled `LB-<parent>:` or on main: do not build it again.
2. Shared part: build only it, as this ticket, on the parent's key, with an empty named place for each sub-ticket's control.
   Its PR title starts `LB-<parent>:`.
3. Then one worker per lane (`--worker`, in parallel), each branched from the shared part's branch, its PR based on it
   (stacked). Sub-tickets that edit the same file, or need each other, are one lane, in order.
4. The design link (the parent's prototype) goes to every sub-ticket. Screens are compared with it in stage 5
   (`proto.mjs`, see `.claude/lb-loops/references/prototype.md`), for looks only, never behaviour.

**Never ask permission between stages.** Stop only for a one-way door (return it to the caller as `needs-pm`) or a
sign-in the cookie cannot give (ask the runner once, with the address; in `--worker`/unattended runs, return
`ready` instead of waiting).

## Stages

**1. Worktree.** `bash .claude/lb-loops/scripts/wt.sh LB-<n> [--qa]` → `WT`, `PORT`, `BRANCH`, `LAUNCH`.
Only that worktree from now on. Read code on this fresh `origin/main` copy, never on an older local branch.

**2. Slice first, before any code.** From `WT`, dev-loop's `pick` for this ticket: `size_slice.py` decides short
(S1 check-today + `write_short_slice.py`) or full (S1 to S5); `full` wins a tie; never add a gap row by hand.
The ticket's rows have no gap row or slice (a QA or person ticket): make them by script, never stop for it:
`python3 .claude/lb-loops/scripts/add-gap-row.py --ticket LB-<n> --slug <words> --book-id <row>... --code-does "..." --source '<alias>:<path> "<code, no double quote>"'`
(book silent: add the rule through write-prd first). It writes `prd-work/gaps/done/lb-<n>.json`, runs join.py and the gap check. A line
stopping on an open PM question ends the build: return `needs-pm` with the question.

**3. Build.**
- Book error in the brief: change the book first (write-prd), `build.py` + changed-pages `check.py` clean.
- Screen changes: the prototype is the design (`.claude/lb-loops/references/prototype.md`). Find its screen
  (`node .claude/lb-loops/scripts/proto.mjs find "<route> <title>"`), read that screen's prototype source, and build the
  same controls, words, order, icons, sizes, colours and spacing with the app's tokens. Behaviour still comes only from
  the book. A looks ticket with no prototype screen stops: return `needs-pm` ("no prototype screen for <route>").
- Code, in the style around it. List every caller before touching shared code (`grep -rn`); fix at the root.
  Search before writing a new helper; write `searched: <pattern>` in the PR notes. Pure logic gets a vitest test.
  Fix the brief's brothers too when they are small; list the rest for the caller.
- Backend (orbit automation or object), from `WT/backend/`: bind the solution, test rows first
  (`run_tests.py --mode draft`, gap rows must fail on today's code), hand to the UnifyApps Headless builder
  (`ua:automation-agent` / `ua:fde-agent`), deploy by `ua-change` rules, `sync_items.py --only ...`, link to the
  solution, export in the PR. In `--worker` mode only a **short** slice may deploy; a full one writes its plan and
  returns `needs-backend`.

**4. Local checks and PR.** `cd app && npx tsc --noEmit -p tsconfig.app.json` and `npx vitest run <touched folders>`.
`bash .claude/lb-loops/scripts/ci-local.sh` (the PR check's JSON, conflict-marker, gap-list and book checks). After merging main use `sync_main.sh`: it rebuilds the generated files and the gap list.
Self-review `git diff origin/main...HEAD`. Commit, push, open the PR as a **draft** with legal-brain.md's body
("Browser verification: pending" until stage 5). `--worker` stops here and returns.

**5. Browser.** `preview_start {name: "<LAUNCH>"}`; sign in with dev-loop's
`sign_in_browser.py --to http://localhost:<PORT><page>`, then open `http://localhost:8765/` once. Landing on `/login`
means the cookie expired (ask once, or return `ready` when unattended). Check every point of gate 4 at 1440x900
first; measure, do not eyeball; screenshot the fixed state.
Screen changes get the measured prototype compare, the same as the AI Factory loop: set `NODE_PATH` (a node_modules
with playwright-core, e.g. `~/.claude/skills/figma-match/engine/node_modules`), `CHROME_PATH` (a headless Chromium) and
`LB_DEV_URL=http://localhost:<PORT>`; sign in once with `pw-login.mjs lb-qa-lawyer` (the QA login as
`SECRET_LB_QA_LAWYER_USERNAME` / `_PASSWORD` in env, never printed); then per state `proto.mjs shot`, `pw-check.mjs
--dump --root main` and `proto.mjs compare`. Every table row is a failure unless prototype.md rule 5 allows it, and
`.loop/proof/match/parity.md` goes in the PR body.
Judge every result by legal-brain.md "What counts as expected": each check quotes its book row; no row, a
failure that shows nothing, or sibling screens that now differ in the same case is a book gap. A gap is never merged:
open the PR as a draft naming it, and return `needs-pm` with the gap's question.
A failure goes back to stage 3 (in `--finish`, back to the worker with `SendMessage`); after 2 failed rounds return
`failed` with the evidence. Stop the dev server when done unless the runner is using it.

**6. Review.** The `code-review` skill at high effort on the PR (a fresh `Agent`, `model: "opus"`, in `--finish`).
Fix every real finding, re-run tsc/vitest, re-check in the browser what the fixes touched, push. A review finding
that is a book gap (no source, or siblings differ) is not fixed by guessing: return `needs-pm`.

**7. Merge.** `bash .claude/lb-loops/scripts/sync_main.sh <WT>` (exit 3: resolve the real conflict by reading
both sides, run again). Push. `gh pr checks <n> --watch` in the background. When all 7 gates hold and `--no-merge`
was not given: mark ready, `gh pr merge <n> --squash` (never `--admin`), post the browser check as a PR comment.

## What it returns (the caller closes out with it)

```
result: merged | ready | draft | needs-pm | needs-backend | failed
ticket: LB-<n>   PR: <link>   slice: <id> (short|full)   book ids: <ids>
changed: <file:line list>   backend: <entity, id, why> | none   QA move: owed | not needed
checked: <address, steps, what was seen>   (worker: the exact steps and states for the lead to check)
tests: tsc <ok>, vitest <n passed>
left: <brothers not fixed, questions and for whom, test data made>
```
`ready` = verified and green but not merged (sign-in down, `--no-merge`). `draft` = a worker's PR waiting for `--finish`.
