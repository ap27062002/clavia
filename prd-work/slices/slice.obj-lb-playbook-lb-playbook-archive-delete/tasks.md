---
id: tasks.obj-lb-playbook-lb-playbook-archive-delete
kind: tasks
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
change: chg.2026-11-13.lb-642-playbook-hard-delete
planned_by: task-planner-lb642
status: draft
---

# Tasks: slice.obj-lb-playbook-lb-playbook-archive-delete

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.playbooks-archive-and-delete | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 46 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 5 | section 4 |
| rows to build | 41 | rows to cover minus section 4 |
| proofs | 0 | <book>/proofs.md |
| build items | 2 | section 2 |
| layers | 2 | automation, page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 14 to 82 | weigh.py, the size sum in SKILL.md |
| first range | 14 to 82 | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: LB \| playbook.archive | automation | the delete must run for every playbook, published or contract-used, and let the owner or a legal admin in | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Remove a page of its clause rows" | 6ae182ccf0959a6e5a711f6f |
| code-app: Legal Brain app | page | the list row menu, the title menu and the confirm dialog must show Delete to the owner or a legal admin, and say the delete is permanent | fe:clavia/playbooks/ConfirmDeletePlaybook.tsx "This will permanently delete" | fe |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:delete-runs-for-every-playbook | the automation deletes every clause row, every version row and the playbook row for any playbook, published or named by contracts, copies nothing onto a review, and never archives instead (version 5) | backend | automation: LB \| playbook.archive | obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional, obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | proof.playbook-delete-owner-erases-a-published-contract-used-playbook | none | automation | ua:automation-agent | paging: clause and version rows are removed 500 a page in rounds until none is left (unchanged) | none |
| task:delete-lets-the-owner-or-a-legal-admin-in | the automation runs a delete for the playbook's owner or a legal admin (Legal team and Teams by Roles Admin role) and refuses anyone else, writing nothing | backend | automation: LB \| playbook.archive | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes, obj-lb-playbook.c.delete-is-real | proof.playbook-delete-lawyer-neither-owner-nor-admin-is-refused | none | automation | ua:automation-agent | none: one roles read per call | none |
| task:screens-show-delete-to-the-owner-or-a-legal-admin | in app/src/clavia/playbooks/playbookListRules.ts, playbookTitleMenu.ts and app/src/clavia/artifact/viewers/PlaybookArtifact.tsx, Delete shows on the list row and the title menu for the owner or a legal admin (mayDeletePlaybook in app/src/data/playbookAccess.ts; searched: isLegalAdmin in app/src/data) and for nobody else; callers: rowMenuItems, titleMenuItems in app/src/clavia | frontend | code-app: Legal Brain app | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes, obj-lb-playbook.lb-playbook-archive-delete.t.list-item | proof.playbook-delete-legal-admin-sees-and-deletes | none | page | ua:code-app-agent | none: reads the row already listed | none |
| task:confirm-says-permanent-and-no-archived-toast | in app/src/clavia/playbooks/ConfirmDeletePlaybook.tsx the question says the delete is permanent, with clauses and versions, even if published or used; deleteWithUndo.ts no longer shows the archived toast; callers: useConfirmDeletePlaybook, deleteWithUndo in app/src/clavia: PlaybooksListScreen.tsx and PlaybookArtifact.tsx, both in this slice | frontend | code-app: Legal Brain app | obj-lb-playbook.lb-playbook-archive-delete.t.confirm, obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast, obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first | proof.playbook-delete-confirm-dialog-words | none | page | ua:code-app-agent | none: no read | none |
| task:test-owner-erases-a-published-used-playbook | a test run proves proof.playbook-delete-owner-erases-a-published-contract-used-playbook: the playbook, its clauses and versions are gone, and the contract and review rows are unchanged | test | test: owner deletes a published contract-used playbook | obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional, obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | proof.playbook-delete-owner-erases-a-published-contract-used-playbook | task:delete-runs-for-every-playbook | test | ua:automation-agent | none: one playbook | none |
| task:test-legal-admin-deletes | a test run proves proof.playbook-delete-legal-admin-sees-and-deletes: a legal admin who owns neither playbook sees Delete in both menus and deletes both | test | test: a legal admin deletes two playbooks she does not own | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | proof.playbook-delete-legal-admin-sees-and-deletes | task:delete-lets-the-owner-or-a-legal-admin-in, task:screens-show-delete-to-the-owner-or-a-legal-admin | test | ua:automation-agent | none: the setup's playbooks only | none |
| task:test-lawyer-is-refused | a test run proves proof.playbook-delete-lawyer-neither-owner-nor-admin-is-refused: no Delete for the lawyer, and the server refuses the call | test | test: a lawyer who is neither owner nor admin tries to delete | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | proof.playbook-delete-lawyer-neither-owner-nor-admin-is-refused | task:delete-lets-the-owner-or-a-legal-admin-in, task:screens-show-delete-to-the-owner-or-a-legal-admin | test | ua:automation-agent | none: one playbook | none |
| task:test-confirm-dialog-words | a test run proves proof.playbook-delete-confirm-dialog-words: the question's words at 1280 px and 390 px, and Cancel changes nothing | test | test: the delete question's words | obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first, obj-lb-playbook.lb-playbook-archive-delete.t.confirm | proof.playbook-delete-confirm-dialog-words | task:confirm-says-permanent-and-no-archived-toast | test | ua:automation-agent | none: one playbook | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | the clause rows already go before the playbook row | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Remove a page of its clause rows" | delete the published playbook Vendor MSA with 3 clauses | task:test-owner-erases-a-published-used-playbook |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | the version rows already go before the playbook row | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Remove a page of its version rows" | the same delete, which has version 1 | task:test-owner-erases-a-published-used-playbook |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | unchanged keep | see obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | the same delete | task:test-owner-erases-a-published-used-playbook |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | unchanged keep | see obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | the same delete | task:test-owner-erases-a-published-used-playbook |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | unchanged keep | see obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | the same delete | task:test-owner-erases-a-published-used-playbook |

## 5. Read limits
| limit | where | reads | handled by |
|---|---|---|---|
| 500 | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Remove a page of its clause rows" | clause and version rows of the playbook, a page at a time | task:delete-runs-for-every-playbook |

## 6. Notes for the person
- The history row of a delete (obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row) is not built here; it stays its own slice, slice.obj-lb-playbook-delete-erases.
- plan-tasks' start.py and weigh.py stop at P20: the feature's proof rows are draft, not agreed (the 4 rows of this slice are draft too, and 59 other rules of feat.playbooks-archive-and-delete have none). The range is not weighed and no size checker has passed this plan; run the proofs step for the feature, then start.py, weigh.py and a fresh size checker.
- Archive and Restore are still the owner's alone in version 5 and on the screens, though the book gives them to a legal admin too; that is a similar miss (bug.playbook-delete-archives-instead), out of this slice.
