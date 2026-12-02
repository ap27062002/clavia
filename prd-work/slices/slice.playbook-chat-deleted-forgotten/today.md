---
slice: slice.playbook-chat-deleted-forgotten
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1171
made_at: 2026-11-28T14:10:00Z
status: draft
slice_kind: bug
---

# Today: Edit with chat opens a deleted playbook chat, then jumps to New Chat

The code was read on origin/main (7b59103ea).

## 1. The ask
> Edit with Chat goes to New Chat after a Playbook's chat is deleted.

(Atlas LB-1171, from the automated QA run of 2026-11-28, case qa.access.chat-flows.edit-with-chat-after-the-chat-is-deleted. QA saw lb.playbookCase.<playbookKey>.<userId> still holding the deleted chat id; a fresh browser worked.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.playbook-chat.deleted-chat-remembered | rule-differs | screen.playbook-chat | the browser keeps the deleted chat as the playbook's, opens it, and lands on / |

Seeds: screen.playbook-chat (the gap row's book id), and the rule it breaks, obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | part-2-playbooks/obj-lb-playbook/save-chat-id.md | reads | seed: "clear the id on the playbook, so the next Edit with chat starts a new chat" | t.01, t.02, t.03 |
| screen.playbook-chat | screens/part-2-playbooks.md | reads | the playbook's chat, /chat/pb-ses-<key> | t.02, t.03 |
| screen.history-screen.row-delete | screens/part-1-chat.md | reads | where QA deleted the chat | t.01 |
| screen.delete-chat | screens/part-1-chat.md | reads | the Delete chat question behind every delete | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybookAgentThread.tsx | main | main | yes | keeps lb.playbookCase.<key>.<userId>; shows it at once, before the lookup |
| fe:data/chatCase.ts | main | main | yes | useChatCaseActions().remove: the one delete every screen calls |
| fe:clavia/history/chatRowActions.tsx | main | main | yes | History and rail row Delete call actions.remove |
| fe:clavia/chat/caseControls.tsx | main | main | yes | the header's Delete calls actions.remove then onGone; a chat that reads back as nothing is `denied` |
| fe:clavia/chat/CaseChatHeader.tsx | main | main | yes | navigates to / whenever `denied` is set |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Deleting a chat (History, rail or header) only calls the platform delete; no lb.playbookCase entry holding it is cleared. | obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | fe:data/chatCase.ts "remove: (caseId: string) => run(CASE_AUTOMATION.remove, deleteParameters(caseId))," | no |
| t.02 | Edit with chat mounts the remembered id at once, before the lookup proves it gone. | obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | fe:clavia/playbooks/PlaybookAgentThread.tsx "isNew || asked || brief ? undefined : knownCase(memory)," | no |
| t.03 | A chat that reads back as nothing counts as denied, and the header sends a denied chat to /, never to onGone (which forgets the chat and goes back to /playbooks/<key>); that is why QA landed on New Chat. | obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | fe:clavia/chat/caseControls.tsx "denied: (access.denied && !grant) || (missing && !busy)," | no |

## 5. Bug class
Code error: the book is right. The fix is in app/src: the one delete (useChatCaseActions().remove) now forgets every
lb.playbookCase entry holding the deleted chat (forgetChatEverywhere, in a small playbookCaseMemory.ts beside
PlaybookAgentThread, so the delete does not load that lazily loaded page; rememberCase / forgetCase / knownCase stay put), and a chat that reads back as nothing goes where onGone says (the playbook chat forgets it and goes
to its playbook) instead of Home. Clearing chat_id on the playbook row itself is backend (an automation on delete) and is not
in this slice.
