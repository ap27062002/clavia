---
slice: slice.legal-review-chat-point-to-the-control
kind: tasks
planner: main session (plan-tasks start.py not run)
date: 2026-12-04
status: built; plan-tasks blocked
skill_version: git:217936b40 files:15578cd5
---

# Tasks: slice.legal-review-chat-point-to-the-control (LB-1901)

**plan-tasks did not run.** `start.py` needs the slice's proofs agreed. Review round 2 of feat.review-table-chat (the last
round) left 2 blocking findings, handed to the person as F-2026-12-04-190221 and F-2026-12-04-190222, and
`feature_proofs.py agree` also refuses rows whose stored checks name fields with no table. The proof writer must fix those
rows; then start.py, the planner, weigh.py and check.py run. This is a follow-up of this PR.

The work below is already built and live on QA (qa.unifyapps.com, solution e_6af4bf612d067e7ff85c719f). It is recorded
here as done, with its evidence.

## Done

| id | task | side | entity | rows | evidence |
|---|---|---|---|---|---|
| task:overview-tells-edit-it-may-share-and-save | the table chat's overview tool tells Clavia that Edit people may share and save as template, and gives the owner's name | backend | automation: LB \| Review Table Chat Table | legal-review-table.c.may-share, legal-review-table.c.may-rename-duplicate-and-save, legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not | 6b11a0a752d0f03f2988ac58 v4 to v5, deploy 3; be:docs/features/review-tables/ledger-fix-overview-share.json (stub-runtime test of the changed Groovy step, writing nothing) |
| task:skill-answers-restore-with-the-restore-line | skill v8 answers a restore ask of an archived table with the Restore line, and uses role words that name the owner | backend | ai-agent: skill review-table-chat | legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table, legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not | skill e_6b11a29c0b62907895780251 v7 to v8 (live); be:docs/features/review-tables/ledger-fix-1901-skill.json |
| task:table-chat-agent-carries-the-same-lines | the table chat agent's instructions carry the same lines | backend | ai-agent: clavia_review_tables_agent | legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table | e_6b113846592ad16c7bbb8757 published v14 (was v11); be:docs/features/review-tables/ledger-publish-agent-v14.json |

## Not seen yet

- The new chat words have not been seen live by a Legal user in the copilot.

## Follow-ups

- 3 two-way questions open (questions.md).
- Main's ReviewTableScreen shows Share and Save to every role and has no Share click handler (hard-parts.md); app work.
- Fix the proof rows above, agree them, then run plan-tasks.
