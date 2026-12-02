---
name: legal-brain-sweep-loop
description: AI Factory loop, started by hand when a person wants their board cleared now instead of waiting for the Frontend Router. Takes every open Legal Brain ticket assigned to them, skips tickets already taken (In Dev or later, a build or triage run going, an open PR), starts legal-brain-build-loop and legal-brain-triage-loop child runs in parallel (max input, default 10), asks PM once per ticket with every question in one comment, and reports one table. Moves no ticket and merges nothing.
---

# legal-brain-sweep-loop

Runs on AI Factory (loop `e_6b0b10da09ddfd3dc553363a`), started by hand with an `assignee`.
Its definition is `loop.json` next to this file.

- It follows the decide part of `.claude/commands/lb-sweep-loop.md`.
- It keeps the person as assignee. It moves no ticket and merges nothing. The child runs open the PRs.
- With `dryRun` true (the default) it only lists, sorts and reports.
- `pre_sort` (`scripts/sweep-context.sh` + `scripts/sweep-sort.py`) drops other people's tickets and skips In Dev or
  later, off-list statuses and parents by script, and gives the `sort` agent only the rest, with the runs going,
  open PRs and main commits that name each key.
- `dispatch_plan` (`scripts/sweep-dispatch.py`) writes the exact Start Loop Run calls (max applied); `dispatch` only makes them.
