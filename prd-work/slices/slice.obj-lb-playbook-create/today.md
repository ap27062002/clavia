---
slice: slice.obj-lb-playbook-create
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-pb-batch
made_at: 2026-11-03T09:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: only the Legal team may create a playbook, checked on the server

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:obj-lb-playbook.create | access | obj-lb-playbook.create | The browser creates the playbook row straight in the store (NewPlaybookDialog.tsx). No automation runs, so nothing checks the decided rule obj-lb-playbook.create.r.only-the-legal-team-creates: a Non-Legal person who sends the call creates a playbook. The may-edit check does not help here, because the creator is the new owner. |

Seeds given to find_touched.py: obj-lb-playbook.create (from the gap rows).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.close | part-1-chat/canvas/close.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| canvas.close~canvas.l.playbook | part-1-chat/canvas/close.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| canvas.l.playbook | part-1-chat/canvas/00-about.md | not touched | points at obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| canvas.open-playbook~canvas.l.playbook | part-1-chat/canvas/open-playbook.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| canvas.set-version | part-1-chat/canvas/set-version.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| canvas.set-version~canvas.l.playbook | part-1-chat/canvas/set-version.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | points at obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| chat-thread.playbook-thread | part-1-chat/chat-thread/playbook-thread.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| chat-thread.playbook-thread~chat-thread.l.playbook | part-1-chat/chat-thread/playbook-thread.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| legal-request.l.playbook | part-4-requests/legal-request/00-about.md | not touched | points at obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | thing of the seed | n/a: the thing page itself; its rows are listed one by one |
| obj-lb-playbook-clause.add | part-2-playbooks/obj-lb-playbook-clause/add.md | reads | the clause the create writes is a clause add | t.03 |
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | not touched | points at obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/00-about.md | not touched | points at obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook-version.lb-playbook-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.c.delete-is-real | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.c.may-create | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the condition the server test reads | t.08 |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the creator becomes the owner, so the may-edit test cannot refuse a create | t.09 |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.c.sharing-is-on | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.create | part-2-playbooks/obj-lb-playbook/create.md | changes | seed action; moves from the browser to a server automation | t.01, t.02, t.07, t.08 |
| obj-lb-playbook.create.k.call-fails | part-2-playbooks/obj-lb-playbook/create.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.create.k.copy | part-2-playbooks/obj-lb-playbook/create.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.create.k.deleted-link | part-2-playbooks/obj-lb-playbook/create.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.create.k.empty-input | part-2-playbooks/obj-lb-playbook/create.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.create.k.outside | part-2-playbooks/obj-lb-playbook/create.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.create.k.part-done | part-2-playbooks/obj-lb-playbook/create.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.create.k.same-time | part-2-playbooks/obj-lb-playbook/create.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.create.k.time | part-2-playbooks/obj-lb-playbook/create.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.create.k.who-may | part-2-playbooks/obj-lb-playbook/create.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.create.r.a-create-that-stops-half-way | part-2-playbooks/obj-lb-playbook/create.md | changes | two browser writes today; the server create must keep the same end state | t.05 |
| obj-lb-playbook.create.r.a-second-press-does-nothing | part-2-playbooks/obj-lb-playbook/create.md | changes | today a browser guard; the server create must keep it | t.04 |
| obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | part-2-playbooks/obj-lb-playbook/create.md | changes | the server must keep what the browser writes today | t.01, t.03 |
| obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook | part-2-playbooks/obj-lb-playbook/create.md | changes | New Playbook is drawn for everyone on main; PR #258 hides it | t.06 |
| obj-lb-playbook.create.r.only-the-legal-team-creates | part-2-playbooks/obj-lb-playbook/create.md | changes | the rule the gap names; nothing checks it today | t.02, t.07, t.08 |
| obj-lb-playbook.create.t.way | part-2-playbooks/obj-lb-playbook/create.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.history.playbook-events | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | history rule of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.keep.until-deleted | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | keep rule of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.l.last-editor | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.l.old-member-owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.l.owner | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the platform stamps the creator as owner | t.09 |
| obj-lb-playbook.l.shared-with | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.l.source-eb-artifact | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.l.source-eb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-archive | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | reads | the one server create of a playbook today, by copy; a model for the new automation | t.10 |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.s.live | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| screen.new-playbook-menu.build-manually | screens/part-2-playbooks.md | reads | the control that starts the create | t.03 |
| obj-lb-playbook.r.the-browser-writes-the-row-itself | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: the today rule the gap is about | t.01, t.02 |
| obj-lb-playbook.r.every-write-checks-the-editor | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: the PM rule that every write goes through a checking automation | t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json | 1 | 1 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json | 3 | 3 | yes | the playbook object: fields playbook_key, name, description, status, owner (unused), version, published_version, updated_at, applies_to, source_eb_playbook_id, source_eb_artifact_id, audience, shared_with, unique_name. No chat_id, no owner field that is read, no history field |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json | 2 | 2 | yes | the clause object; a create writes one clause row |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json | 1 | 1 | yes | the version object; read to see that no history field is kept here |
| be:entities/ENTITY_TYPE/legal_activity_1.json | 1 | 1 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/ENTITY_TYPE/legal_request_3.json | 3 | 3 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json | 11 | 11 | yes | Legal Intake Update Field v11: the server test of a legal admin (Legal team and Teams by Roles Admin role) |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_2.json | 2 | 2 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json | 16 | 16 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_5.json | 5 | 5 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json | 0 | 0 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_7.json | 7 | 7 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_9.json | 9 | 9 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json | 1 | 1 | yes | LB playbook.archive: owner-only (ownerUserId == run user); no role read |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json | 2 | 2 | yes | LB playbook.publish: owner check on ownerUserId; no role read; writes no history row |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json | 1 | 1 | yes | LB playbook.restore_version: owner check on ownerUserId; no role read |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json | 1 | 1 | yes | LB playbook.duplicate: the one server create of a playbook by copy; compares ownerUserId with the caller; no role read |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json | 1 | 1 | yes | LB playbook.on_clause_change: stamps updated_at when a clause changes, so it runs on the clause a create makes |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | yes | LB playbook.match_contract: reads live playbooks only; no write this slice needs |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | yes | LB review.start: the server test of Legal by role ids (Legal, two Admin roles) |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | yes | LB review.complete: reads the review playbook; no playbook write |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_1.json | 1 | 1 | yes | LB playbook.import_from_eb: creates playbooks from a Build with AI chat; reads ownerUserId per source; no role read; stores no chat id |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_1.json | 1 | 1 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_6.json | 6 | 6 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_5.json | 5 | 5 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_23.json | 23 | 23 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_14.json | 14 | 14 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json | 3 | 3 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_1.json | 1 | 1 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_2.json | 2 | 2 | yes | Legal Playbook Comments: gates comments on ownerUserId and the audience; a hand-over changes who passes |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:App.tsx | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:clavia/assistant/requestSuggestions.ts | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:clavia/data/playbooks.ts | n/a | n/a | yes | the Clavia prototype data of playbooks; sample rows, no write |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | yes | comments on a playbook; reads the owner through the access helpers |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | yes | the playbook sheet; clause writes, not the playbook row |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | the Playbooks list; draws New Playbook for every signed-in person on main |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | yes | blankClause and desiredClauseRows, the one empty clause a create writes |
| fe:clavia/playbooks/usePlaybookEditor.ts | n/a | n/a | yes | the editor writes clause rows and the playbook row from the browser |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:data/bindings.ts | n/a | n/a | yes | toPayload strips ownerUserId from every browser update |
| fe:data/contracts.ts | n/a | n/a | yes | contracts name a playbook key; no playbook write |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:data/playbookComments.ts | n/a | n/a | yes | comment rows on a clause; no playbook write |
| fe:data/playbooks.ts | n/a | n/a | yes | useCreatePlaybook and useUpdatePlaybook, the browser writes of the playbook row; newPlaybookKey |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: names only legal_request or other objects; no playbook create, owner or chat id write |
| fe:data/wordPlaybooks.ts | n/a | n/a | yes | the Word add-in reads live playbooks; no write |
| fe:word/review/logic/livePlaybooks.ts | n/a | n/a | yes | the Word add-in picks live playbooks; no write |
| fe:word/review/logic/reviewClauses.ts | n/a | n/a | yes | the Word add-in reads clause rows; no write |
| fe:clavia/playbooks/NewPlaybookDialog.tsx | n/a | n/a | yes | added by reader: Build manually; the browser creates the playbook row and its clause |
| fe:lib/data.ts | n/a | n/a | yes | added by reader: useCreateRecord and useUpdateRecord, the generic store writes any caller can aim at any object |
| fe:data/playbookAccess.ts | n/a | n/a | yes | added by reader: isOwner, canSee, canEdit read ownerUserId; canEdit is the owner |
| fe:data/members.ts | n/a | n/a | yes | added by reader: isLegalUser (role ids) and isLegalAdmin (Legal team and Teams Admin role) in the browser |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the playbook title menu; no Change owner |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | added by reader: the playbook chat; keeps the chat id in localStorage |
| fe:data/chatCase.ts | n/a | n/a | yes | added by reader: chat delete calls the platform COPILOT_DELETE_RECORD_BY_ID; touches no playbook |
| be:.nebula/solution-map.md | n/a | n/a | yes | added by reader: every node that writes LB Playbook; none creates by hand, hands over or stores a chat id |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Build manually writes the playbook row from the browser, with no server step in between. | obj-lb-playbook.r.the-browser-writes-the-row-itself | fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await createPlaybook({" | yes |
| t.02 | The browser create is the generic store create: the caller names the object and sends the row, so any signed-in caller can create an OBJ_lb_playbook row. Nothing reads a role. | obj-lb-playbook.r.the-browser-writes-the-row-itself | fe:data/playbooks.ts "export const useCreatePlaybook = () => useCreateRecord<PlaybookRow>(ENTITY.playbook)" · fe:lib/data.ts "inputs: { ...CREATE.storedInputs, object_type: object, rawPayload: payload }" | yes |
| t.03 | The create writes a draft at version 1 with an empty name and description and a new playbook- key, then one empty clause under General as a second write. | obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | fe:clavia/playbooks/NewPlaybookDialog.tsx "await createClause(desiredClauseRows(pbKey, [blankClause(newClauseKey(pbKey), 'General')])[0]!" · fe:data/playbooks.ts "export const newPlaybookKey = () => `playbook-${token()}`" | yes |
| t.04 | A second press while a create runs returns at once. The guard lives only in the browser. | obj-lb-playbook.create.r.a-second-press-does-nothing | fe:clavia/playbooks/NewPlaybookDialog.tsx "if (busy) return" | yes |
| t.05 | When the clause write fails after the playbook write, the draft stays with no clause and the toast says the playbook could not be created. | obj-lb-playbook.create.r.a-create-that-stops-half-way | fe:clavia/playbooks/NewPlaybookDialog.tsx "This playbook could not be created." | yes |
| t.06 | On main the Playbooks list draws New Playbook and its menu for every signed-in person; no role or team is read. | obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook | fe:clavia/playbooks/PlaybooksListScreen.tsx "<NewPlaybookDialog anchor={newAt} onClose={() => setNewAt(null)} />" | no |
| t.07 | No automation creates a playbook by hand. The only server nodes that create an LB Playbook row are the copy and the Build with AI import. | obj-lb-playbook.create | be:.nebula/solution-map.md "node Create the new playbook as a draft" · be:.nebula/solution-map.md "node Create the new playbook drafts" | yes |
| t.08 | No playbook automation reads the caller's roles or teams. They compare ownerUserId with the caller only. | obj-lb-playbook.c.may-create | be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json "pbs[0]['ownerUserId'] : null) != caller" | no |
| t.09 | The browser access helpers take the owner from the platform ownerUserId stamp, so whoever creates a row owns it and passes the owner test. | obj-lb-playbook.l.owner | fe:data/playbookAccess.ts "const owner = clean(row.ownerUserId)" | yes |
| t.10 | The app has two server tests of Legal today, and they differ. review.start passes the Legal role or a workspace Admin role. Update Field v11 passes only the Legal team plus the Teams by Roles Admin role. The browser has both too (isLegalUser by role, isLegalAdmin by team and role). | none | be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json "def LEGAL = ['6ae6e7c2bb03e47586493e1f'" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "String TEAM_ADMIN = '6ae6e7c19bb47a32e2e9219a'" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths (none for these seeds); grep of OBJ_lb_playbook_3.json for array and id fields | 0 |
| used-by | grep of backend/.nebula/solution-map.md for every node that writes LB Playbook; nothing keeps a used-by list of playbooks | 0 |
| history | grep of WORKFLOW_DEFINITION for history writes on a create; the book's writes_history is empty | 0 |
| timer | solution-map automations on LB Playbook Clause: on_clause_change runs on every clause write, the create's clause too | 1 |
| shared-code | read fe:lib/data.ts useCreateRecord: one generic create data source for every object | 1 |
| copy | LB playbook.duplicate creates a playbook by copy with no role test | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | timer | OBJ_lb_playbook_clause | OBJ_lb_playbook | `updated_at` | the clause the create writes fires on_clause_change, which stamps the playbook again; a server create that writes both rows must not loop or fail on it | obj-lb-playbook-clause.add | be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json "\"object_type\": \"OBJ_lb_playbook_clause\"" |
| h.02 | shared-code | generic CREATE data source | every object | `object_type` sent by the browser | a new automation does not stop a caller who still sends the generic create with object_type OBJ_lb_playbook; closing that path is the app role's entity permissions, and it must not close it for contracts and the other objects that share it | obj-lb-playbook.r.the-browser-writes-the-row-itself | fe:lib/data.ts "inputs: { ...CREATE.storedInputs, object_type: object, rawPayload: payload }" |
| h.03 | copy | LB playbook.duplicate | OBJ_lb_playbook | new row by copy | Clone is a kind of create (obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy) and has no role test either; it is another slice | obj-lb-playbook.lb-playbook-duplicate | be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json "pbs[0]['ownerUserId'] : null) != caller" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.06 | obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook | a Non-Legal person is not offered New Playbook | main draws it for everyone; open PR #258 (unmerged) draws it for the Legal team only. A code gap: the book is right | wrong-fact |
| d.02 | t.08 | obj-lb-playbook.c.may-create | the person must hold a Legal role to create | nothing on the server reads a role for a playbook write. A code gap: the book is right | wrong-fact |
| d.03 | t.10 | none | how the server knows a Legal role is left to the developers (create.md, section 2) | two different server tests exist: Legal role or workspace Admin, and Legal team plus Teams Admin; PR #258's screen uses the Legal team | missing-in-book |

## 7. Already true?
Answer: no
- The browser creates the row with no role test (t.01, t.02), no automation creates by hand (t.07), and no playbook automation reads a role (t.08).
- The screen half is not on main (t.06); open PR #258 has it.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Which server test is "holds a Legal role": on the Legal team (what PR #258's screen uses, as Update Field v11 reads `USER.userGroups`), or holding the Legal role or a workspace Admin role (as review.start and the gated reads do)? The screen and the server must use the same one. The book leaves the mapping to developers; it is a permission, so a person should confirm. | yes | t.10 |
| o.02 | A new create automation does not refuse a caller who still sends the generic store create with object_type OBJ_lb_playbook (the app role grants every object). Done-when line 2 ("send the create call directly. It is refused") needs the app role's entity permissions on OBJ_lb_playbook changed, or the check holds only for the new automation. That is a permissions change no person has decided. | yes | t.02 |

Backend needed: one new automation, `LB | playbook.create` (inputs: none, or an optional key; the server makes the key). It refuses a signed-in caller who fails the Legal test (o.01) and a missing or anonymous caller, with "Only the Legal team can create a playbook. Nothing was written.", and writes nothing. It writes the draft row (status draft, version 1, empty name and description, updated_at now) and one empty clause under General, and returns the key. The platform stamps the caller as owner (t.09). Model: LB playbook.duplicate's create node (h.03).

Browser write sites today: fe:clavia/playbooks/NewPlaybookDialog.tsx (createPlaybook, then createClause). Both move to the automation.
