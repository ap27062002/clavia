---
slice: slice.obj-lb-playbook-lb-playbook-restore-version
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

# Today: an owner or an editor restores an older version into the draft from the title menu

## 1. The ask
Ticket LB-307. The confirmed gap rows of this slice, copied from prd-work/gaps/gaps.json (three more rows of this slice are dropped and not listed):

| gap id | kind | book id | code does |
|---|---|---|---|
| access:obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | access | obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | refuses anyone but the owner, so an editor who is not the owner cannot restore |
| missing-action:obj-lb-playbook.lb-playbook-restore-version | missing-action | obj-lb-playbook.lb-playbook-restore-version | the app has a wrapper for the restore, but no screen calls it; the title menu has no Restore version item |
| seed:obj-lb-playbook-restore-v2-keeps | rule-differs | obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too | deletes the clauses the snapshot lacks, except the ones a contract review cites, which it keeps and names |
| seed:obj-lb-playbook-restore-v2-writes | rule-differs | obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored | never checks the status; writes into an archived playbook and sets a never-published one to draft |

Seeds given to find_touched.py: obj-lb-playbook.lb-playbook-restore-version, obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore, obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too, obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored (the book ids of the confirmed gap rows, through --gaps).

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
| kind.playbook-history.restored | part-2-playbooks/kinds-playbook-history.md | reads | the kind of the new row | t.09 |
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
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | reads | who may edit, owner alone today | t.02 |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | condition of the playbook | n/a: this change does not read or change the condition |
| obj-lb-playbook.c.sharing-is-on | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | condition of the playbook | n/a: this change does not read or change the condition |
| obj-lb-playbook.history.playbook-events | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the history rule the new row follows | t.08, t.09 |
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
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | action that changes a link to the playbook | n/a: another action; this slice does not change it |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | ripple row of another action or link this change does not alter | n/a: this change does not alter what that action does to the link |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | changes | gap missing-action: nothing starts it | t.03 |
| obj-lb-playbook.lb-playbook-restore-version.k.call-fails | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-restore-version.k.changed-while-open | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-restore-version.k.copy | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-restore-version.k.deleted-link | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-restore-version.k.empty-input | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-restore-version.k.outside | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-restore-version.k.part-done | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | part restore | t.10 |
| obj-lb-playbook.lb-playbook-restore-version.k.same-time | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-restore-version.k.time | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | other-case row of the action | n/a: the case row points at a rule; the rule rows carry the claims |
| obj-lb-playbook.lb-playbook-restore-version.k.who-may | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | who may restore | t.01 |
| obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | changes | gap seed:obj-lb-playbook-restore-v2-keeps | t.04, t.05 |
| obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | changes | no history row; waits on the store | t.08, t.09 |
| obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | changes | gap seed:obj-lb-playbook-restore-v2-writes | t.06 |
| obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | rule of a seed action | n/a: the rule is not part of this slice's gap rows |
| obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | changes | gap access: owner only | t.01, t.02 |
| obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | changes | no item exists | t.03 |
| obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | already true | t.07 |
| obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | already true | t.10 |
| obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | the UI saves typing first | t.07 |
| obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | the UI half picks the version on screen | t.03 |
| obj-lb-playbook.lb-playbook-restore-version.t.menu-item | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | its words change once the item is built (write-back) | t.03 |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-contract-review-clause.l.playbook-clause | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | the foreign key the cited delete meets | t.04, t.05 |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | the cascade the restore runs | t.07 |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-version.l.snapshot-clauses | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | reads | clause ids kept inside the snapshot | t.11 |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the state that takes no restore | t.06 |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | reads | restore writes into the draft | t.07 |
| obj-lb-playbook.s.live | part-2-playbooks/obj-lb-playbook/00-about.md | reads | state of the playbook | n/a: a state row; the claims name it through the rules |
| screen.playbook-artifact.restore-version | screens/part-2-playbooks.md | reads | the control to build; not built today | t.03 |
| obj-lb-playbook.r.every-write-checks-the-editor | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: the server gate the brief asks about | t.01, t.02 |

## 3. Code read
The repo export of `LB | playbook.restore_version` is version 1, the highest in this worktree. The book quotes `live:playbook.restore_version.v2.ts` from the tenant; v1 and v2 have the same steps and every quote used here is in both. The main checkout holds an untracked export `6ae185a8dd4a2e2af451e16b_2.json`, not in git. Open PR #256 holds the UI half (Restore version in the title menu) and is read in chg.md.

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json | 1 | 1 | yes | the review clause: playbook_clause is a foreign key to the clause |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json | 3 | 3 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json | 2 | 2 | yes | the clause object |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json | 1 | 1 | yes | the version object: snapshot JSON |
| be:entities/ENTITY_TYPE/legal_activity_1.json | 1 | 1 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | yes | legal_comment: playbookId and playbookClauseId, foreign keys not enforced |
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
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json | 1 | 1 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json | 2 | 2 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json | 1 | 1 | yes | LB playbook.restore_version v1: every step and both groovy plans |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json | 1 | 1 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json | 1 | 1 | yes | LB playbook.on_clause_change: an event job on clause rows that stamps the playbook edit time |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names legal_request only; this slice writes no request row and reads none |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: names a playbook table but neither runs nor is run by this action; grep for the automation id and the action name finds nothing here |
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
| fe:data/playbookActions.ts | n/a | n/a | yes | added by reader: useArchivePlaybook and useRestorePlaybookVersion wrappers |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the title menu and Restore; no Archive, no Restore version |
| fe:data/playbookAccess.ts | n/a | n/a | yes | added by reader: canEdit is isOwner: the app counts the owner alone as an editor |

## 4. What the code does now


| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The restore refuses anyone but the owner: the caller is RUN.userId, compared as text with the row's ownerUserId, before any write; an empty caller is refused too. | obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "Only the owner of this playbook can restore one of its versions. Nothing was written." · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "} else if (caller.isEmpty()" | no |
| t.02 | The app counts the owner alone as an editor today: canEdit is isOwner. The playbook keeps no chat id yet, so nothing on the server can tell who may open its chat. | obj-lb-playbook.c.may-edit | fe:data/playbookAccess.ts "export const canEdit = isOwner" | yes |
| t.03 | No screen calls the restore: the app wrapper exists and nothing uses it (grep of app/src), and the title menu has no Restore version item. | obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu | fe:data/playbookActions.ts "export function useRestorePlaybookVersion() {" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const titleMenu: MenuEntry[] = !mine" | no |
| t.04 | Of the clause rows the snapshot lacks, the restore keeps every one a contract review cites and names it in kept_cited; only the rest are deleted. | obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "Find which of those clauses a contract review cites" · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "Split the candidates into deletes and kept citations" | no |
| t.05 | The review clause keeps the clause as a foreign key to the clause row, so deleting a cited clause needs a change to how review rows are stored. | obj-lb-contract-review-clause.l.playbook-clause | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook_clause\"" | yes |
| t.06 | The restore never checks the status: it writes the old clauses into an archived playbook, and when the playbook was never published it sets the status to draft, taking it out of the archive. | obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "Stamp the playbook and mark it a draft" · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "setDraft = txt(props(pbs[0])['published_version']).isEmpty() ? 'yes' : 'no'" | no |
| t.07 | The restore writes the snapshot's clauses over the rows with the same key, adds the missing ones, deletes the others one by one, and leaves version and published_version as they were. | obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "Write the snapshot's clauses back" · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "Delete the clauses the snapshot does not hold" | yes |
| t.08 | No step writes a history row: after the clause writes it stamps the playbook and answers. | obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "Report what the restore changed" | no |
| t.09 | backend/entities/ENTITY_TYPE holds no playbook history object, and the restore writes only playbook and clause rows, so a restored row has no store yet. | kind.playbook-history.restored | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "\"object_type\": \"OBJ_lb_playbook_clause\"" | yes |
| t.10 | The restore keeps its refusals: bad input, no playbook, more than 500 clause rows, no such version, an unreadable snapshot and an empty one, each with nothing written. | obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "holds no clauses, so restoring it would empty the playbook." · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "has more than 500 clause rows, which this automation does not restore." | yes |
| t.11 | A snapshot clause comes back under the key playbook key plus its id, so a clause removed since that version returns under its old key. | obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-version.l.snapshot-clauses | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "def ck = key + '-' + id" | yes |
| t.12 | A playbook comment on a clause is a legal_comment row with the clause id; the restore deletes clause rows and no legal_comment row, so those threads keep a dead clause id. | none | be:entities/ENTITY_TYPE/legal_comment_4.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook_clause\"" · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "Delete one clause row" | not-in-book |
| t.13 | Every clause row the restore writes or deletes fires LB playbook.on_clause_change, which stamps the playbook edit time. | obj-lb-playbook.lb-playbook-on-clause-change | be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json "Stamp the playbook's edit time" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json json_paths (0); the version row keeps clause ids inside its snapshot JSON, which the restore reads | 1 |
| used-by | grepped backend/entities/ENTITY_TYPE for foreign keys to OBJ_lb_playbook_clause: OBJ_lb_contract_review_clause and legal_comment | 2 |
| history | grep of the automation for history; ls of backend/entities/ENTITY_TYPE for a playbook history object | 1 |
| timer | inventory automations with a schedule trigger (2: Legal Document: Editor Sync, Legal Email: Sync; neither reads a playbook table) and event triggers on playbook tables (LB: playbook.on_clause_change, on clause rows) | 1 |
| shared-code | the restore is one callable with one job | 0 |
| copy | read LB playbook.duplicate: copying from a version is its own action and reads the same snapshot; the restore does not touch it | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | obj-lb-playbook-version | obj-lb-playbook-clause | `snapshot.clauses[].id` | nothing breaks: a clause removed since that version comes back under its old key | obj-lb-playbook-version.l.snapshot-clauses | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "def ck = key + '-' + id" |
| h.02 | used-by | OBJ_lb_contract_review_clause | obj-lb-playbook-clause | `playbook_clause` (foreign key) | the decided removal of a cited clause meets this key; the restore keeps cited clauses today, and changing that needs the review rows stored another way | obj-lb-contract-review-clause.l.playbook-clause | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook_clause\"" |
| h.03 | used-by | legal_comment | obj-lb-playbook-clause | `playbookClauseId` (foreign key not enforced) | threads on a clause the restore removes keep a dead clause id; the book has no link row for them | none | be:entities/ENTITY_TYPE/legal_comment_4.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook_clause\"" |
| h.04 | history | playbook history row | obj-lb-playbook | no store yet | the decided restored row has no object to live in | kind.playbook-history.restored | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "Report what the restore changed" |
| h.05 | timer | LB playbook.on_clause_change | obj-lb-playbook | event on OBJ_lb_playbook_clause rows | each clause write or delete moves the playbook edit time, which the agent import's newer-wins check reads | obj-lb-playbook.lb-playbook-on-clause-change | be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json "Stamp the playbook's edit time" |

## 6. Book and code disagree

| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | the owner or an editor may restore | the owner alone | wrong-fact |
| d.02 | t.03 | obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu | Restore version sits in the title menu | no item and no caller | wrong-fact |
| d.03 | t.04 | obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too | a cited clause is removed too | a cited clause is kept and named | wrong-fact |
| d.04 | t.06 | obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored | refused on an archived playbook | written into it, and a never-published one leaves the archive | wrong-fact |
| d.05 | t.08 | obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row | one history row of ids | no history row | wrong-fact |
| d.06 | t.12 | none | no link row from legal_comment to a clause | clause threads keep a dead clause id after the restore removes it | missing-in-book |

## 7. Already true?
Answer: no
- The restore itself works and keeps its checks (t.07, t.10), but nothing calls it (t.03), it is owner only (t.01), keeps cited clauses (t.04), writes into an archived playbook (t.06) and writes no history row (t.08).

## 8. Open points for decide-cases
The PM decided every rule here (q.obj-lb-playbook-restore-version-control, q.obj-lb-playbook-replaced-clause-a-review-cites). Two parts wait, neither a new door. (1) The cited-clause part: the PM decided a review keeps the removed clause key (dec.2026-11-02.playbook-versions-and-history, decided by Saumya Pandey), but OBJ_lb_contract_review_clause.playbook_clause is an enforced foreign key (t.05); the store must stop enforcing it (as legal_comment does with foreignKeyConstraintEnforced false) before a cited clause can go. That is a stored-shape edit to prove (f.review-clause-fk-blocks-clause-delete). (2) The editor half of the gate waits on the playbook keeping its chat id (slice.obj-lb-playbook-save-chat-id); until then it stays the owner, the only editor the app counts today (t.02). Open:

| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Where is the playbook history row stored? No object holds it (t.09). A new object is a stored data shape, so a person picks it; until then the history half of LB-307 waits. | yes | t.09 |
| o.02 | Threads on a clause the restore removes keep a dead clause id (legal_comment.playbookClauseId). Erase, keep, or show them as on a removed clause? Deleting people's words is a delete-data door; the book has no link row for it. | yes | t.12 |
