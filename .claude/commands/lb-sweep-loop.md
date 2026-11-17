---
description: Unattended Legal Brain ticket sweep. Lists the runner's open LB tickets (or one board's sub-issues), runs one Opus 5.5 worker per ticket in parallel (decide, lb-triage-loop for bugs, lb-build-loop --worker to a draft PR), then finishes each PR with lb-build-loop --finish (browser check, review, merge when every gate passes), comments, and moves tickets to In QA or Dev Blocked with the reason. Never waits for input. Use when the runner says "sweep my tickets", "run the sweeper", "go over every ticket while I am away", or types /lb-sweep-loop [board link | LB-n,LB-m | mine].
argument-hint: "[mine | <board link or parent LB-n> | LB-a,LB-b,...] [--max N] [--no-merge]"
---

# lb-sweep-loop: every open ticket, while the runner is away

The runner is away (asleep, in a meeting) while this runs. **Never wait for input and never ask permission.**
Decide inside the rules, act, and report everything at the end.

Per ticket it is the same as `lb-ticket-loop` (decide, `lb-build-loop`, close out), split for parallel work: workers decide and
build with `lb-build-loop --worker` side by side; the lead finishes each PR with `lb-build-loop --finish` one at a time (one
browser) and does every Atlas write. Read `.claude/lb-loops/references/legal-brain.md`, `.claude/commands/lb-build-loop.md`
and `.claude/commands/lb-ticket-loop.md` first; they are the rules here.

## Input

- nothing or `mine`: the runner's own tickets (assignee: the runner's Atlas user, from `fetch_users` with `git config user.email`) in team 8646676203.
- a board link or parent `LB-<n>`: that parent's sub-issues.
- `LB-a,LB-b,...`: exactly those tickets.
- `--max N` (default 10): most tickets started in one run. `--no-merge`: stop each at a green, verified PR.

## State between runs

`~/.lb-sweep/state.json` keeps, per ticket: last verdict, reason, PR, and the ticket's `updatedAt` when it was
last tried. A ticket that ended `needs-pm`, `needs-backend` or failed **is not tried again until the ticket
changed** (new comment, new status, new description) since that run. This stops the old sweeper's habit of
retrying the same dead ticket three times. Each run's report goes to `~/.lb-sweep/reports/<date-time>.md`.

## Stage 0: preflight (once, about a minute)

Check each and write the result in the report. Never retry a failed check in a loop.
- Atlas reads work (`fetch_teams`). If not: the run cannot list tickets. Write the report, stop.
- `gh auth status` works, and `git -C <repo> fetch origin` works.
- Sign-in for browser checks: `python3 .claude/skills/dev-loop/scripts/run_tests.py --check-sign-in` from the repo
  root. If it fails, the run goes on, but **no PR is merged** (gate 4 cannot pass); each verified-pending PR is left
  ready for the runner with its test steps.
- Backend tools: `/ua:privacy-check` once, if any ticket in the list is expected to touch orbit. If it fails, backend
  tickets end `needs-backend` with the reason "tools unavailable this run", not a guess.

## Stage 1: list and sort

List the tickets (`fetch_issues` with a parent filter, or `list_issues` for the assignee; pages of 10 to 20).
Keep statuses Dev Todo, In Dev, Dev Blocked, Dev Review, and any "Rejected" status. Drop: parent tickets, tickets
held by another person, tickets skipped by the state rule above. For Dev Blocked: re-read the comments; if the
blocker was answered, it goes back in the list; if not, leave it. For Dev Review: if its PR is merged, move it to
In QA with a comment (stale status); if its PR is open, it joins stage 3 directly.

Order: Rejected first (QA is waiting), then Dev Todo by priority, then the rest. Take the first `--max`.

## Stage 2: workers, in parallel

Start one background `Agent` per ticket, **`model: "opus"`**, all in one message (at most 6 at a time; start the next
as one finishes). Each gets the worker brief below. Workers do not use the browser, do not start dev servers, and do
not write to Atlas; the lead does those, so there is one browser and one voice on the board.

> **Worker brief.** You take ONE Legal Brain ticket, LB-<n>. Read `.claude/lb-loops/references/legal-brain.md`,
> `.claude/commands/lb-build-loop.md`, step 1 of `.claude/commands/lb-ticket-loop.md`, then the repo's `CLAUDE.md`.
> 1. **Decide** as lb-ticket-loop step 1 says, but write nothing to Atlas. A bug whose cause is not plain from the code gets
>    `.claude/commands/lb-triage-loop.md` stages 1 to 5 first, with no browser (code, run history, orbit/QA compare).
>    Not `solvable`: stop and return the verdict and the exact comment text to post.
> 2. **Build** with `lb-build-loop LB-<n> "<brief>" --worker`: worktree, slice, change, local checks, draft PR. No dev server,
>    no browser, no merge, no Atlas writes. Never touch the main checkout or another `wt-*` folder.
> 3. **Return** lb-build-loop's result block (with the browser steps and states for the lead), plus the verdict line and the
>    triage report if one was made.

## Stage 3: finish each PR (lead, one at a time for the browser)

For each worker that returned a `draft` result, in the order they finish: `lb-build-loop LB-<n> --finish <PR>` (pass
`--no-merge` when given, and when preflight sign-in failed). It verifies in the browser (a failure goes back to that
worker with `SendMessage`, at most 2 rounds), runs a fresh Opus review, syncs main and merges when every gate holds.
While one browser check runs, reviews and CI waits for other tickets carry on.

## Stage 4: the board

For every ticket, close out with legal-brain.md's close-out table (comment through `sync_atlas.py comment`, fields, the
status move), using the worker's verdict or lb-build-loop's result. Update `state.json`.

## Stage 5: report

Write `~/.lb-sweep/reports/<date-time>.md` and send it with `SendUserFile` (status `proactive`), then end with the
same table as the last message:

| Ticket (Atlas link) | Verdict | PR | Checked how | Status now | Waits on |
|---|---|---|---|---|---|

Then: preflight results, test data made on any tenant, QA moves owed (orbit entities changed), tickets skipped by the
state rule and why, and anything that needs the runner first thing (sign in again, a PM question to chase).

## Stage 6: learn

If any ticket failed, was over-blocked, needed a second verify round, or a worker hit a tool problem, run
`lb-improve-loop this` (`.claude/commands/lb-improve-loop.md`) on this session before ending. A clean run skips it.

## Running it while away

Start it in a fresh session and leave: `/lb-sweep-loop`. To repeat it, `/loop 3h /lb-sweep-loop` in that session (each run
skips tickets that have not changed). Keep the laptop awake (the app's keep-awake setting).
