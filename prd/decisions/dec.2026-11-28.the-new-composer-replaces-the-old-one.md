---
id: dec.2026-11-28.the-new-composer-replaces-the-old-one
kind: decision
title: The new composer replaces the old ask box, and the model picker and the Apps menu come out with it
status: agreed
---

# The new composer replaces the old ask box, and the model picker and the Apps menu come out with it

## 1. Question
Does the new composer replace the box the book already describes, with its model picker and its Apps menu?

## 2. Choice

```decision
id: dec.2026-11-28.the-new-composer-replaces-the-old-one
question: Does the new composer replace the box the book already describes, with its model picker and its Apps menu?
options: [it replaces the old one, and the model picker and the Apps menu come out with it | it replaces the old one but keeps both, which this PRD would then have to describe | both bars exist, on different screens]
chosen: it replaces the old one, and the model picker and the Apps menu come out with it
reason: pm:answers.md "the new composer replaces the old one and the model picker and the Apps menu both come out with it, which closes q.chat-model-picker-does-nothing"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-28
answers: [q.chat-composer-replaces-the-model-picker-and-apps, q.chat-model-picker-does-nothing]
changes: [chat-thread.compose-an-ask.r.the-bar-keeps-its-order-and-send-never-moves, chat-thread.ask.r.the-model-choice-never-reaches-the-turn, chat-thread.ask.r.the-apps-menu-connects-nothing]
may_change_if: the PM wants a model choice offered again, which would be a new control rather than this one brought back
```

## 3. Why
Apoorva Ankit chose this on 2026-11-28. Her PRD's bar is Add, Tag, Improve Prompt, Dictate and Send, and it named neither the model picker nor the Apps menu — so the book could not tell whether they had gone or she had simply not mentioned them.

**It closes two things the book has been carrying as claims the surface does not keep.** The model picker offered six models and the choice was never read when a message was sent, which was q.chat-model-picker-does-nothing; the Apps menu's "connected" ticks were backed by no record anywhere. Both are now removed rather than fixed, and the two rules that described them — chat-thread.ask.r.the-model-choice-never-reaches-the-turn and chat-thread.ask.r.the-apps-menu-connects-nothing — are kept only for their history.

**It is a one-way door for the devs.** Two working controls get deleted, not repaired, and a person who had been picking Sonnet loses a choice that never did anything. The alternative she rejected would have meant this PRD taking on the job of describing both controls, which would have added two open questions rather than closing two.
