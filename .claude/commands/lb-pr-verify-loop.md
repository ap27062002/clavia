---
description: Take ONE Legal Brain ticket that already has a PR, review it like one local session and merge it, then move the ticket to In QA, or write what is left at the end of the ticket's description. Rebuilds the PR as one commit on its latest base, runs the checks its change needs, one review (conflicts, screen, diff), then pushes with a lease and merges when CI is green. With --rebase-only (AI Factory input verify "false") it only merges the latest base into the PR's branch, settles the conflicts and pushes. Run as /lb-pr-verify-loop LB-n [--pr <n>] [--rebase-only] [--dry-run].
argument-hint: <LB-n> [--pr <n>] [--rebase-only] [--dry-run]
---

# lb-pr-verify-loop: from "it has a PR" to merged and In QA

The local twin of the AI Factory `legal-brain-pr-verify-loop`. Its `loop.json` holds the exact scripts.
Its step files are in `.claude/lb-loops/steps/pr-verify/`. Work in a worktree, never in the main checkout.

1. **Read.**
   a. Read the ticket: `get_issues` with description, links, custom fields.
   b. Find its PR by `pr_find.md`. First that fits: input `pr`; else a PR link on the ticket;
      else an open legal-brain PR whose title or body names the key (`gh pr list --search`).
   c. None: write "PR couldn't be found" at the end of the description and stop.
   d. `gh pr view` for state, head, base, title and files. Closed or merged: stop and say so.
   e. `--rebase-only` (verify "false"): run `bash .claude/lb-loops/scripts/refresh-pr.sh <n>` (add `--no-push` on a dry run).
      Exit 3: settle only the files it names by `settle.md`, commit, and push to the PR's own branch (a plain push,
      never a force push). Then report and stop: no rebuild, checks, review, merge or ticket change.
2. **Rebuild.** In a worktree on `origin/<base>`, `git merge --squash origin/<head>`: the PR's net change as ONE commit with the PR title.
   - Generated book files and the gap list take the base's copy, then run `build.py` and `join.py`.
   - Append-only notes keep both sides.
   - Lockfiles take the base's.
   - Keep `git diff $(git merge-base origin/<base> origin/<head>) origin/<head>` as the PR's own diff.
3. **Checks.**
   - `ci-local.sh` (or `check.py --changed-since origin/<base>` on another base).
   - `tsc -b` when app code changed.
   - `vitest related --run` on the changed app files.
   - A failure that also fails on the base is not the PR's.
4. **Review** by `review.md`:
   - understand the ticket, its book rows and the PR's diff;
   - resolve real conflicts knowing the PR's intent; commit one commit;
   - app change: sign in once, check the ticket's result on the changed screens;
   - read the rebuilt diff for scope, proofs and open PM questions.
   Never change what the PR does.
5. **Merge.** Only when the review passed:
   a. `git push --force-with-lease=<head>:<sha read in step 2> origin HEAD:<head>`.
   b. `gh pr ready`.
   c. Wait for CI on that sha.
   d. `gh pr merge <n> --squash --match-head-commit <sha>`. Never `--admin`.
   e. The base moved: rebuild onto it and try again.
6. **Ticket** by `ticket_note.md`.
   - Merged into main: comment with what was checked, move to In QA, set any empty fields (CLAUDE.md).
   - Not merged: add the 🤖 block at the end of the description (through `sync_atlas.py`).
     Dev Blocked only when the PM must answer.

Never merge with a red or pending check, a failed review, or a book gap. When unsure, do not merge.
