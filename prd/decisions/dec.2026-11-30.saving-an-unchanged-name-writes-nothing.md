---
id: dec.2026-11-30.saving-an-unchanged-name-writes-nothing
kind: decision
title: Saving a chat's own unchanged name closes the dialog, writes nothing and shows no message
status: agreed
---

# Saving a chat's own unchanged name closes the dialog, writes nothing and shows no message

## 1. Question
A person may open Rename Chat on a conversation, leave the name as it stands and press Update or Enter.
Does that save write the same name again, or does it write nothing? Atlas LB-1192 was filed on that
alone, because the book's own prose read one way and the dialog read the other.

## 2. Choice

```decision
id: dec.2026-11-30.saving-an-unchanged-name-writes-nothing
question: When somebody saves a name the conversation already has, is that name written again, or does the save write nothing?
options: [saving a name the conversation already has closes the dialog, writes nothing and shows no message; saving it writes the same name again]
chosen: saving a name the conversation already has closes the dialog, writes nothing and shows no message
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1192: keep option A. A save with nothing changed is no change at all, so it writes nothing and owes nobody a message; the code already returns early for it, so the rule and the prose beside it gain the line and no code changes. Harshal Kotti (engineering) is the authority here: no stored shape, no message to a real person, no delete, no money, no law, no privacy and no permission is touched, so the door is two-way and no PM answer is owed (pm:engineering-2026-11-30-lb-1192.md "add the line to chat-thread.rename.r.sets-the-name. No code change.").
door: two-way
decided_by: Harshal Kotti (engineering), 2026-11-30
date: 2026-11-30
answers: []
changes: [chat-thread.rename.r.sets-the-name]
may_change_if: the PM wants a save of the unchanged name to send a write and to say a message
```

## 3. Why
The dialog compares what was typed with the name the field opened with, and returns as soon as the two
are the same, so `onSave` is never called and the caller's success message never comes. A person who
presses Update without changing anything sees the dialog close and nothing else, which is what the
neighbours of this rule already describe for every other way out of it.

The row that carries the choice is `chat-thread.rename.r.sets-the-name`: it was `today` with no
decision, and the prose under it said the very name the conversation already had was written again.
The rule now says what a save of an unchanged name does, and names this page.

Atlas LB-1192, decided by engineering on 2026-11-30 (Harshal Kotti), no PM question left open.
