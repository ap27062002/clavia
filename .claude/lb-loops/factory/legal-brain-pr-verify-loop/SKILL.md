---
name: legal-brain-pr-verify-loop
description: AI Factory loop, started by hand with an LB ticket that already has a PR link. Reproduces the ticket's problem on main, checks the PR out and proves on the dev server that it fixes it, runs regression and a code review, then merges the PR and moves the ticket to In QA. When a gate fails it merges nothing and writes what is left at the end of the ticket's description.
---

# legal-brain-pr-verify-loop

Runs on AI Factory (id `e_6b0bef4609ddfd3dc55f0372`), started by hand. Its definition is `loop.json` next to this
file; its own step words are in `.claude/lb-loops/steps/pr-verify/`; verify, regression and review reuse
`.claude/lb-loops/steps/build/`. It follows `.claude/commands/lb-pr-verify-loop.md`.

| stage | steps |
|---|---|
| read | `checkout` → `ticket_read` (Atlas) → `pr_search` (`gh pr list` for PRs naming the key) → `pr_find` (input `pr`, else the PR on the ticket, else an open PR from the search; none: "PR couldn't be found" goes at the end of the description) → `pr_info` (`gh pr view`: state, head, files, checks) |
| before | `setup` (main) → `repro` (show the problem on main, or say why no repro is needed) |
| after | `pr_checkout` (the PR branch, setup again) → `verify` (each repro step now right, plus the ticket's checks) |
| safety | `regression_plan` → `regression` (book, types, lint, tests, build) → `regression_browser` → `review` |
| decide | `judge`: 8 gates (PR open, CI green, repro, verify, regression, review, no book gap, scope) |
| act | `merge` (`gh pr ready` + `gh pr merge --squash`, never `--admin`) only when every gate passes and dryRun is not true |
| ticket | `ticket_note` → `ticket_comment`, `ticket_description` (a 🤖 block added at the end, nothing removed), `ticket_status` (In QA after a merge, Dev Blocked when the PM must answer) → `report` |
