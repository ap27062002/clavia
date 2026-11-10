---
id: chg.2026-11-10.obj-lb-playbook-create-chat-kept
kind: change
title: Edit with chat opens the chat that built the playbook
slice: slice.obj-lb-playbook-create-chat-kept
status: open
---

# Edit with chat opens the chat that built the playbook

## 1. Why
LB-527: Edit with chat sometimes opened a new chat. The Build with AI chat that made the playbook was linked only
while it was on screen when the reply ended. The book's decided rule already says the playbook keeps that chat; the
code must follow it. The fix touches app/src only: `fe:clavia/playbooks/playbookChat.ts` and
`fe:clavia/playbooks/PlaybookAgentThread.tsx`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.playbook-thread.r.today-each-browser-finds-the-chat | changed | part-1-chat/chat-thread/playbook-thread.md | the newest chats are also matched by the agent playbook the playbook came from; a remembered chat whose read fails is opened; why: t.02, t.03 |
| obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat | changed | part-2-playbooks/obj-lb-playbook/save-chat-id.md | rule text kept; its page gains a note on how the code keeps it; why: rule-differs:obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat.left-early, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.obj-lb-playbook-create-chat-kept
why: Edit with chat opened a new chat for a playbook whose create chat was left early
decisions: []
added: []
changed: [chat-thread.playbook-thread.r.today-each-browser-finds-the-chat, obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat]
removed: []
```

#### chat-thread.playbook-thread.r.today-each-browser-finds-the-chat · Today each browser finds the playbook's chat for itself
**When** the playbook's address is opened, **the system shall** open the chat the address names with `?case=`; else the chat this browser last used for the playbook, if it still has messages; else the newest of the person's recent chats whose messages name the playbook, or whose agent reply carries the agent playbook this playbook was imported from (the Build with AI chat that made it, Atlas LB-527); and else start a new chat. A remembered chat whose read fails is opened, not passed over.

#### obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat · A playbook made by Build with AI keeps the chat that made it
**When** the import makes a new playbook from a Build with AI chat, **the system shall** store that chat's id on the new playbook.
