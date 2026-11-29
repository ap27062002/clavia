---
description: Take ONE Legal Brain ticket that already has a PR, prove the PR fixes it and breaks nothing, then merge it and move the ticket to In QA, or write what is left at the end of the ticket's description. Reproduces the problem on main first, checks the PR on a local dev server, runs regression and a code review. Run as /lb-pr-verify-loop LB-n [--pr <n>] [--dry-run].
argument-hint: <LB-n> [--pr <n>] [--dry-run]
---

# lb-pr-verify-loop: from "it has a PR" to merged and In QA

The local twin of the AI Factory `legal-brain-pr-verify-loop`. Its steps are the files in
`.claude/lb-loops/steps/pr-verify/` (verify, regression and review reuse `.claude/lb-loops/steps/build/`); follow them in
this order, in a worktree, never in the main checkout.

1. **Read.** The ticket (`get_issues` with description, links, custom fields). Find its PR (`pr_find.md`): input `pr`, else a PR link on the ticket, else an open legal-brain PR whose title or body names the key (`gh pr list --search`). None: write "PR couldn't be found" at the end of the description and stop. `gh pr view`
   for state, head branch, files and checks. No PR, or the PR is closed or merged: stop and say so.
2. **Before.** `bash .claude/lb-loops/scripts/wt.sh LB-<n>` (fresh `origin/main`). Reproduce the problem on main as
   `repro.md` says, with screenshots.
3. **After.** Check out the PR's head branch in that worktree, restart the dev server, and do `verify.md`: every repro
   step now shows the right result, plus the ticket's own checks.
4. **Safety.** `regression_plan.md`, then types, lint, tests, build and the book check, then the regression screens,
   then `review.md` (a fresh reviewer, `code-review` skill at high effort).
5. **Decide.** `judge.md`: 8 gates. All pass: `gh pr ready <n>` and `gh pr merge <n> --squash` (never `--admin`).
6. **Ticket.** Merged: comment with what was checked, move to In QA, set any empty fields (CLAUDE.md). Not merged:
   add the 🤖 block from `ticket_note.md` at the end of the description (through `sync_atlas.py`), Dev Blocked only
   when the PM must answer.

Never merge with a red or pending check, a failed gate, or a book gap. When unsure, do not merge.
