---
id: chg.2026-11-13.playbook-chat-switch-settles
kind: change
title: A click from one playbook chat to another on the same playbook settles on the chat clicked
slice: slice.playbook-chat-switch-settles
status: open
---

# A click from one playbook chat to another on the same playbook settles on the chat clicked

## 1. Why
LB-624: from one Build with AI chat to another, the screen flipped between the two chats on its own and
never drew the turns. The book is right (chat-thread.r.a-history-row-opens-where-its-conversation-lives);
the code is fixed to match it. The fix touches app/src only: `fe:clavia/playbooks/PlaybookAgentThread.tsx`
`Report` says a chat id once, not again each time the address changes. No backend change, and no book row
changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.a-history-row-opens-where-its-conversation-lives | n/a | part-1-chat/chat-thread/00-about.md | kept as written; the code now does it; why: rule-differs:chat-thread.r.a-history-row-opens-where-its-conversation-lives.same-playbook-switch, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.playbook-chat-switch-settles
why: a click between two chats on one playbook address flipped between them for ever; the code is fixed, the book is kept
decisions: []
added: []
changed: []
removed: []
```
