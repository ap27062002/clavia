---
who: Harshal Kotti
date: 2026-11-30
kind: engineering decision
authority: final for this case; no PM answer needed
source: Atlas LB-1192, decided by engineering on 2026-11-30
---

# Engineering decision, 2026-11-30: saving a chat's own unchanged name

Atlas LB-1192 asked what happens when somebody opens the Rename Chat dialog on a conversation, leaves
the name exactly as it stands and presses Update or Enter. Engineering decided it on 2026-11-30, since
it is a wording question about a dialog and moves no stored data, deletes nothing, sends nothing and
changes nobody's permissions.

## The words

> Saving a chat's same name writes nothing and says nothing.

> add the line to chat-thread.rename.r.sets-the-name. No code change.

## What it means in the book

Saving a name the conversation already has is no change: the dialog closes, nothing is written and no
message shows. That one line goes on `chat-thread.rename.r.sets-the-name`, whose prose beside it said
the opposite — that the very name the conversation already had was written again.

Nothing is stored differently, and no message is owed: the name that lands on the conversation is the
name it already had.

Carried by dec.2026-11-30.saving-an-unchanged-name-writes-nothing.
