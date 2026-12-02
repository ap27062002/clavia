---
name: legal-brain-pr-verify-loop
description: AI Factory loop, started by hand with an LB ticket that already has a PR. Rebuilds the PR as one commit on its latest base, runs the book check, types and the tests related to what it changed, has one agent review it like a single local session (resolving any real conflict, checking the screen for an app change), then pushes it with a lease, waits for CI and merges it, and moves the ticket to In QA. When something fails it merges nothing and writes what is left at the end of the ticket's description.
---

# legal-brain-pr-verify-loop

Runs on AI Factory (id `e_6b0bef4609ddfd3dc55f0372`), started by hand.
Its definition is `loop.json` next to this file. Its own step words are in `.claude/lb-loops/steps/pr-verify/`.
It follows `.claude/commands/lb-pr-verify-loop.md`.

One PR is verified the way one engineer reviews it locally: about 5 minutes for a book-only PR, 15 to 25 for an app change.
There is no AI judge: one review agent decides, and a script refuses a bad push.

| stage | steps |
|---|---|
| read | `checkout` → `ticket_read` (Atlas) → `pr_search` (script `scripts/prverify-pr-search.sh`: `gh pr list` for PRs naming the key, and its pick: the open one, key in the title first, then the highest) → `pr_find` (input `pr`, else the PR on the ticket, else the search's pick; none: "PR couldn't be found" goes at the end of the description) → `pr_info` (`gh pr view`: state, head, base, title, files, checks) |
| rebuild | `rebuild` (script): the PR's net change as ONE commit on the latest `origin/<base>` (`git merge --squash`; not a merge of main, not a commit-by-commit rebase). Generated book files and the gap list take the base's copy and are rebuilt. Append-only notes keep both sides. Lockfiles take the base's. Real conflicts stay in the tree with markers. Writes `.loop/pr-original.diff` and the kind (`book`, `ui`, `backend`, `other`). For a `ui` PR it installs the app and starts the dev server |
| checks | `checks` (script, when there is no real conflict): `ci-local.sh` (book check on changed pages, gap list, JSON, markers), `tsc -b` for an app change, `vitest related --run` on the changed app files. What fails on the base too goes in `failsOnBase`, not against the PR |
| resolve | `resolve` (one `coder` agent, only when the rebuild left real conflicts): settles them knowing the PR's intent, keeps both sides, commits one commit. Then `checks_resolved` (script) runs the same checks on that commit |
| review | `review_facts` (script `scripts/prverify-facts.sh`): whether the screen is checked (skipped for a non-`ui` PR, and for a `chore/loop-*` PR whose app files had no conflict and were not touched by the base since), the app files, and scope hits (`.claude/skills/` or `.claude/scripts/` files, a lockfile with no package change, added lines that look like a secret). Then `review` (one `coder` agent): understand the ticket, book rows and the PR's diff; for a `ui` PR sign in once and check the ticket's result on the changed screens; read the rebuilt diff for scope, book proofs and open PM questions. Edits nothing, never pushes |
| merge | `push_merge` (script, when review passes and dryRun is not true): refuses markers, more than one commit on the base, or a blocking book check. Then `git push --force-with-lease` to the PR branch, `gh pr ready`, waits for CI on the pushed sha, `gh pr merge --squash --match-head-commit` (never `--admin`). The base moved: rebuild by script onto it and try again, up to 3 times. A real conflict stops it |
| rebase only | input `verify: "false"` (default `"true"` = everything in this table, unchanged): `refresh` (script, `scripts/refresh-pr.sh`): merges the latest base INTO the PR's own branch (a merge commit, no squash, no force push); generated book files and the gap list take the base's copy and are rebuilt, append-only notes keep both sides; pushes. Real conflicts: `settle` (one `coder` agent) settles only the named files by the same rules as `/rebase-pr`, commits on pr-head, never pushes; `refresh_push` (script) refuses markers or a head that drops the PR's commits, then a plain push. Then straight to `report`: no rebuild, checks, review, merge, PR comment or ticket change |
| ticket | `pr_comment` (review failed) → `ticket_note` → `ticket_comment`, `ticket_description` (a 🤖 block added at the end, nothing removed), `ticket_status` (In QA after a merge into main, Dev Blocked when the PM must answer) → `report` |

A stacked PR has another open PR's branch as its base. It is rebuilt onto that branch the same way. Its merge does not move the ticket.
