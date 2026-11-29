---
id: chg.2026-11-29.lb-1173-chat-dock-refuses-a-send
kind: change
title: The box under a chat refuses a press while Clavia answers, and says so
slice: slice.lb-1173-chat-dock-refuses-a-send-while-a-reply-runs
status: open
---

# The box under a chat refuses a press while Clavia answers, and says so

## 1. Why
LB-1173 and LB-1142 (automated QA run, 2026-11-28): pressing Enter or Send while a reply runs keeps
the words in the box but shows nothing, and the docked box sends while the copilot's question card
is up or before its input panel is drawn, so the box is emptied with nothing sent. Engineering
decided on 2026-11-29, option A: the box keeps the words and shows the line, the same line the chat
screen's own box already shows (ThreadScreen.tsx). The book carries the rule and the line
(chat-thread.ask.r.one-typed-message-at-a-time, chat-thread.ask.t.still-answering) under
dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why; the code follows it. This is a code error.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.ask.r.one-typed-message-at-a-time | changed | part-1-chat/chat-thread/ask.md | the book text is kept, and the code follows it in the docked box too: refuse while a reply runs and show the line, and refuse while the question card is up or the panel is not drawn; its sources gain the dock's own lines; why: t.01, t.04, d.01, d.02, rule-differs:chat-thread.ask.r.one-typed-message-at-a-time.lb-1173 |
| chat-thread.ask.t.still-answering | changed | part-1-chat/chat-thread/ask.md | the book text is kept; its rule cell now names this rule and its match cell says yes, since both boxes show the line; why: t.02, d.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1173-chat-dock-refuses-a-send
why: the box docked under a chat refused a busy press in silence and sent while the question card was up; the book text is kept and the code follows it
decisions: [dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why]
added: []
changed: [chat-thread.ask.r.one-typed-message-at-a-time, chat-thread.ask.t.still-answering]
removed: []
```

### part-1-chat/chat-thread/ask.md, 2. Rules

#### chat-thread.ask.r.one-typed-message-at-a-time · A chat's box refuses a typed message while the reply runs, and says so
**While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

### part-1-chat/chat-thread/ask.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.ask.t.still-answering | screen.composer.send | Clavia is still answering — send that once it lands. | shown by the box while a reply runs (chat-thread.ask.r.one-typed-message-at-a-time), in the chat screen's own box and in the box docked under a chat. True of the box, and not of the conversation: a suggestion under an older reply is taken at that same moment and starts a second reply (chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs). A template's chat shows no message at all: send is off (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box). | chat-thread.ask.r.one-typed-message-at-a-time | yes |
