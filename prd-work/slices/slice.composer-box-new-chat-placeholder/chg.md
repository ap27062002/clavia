---
id: chg.2026-11-11.composer-box-new-chat-placeholder
kind: change
title: A New Chat conversation's box says Write a message…
slice: slice.composer-box-new-chat-placeholder
status: open
---

# A New Chat conversation's box says Write a message…

## 1. Why
LB-563 (Apoorva Ankit): "Chat box should say write a message". Once New Chat's greeting became a conversation,
sent or reopened from History, its docked box still asked the greeting's "Ask anything, or hand over a piece of
work…"; the prototype's conversation box reads Write a message… (t.01, t.02). The fix touches app/src only:
`fe:clavia/chat/chatStart.ts` (new `dockPlaceholder`) and `fe:clavia/chat/CopilotDock.tsx` (t.03). No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.composer.box | changed | screens/part-1-chat.md | names the greeting's own question and the conversation's Write a message…, with the prototype quotes; why: rule-differs:screen.composer.box.new-chat-conversation-placeholder, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.composer-box-new-chat-placeholder
why: a New Chat conversation's box asked the greeting's question instead of Write a message…
decisions: []
added: []
changed: [screen.composer.box]
removed: []
```

### screens/part-1-chat.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.composer.box | the placeholder, which the host sets: Write a message… in a conversation, and a picked Create entry's own hint while one is set. New Chat's greeting box asks Ask anything, or hand over a piece of work… (proto:src/app.js "Ask anything, or hand over a piece of work…"); once that chat is a conversation, sent or reopened from History, its box says Write a message… like every conversation's (proto:src/app.js "Write a message…"; Atlas LB-563; fe:clavia/chat/chatStart.ts "return home && !opening ? CONVERSATION_PLACEHOLDER : placeholder") | the box itself | no action: a text area. The words are held in it until it is sent, and nothing is stored on the way | actor.lawyer, actor.legal-admin, actor.requester | fe:clavia/chat/Composer.tsx "aria-label={ariaLabel}" |
