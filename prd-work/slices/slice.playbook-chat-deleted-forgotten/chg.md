---
id: chg.2026-11-28.playbook-chat-deleted-forgotten
kind: change
title: A deleted chat is no playbook's remembered chat, and a deleted playbook chat goes back to its playbook
slice: slice.playbook-chat-deleted-forgotten
status: open
---

# A deleted chat is no playbook's remembered chat, and a deleted playbook chat goes back to its playbook

## 1. Why
LB-1171 (QA run 2026-11-28): after a playbook's chat was deleted from History, Edit with chat opened the deleted chat (this
browser still remembered it) and the page jumped to New Chat. The book says the next Edit with chat starts a new chat. The
fix is in app/src only: a delete forgets the chat in this browser's playbook memory, and a chat that reads back as nothing
goes where the playbook chat's onGone says. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | n/a | part-2-playbooks/obj-lb-playbook/save-chat-id.md | kept as written; the browser part now follows it; why: rule-differs:screen.playbook-chat.deleted-chat-remembered, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.playbook-chat-deleted-forgotten
why: a deleted chat stayed remembered in the browser and opened on Edit with chat; the code now forgets it, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
