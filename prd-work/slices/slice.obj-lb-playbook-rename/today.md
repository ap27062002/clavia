---
slice: slice.obj-lb-playbook-rename
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-pb-batch
made_at: 2026-11-02T22:20:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a playbook rename keeps the old name when blank and is written by an automation that checks the editor (LB-310)

## 1. The ask

Ticket LB-310, from the gap rows of this slice. Shared rule: obj-lb-playbook.r.every-write-checks-the-editor with the condition obj-lb-playbook.c.may-edit.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:obj-lb-playbook.rename | access | obj-lb-playbook.rename | The Rename dialog, the header name and the sheet title write the name from the browser. No automation checks that the person may edit the playbook (obj-lb-playbook.r.every-write-checks-the-editor is decided). |
| seed:obj-lb-playbook-the-sheet-s | rule-differs | obj-lb-playbook.rename.r.a-blank-name | The sheet title field writes whatever is typed into the draft, an empty name too, and the save writes it. The dialog and the header keep the old name. |

Seeds given to find_touched.py: the book ids of the gap rows, obj-lb-playbook.r.every-write-checks-the-editor, obj-lb-playbook.c.may-edit.

## 2. Rows it touches

| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.close | part-1-chat/canvas/close.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| canvas.close~canvas.l.playbook | part-1-chat/canvas/close.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| canvas.l.playbook | part-1-chat/canvas/00-about.md | reads | points at obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| canvas.open-playbook~canvas.l.playbook | part-1-chat/canvas/open-playbook.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| canvas.set-version | part-1-chat/canvas/set-version.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| canvas.set-version~canvas.l.playbook | part-1-chat/canvas/set-version.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | reads | points at obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| chat-thread.playbook-thread | part-1-chat/chat-thread/playbook-thread.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| chat-thread.playbook-thread~chat-thread.l.playbook | part-1-chat/chat-thread/playbook-thread.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| legal-request.l.playbook | part-4-requests/legal-request/00-about.md | reads | points at obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | thing of obj-lb-playbook.r.every-write-checks-the-editor | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.add | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | points at obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/00-about.md | reads | points at obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-version.lb-playbook-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.c.delete-is-real | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.c.may-create | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the gate's test | t.03, t.07 |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.c.sharing-is-on | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.history.playbook-events | part-2-playbooks/obj-lb-playbook/00-about.md | reads | history rule of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.keep.until-deleted | part-2-playbooks/obj-lb-playbook/00-about.md | reads | keep rule of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.l.last-editor | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.l.old-member-owner | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.l.owner | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.l.shared-with | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.l.source-eb-artifact | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.l.source-eb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.lb-playbook-archive-archive | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.r.every-write-checks-the-editor | part-2-playbooks/obj-lb-playbook/00-about.md | changes | a row this slice builds or corrects | t.05 |
| obj-lb-playbook.rename | part-2-playbooks/obj-lb-playbook/rename.md | changes | a row this slice builds or corrects | t.09 |
| obj-lb-playbook.rename.k.changed-while-open | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.rename.k.copy | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.rename.k.deleted-link | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.rename.k.empty-input | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.rename.k.outside | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.rename.k.same-time | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.rename.k.time | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.rename.k.who-may | part-2-playbooks/obj-lb-playbook/rename.md | reads | points at the editor rule this slice builds | t.03 |
| obj-lb-playbook.rename.r.a-blank-name | part-2-playbooks/obj-lb-playbook/rename.md | changes | a row this slice builds or corrects | t.14 |
| obj-lb-playbook.rename.r.a-failed-rename-says-so | part-2-playbooks/obj-lb-playbook/rename.md | reads | the code keeps doing what this row says; the write only moves | t.13 |
| obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed | part-2-playbooks/obj-lb-playbook/rename.md | changes | a row this slice builds or corrects | t.16 |
| obj-lb-playbook.rename.r.an-unchanged-name-writes-nothing | part-2-playbooks/obj-lb-playbook/rename.md | reads | the code keeps doing what this row says; the write only moves | t.11 |
| obj-lb-playbook.rename.r.how-a-live-name-is-compared | part-2-playbooks/obj-lb-playbook/rename.md | reads | the code keeps doing what this row says; the write only moves | t.15 |
| obj-lb-playbook.rename.r.rename-writes-the-name | part-2-playbooks/obj-lb-playbook/rename.md | reads | the code keeps doing what this row says; the write only moves | t.10 |
| obj-lb-playbook.rename.r.the-dialog-offers-undo | part-2-playbooks/obj-lb-playbook/rename.md | reads | the code keeps doing what this row says; the write only moves | t.12 |
| obj-lb-playbook.rename.t.failed-header | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.rename.t.list-item | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.rename.t.name-taken | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.rename.t.renamed | part-2-playbooks/obj-lb-playbook/rename.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.s.live | part-2-playbooks/obj-lb-playbook/00-about.md | reads | row of obj-lb-playbook | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| screen.playbook-artifact.name | screens/part-2-playbooks.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| screen.playbook-artifact.rename | screens/part-2-playbooks.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| screen.playbook-view.title | screens/part-2-playbooks.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| screen.rename-playbook-dialog.name | screens/part-2-playbooks.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| screen.rename-playbook-dialog.rename | screens/part-2-playbooks.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| screen.rename-playbook-dialog.undo | screens/part-2-playbooks.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook.r.the-browser-writes-the-row-itself | part-2-playbooks/obj-lb-playbook/00-about.md | changes | added by reader: a row this slice builds or corrects | t.02 |
| obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | added by reader: a claim compares with it | t.08 |
| obj-lb-playbook-clause.r.typing-saves-after-700-ms | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | added by reader: a claim compares with it | t.01 |
| obj-lb-playbook.f.chat-id | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: a claim compares with it | t.06 |
| obj-lb-playbook.r.the-owner-is-who-created-it | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: a claim compares with it | t.04 |

## 3. Code read

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:.nebula/solution-map.md | n/a | n/a | yes | added by reader: every storage write node of every automation; none adds, edits, deletes, renames or moves for a person |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: another object that names a playbook or a request; it holds no write path for this action |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json | 1 | 1 | yes | a review clause keeps `playbook_clause` as a lookup to the clause record |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json | 3 | 3 | yes | the playbook object: an `owner` text field (not read) and no chat_id field |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json | 2 | 2 | yes | the clause object: `playbook` is a lookup to OBJ_lb_playbook by key; the saved export lacks fallback_4 (the live object has it) |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json | 1 | 1 | no | skipped: another object that names a playbook or a request; it holds no write path for this action |
| be:entities/ENTITY_TYPE/legal_activity_1.json | 1 | 1 | no | skipped: another object that names a playbook or a request; it holds no write path for this action |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: another object that names a playbook or a request; it holds no write path for this action |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: another object that names a playbook or a request; it holds no write path for this action |
| be:entities/ENTITY_TYPE/legal_request_3.json | 3 | 3 | no | skipped: another object that names a playbook or a request; it holds no write path for this action |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json | 11 | 11 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_2.json | 2 | 2 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json | 16 | 16 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json | 5 | 5 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json | 0 | 0 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_7.json | 7 | 7 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_9.json | 9 | 9 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json | 1 | 1 | yes | LB / playbook.archive: owner-only archive, unarchive and delete; writes no name, description or clause wording |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json | 2 | 2 | yes | LB / playbook.publish: passes the run's user in and refuses anyone but the playbook's ownerUserId |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json | 1 | 1 | yes | LB / playbook.restore_version: owner-only; writes clause rows back from a version and keeps clauses a review cites |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json | 1 | 1 | yes | LB / playbook.duplicate: writes a new playbook and copies clauses; never edits the source |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json | 1 | 1 | yes | LB / playbook.on_clause_change: record trigger on every clause create, update or delete; stamps the playbook's updated_at |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_1.json | 1 | 1 | yes | LB / playbook.import_from_eb: writes the agent's copy into a playbook the caller owns; the only automation that writes name, description and clause wording into an existing playbook |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_1.json | 1 | 1 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_6.json | 6 | 6 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_5.json | 5 | 5 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_23.json | 23 | 23 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_14.json | 14 | 14 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json | 3 | 3 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_1.json | 1 | 1 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | yes | added by reader: Legal Intake / Get Request (gated): the caller check a new gate can reuse (RUN.userId, isAnonymousUser, fetch_users_roles) |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_2.json | 2 | 2 | yes | Legal Playbook / Comments: one callable with an op input, gated on RUN.userId and the playbook's ownerUserId; the shape a playbook write automation can copy |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| fe:App.tsx | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the playbook panel; header rename, and `readOnly={archived}` on the sheet |
| fe:clavia/assistant/requestSuggestions.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | added by reader: the import path writes name and description from the browser; the chat id lives in local storage |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | yes | the sheet: add, delete, section rename, move, title and description fields, all through change() |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | the list's row menu: Rename for the owner only, still offered on an archived row |
| fe:clavia/playbooks/playbookListRules.ts | n/a | n/a | yes | added by reader: what an archived row's menu hides (Edit with Chat, Share only) |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | yes | desiredClauseRows numbers section_order and clause_order from the list; editedSince picks the edited fields |
| fe:clavia/playbooks/playbookRowDialogs.tsx | n/a | n/a | yes | added by reader: the list's Rename dialog writes the name itself, with Undo |
| fe:clavia/playbooks/usePlaybookEditor.ts | n/a | n/a | yes | the sheet's one save: persistOnce creates, updates and deletes clause rows, then writes the playbook row; the chat turn borrows it |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:data/bindings.ts | n/a | n/a | yes | toPayload drops id and the platform stamps, so every update sends the whole properties map |
| fe:data/contracts.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:data/playbookAccess.ts | n/a | n/a | yes | added by reader: canEdit is isOwner; the owner is ownerUserId |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:data/playbooks.ts | n/a | n/a | yes | the store bindings the save calls (useUpdatePlaybook, useCreateClause, useUpdateClause, useDeleteClause); newClauseKey; MAX_FALLBACKS |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:word/review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:word/review/logic/reviewClauses.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |

## 4. What the code does now

| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every edit on the sheet goes through one save, persistOnce, which runs 700 ms after typing stops and writes what the draft has that the stored rows do not. | obj-lb-playbook-clause.r.typing-saves-after-700-ms | fe:clavia/playbooks/usePlaybookEditor.ts "const SAVE_AFTER_MS = 700" · fe:clavia/playbooks/usePlaybookEditor.ts "const persistOnce = useCallback(async () => {" | yes |
| t.02 | The playbook row (name, description, updated_at) is written straight on the store through the record binding; no automation sits between. | obj-lb-playbook.r.the-browser-writes-the-row-itself | fe:data/playbooks.ts "export const useUpdatePlaybook = () => useUpdateRecord<PlaybookRow>(ENTITY.playbook)" | yes |
| t.03 | The only check on who may edit is in the screens: canEdit is the owner alone, and nothing on the server checks the person before these writes. | obj-lb-playbook.c.may-edit | fe:data/playbookAccess.ts "export const canEdit = isOwner" | yes |
| t.04 | A playbook's owner is the platform's ownerUserId stamp on the row; the object's own `owner` text field is not read. | obj-lb-playbook.r.the-owner-is-who-created-it | fe:data/playbookAccess.ts "const owner = clean(row.ownerUserId)" · be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"owner\": {" | yes |
| t.05 | Publish already checks the caller on the server: it passes the run's user id in and refuses anyone whose id is not the playbook's ownerUserId; the comments automation gates the same way, and refuses an anonymous run. | obj-lb-playbook.r.every-write-checks-the-editor | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json "{{ __RUN__.outputs.userId }}" · be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json "Only the owner of this playbook can publish it." · be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_2.json "{{ __RUN__.outputs.isAnonymousUser }}" | yes |
| t.06 | The playbook keeps no id of its chat: the object has no chat_id field, and the id is kept only in one browser's local storage. | obj-lb-playbook.f.chat-id | fe:clavia/playbooks/PlaybookAgentThread.tsx "function rememberCase(playbookKey: string, caseId: string) {" | yes |
| t.07 | Joined: the server cannot tell today who may open a playbook's chat, because nothing it can read holds the chat's id; so a server gate can check the owner half of may-edit and not the chat half until the chat id is stored. No book row says the gate waits on the chat id. | none | fe:clavia/playbooks/PlaybookAgentThread.tsx "function rememberCase(playbookKey: string, caseId: string) {" · fe:data/playbookAccess.ts "keeps no id of its chat" | not-in-book |
| t.08 | The playbook's chat turn changes the playbook through the same save: the editor lends change and flush to the conversation, so moving the save to the server moves the chat's writes too. | obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | fe:clavia/playbooks/usePlaybookEditor.ts "return registerPlaybookEditor(playbookKey, {" | yes |
| t.09 | Absence: no automation renames a playbook or writes its description for a person. The only automations that write those fields are duplicate (a new row) and the import (the agent's copy). | obj-lb-playbook.rename | be:.nebula/solution-map.md "`node Update one playbook's content fields`" | yes |
| t.10 | The Rename dialog reads the row again and writes the trimmed name with a new updated_at. | obj-lb-playbook.rename.r.rename-writes-the-name | fe:clavia/playbooks/playbookRowDialogs.tsx "await updatePlaybook(now.id, { ...toPayload(now), name: to, updated_at: Date.now() })" | yes |
| t.11 | The dialog holds Rename back while the name is blank or unchanged. | obj-lb-playbook.rename.r.an-unchanged-name-writes-nothing | fe:clavia/playbooks/playbookRowDialogs.tsx "const can = !!typed && typed !== was && !busy" | yes |
| t.12 | The dialog's Undo writes the old name back the same way. | obj-lb-playbook.rename.r.the-dialog-offers-undo | fe:clavia/playbooks/playbookRowDialogs.tsx "onClick: () => void write(was).catch((f) => toast(failureMessage(f, 'The old name could not be put back.')))," | yes |
| t.13 | The header name changes the draft and saves at once; a failed save says so with Retry. | obj-lb-playbook.rename.r.a-failed-rename-says-so | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "change((p) => void (p.name = v))" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "toast(RENAME_FAILED, { action: { label: 'Retry', onClick: () => void saveRename() } })" | yes |
| t.14 | The sheet's title writes whatever is typed into the draft, an emptied title too, and the save writes it. | obj-lb-playbook.rename.r.a-blank-name | fe:clavia/playbooks/PlaybookView.tsx "onChange={(v) => change((p) => void (p.name = v))} placeholder=\"Untitled playbook\"" | yes |
| t.15 | Absence: no rename compares the new name with other published names; grep of app/src for the refusal words finds nothing. | obj-lb-playbook.rename.r.how-a-live-name-is-compared | fe:clavia/playbooks/playbookRowDialogs.tsx "const typed = name.trim()" | yes |
| t.16 | The list's row menu still offers Rename on an archived playbook (only Edit with Chat and Share are hidden), while the header and the sheet's title are closed on one. | obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed | fe:clavia/playbooks/playbookListRules.ts "new Set(['Edit with Chat', 'Share'])" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const editable = latest && !archived" | no |
| t.17 | Rename in the list is the owner's alone; anyone else sees it greyed. | obj-lb-playbook.c.may-edit | fe:clavia/playbooks/PlaybooksListScreen.tsx "notMine('Only the owner can rename this playbook.')" | yes |

## 5. Hidden links

### Searched

| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON path; grep of the playbook row for ids inside JSON: applies_to and shared_with are arrays of plain values, and the version snapshot is a version's own copy | 0 |
| used-by | grep backend/entities for lookups to OBJ_lb_playbook_clause and OBJ_lb_playbook; read the review clause and comment objects | 0 |
| history | read the book's history rule and grep app and backend for a playbook history write: none; these actions write no history row | 0 |
| timer | solution map: record triggers on OBJ_lb_playbook_clause and OBJ_lb_playbook; no schedule reads them | 0 |
| shared-code | read every caller of change() and flush (sheet, header, chat turn) and the automations that already check a caller | 2 |
| copy | read duplicate and the import: a copy takes the rows once and is not reached by later edits | 0 |

### Found

| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | playbook chat turn | this write | livePlaybookEditor registry (no store) | the chat's edits use the same save, so they move to the server with it; a chat path left on the old bindings would stay unchecked | obj-lb-playbook.r.the-browser-writes-the-row-itself | fe:clavia/playbooks/usePlaybookEditor.ts "return registerPlaybookEditor(playbookKey, {" |
| h.02 | shared-code | gated automations | a new playbook write gate | RUN.userId, isAnonymousUser, fetch_users_roles | nothing breaks; the caller check exists twice already (publish's owner test, the gated request reads) and a new gate should reuse it, not write a third | obj-lb-playbook.r.every-write-checks-the-editor | be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json "\"resourceName\": \"standard_entities_fetch_users_roles\"" |

## 6. Book and code disagree

| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.07 | none | nothing: no row says the server gate waits on the chat id | a gate can read the owner today, and no chat id | missing-in-book |
| d.02 | t.16 | obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed | today Rename and the sheet's title stay open on an archived playbook | the sheet's title and the header's Rename are closed on an archived playbook; only the list's row menu still offers Rename | wrong-fact |

## 7. Already true?

Answer: no
- The write is made by the browser straight on the store (t.02), and nothing on the server checks the person (t.03).
- No automation does this write for a person today (t.09); publish shows how the caller is checked (t.05).
- The chat half of may-edit cannot be checked until the chat id is stored (t.07).
- Open PR: PR #257 (fix/playbook-sheet-edit-safety, open) replaces the sheet's title Field with SheetTitle: an emptied title carries the name it had when entered (titleToKeep), and a rename from elsewhere becomes that name (titleWasAfter). It changes only what the draft holds, so it can be merged first and reused as is; the server automation should also refuse a blank name, so a call made round the screens keeps the old name too.

## 8. Open points for decide-cases

| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Until the playbook keeps its chat id (obj-lb-playbook.save-chat-id, LB-311), the server can check only the owner half of may-edit. Should the gate ship owner-only now (the screens already treat only the owner as an editor), and widen to chat openers once the chat id is stored, or should these tickets wait for LB-311? | yes | t.07 |
| o.02 | One automation with an op per write (as Legal Playbook / Comments does), or one automation per action? Either way the editor check is written once. | no | t.02 |
| o.03 | The server rename should also refuse a published name another published playbook has (obj-lb-playbook.rename.r.how-a-live-name-is-compared), which is not built anywhere today. In this ticket, or its own? | no | t.09 |
