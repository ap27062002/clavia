---
slice: slice.obj-lb-playbook-save-chat-id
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

# Today: every editor opens the same playbook chat, on any device

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:obj-lb-playbook.save-chat-id | missing-action | obj-lb-playbook.save-chat-id | The chat id is kept only in one browser's local storage, never on the playbook row. Another device of the same person finds the chat only while it is among that person's 20 newest conversations (PlaybookAgentThread.tsx useRecentCases(20, { newChat: false })). Another editor never finds it, and the owner loses it once 20 newer conversations push it out. |

Seeds given to find_touched.py: obj-lb-playbook.save-chat-id (from the gap rows).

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
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | reads | the chat names its playbook in its runtime context | t.03 |
| chat-thread.playbook-thread | part-1-chat/chat-thread/playbook-thread.md | reads | opens the playbook chat; will read the stored id | t.03 |
| chat-thread.playbook-thread~chat-thread.l.playbook | part-1-chat/chat-thread/playbook-thread.md | reads | the chat side of the link | t.03 |
| legal-request.l.playbook | part-4-requests/legal-request/00-about.md | not touched | points at obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | thing of the seed | n/a: the thing page itself; its rows are listed one by one |
| obj-lb-playbook-clause.add | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | not touched | points at obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/00-about.md | not touched | points at obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook-version.lb-playbook-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.c.delete-is-real | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.c.may-create | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | reads | who may store the id; today the owner only | t.07 |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.c.sharing-is-on | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.history.playbook-events | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | history rule of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.keep.until-deleted | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | keep rule of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the link this action sets | t.01, t.03 |
| obj-lb-playbook.l.last-editor | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.l.old-member-owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.l.owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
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
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | reads | Build with AI makes the playbook; its chat id must be stored on it | t.05 |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | changes a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | ripple on a link to obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.s.live | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | row of obj-lb-playbook | n/a: another action or link of the playbook; this slice does not change it |
| obj-lb-playbook.save-chat-id | part-2-playbooks/obj-lb-playbook/save-chat-id.md | changes | seed action; the id lives in one browser today | t.01, t.02, t.03, t.05 |
| obj-lb-playbook.save-chat-id.k.changed-while-open | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.save-chat-id.k.copy | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.save-chat-id.k.deleted-link | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.save-chat-id.k.empty-input | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.save-chat-id.k.outside | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.save-chat-id.k.same-time | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.save-chat-id.k.time | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.save-chat-id.k.who-may | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | a case or screen text row of the seed action | n/a: its rule is listed with the rules; the case row itself stays |
| obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | part-2-playbooks/obj-lb-playbook/save-chat-id.md | changes | a chat delete touches no playbook today | t.06 |
| obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat | part-2-playbooks/obj-lb-playbook/save-chat-id.md | changes | a Build with AI chat is never remembered today | t.05 |
| obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | part-2-playbooks/obj-lb-playbook/save-chat-id.md | changes | store the id on the row at the first turn | t.01, t.02, t.04 |
| obj-lb-playbook.save-chat-id.r.two-first-chats-at-once | part-2-playbooks/obj-lb-playbook/save-chat-id.md | changes | first stored stays needs a server check, not a whole-row browser write | t.08 |
| obj-lb-playbook.save-chat-id~obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | the ripple on the chat link | t.01 |
| screen.playbook-chat.first-turn | screens/part-2-playbooks.md | reads | the trigger of this action; not built | t.02 |
| obj-lb-playbook.f.chat-id | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: the new field this action writes; decided, not stored yet | t.01, t.04 |
| obj-lb-playbook.r.the-browser-writes-the-row-itself | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: browser updates write the whole row | t.08 |
| chat-thread.remove~obj-lb-playbook.l.chat | part-1-chat/chat-thread/remove.md | reads | added by reader: a chat delete must clear the stored id | t.06 |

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
| t.01 | The chat a playbook was last worked in is kept in the browser's local storage under lb.playbookCase.<key>, never on the playbook row. | obj-lb-playbook.f.chat-id | fe:clavia/playbooks/PlaybookAgentThread.tsx "const CASE_KEY = (playbookKey: string) => `lb.playbookCase.${playbookKey}`" | yes |
| t.02 | The id is remembered when the copilot reports a chat for an existing playbook, in that one browser. | obj-lb-playbook.save-chat-id | fe:clavia/playbooks/PlaybookAgentThread.tsx "if (!isNew) rememberCase(playbookKey, id)" | yes |
| t.03 | With no id in this browser, the screen reads the person's 20 newest untagged chats and opens the first of the newest 12 whose runtime context names the playbook. Another device finds the chat only while it is in that window; another person never finds it. | obj-lb-playbook.l.chat | fe:clavia/playbooks/PlaybookAgentThread.tsx "useRecentCases(20, { newChat: false })" · fe:clavia/playbooks/PlaybookAgentThread.tsx "const newest = cases.filter((c) => c.caseId !== known).slice(0, 12)" | yes |
| t.04 | OBJ_lb_playbook has no chat_id field (grep finds none); its last field is the link name. | obj-lb-playbook.f.chat-id | be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"title\": \"Link name\"" | yes |
| t.05 | A Build with AI chat (the new playbook) is never remembered, and the import that makes the playbook takes only artifact ids, so it cannot store the chat's id. | obj-lb-playbook.save-chat-id | fe:clavia/playbooks/PlaybookAgentThread.tsx "const result = await importFromEb({ artifactIds: [agent.artifactId] })" | yes |
| t.06 | Deleting a chat calls the platform's own delete and touches no playbook. When a remembered chat reads back as gone, the browser only forgets its local id. | chat-thread.remove~obj-lb-playbook.l.chat | fe:data/chatCase.ts "remove: (caseId: string) => run(CASE_AUTOMATION.remove, deleteParameters(caseId))," · fe:clavia/playbooks/PlaybookAgentThread.tsx "if (known) forgetCase(playbookKey)" | yes |
| t.07 | Only the owner may edit a playbook or chat on it today (canEdit is the owner), so for now the editor who opens the stored chat is the owner. | obj-lb-playbook.c.may-edit | fe:data/playbookAccess.ts "export const canEdit = isOwner" | yes |
| t.08 | Browser updates of the playbook row send the whole row, so a browser write of the chat id could overwrite a parallel edit and cannot keep the first stored id. | obj-lb-playbook.r.the-browser-writes-the-row-itself | fe:clavia/playbooks/PlaybookAgentThread.tsx "await updatePlaybook(fresh.id, { ...toPayload(fresh), description: keep })" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths (none); OBJ_lb_playbook_3.json fields; the chat's runtimeContext.playbookId names the playbook key inside the chat record | 1 |
| used-by | grep for playbook chat lookups: useLatestCase in PlaybookAgentThread.tsx only | 0 |
| history | the book writes no history row for this action; grep found none | 0 |
| timer | solution-map automations on LB Playbook: none on a timer | 0 |
| shared-code | fe:data/chatCase.ts remove is the one delete for every chat; only it can clear the id at delete time | 1 |
| copy | LB playbook.duplicate: a copy starts with no chat (obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat); once chat_id exists the copy must not carry it | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | chat (service_hub_case) | OBJ_lb_playbook | `runtimeContext.playbookId` | the chat names the playbook key inside its own record; today that is the only way back from a chat to its playbook, and it stays the fallback for rows with no chat_id | chat-thread.l.playbook | fe:clavia/playbooks/PlaybookAgentThread.tsx "const tagged = cases.find((c) => c.additional?.runtimeContext?.playbookId === playbookKey)" |
| h.02 | shared-code | the platform chat delete | OBJ_lb_playbook.chat_id | COPILOT_DELETE_RECORD_BY_ID | the platform delete cannot be hooked by the app; the id must be cleared by the browser after its own delete, or when the stored chat reads back as gone on the next open | chat-thread.remove~obj-lb-playbook.l.chat | fe:data/chatCase.ts "remove: (caseId: string) => run(CASE_AUTOMATION.remove, deleteParameters(caseId))," |
| h.03 | copy | LB playbook.duplicate | new playbook | `chat_id` | once the field exists, the copy's create must leave it empty, or two playbooks share one chat | obj-lb-playbook.lb-playbook-duplicate | be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json "pbs[0]['ownerUserId'] : null) != caller" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|


## 7. Already true?
Answer: no
- The id is kept per browser (t.01, t.02), the row has no field for it (t.04), and Build with AI never keeps its chat (t.05).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Clearing the id when its chat is deleted: the platform delete cannot be hooked (h.02). Clear it in the browser right after Delete from History or the chat's title menu, and also on the next open when the stored chat reads back as gone? A developer call; the rule is decided. | no | t.06 |

Stored data shape: the new field `chat_id` on OBJ_lb_playbook IS decided by a person.
dec.2026-11-02.playbook-stored-shape, `decided_by: Saumya Pandey`, door one-way, chosen "store the
chat id on the playbook" (q.obj-lb-playbook-chat-id-stored, answered). The copy and delete
behaviour is under dec.2026-10-27.pm-is-the-reference (q.obj-lb-playbook-chat-id-when-copied-or-gone,
two-way, recommended option). No open one-way door is left on this slice.

Not a door now: the chat (service_hub_case) is private to its maker. Today only the owner may edit
(t.07), so "any editor" is the owner. When editors other than the owner exist, opening the owner's
chat needs the chat shared with them; that is chat sharing, not this slice.

Backend needed: (1) field `chat_id` (string, not required) on OBJ_lb_playbook. (2) a new automation
`LB | playbook.save_chat_id` (inputs: playbook_key, chat_id). It refuses an anonymous caller and a
caller who may not edit (today the owner, ownerUserId == caller); refuses a missing playbook; when
chat_id is already set to another id it writes nothing and returns the stored id (first stored stays);
with chat_id empty it clears the field (the delete case). (3) Build with AI: either the import takes a
chat_id input and stores it on the playbooks it creates, or the browser calls save_chat_id after the
import. (4) LB playbook.duplicate leaves chat_id empty on the copy (h.03). LB-294's hand-over clears it.

Browser write sites today: fe:clavia/playbooks/PlaybookAgentThread.tsx rememberCase and forgetCase
(localStorage only). Read site: useLatestCase, which should read the row's chat_id first.
