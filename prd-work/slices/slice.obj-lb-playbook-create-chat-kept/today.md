---
slice: slice.obj-lb-playbook-create-chat-kept
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb527
made_at: 2026-11-10T12:30:00Z
status: draft
slice_kind: bug
---

# Today: Edit with chat opens a new chat for a playbook whose create chat was left early

The lookup was read on `main` before PR #434 (origin/main 598bb9b2, 2026-11-10). The quotes are on the PR branch,
where the lookup also matches the create chat and keeps a remembered chat whose read fails.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat.left-early | rule-differs | obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat | the create chat was linked only while it was on screen when the reply ended; a person who left before then left the playbook with no chat, and Edit with chat opened a new one (LB-527) |

Seeds given to find_touched.py: chat-thread.playbook-thread.r.today-each-browser-finds-the-chat, and the gap row's obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| canvas.close | part-1-chat/canvas/close.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| canvas.close~canvas.l.playbook | part-1-chat/canvas/close.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| canvas.l.playbook | part-1-chat/canvas/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| canvas.open-playbook | part-1-chat/canvas/open-playbook.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| canvas.open-playbook~canvas.l.playbook | part-1-chat/canvas/open-playbook.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| canvas.set-version | part-1-chat/canvas/set-version.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| canvas.set-version~canvas.l.playbook | part-1-chat/canvas/set-version.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread | part-1-chat/chat-thread/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.c.runs-a-flow | part-1-chat/chat-thread/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.c.there-is-something-to-send | part-1-chat/chat-thread/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.history.none | part-1-chat/chat-thread/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.keep.until-the-page-reloads | part-1-chat/chat-thread/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.l.draft | part-1-chat/chat-thread/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.l.playbook | part-1-chat/chat-thread/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.k.copy | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.k.deleted-link | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.k.empty-input | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.k.outside | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.k.same-time | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.k.time | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.k.who-may | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.r.a-playbook-the-store-does-not-hold-gets-nothing | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.r.one-conversation-for-each-playbook | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.r.the-address-names-the-playbook | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.r.the-canvas-writes-turns-nothing-draws | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread.r.today-each-browser-finds-the-chat | part-1-chat/chat-thread/playbook-thread.md | changes | seed: the rule that says how a browser finds the playbook's chat; it gains the match on the agent playbook the playbook came from | t.01, t.02, t.03 |
| chat-thread.playbook-thread.t.edit-with-chat | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread~chat-thread.l.playbook | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread~chat-turn.s.running | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.playbook-thread~obj-lb-playbook.l.chat | part-1-chat/chat-thread/playbook-thread.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.reach.running-turn | part-1-chat/chat-thread/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.remove | part-1-chat/chat-thread/remove.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-thread.remove~chat-turn.l.artifact-thread | part-1-chat/chat-thread/remove.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-turn.l.artifact-thread | part-1-chat/chat-turn/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| chat-turn.s.running | part-1-chat/chat-turn/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| legal-request.l.playbook | part-4-requests/legal-request/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook-clause.add | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/add.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook-version.lb-playbook-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.c.delete-is-real | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.c.may-create | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.c.sharing-is-on | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.history.playbook-events | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.keep.until-deleted | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.l.last-editor | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.l.old-member-owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.l.owner | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.l.shared-with | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.l.source-eb-artifact | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.l.source-eb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-archive | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-delete~canvas.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-delete~chat-thread.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-delete~legal-request.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-duplicate | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-duplicate~obj-lb-playbook-version.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.s.live | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.k.changed-while-open | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.k.copy | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.k.deleted-link | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.k.empty-input | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.k.outside | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.k.same-time | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.k.time | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.k.who-may | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat | part-2-playbooks/obj-lb-playbook/save-chat-id.md | changes | seed and gap row: decided rule kept; the code must follow it when the create chat was left early, and its page gains a note | t.02, t.04 |
| obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id.r.two-first-chats-at-once | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| obj-lb-playbook.save-chat-id~obj-lb-playbook.l.chat | part-2-playbooks/obj-lb-playbook/save-chat-id.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| screen.canvas.edit-with-chat | screens/part-1-chat.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| screen.playbook-chat.first-turn | screens/part-2-playbooks.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |
| screen.playbooks-list-screen.edit-with-chat | screens/part-2-playbooks.md | not touched | a row of the playbook or the chat; the fix changes only which existing chat Edit with chat opens | n/a: the fix changes only the chat lookup |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | added by reader: the playbook's chat, useLatestCase's lookup, and the create chat's link (into, chatIdToSave) |
| fe:clavia/playbooks/playbookChat.ts | n/a | n/a | yes | added by reader: chatsToTry, chatIdToSave and the new pickPlaybookChat |
| fe:clavia/playbooks/agentPlaybook.ts | n/a | n/a | yes | added by reader: agentPlaybookOf, the agent playbook a conversation's newest canvas names |
| fe:data/copilotCase.ts | n/a | n/a | yes | added by reader: useReadConversation, read unchanged |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json | 1 | 1 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_4.json | 4 | 4 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json | 2 | 2 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json | 1 | 1 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/ENTITY_TYPE/legal_activity_1.json | 1 | 1 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/ENTITY_TYPE/legal_request_3.json | 3 | 3 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_71.json | 71 | 71 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json | 11 | 11 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_6.json | 6 | 6 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json | 16 | 16 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_4.json | 4 | 4 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_8.json | 8 | 8 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json | 5 | 5 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json | 1 | 1 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json | 1 | 1 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json | 7 | 7 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json | 12 | 12 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json | 25 | 25 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json | 9 | 9 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_3.json | 3 | 3 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json | 3 | 3 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json | 2 | 2 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_2.json | 2 | 2 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json | 3 | 3 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json | 4 | 4 | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:App.tsx | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/bindings.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/contracts.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/playbooks.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/signing.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:word/review/logic/livePlaybooks.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |
| fe:word/review/logic/reviewClauses.ts | n/a | n/a | no | skipped: the fix changes no stored data and no automation; this file only names the playbook or the chat |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Opened with ?case=, the playbook's chat is that conversation; otherwise the playbook's kept chat, then this browser's remembered one, then the newest conversations are read. | chat-thread.playbook-thread.r.today-each-browser-finds-the-chat | fe:clavia/playbooks/PlaybookAgentThread.tsx "const asked = params.get('case') ?? undefined" | yes |
| t.02 | A read conversation is the playbook's when its context names the playbook, or when its newest agent playbook is the one this playbook was imported from. | obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat | fe:clavia/playbooks/playbookChat.ts "if (sourceId && agentPlaybookOf(got.messages)?.entityId === sourceId) return ids[i]!" | yes |
| t.03 | A kept chat whose read fails is opened, not passed over for a new chat. | chat-thread.playbook-thread.r.today-each-browser-finds-the-chat | fe:clavia/playbooks/playbookChat.ts "if (i < kept) return ids[i]!" | yes |
| t.04 | A create chat still on screen when the reply ends moves to the playbook's address, and the owner's chat id is stored then. | obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat | fe:clavia/playbooks/PlaybookAgentThread.tsx "if (landed.playbook_key !== playbookKey) into(landed.playbook_key)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the lookup reads the playbook row's chat_id and source_eb_playbook_id, and the conversation's runtime context; it writes chat_id through the existing save | 0 |
| used-by | grep for useLatestCase, chatsToTry and pickPlaybookChat in app/src: only PlaybookAgentThread.tsx and playbookChat.test.ts | 0 |
| history | opening a chat writes no history row | 0 |
| timer | none: the lookup runs once when the chat opens | 0 |
| shared-code | useReadConversation is shared with the request chat and history; it is called the same way | 0 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: part
- A create chat still on screen when the reply ends was already kept (t.04); one left early was not, which is the gap row; the PR branch finds it (t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
