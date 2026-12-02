---
id: dec.2026-11-30.a-review-table-chat-waits-as-every-chat
kind: decision
title: A message sent while Clavia works waits in the box, in a review table’s chat as in every chat
status: agreed
---

# A message sent while Clavia works waits in the box, in a review table’s chat as in every chat

## 1. Question
A message sent while Clavia is still working (B1.5 says it waits its turn).

## 2. Choice

```decision
id: dec.2026-11-30.a-review-table-chat-waits-as-every-chat
question: A message sent while Clavia is still working (B1.5 says it waits its turn).
options: [one behaviour in every chat: the words wait in the box until the reply lands, as decided on 29 Nov; in a table’s chat the message is taken and answered after the current one (a queue)]
chosen: one behaviour in every chat: the words wait in the box until the reply lands, as decided on 29 Nov
reason: Hitansh Chandra at the plan check, 2026-11-30: pm:request-2026-11-30-review-tables.md "Same as every chat (Recommended)": the words wait in the box; waits its turn is read that way. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why stands.
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [conv.review-table-chat.r.one-message-is-answered-at-a-time, feat.review-table-chat.scope.one-thing-at-a-time]
may_change_if: chats get a queue of messages
```

## 3. Why
conv.review-table-chat.r.one-message-is-answered-at-a-time cites chat-thread.ask.r.one-typed-message-at-a-time; no part-1 row changes.
