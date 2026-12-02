---
id: dec.2026-11-29.a-suggestion-is-not-refused-while-a-reply-runs
kind: decision
title: Only the newest reply shows follow-ups, and they go when the next message is sent
status: agreed
---

# Only the newest reply shows follow-ups, and they go when the next message is sent

## 1. Question
What happens to the follow-ups under an older reply while a newer reply is running? The book's rule for it
(chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs) said the press is taken, the words go out
as the next message and a second reply starts, because the refusal sits in the box and not in the action. It
has been `unknown` since 2026-11-20, waiting on q.chat-ask-no-screen-reaches-the-chat-store-flows. The
automated QA run of 2026-11-28 (case qa.flow.chat-ask.same-time-target-follow-up-while-a-reply-runs) saw the
opposite: before the new send the conversation showed one Suggestions list, under the latest reply only, and
a second after sending there were none.

## 2. Choice

```decision
id: dec.2026-11-29.a-suggestion-is-not-refused-while-a-reply-runs
question: While a reply is running, does a follow-up under an older reply still send a message and start a second reply?
options: [only the newest reply shows follow-ups, and they go when the next message is sent | every reply keeps its own set of follow-ups until one of that set is pressed, and a press under an older reply starts a second reply]
chosen: only the newest reply shows follow-ups, and they go when the next message is sent
reason: engineering decided this on Atlas LB-1148 on 2026-11-29, option A: "Only the newest reply shows follow-ups, as today, and they go when the next message is sent. No code change."
door: two-way
decided_by: engineering (Harshal Kotti, 2026-11-29)
date: 2026-11-29
answers: []
changes: [chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs, chat-thread.ask.x.a-suggestion-is-not-refused-while-a-reply-runs, chat-thread.ask.k.same-time, chat-thread.ask.k.changed-while-open, chat-thread.ask.k.input-while-busy, chat-thread.ask.t.still-answering, chat-thread.ask~chat-turn.s.running, chat-turn.press-a-suggestion.k.same-time]
may_change_if: the PM wants an older reply to keep its follow-ups and a press under it to start a second reply, which is a change to how many replies may run together
```

## 3. Why
Two-way: the pick changes what the conversation shows and nothing else. No message is sent, nothing is
stored differently, nobody part way through is moved, and no permission, money, law or privacy door is
touched. The code already does this — each reply draws its own Suggestions list only while it is the newest
one, and the set goes when the next message is sent — so the book is what changes, not the app. Engineering
chose it over the other reading because a second reply started from an older reply's chip is a run nobody
asked for, and the box refuses the same words at that same moment
(chat-thread.ask.r.one-typed-message-at-a-time).

Atlas LB-1148, decided by engineering on 2026-11-29 (Harshal Kotti), no PM question left open for this rule:
the decision closes its link to q.chat-ask-no-screen-reaches-the-chat-store-flows, which stays open for the
other rows it blocks.
