---
description: Unattended Legal Brain ticket sweep. Lists the runner's open LB tickets (or one board's sub-issues), runs one Opus 5.5 worker per ticket in parallel (decide, lb-triage-loop for bugs, lb-build-loop --worker to a draft PR), then finishes each PR with lb-build-loop --finish (browser check, review, merge when every gate passes), comments, and moves tickets to In QA or Dev Blocked with the reason. Never waits for input. Use when the runner says "sweep my tickets", "run the sweeper", "go over every ticket while I am away", or types /lb-sweep-loop [board link | LB-n,LB-m | mine].
argument-hint: "[mine | <board link or parent LB-n> | LB-a,LB-b,...] [--max N] [--no-merge]"
---

# lb-sweep-loop: every open ticket, while the runner is away

The runner is away. **Never wait for input. Never ask permission.** Decide inside the rules, act, report at the end.

Per ticket it is `lb-ticket-loop` (decide, `lb-build-loop`, close out), split for parallel work:
- workers decide and build with `lb-build-loop --worker`, side by side;
- the lead finishes each PR with `lb-build-loop --finish`, one at a time (one browser), and does every Atlas write.

The rules are in `.claude/lb-loops/references/legal-brain.md`, `.claude/commands/lb-build-loop.md` and
`.claude/commands/lb-ticket-loop.md`. Read them first.

## Input

| argument | tickets |
|---|---|
| nothing or `mine` | the runner's own tickets in team 8646676203 (assignee: the runner's Atlas user, from `fetch_users` with `git config user.email`) |
| a board link or parent `LB-<n>` | that parent's sub-issues |
| `LB-a,LB-b,...` | exactly those tickets |

- `--max N` (default 10): most tickets started in one run.
- `--no-merge`: stop each at a green, verified PR.

## State between runs

- `~/.lb-sweep/state.json` keeps, per ticket: last verdict, reason, PR, and the ticket's `updatedAt` when last tried.
- A ticket that ended `needs-pm`, `needs-backend` or failed **is not tried again until the ticket changed**
  (new comment, status or description) since that run.
- Each run's report goes to `~/.lb-sweep/reports/<date-time>.md`.

## Stage 0: preflight (once, about a minute)

Check each. Write the result in the report. Never retry a failed check in a loop.

| check | if it fails |
|---|---|
| Atlas reads (`fetch_teams`) | cannot list tickets: write the report, stop |
| `gh auth status` and `git -C <repo> fetch origin` | note it |
| browser sign-in: `python3 .claude/skills/dev-loop/scripts/run_tests.py --check-sign-in` from the repo root | go on, but **merge no PR** (gate 4 cannot pass). Leave each verified-pending PR ready for the runner with its test steps |
| backend tools: `/ua:privacy-check` once, if any ticket is expected to touch orbit | backend tickets end `needs-backend`, reason "tools unavailable this run", not a guess |

## Stage 1: list and sort

1. List: `fetch_issues` with a parent filter, or `list_issues` for the assignee. Pages of 10 to 20.
2. Keep statuses Dev Todo, In Dev, Dev Blocked, Dev Review, and any "Rejected" status.
3. Drop parent tickets, tickets held by another person, and tickets skipped by the state rule above.
4. Dev Blocked: re-read the comments. Blocker answered: it goes back in the list. Not answered: leave it.
5. Dev Review: PR merged: move it to In QA with a comment (stale status). PR open: it joins stage 3 directly.
6. Order: Rejected first (QA is waiting), then Dev Todo by priority, then the rest. Take the first `--max`.

## Stage 2: workers, in parallel

1. Start one background `Agent` per ticket, **`model: "opus"`**, with the worker brief below, all in one message.
   At most 6 at a time; start the next as one finishes.
2. Workers use no browser, start no dev server, and write nothing to Atlas.
   The lead does those: one browser, one voice on the board.

> **Worker brief.** You take ONE Legal Brain ticket, LB-<n>. Read `.claude/lb-loops/references/legal-brain.md`,
> `.claude/commands/lb-build-loop.md`, step 1 of `.claude/commands/lb-ticket-loop.md`, then the repo's `CLAUDE.md`.
> 1. **Decide** as lb-ticket-loop step 1 says, but write nothing to Atlas.
>    A bug whose cause is not plain from the code first gets `.claude/commands/lb-triage-loop.md` stages 1 to 5,
>    with no browser (code, run history, orbit/QA compare).
>    Not `solvable`: stop. Return the verdict and the exact comment text to post.
> 2. **Build** with `lb-build-loop LB-<n> "<brief>" --worker`: worktree, slice, change, local checks, draft PR.
>    No dev server, no browser, no merge, no Atlas writes. Never touch the main checkout or another `wt-*` folder.
> 3. **Return** lb-build-loop's result block (with the browser steps and states for the lead),
>    plus the verdict line and the triage report if one was made.

## Stage 3: finish each PR (lead, one at a time for the browser)

1. For each worker that returned a `draft` result, in the order they finish: `lb-build-loop LB-<n> --finish <PR>`.
   Pass `--no-merge` when given, and when preflight sign-in failed.
2. It verifies in the browser, runs a fresh Opus review, syncs main, and merges when every gate holds.
3. A browser failure goes back to that worker with `SendMessage`. At most 2 rounds.
4. While one browser check runs, reviews and CI waits for other tickets carry on.

## Stage 4: the board

For every ticket, close out with legal-brain.md's close-out table (comment through `sync_atlas.py comment`, fields,
status move), from the worker's verdict or lb-build-loop's result. Then update `state.json`.

## Stage 5: report

1. Write `~/.lb-sweep/reports/<date-time>.md`. Send it with `SendUserFile` (status `proactive`).
2. End with this table as the last message:

| Ticket (Atlas link) | Verdict | PR | Checked how | Status now | Waits on |
|---|---|---|---|---|---|

3. Then: preflight results; test data made on any tenant; QA moves owed (orbit entities changed);
   tickets skipped by the state rule, and why; what the runner needs first thing (sign in again, a PM question to chase).

## Stage 6: learn

A ticket failed, was over-blocked or needed a second verify round, or a worker hit a tool problem?
Run `lb-improve-loop this` (`.claude/commands/lb-improve-loop.md`) on this session before ending. A clean run skips it.

## Running it while away

- Start it in a fresh session and leave: `/lb-sweep-loop`.
- Repeat it: `/loop 3h /lb-sweep-loop` in that session. Each run skips unchanged tickets.
- Keep the laptop awake (the app's keep-awake setting).
