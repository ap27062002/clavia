---
id: chg.2026-11-10.lb-527-edit-with-chat-finds-build-chat
kind: change
title: Edit with chat opens the chat that built the playbook (LB-527)
status: done
---

# Edit with chat opens the chat that built the playbook (LB-527)

## 1. Why
QA reported in LB-527 (`prd-work/pm/request-2026-11-10-lb-527-edit-with-chat-new-chat.md`) that Edit with chat sometimes opens a new chat. Reproduced on "NDA Negotiation Playbook — Disclosing Party": the Build with AI chat that made it was never linked, because the person had left it before the reply ended, so Edit with chat found no chat and opened a new one. The book **found** this: obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat already says the playbook keeps the chat that made it. It is a code error: the code kept that rule only while the create chat was still on screen. Edit with chat now also finds the create chat by the agent playbook the playbook was imported from, and stores it; a kept chat whose read fails is no longer swapped for a new chat. The `today` rule for how a browser finds the chat is updated to match the code, and the decided rule's page gains a note on how it is kept.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.playbook-thread.r.today-each-browser-finds-the-chat | changed | part-1-chat/chat-thread/playbook-thread.md | the newest chats are also matched by the agent playbook the playbook was imported from; a remembered chat whose read fails is opened |
| — | — | part-2-playbooks/obj-lb-playbook/save-chat-id.md | a note under obj-lb-playbook.save-chat-id.r.a-playbook-made-by-a-create-chat-keeps-that-chat |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.lb-527-edit-with-chat-finds-build-chat
why: Edit with chat opened a new chat for a playbook whose create chat was never linked
decisions: []
added: []
changed: [chat-thread.playbook-thread.r.today-each-browser-finds-the-chat]
removed: []
```
