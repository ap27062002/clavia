---
id: dec.2026-12-02.the-teams-card-says-to-use-reply-in-a-1-1-chat
kind: decision
title: In a Teams 1:1 chat, the request-created card ends with a short line saying to use Reply on it
status: agreed
---

# In a Teams 1:1 chat, the request-created card ends with a short line saying to use Reply on it

## 1. Question
The line on the Teams request-created card about Reply went on 2026-11-30, so nothing tells a person in a 1:1 chat that Teams' Reply sends their answer to that message's request. What now?

## 2. Choice

```decision
id: dec.2026-12-02.the-teams-card-says-to-use-reply-in-a-1-1-chat
question: Nothing on the Teams card tells a person in a 1:1 chat to use Teams' Reply on it. What now?
options: [leave it, as in Slack | Hint back on the card, in 1:1 chats only]
chosen: Hint back on the card, in 1:1 chats only
reason: pm:request-2026-12-02-teams-reply-hint.md "Hint back on the card"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: []
changes: [legal-request.post-request-created-message.r.the-teams-card, feat.intake-channels.scope.teams-request-created-card]
may_change_if: the PM finds people use Reply without being told
```

## 3. Why
She picked it on a card on 2026-12-02, not the recommended option. It is a message to real people,
so it is one-way. The line is short and in Clavia's own words, and only a card in a 1:1 chat has it;
a card under a channel post has none. It reverses, for 1:1 chats only, the foot-line part of
dec.2026-11-30.teams-follows-every-slack-change.
