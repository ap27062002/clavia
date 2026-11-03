---
slice: slice.obj-lb-playbook-lb-playbook-archive-archive
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-pb-batch
made_at: 2026-11-03T06:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the owner archives a playbook from its title menu

## 1. The ask
Ticket LB-303. The confirmed gap rows of this slice, copied from prd-work/gaps/gaps.json (two more rows of this slice are dropped and not listed):

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:obj-lb-playbook.lb-playbook-archive-archive | missing-action | obj-lb-playbook.lb-playbook-archive-archive | the automation takes the job archive, but no screen sends it; the title menu has no Archive item |
| seed:obj-lb-playbook-the-archive-automation | rule-differs | obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook | the archive branch sets status archived with no status check, so an archived playbook is archived again and its last change moves |

Seeds given to find_touched.py: obj-lb-playbook.lb-playbook-archive-archive, obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook (the book ids of the confirmed gap rows, through --gaps).

## 2. Rows it touches
Every row of touched.json, with its role. Rows not listed in roles keep the default for their kind.

| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.close | part-1-chat/canvas/close.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| canvas.close~canvas.l.playbook | part-1-chat/canvas/close.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| canvas.l.playbook | part-1-chat/canvas/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| canvas.open-playbook~canvas.l.playbook | part-1-chat/canvas/open-playbook.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| canvas.set-version | part-1-chat/canvas/set-version.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| canvas.set-version~canvas.l.playbook | part-1-chat/canvas/set-version.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| chat-thread.playbook-thread | part-1-chat/chat-thread/playbook-thread.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| chat-thread.playbook-thread~chat-thread.l.playbook | part-1-chat/chat-thread/playbook-thread.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| legal-request.l.playbook | part-4-requests/legal-request/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook-clause.add | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| obj-lb-playbook-version.lb-playbook-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.c.delete-is-real | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | condition of the playbook | n/a: this change does not read or change the condition |
| obj-lb-playbook.c.may-create | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | condition of the playbook | n/a: this change does not read or change the condition |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | condition of the playbook | n/a: this change does not read or change the condition |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | condition of the playbook | n/a: this change does not read or change the condition |
| obj-lb-playbook.c.sharing-is-on | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | condition of the playbook | n/a: this change does not read or change the condition |
| obj-lb-playbook.history.playbook-events | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.keep.until-deleted | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| obj-lb-playbook.l.last-editor | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| obj-lb-playbook.l.old-member-owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| obj-lb-playbook.l.owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| obj-lb-playbook.l.shared-with | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| obj-lb-playbook.l.source-eb-artifact | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| obj-lb-playbook.l.source-eb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | link of or to the playbook | n/a: this change writes no such link |
| obj-lb-playbook.lb-playbook-archive-archive | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | changes | gap missing-action: the action has no screen | t.01, t.02 |
| obj-lb-playbook.lb-playbook-archive-archive.k.changed-while-open | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-archive.k.copy | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-archive.k.deleted-link | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-archive.k.empty-input | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-archive.k.outside | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-archive.k.same-time | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | points at the already-archived rule | t.04 |
| obj-lb-playbook.lb-playbook-archive-archive.k.time | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-archive.k.who-may | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | points at the owner rule | t.06, t.10 |
| obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | archive writes no contract or review row | t.05 |
| obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | already true | t.05 |
| obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | changes | gap seed:obj-lb-playbook-the-archive-automation | t.04 |
| obj-lb-playbook.lb-playbook-archive-archive.r.only-the-owner-archives | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | already true on the server | t.06, t.07 |
| obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | already true | t.08 |
| obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | changes | no Archive item exists | t.02, t.03 |
| obj-lb-playbook.lb-playbook-archive-archive.t.menu-item | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | its words change once the item is built (write-back) | t.03 |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | keep: archive writes no review row | t.05, t.08 |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | keep: archive writes no clause row | t.05 |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | reads | keep: archive writes no version row | t.05 |
| obj-lb-playbook.lb-playbook-archive-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | reads | shares the archive step | t.09 |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the state archive enters | t.04, t.05 |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | reads | archive starts from draft or published | t.04 |
| obj-lb-playbook.s.live | part-2-playbooks/obj-lb-playbook/00-about.md | reads | archive starts from draft or published | t.04 |
| screen.playbook-artifact.archive | screens/part-2-playbooks.md | reads | the control to build; not built today | t.03 |
| obj-lb-playbook.r.every-write-checks-the-editor | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: the server gate the brief asks about | t.07 |

## 3. Code read
The repo export of `LB | playbook.archive` is version 1, the highest on disk; its deploymentState says it is deployed from workflow version 1. Open PR #256 (branch fix/playbook-title-menu-archive-restore, stacked on unmerged #258) already builds the Archive item; it is read in chg.md, not here, because it is not on main.

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json | 1 | 1 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json | 3 | 3 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json | 2 | 2 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json | 1 | 1 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/ENTITY_TYPE/legal_activity_1.json | 1 | 1 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/ENTITY_TYPE/legal_request_3.json | 3 | 3 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json | 11 | 11 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_2.json | 2 | 2 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json | 16 | 16 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json | 5 | 5 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json | 0 | 0 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_7.json | 7 | 7 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_9.json | 9 | 9 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json | 1 | 1 | yes | LB: playbook.archive, saved v1 (deployed as v2 per its deploymentState): one callable with the jobs archive, delete and unarchive; read every branch |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json | 2 | 2 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json | 1 | 1 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json | 1 | 1 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json | 1 | 1 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | yes | LB playbook.match_contract: picks among live playbooks only |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | yes | LB review.start: refuses a playbook that is not live and published |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_1.json | 1 | 1 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_1.json | 1 | 1 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_6.json | 6 | 6 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_5.json | 5 | 5 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_23.json | 23 | 23 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_14.json | 14 | 14 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json | 3 | 3 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_1.json | 1 | 1 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_2.json | 2 | 2 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:App.tsx | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:clavia/assistant/requestSuggestions.ts | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:clavia/playbooks/usePlaybookEditor.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:data/callables.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:data/contracts.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names legal_request only; this slice writes no request row and reads none |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:word/review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:word/review/logic/reviewClauses.ts | n/a | n/a | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| fe:clavia/playbooks/deleteWithUndo.ts | n/a | n/a | yes | added by reader: sends the job delete and reads downgraded_to |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the title menu and Restore; no Archive, no Restore version |
| fe:data/playbookActions.ts | n/a | n/a | yes | added by reader: useArchivePlaybook and useRestorePlaybookVersion wrappers |
| fe:data/callable.ts | n/a | n/a | yes | added by reader: unwrap: only success === false is a failure |

## 4. What the code does now


| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The automation already has the job archive: it accepts archive, delete and unarchive and refuses any other job. | obj-lb-playbook.lb-playbook-archive-archive | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Reject an unknown action" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Archive the playbook" | yes |
| t.02 | No screen sends the job archive: the only callers send delete (after the Undo) and unarchive (Restore). Grep of app/src for action: 'archive' finds only the wrapper's type. | obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu | fe:clavia/playbooks/deleteWithUndo.ts "const result = await archive({ playbookKey: key, action: 'delete' })" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "await archive({ playbookKey: pb.id, action: 'unarchive' })" | no |
| t.03 | The owner's title menu holds Rename, Versions, Clone, Restore (archived only) and Delete; it has no Archive item. | screen.playbook-artifact.archive | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const titleMenu: MenuEntry[] = !mine" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{ label: 'Delete', icon: 'trash', danger: true, run: () => confirmDelete.ask(pb.name, onDelete) }," | yes |
| t.04 | The archive branch sets status archived and updated_at with no read of the current status: an archived playbook is archived again and its last change moves. Grep of the file finds properties.status only in writes and properties_status only on contracts. | obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Archive the playbook" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "\"setValue\": \"archived\"" | no |
| t.05 | Archiving writes only status and updated_at on the playbook row; clauses, versions, the published version, the link name and the audience are not written. | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "\"setValue\": \"archived\"" | yes |
| t.06 | Before any write the run compares ownerUserId with RUN.userId and refuses anyone else with words and nothing written. | obj-lb-playbook.lb-playbook-archive-archive.r.only-the-owner-archives | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Not the playbook's owner?" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Only the owner of this playbook can archive, unarchive or delete it." | yes |
| t.07 | That gate reads the caller on the server (RUN.userId), so a direct call is checked; archive is the owner's alone, which is what the editor rule leaves to the owner. It has no separate anonymous or missing-id refusal, which the gated request reads add. | obj-lb-playbook.r.every-write-checks-the-editor | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "{{ __RUN__.outputs.userId }}" | yes |
| t.08 | A new review never uses an archived playbook: review.start refuses a playbook that is not live and published, and the match reads live playbooks only. | obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json "Check the playbook is live and published" · be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json "Read the live playbooks" | yes |
| t.09 | The archive step is shared: a delete that may not be real runs the same step, then words that say it was archived instead. | obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Was a delete asked for?" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Record the downgraded outcome" | yes |
| t.10 | The app wrapper already takes the job archive and throws on success false with the automation's words. | obj-lb-playbook.lb-playbook-archive-archive.k.who-may | fe:data/playbookActions.ts "const archive = useCallback(" · fe:data/callable.ts "if (result.success === false) {" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json json_paths (0); grep of backend/entities for a playbook key kept in JSON; archive changes no key, so none is affected | 0 |
| used-by | read review.start and match_contract, the readers of the playbook status; both already skip a playbook that is not live (t.08) | 0 |
| history | grep of the automation for history; the book says archive writes no history row (writes_history is empty) | 0 |
| timer | inventory automations with a schedule trigger (2: Legal Document: Editor Sync, Legal Email: Sync; neither reads a playbook table) and event triggers on playbook tables (LB: playbook.on_clause_change, on clause rows) | 0 |
| shared-code | read the job switch of LB: playbook.archive: the archive step is also the delete's fallback | 1 |
| copy | read LB: playbook.duplicate: copying reads the source whatever its status, and archiving the source does not touch a copy | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | LB playbook.archive, job delete | obj-lb-playbook | the step Archive the playbook, used by the jobs archive and delete | a status check added to that shared step would also refuse a delete of an archived playbook that must be archived instead; the new refusal belongs on the job archive only, before the shared step | obj-lb-playbook.lb-playbook-archive-delete.r.a-used-or-published-playbook-is-archived-instead | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Was a delete asked for?" |

## 6. Book and code disagree

| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu | the title menu offers Archive to the owner of a playbook not archived | no item, and no screen sends the job archive | wrong-fact |
| d.02 | t.04 | obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook | archiving an archived playbook is refused and writes nothing | it is archived again and its last change moves | wrong-fact |

## 7. Already true?
Answer: part
- The automation already archives, owner only, and writes only the status (t.01, t.05, t.06); reviews already skip an archived playbook (t.08).
- Missing: the Archive item (t.02, t.03) and the already-archived refusal (t.04).

## 8. Open points for decide-cases
None. The PM decided the item, its place, who may use it and the refusal (q.obj-lb-playbook-archive-control, q.obj-lb-playbook-archive-an-archived-one); the refusal words are the developers' (two-way, delegated).

| id | point | one-way door | claims |
|---|---|---|---|
