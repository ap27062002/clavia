---
id: chg.2026-11-12.lb-625-no-sample-chats
kind: change
title: History lists only the person's own conversations
slice: slice.lb-625-no-sample-chats
status: open
skill_version: git:24bf3033 files:c680f140
---

# History lists only the person's own conversations

## 1. Why
LB-625. The rule is in the book (chg.2026-11-12.no-sample-chats); the code follows it on this branch.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.r.history-shows-no-sample-conversations | changed | part-1-chat/chat-thread/00-about.md | target text kept; the code must follow it; why: rule-differs:chat-thread.r.history-shows-no-sample-conversations.lists-sample-chats, t.01, t.02, t.03, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.lb-625-no-sample-chats
why: the chat store and History follow chat-thread.r.history-shows-no-sample-conversations
decisions: []
added: []
changed: [chat-thread.r.history-shows-no-sample-conversations]
removed: []
```

### part-1-chat/chat-thread/00-about.md, 9. Always-true rules

#### chat-thread.r.history-shows-no-sample-conversations · History lists only the person's own conversations, never sample ones
**The system shall** list in the rail's History, and on the History page, only conversations the person has held themselves — with the Clavia agent, or started in this visit — and **shall not** list any sample or made-up conversation that nobody held: the chat store **shall** start empty on every load.
