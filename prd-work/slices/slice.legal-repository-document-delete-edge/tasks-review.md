---
id: tasks-review.legal-repository-document-delete-edge
kind: tasks-review
slice: slice.legal-repository-document-delete-edge
reviewed_by: sonnet-size-checker
verdict: pass
goes_to: none
cost: 1 reader run of check.py, 1 of judged.py, cross-read of the sibling slice's tasks.md; about 10 minutes
task_count: 18
range: 10 to 19
judged: 2becc8b5c846263e0d681ad97be9e392116ba688d698af10fe0e58080a982d59
---

# Size check: slice.legal-repository-document-delete-edge

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (dec.2026-11-12.repository-depth) | yes |
| c.rows | rows to cover | 8 | counted section 3's row-list comment: 8 rows | yes |
| c.nobuild | rows that need no build | 8 | counted section 4: 8 rows | yes |
| c.build-rows | rows to build | 0 | 8 - 8 = 0 | yes |
| c.proofs | proofs | 10 | counted the proof list in section 3's comment: 10 | yes |
| c.build-items | build items | 0 | section 2 is explicitly "None: this slice has no build items" | yes |
| c.count | tasks | 18 | 18 rows in the table | yes, inside 10 to 19 |
| c.check | check.py | 0 blocking | ran it myself: 0 blocking, 18 tasks, range 10-19 | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.delete.r.when-the-delete-is-made | task:edge-held-on-server-stored / -screen | correctly a test-only task, no build item, and the task cell itself says "this mechanism's own build is planned under slice.legal-repository-document-delete (task:delete-held-schedule-confirm there), not duplicated here" | this slice's own section 2 and section 6; cross-checked against slice.legal-repository-document-delete/tasks.md, which does carry task:delete-held-schedule-confirm for the same row |
| s.2 | legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows | task:edge-browser-cutoff-stored / -screen | same: test-only, explicitly deferring the build to the sibling slice's task:delete-held-schedule-confirm | section 4 row and section 6 note; cross-checked against the sibling slice |
| s.3 | legal-repository-document.delete.k.same-time | task:edge-browser-cutoff-stored | correctly carried as a no-build row riding on the same test task, with a stated reason ("settled by the same decision as the browser-cut-off rule") rather than a separate task | section 4 row for delete.k.same-time |
| s.4 | legal-repository-document.delete~legal-repository-import.l.document (section 4) | task:edge-gone-for-good-cascade-stored | yes: the deployed automation's `n_idel` node ("The import it came from") already cascades the import on erase | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json, n_idel node title |
| s.5 | legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted (section 4) | task:edge-in-process-refused-screen/-stored | yes, same `n_plan` groovy "is still being imported." branch verified for the sibling slice applies here too, since it's the same automation and same rule | same file, n_plan groovy |
| s.6 | proof.repository-two-people-delete-the-same-document-at-once-the-first-message-wins (oracle `screen, stored`) | task:edge-two-people-delete-race-screen + -stored | yes, correctly two tasks matching the oracle's screen and stored parts | prd/proofs.md oracle column for this proof |
| s.7 | section 2 ("None: this slice has no build items...") | — | confirmed true: every row this slice covers is either already built (UI PR, deployed cascade) or defers its build to the sibling slice, and section 1 agrees (build items 0, layers 0) | section 1, section 2, section 4, section 6 of this file |

That is 7 opened items against 0 build rows and 8 no-build rows plus a proof-agent check — well past the 1-in-5 and 5-row floors, and every section-4 "see <sibling slice>" deferral was independently checked against that sibling's own tasks.md rather than taken on trust.

## 3. Send back
None: nothing to send back. The slice correctly carries zero build items; both rows that share the held-schedule mechanism with slice.legal-repository-document-delete are test-only here, each pointing by name at the build task in that sibling slice (task:delete-held-schedule-confirm), and no task in this slice duplicates it. Section 6 states this plainly, as the task asked to check for.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.
