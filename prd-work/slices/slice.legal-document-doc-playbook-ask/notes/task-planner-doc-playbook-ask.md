# Notes: task-planner-doc-playbook-ask (plan-tasks S5, 2026-11-10)

## Rows to send back
None. Every row of cases.md and chg.md has a task or a section 4 row.

## Questions
None new. Five one-way questions stay open (questions.md); seven tasks name them in `waits on` and nothing here decides them.

## Skill problems met (not filed: this run may write only in the slice folder)
- P20 stops on three rules the slice reaches only through context or `see` source cells of cases.md
  (legal-document.edit-in-place.r.word-and-the-page-edit-at-once, legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract)
  and on one decided rule with `proofs: []` (legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval).
  The planner cannot pass it; write-proofs must add rows, or slice_ids should not count rules named only as context.
- plan-tasks has no entity kind, layer or agent for an AI agent (ua:agent-builder), so LB-555 (clavia_agent instructions) gets no task.
- The inventory reads backend/ on disk only; an automation that runs on the tenant with no copy on disk
  (LB review.analyse_document) has no id, so section 2 must call it `new, searched:` though nothing new is made.
- P09 counts one row once per entity, and a code app is one entity, so tickets that each touch the same rule on the
  page (LB-546, LB-550, LB-551 all serve where-a-run-is-kept / the run) must split the rows between them by hand.
