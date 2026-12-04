---
slice: slice.legal-review-instruction-save-edge
kind: tasks
planner: main session (plan-tasks start.py not run)
date: 2026-12-04
status: built; plan-tasks blocked
skill_version: git:217936b40 files:15578cd5
---

# Tasks: slice.legal-review-instruction-save-edge (LB-1871)

**plan-tasks did not run.** `start.py` needs the slice's proofs agreed. The 4 proof rows of feat.review-table-chat-changes
passed review round 2 with no blocking finding, but `feature_proofs.py agree` refuses them: the row
proof.rt-instruction-a-review-person-is-refused-and-the-same-person-with-edit-saves has an `api` check that names no field,
and the other rows name stored fields with no table. The proof writer must fix those rows; then start.py, the planner,
weigh.py and check.py run. This is a follow-up of this PR.

The work below is already built and live on QA (qa.unifyapps.com, solution e_6af4bf612d067e7ff85c719f). It is recorded
here as done, with its evidence.

## Done

| id | task | side | entity | rows | evidence |
|---|---|---|---|---|---|
| task:instruction-refuses-only-who-may-and-verify-rules | the instruction save refuses only a rule about who may do what on the table, or about verifying, and saves reading rules that name share, access or role | backend | automation: LB \| Review Table Instruction | legal-review-instruction.save.r.a-rule-it-cannot-follow, legal-review-instruction.r.what-an-instruction-can-change, legal-review-instruction.save.t.cant-save-that, legal-review-instruction.save.k.bad-input, legal-review-instruction.save.x.verify-them-yourself | 6b11a26652d0f03f29894195 v1 to v2, deploy 3; be:docs/features/review-tables/ledger-fix-1871-1792.json (stub-runtime test: the changed Groovy step run on QA's Groovy runtime with stubbed inputs through run_connector_operation, writing nothing) |
| task:instruction-gate-keeps-review-out | save, change and remove still refuse anyone who may not change columns, with the book's words | backend | automation: LB \| Review Table Instruction | legal-review-instruction.save.r.owner-edit-and-legal-admin-only, legal-review-instruction.save.t.not-allowed, legal-review-instruction.save.k.who-may, legal-review-instruction.save.k.server-check, legal-review-instruction.save.x.lena-asks-for-an-instruction | unchanged gate; stub-runtime test refuses a Review person; a real test-lane run as the builder (not Legal) stops with NOT_ALLOWED; a Legal user's save was seen working on localhost:5990 as hk3 |
| task:chat-writes-no-verify-instruction | Clavia writes no instruction block for a who-may or verify rule and replies only with the can't-save words | backend | ai-agent: skill review-table-chat | conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes | skill e_6b11a29c0b62907895780251 v7 to v8 (live); agent e_6b113846592ad16c7bbb8757 published v14; be:docs/features/review-tables/ledger-fix-1901-skill.json |

## Not seen yet

- The refusal path has not been seen live by a Legal user (only the stub-runtime test).

## Follow-ups

- dec.2026-12-04.a-flag-rule-is-refused-a-needs-review-rule-is-saved (two-way, this slice) says a flag rule ("remove flags
  from answers you agree with") is refused. v2 saves it today, so the automation needs a v3 for that rule. Its fresh decision
  review (make-decisions D16) has not run.
- The v2 patterns still give some false refusals and false saves (hard-parts.md); a follow-up slice is proposed.
- Fix the proof rows above, agree them, then run plan-tasks.
