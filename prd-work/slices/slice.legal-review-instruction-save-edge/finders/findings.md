---
finder: findings
slice: slice.legal-review-instruction-save-edge
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The findings still say no automation does Review tables and every part-10 page is ours no-code-yet, while the Review Table Instruction automation v2 runs on QA with its 20 patterns | the save page keeps ours no-code-yet, so no as-built row holds what v2 refuses; a later edit of the patterns, or of the book's refusal rule, has nothing to be compared with, and the book check cannot see the drift | findings:part-10-review-tables.md "No backend object, automation or screen does Review tables" |
| findings.2 | What the chat skill does is read from the skill's own words, not proved: the same doubt the findings hold for Clavia's skills applies to skill review-table-chat v8, whose instruction refusal was never run in a chat | half of this change is the chat writing no instruction block for a who-may or verify rule; the v8 tests ran as a builder who is not Legal, so every chat case stopped before the instruction step | findings:before-2026-11-15.md "read from the skills' own words, not proved"; be:docs/features/review-tables/ledger-fix-1901-skill.json "they need a Legal QA user in the copilot after publish" |
