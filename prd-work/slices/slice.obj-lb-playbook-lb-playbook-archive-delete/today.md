---
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb642
made_at: 2026-11-13T12:30:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-13.lb-642-playbook-hard-delete
---

# Today: Delete on a published or contract-used playbook archives it, and only the owner may delete

## 1. The ask
> Owner should be able to delete the file regardless of any condition

Atlas LB-642 (parent LB-619), from QA: Delete on a published playbook, or one a contract uses,
archives it instead of deleting it. The book decided on 2026-11-09 that every delete is complete
(pm:answers.md "completely and without any condition"); on 2026-11-13 Harshal Kotti answered the two
open points: pm:answers.md "there is no contract playbook relation to be established" and
pm:answers.md "No one other should be able to delete".

The build ran beside this step (the backend export version 5 and the screens on this branch), so the
claims below read the highest version on disk, which is the fix; automation version 4 is what was
deployed when QA reported it.

The three gap rows of this slice in prd-work/gaps/gaps.json (t.confirm, t.archived-toast, t.list-item) were dropped before the 2026-11-09 ruling, so the ask is the request alone.

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: obj-lb-playbook.lb-playbook-archive-delete.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.close | part-1-chat/canvas/close.md | not touched | changes a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| canvas.close~canvas.l.playbook | part-1-chat/canvas/close.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| canvas.l.playbook | part-1-chat/canvas/00-about.md | not touched | points at obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | not touched | changes a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| canvas.open-playbook~canvas.l.playbook | part-1-chat/canvas/open-playbook.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| canvas.set-version | part-1-chat/canvas/set-version.md | not touched | changes a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| canvas.set-version~canvas.l.playbook | part-1-chat/canvas/set-version.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | points at obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| chat-thread.playbook-thread | part-1-chat/chat-thread/playbook-thread.md | not touched | changes a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| chat-thread.playbook-thread~chat-thread.l.playbook | part-1-chat/chat-thread/playbook-thread.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| kind.playbook-history.deleted | part-2-playbooks/kinds-playbook-history.md | not touched | kind calls obj-lb-playbook.lb-playbook-archive-delete; LB-642 changes only the delete | n/a: not touched |
| legal-request.l.playbook | part-4-requests/legal-request/00-about.md | not touched | points at obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | thing of a seed; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook-clause.add | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | changes a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | not touched | points at obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/00-about.md | not touched | points at obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook-version.lb-playbook-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | changes a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.c.delete-is-real | part-2-playbooks/obj-lb-playbook/00-about.md | changes | LB-642 and the 2026-11-13 answers change it | t.01 |
| obj-lb-playbook.c.may-create | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.c.sharing-is-on | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.history.playbook-events | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | history row written by obj-lb-playbook.lb-playbook-archive-delete; history rule of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.keep.until-deleted | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | keep rule of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.l.last-editor | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.l.old-member-owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.l.owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.l.shared-with | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.l.source-eb-artifact | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.l.source-eb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | changes a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-archive-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.k.call-fails | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.k.changed-while-open | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.k.copy | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.k.deleted-link | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.k.empty-input | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.k.outside | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.k.part-done | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.k.same-time | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.k.time | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.k.who-may | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.01 |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | the delete still runs it unchanged | t.07 |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | the delete still runs it unchanged | t.08 |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.03 |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | the delete still runs it unchanged | t.07 |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.01 |
| obj-lb-playbook.lb-playbook-archive-delete.r.delete-asks-first | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.04 |
| obj-lb-playbook.lb-playbook-archive-delete.r.only-the-owner-deletes | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.02 |
| obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.02 |
| obj-lb-playbook.lb-playbook-archive-delete.r.the-screen-says-what-really-happened | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.05 |
| obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.05 |
| obj-lb-playbook.lb-playbook-archive-delete.t.confirm | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.04 |
| obj-lb-playbook.lb-playbook-archive-delete.t.deleted-toast | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete.t.list-item | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.06 |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changes | LB-642 and the 2026-11-13 answers change it | t.03 |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | same action; unchanged by LB-642 | n/a: unchanged row of the action |
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | changes a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | changes a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | changes a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | ripple on a link to obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| obj-lb-playbook.s.live | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook; LB-642 changes only the delete | n/a: not touched |
| screen.confirm-delete-playbook.delete | screens/part-2-playbooks.md | not touched | control calls obj-lb-playbook.lb-playbook-archive-delete; LB-642 changes only the delete | n/a: not touched |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json | 1 | 1 | yes | the review clause holds the playbook clause as a lookup (h.01) |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_4.json | 4 | 4 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json | 2 | 2 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json | 1 | 1 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_71.json | 71 | 71 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json | 1 | 5 | no | skipped: an older version; version 5 is the live one |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json | 5 | 5 | yes | the delete path of LB-642 |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json | 2 | 8 | no | skipped: an older version; version 8 is the live one |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_8.json | 8 | 8 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json | 1 | 5 | no | skipped: an older version; version 5 is the live one |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json | 5 | 5 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json | 1 | 1 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json | 1 | 1 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_1.json | 1 | 7 | no | skipped: an older version; version 7 is the live one |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json | 7 | 7 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json | 9 | 9 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_15.json | 15 | 15 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json | 2 | 2 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_2.json | 2 | 2 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json | 3 | 3 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:App.tsx | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/callables.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/signing.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:documentHost/types.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:review/logic/reviewClauses.ts | n/a | n/a | no | skipped: names a playbook table or link, but does not delete, archive or decide who may delete a playbook |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the delete path of LB-642 |
| fe:clavia/playbooks/ConfirmDeletePlaybook.tsx | n/a | n/a | yes | added by reader: the delete path of LB-642 |
| fe:clavia/playbooks/deleteWithUndo.ts | n/a | n/a | yes | added by reader: the delete path of LB-642 |
| fe:clavia/playbooks/playbookListRules.ts | n/a | n/a | yes | added by reader: the delete path of LB-642 |
| fe:clavia/playbooks/playbookTitleMenu.ts | n/a | n/a | yes | added by reader: the delete path of LB-642 |
| fe:data/members.ts | n/a | n/a | yes | added by reader: the delete path of LB-642 |
| fe:data/playbookAccess.ts | n/a | n/a | yes | added by reader: the delete path of LB-642 |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The delete removes the clause rows, a page at a time, whatever the playbook's state or the contracts that name it; no step turns it into an archive. | obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Remove a page of its clause rows" | yes |
| t.02 | The automation refuses a caller who is neither the playbook's owner nor a legal admin asking for a delete. | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "not a legal admin asking for a delete?" | yes |
| t.03 | The delete ends by removing the playbook row; no step copies a version snapshot onto a review or writes to a contract. | obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Remove the playbook row" | yes |
| t.04 | The confirm dialog says the delete is permanent and runs even if the playbook was published or a contract uses it. | obj-lb-playbook.lb-playbook-archive-delete.t.confirm | fe:clavia/playbooks/ConfirmDeletePlaybook.tsx "This will permanently delete" | yes |
| t.05 | The screen treats any delete answer as gone and no longer reads a downgrade to archive. | obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast | fe:clavia/playbooks/deleteWithUndo.ts "if (result.action_taken === 'delete') return" | yes |
| t.06 | The list row shows Delete to whoever may delete: the owner or a legal admin. | obj-lb-playbook.lb-playbook-archive-delete.t.list-item | fe:clavia/playbooks/playbookListRules.ts "...(mayDeletePlaybook(s.row, s.me) ? (['delete'] as const) : [])," | yes |
| t.07 | A legal admin is someone on the Legal team who holds the Teams by Roles Admin role. | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | fe:data/members.ts "return onLegalTeam(me) && (me.roleIds ?? []).includes(TEAM_ADMIN_ROLE_ID)" | yes |
| t.08 | The title menu shows Delete when the person may delete, never on the link page. | obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const deleter = !!row && !open.published && mayDeletePlaybook(row, me)" | yes |
| t.10 | A review clause holds its playbook clause as a lookup to OBJ_lb_playbook_clause, so a clause delete meets that lookup. | obj-lb-contract-review-clause.l.playbook-clause | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook_clause\"" | yes |
| t.09 | A key that names no playbook is refused. | obj-lb-playbook.lb-playbook-archive-delete.r.a-gone-playbook-is-refused | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "No playbook found with key" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths pointing at OBJ_lb_playbook, OBJ_lb_playbook_clause or OBJ_lb_playbook_version: none (touched.json json paths 0) | 0 |
| used-by | grep backend/entities for OBJ_lb_playbook_clause and the playbook lookup: OBJ_lb_contract_review_clause holds playbook_clause, OBJ_lb_contract holds playbook | 1 |
| history | grep the delete automation for a history or activity write: none | 0 |
| timer | inventory timers that read playbooks: none for delete | 0 |
| shared-code | the legal-admin test is shared with request rights (fe:data/members.ts canAssign) | 0 |
| copy | duplicate copies a playbook into a new key; the delete never reads it | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | obj-lb-contract-review-clause | obj-lb-playbook-clause | `playbook_clause` | after a delete the review clause holds a clause key that names nothing; the 2026-11-13 answer keeps nothing for it | obj-lb-contract-review-clause.l.playbook-clause | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook_clause\"" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: part
- The book was right since 2026-11-09 and is now complete (t.01 to t.09 agree with it); the code on this branch follows it, but it is not yet deployed or proved: the slice goes on to the proofs.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | When the platform holds the review clause's `playbook_clause` lookup, does it let the clause row go? The build must prove a delete of a playbook a review graded against is not blocked by the lookup. | no | t.10 |
