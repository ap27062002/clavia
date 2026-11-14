---
id: dec.2026-11-14.lb-621-controls-while-the-grant-is-not-current
kind: decision
title: Until the chat and a Commenter's own grant are read, every control shows; a changed role's old controls stand until the chat reopens
status: agreed
skill_version: git:a264ba28 files:829bc25f
---

# Until the chat and a Commenter's own grant are read, every control shows; a changed role's old controls stand until the chat reopens

## 1. Question
For LB-621, slice.lb-621-commenter-chat (`questions.md`, `q.lb-621-controls-while-the-grant-is-not-current`)
asked: until the chat itself has been read (the first moments of opening it, or always when that
read fails) every control shows, so a Commenter could send a prompt then; and when the owner
changes someone's role while that person has the chat open, they keep the old role's controls
until they open the chat again. The server does not yet refuse a Commenter's prompt. Is this
acceptable until the server refuses it?

## 2. Choice

```decision
id: dec.2026-11-14.lb-621-controls-while-the-grant-is-not-current
question: Until the chat itself has been read, or after a role change while the chat stays open, is it acceptable that a Commenter still sees every control, until the server itself refuses a Commenter's prompt?
options: [keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt; show no composer to anyone but the owner until the chat and their own grant are read, also when the read fails, and read the grant again when the person comes back to the tab]
chosen: keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt
reason: pm:answers.md "keep as built: every control until the chat is read, and the old role's controls until the chat is opened again, until the server refuses a Commenter's prompt"
door: one-way
decided_by: Sujal Aggarwal
date: 2026-11-14
answers: [q.lb-621-controls-while-the-grant-is-not-current]
changes: []
keeps_today: the merged rights already stand alone until the chat record and the signed-in user answer (fe:data/chatShare.ts "while `me` is unknown, the merged rights stand alone"), and the grants are already one cached query per chat with no refresh of their own (fe:data/chatShare.ts "One chat's grants, read when the dialog or the button needs them."); this answer keeps both exactly as built
may_change_if: the server-side refusal of a Commenter's prompt ships (slice.chat-thread-ask-server-refuses-a-commenter), at which point the client-side gate stops being the real boundary either way
```

## 3. Why
Sujal Aggarwal gave this answer on 2026-11-14, after a call with Nishtha Sharma, QA, on Atlas
LB-621. It keeps the two moments exactly as the code behaves today: `caseAccessOf` lets the
merged rights stand alone, every right true, until both the chat record and the signed-in user
have answered, which also covers a failed record read; and the chat's grants are read once per
chat with no refresh, so a role change made elsewhere never reaches an already-open tab. The real
boundary is the out-of-slice server-side refusal of a Commenter's turn
(slice.chat-thread-ask-server-refuses-a-commenter) — until it ships, tightening the client gate
only narrows a window that the send path accepts either way.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
