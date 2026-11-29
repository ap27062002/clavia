---
id: dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why
kind: decision
title: A box whose reply is still running keeps the words and says why it refused
status: agreed
---

# A box whose reply is still running keeps the words and says why it refused

## 1. Question
What does a person see when they press Enter or Send while Clavia is still answering in a chat? The
box under the chat refuses the press and keeps the words, but it says nothing: no toast, no line. The
book's rule for the chat's box (chat-thread.ask.r.one-typed-message-at-a-time) says the system
shall refuse and say that Clavia is still answering, and it has been `unknown` since 2026-11-20,
waiting on q.chat-ask-no-screen-reaches-the-chat-store-flows.

## 2. Choice

```decision
id: dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why
question: What does a person see when they press Enter or Send while Clavia is still answering in a chat?
options: [the box keeps the words and shows "Clavia is still answering — send that once it lands." | the box clears the words and sends the message once the reply lands | the box keeps the words and says nothing]
chosen: the box keeps the words and shows "Clavia is still answering — send that once it lands."
reason: engineering decided this on Atlas LB-1173 and LB-1149 on 2026-11-29, option A: "pressing Enter or Send while a reply runs keeps the words in the box and shows `Clavia is still answering — send that once it lands.`". The same line already runs in the chat screen's own box (ThreadScreen.tsx), so the dock under a chat is brought into line with it.
door: two-way
decided_by: engineering
date: 2026-11-29
answers: []
changes: [chat-thread.ask.r.one-typed-message-at-a-time, chat-thread.ask.t.still-answering, chat-thread.ask~chat-turn.s.running, "chat-thread.build-a-deal-review-pack~chat-turn.s.running", "chat-thread.build-a-renewal-calendar~chat-turn.s.running", "chat-thread.compare-two-versions~chat-turn.s.running", chat-thread.conflict.a-second-message-is-taken-while-a-job-runs, "chat-thread.edit-a-document~chat-turn.s.running", "chat-thread.gather-my-actionables~chat-turn.s.running", "chat-thread.pull-an-issues-list~chat-turn.s.running", "chat-thread.redline-against-a-playbook~chat-turn.s.running", "chat-thread.summarise-a-contract~chat-turn.s.running", "chat-thread.write-a-memo-on-a-document~chat-turn.s.running"]
row_answer: keep
searched: [ThreadScreen.tsx, CopilotDock.tsx, chat-thread.ask.r.one-typed-message-at-a-time]
```

## 3. Why
Two-way: the pick changes what the screen says and nothing else. The words stay in the box, so no
message is sent, no message is lost, and the person presses Send again when the reply lands. Nothing
stored changes, nobody part way through is moved, and no permission, money, law or privacy door is
touched. The chat screen's own box already does this (`ThreadScreen.tsx`, "const busy = ..."), and the
book's screen text `chat-thread.ask.t.still-answering` already carries the line. The dock under a chat
(`CopilotDock.tsx`) refuses the press and shows nothing, so the two boxes disagree. Engineering chose
the line over the other readings because a refusal a person cannot see reads as a lost message.
