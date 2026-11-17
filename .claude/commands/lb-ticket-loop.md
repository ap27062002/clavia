---
description: Take ONE Legal Brain Atlas ticket from link to merged and In QA - read it, decide if it is solvable now (lb-triage-loop first for a bug whose cause is not plain), build it with lb-build-loop (worktree, slice, fix, browser check, review, PR, merge), then comment and move the ticket. Use when the runner gives an LB ticket link or key and asks to go through it, check if it is solvable, fix it, create a PR, verify on local, or "do the usual" for it; or types /lb-ticket-loop <link or key>.
argument-hint: <Atlas ticket link or LB-n> [--qa] [--no-merge]
---

# lb-ticket-loop: one ticket, start to In QA

The runner uses this for the one ticket they are working on. It replaces the prompt typed every time:
"go through the ticket, check if it is solvable, if solvable create a PR, verify on local server, review,
merge if safe with no regressions, move to In QA and comment".

It is three calls: **decide → `lb-build-loop` → close out**. Read `.claude/lb-loops/references/legal-brain.md` (facts, verdict
table, gates, close-out) and `.claude/commands/lb-build-loop.md` first.

## Input

`$ARGUMENTS`: an Atlas link or `LB-<n>`. In a link, `issueIdOrIdentifier=LB-<n>` is the ticket; a bare
`/issue/LB-<n>/` path is the ticket when there is no `issueIdOrIdentifier`. `--qa` and `--no-merge` pass to lb-build-loop.

## How it talks to the runner

- **No permission asks between steps.** Act, then report. Ask only for a one-way door (a question card for the PM,
  never answered by you) or a sign-in the test cookie cannot give (once, with the address; never a pasted cookie).
- One short status line per step (`2/3 build: browser check on :5641`), so the runner can follow from a phone.
- "done?" / "status": answer from the steps below, with links.

## Steps

**1. Decide.** Fetch the ticket (`fetch_issue_details`), its comments with replies (`fetch_comments`), PRs that name
it (`gh pr list --search "LB-<n>" --state all`), the book pages and PM answers it touches, and the prototype screen.
- **A bug whose cause is not plain from the code** (QA Rejected, reopened, "works on orbit not QA", a failing call):
  run `lb-triage-loop` with `--report-only` first; its report becomes the brief.
- Give the verdict from legal-brain.md in two lines. Anything but `solvable`: close out (legal-brain.md), report, stop.
- `solvable`: move the ticket to **In Dev** (assigned to the runner if unassigned) and say in one line what will change.

**2. Build.** Run `lb-build-loop LB-<n> "<brief>"` in full mode (pass `--qa` / `--no-merge`). The brief is the verdict line
or the triage report. Wait for its result block.

**3. Close out.** Use lb-build-loop's `result` with legal-brain.md's close-out table: comment through
`sync_atlas.py comment`, set empty fields, move the ticket. `QA move: owed` goes in the comment and the report.

## Report (last message)

| Ticket | Verdict | PR | Checked how | Status now |
|---|---|---|---|---|

Then: the local address and the test steps, test data made, anything owed (QA move, PM question, backend change).

**Learn.** If this run had a miss (the runner corrected something, a gate failed late, a step was retried, the runner had to do a
step himself), finish with `lb-improve-loop this`. A clean run skips it.
