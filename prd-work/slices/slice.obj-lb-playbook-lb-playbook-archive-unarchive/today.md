---
slice: slice.obj-lb-playbook-lb-playbook-archive-unarchive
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

# Today: a restored archived playbook comes back as a draft, and the screen says so

## 1. The ask
Ticket LB-304. The confirmed gap rows of this slice, copied from prd-work/gaps/gaps.json (four more rows of this slice are dropped and not listed; the dropped seed row says the same as the t.toast row):

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.lb-playbook-archive-unarchive.t.toast | rule-differs | obj-lb-playbook.lb-playbook-archive-unarchive.t.toast | Restore says it is published again for a playbook with a published version, because the automation puts it back to live |
| rule-differs:screen.playbook-artifact.not-ok-answer | rule-differs | screen.playbook-artifact | an answer with no success field is taken as success, and Restore then says Restored without reading action_taken |

Seeds given to find_touched.py: obj-lb-playbook.lb-playbook-archive-unarchive.t.toast, screen.playbook-artifact (the book ids of the confirmed gap rows, through --gaps).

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
| obj-lb-playbook.lb-playbook-archive-archive | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-archive-unarchive | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | reads | seed action | t.01, t.02, t.07 |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.changed-while-open | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | reads | points at the re-read rule | t.07 |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.copy | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.deleted-link | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.empty-input | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.outside | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.same-time | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | reads | points at the archived-only rule | t.04 |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.time | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.who-may | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | reads | points at the owner rule | t.05 |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changes | decided rule the code breaks (t.toast gap) | t.03 |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changes | today the automation does not check the status | t.04 |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.only-the-owner-restores-to-drafts | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | reads | already true | t.05, t.06 |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changes | its words change to Restored to drafts. every time | t.07, t.09 |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changes | today rule that stops being true once built | t.01, t.02 |
| obj-lb-playbook.lb-playbook-archive-unarchive.t.menu-item | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | reads | the item stays as it is | t.10 |
| obj-lb-playbook.lb-playbook-archive-unarchive.t.toast | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changes | gap rule-differs: the words follow today's automation | t.07 |
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the only state a restore leaves | t.04 |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the state every restore enters | t.01, t.03 |
| obj-lb-playbook.s.live | part-2-playbooks/obj-lb-playbook/00-about.md | reads | today a published one goes back here | t.02 |
| screen.playbook-artifact | screens/part-2-playbooks.md | changes | gap rule-differs: what the screen does with an answer that is not a plain success | t.08 |
| screen.playbook-artifact.archived-banner-restore | screens/part-2-playbooks.md | reads | the control stays | t.10 |
| screen.playbook-artifact.restore-to-drafts | screens/part-2-playbooks.md | reads | the control stays | t.10 |
| obj-lb-playbook.r.every-write-checks-the-editor | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: the server gate the brief asks about | t.06 |

## 3. Code read
The repo export of `LB | playbook.archive` is version 1, the highest on disk. The browser half is PlaybookArtifact.tsx on main; open PR #256 does not change Restore or its words.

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
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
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
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | the title menu, the Archived band and the restore() call of the job unarchive |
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
| fe:data/callable.ts | n/a | n/a | yes | added by reader: unwrap: only success === false is a failure |
| fe:data/playbookActions.ts | n/a | n/a | yes | added by reader: useArchivePlaybook and useRestorePlaybookVersion wrappers |

## 4. What the code does now


| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | On the job unarchive, a playbook with no published version is set to draft and stamped. | obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Put the playbook back to draft" | yes |
| t.02 | On the job unarchive, a playbook with a published version is set to live and stamped, so reviews and its audience use it again at once. | obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Put the playbook back to live" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "was unarchived to live, at published version" | yes |
| t.03 | Joined t.01 and t.02: a restored playbook that was ever published does not come back as a draft. | obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Put the playbook back to live" | no |
| t.04 | The unarchive branch never reads the status: on a published playbook it sets it live again, on a draft it leaves it a draft, and either way it answers success. Grep of the file finds no read of properties.status. | obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Record the draft outcome" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Record the live outcome" | yes |
| t.05 | Before any write the run compares ownerUserId with RUN.userId and refuses anyone else with nothing written; the browser offers Restore to the owner only. | obj-lb-playbook.lb-playbook-archive-unarchive.r.only-the-owner-restores-to-drafts | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Not the playbook's owner?" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const titleMenu: MenuEntry[] = !mine" | yes |
| t.06 | That gate reads the caller on the server, so a direct call is checked; restoring is the owner's alone. It has no separate anonymous or missing-id refusal, which the gated request reads add. | obj-lb-playbook.r.every-write-checks-the-editor | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "{{ __RUN__.outputs.userId }}" | yes |
| t.07 | Restore in the browser calls the job unarchive, refreshes and reloads, then picks its words from the published_version of the row it held before the call: "Restored. It is published again." or "Restored to drafts.". | obj-lb-playbook.lb-playbook-archive-unarchive.t.toast | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const restore = async () => {" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "publishedVersion != null ? 'Restored. It is published again.' : 'Restored to drafts.'" | yes |
| t.08 | The screen never reads the answer's action_taken or the re-read status: unwrap treats only success === false as a failure, so an answer with no success field is a success and Restore still says Restored. | screen.playbook-artifact | fe:data/callable.ts "if (result.success === false) {" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "await archive({ playbookKey: pb.id, action: 'unarchive' })" | not-in-book |
| t.09 | A refused or failed Restore says the automation's words, else "This playbook could not be changed.", and changes nothing on screen. | obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "toast(failureMessage(failure, 'This playbook could not be changed.'))" | yes |
| t.10 | Restore is offered only to the owner of an archived playbook, in the title menu and in the Archived band above the sheet. | screen.playbook-artifact.restore-to-drafts | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "...(archived ? [{ label: RESTORE, icon: 'retry', run: () => void restore() } as MenuEntry] : [])," · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Restore it to edit or publish it." | yes |
| t.11 | A new review uses only a live playbook: review.start refuses one that is not live and published, so a restored draft is not used until it is published. | obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json "Check the playbook is live and published" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json json_paths (0); a restore changes no key or id | 0 |
| used-by | read review.start and match_contract, the readers of the playbook status | 1 |
| history | grep of the automation for history; the book says a restore writes no history row | 0 |
| timer | inventory automations with a schedule trigger (2: Legal Document: Editor Sync, Legal Email: Sync; neither reads a playbook table) and event triggers on playbook tables (LB: playbook.on_clause_change, on clause rows) | 0 |
| shared-code | read the job switch of LB: playbook.archive: unarchive shares the read, the owner gate and the answer with archive and delete | 1 |
| copy | read LB: playbook.duplicate: a copy is its own draft and is not touched | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | LB review.start and match_contract | obj-lb-playbook | `status = live` | once every restore goes to draft, a playbook that was published is out of new reviews and out of its audience's sight until the next publish, which takes a new version; this is the decided effect, not a break | obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json "Check the playbook is live and published" |
| h.02 | shared-code | LB playbook.archive, jobs archive and delete | obj-lb-playbook | one callable | the new status check belongs on the job unarchive only; the delete and archive branches share the same read and answer step | obj-lb-playbook.lb-playbook-archive-delete | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json "Reject an unknown action" |

## 6. Book and code disagree

| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | every restored playbook comes back as a draft | one that was ever published goes back to live | wrong-fact |
| d.02 | t.08 | screen.playbook-artifact | nothing on what the screen does with an answer that is not a plain success | an answer with no success field counts as success, and Restore says Restored without reading action_taken or the re-read status | missing-in-book |

## 7. Already true?
Answer: no
- A published playbook goes back to live (t.02, t.03), the automation restores a playbook that is not archived (t.04), and the screen words follow the old row, not the answer (t.07, t.08).

## 8. Open points for decide-cases
None is a door: the PM decided every restore goes to draft (q.obj-lb-playbook-unarchive-goes-to-draft), and the archived-only refusal follows from it.

| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | What the screen does when the answer has no success field or action_taken is not unarchive: treat it as not done, read the playbook again and say "This playbook could not be changed." The developers' call (two-way). | no | t.08 |
