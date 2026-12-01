---
id: dec.2026-12-01.create-sends-its-type
kind: decision
title: A Create pick sends its kind as messageContext.create.type, and the App row is hidden
status: agreed
---

# A Create pick sends its kind as messageContext.create.type, and the App row is hidden

## 1. Question
A pick from the chat input's Create section puts the box in one Create mode, and until now the pick
reached the agent only as the words leading the message. Should it also tell the agent what to make,
and does the section still offer App?

## 2. Choice

```decision
id: dec.2026-12-01.create-sends-its-type
question: What does a pick from the chat input's Create section send with the message, and which rows does the section show?
options: [the kind goes with the message as the platform's own messageContext.create.type (DOCUMENT, PRESENTATION, SHEET), so the platform hands the agent one hidden instruction for what to make; the App row is hidden; the visible text is unchanged | the pick reaches the turn only as the words in front of the message, as before]
chosen: the kind goes with the message as the platform's own messageContext.create.type (DOCUMENT, PRESENTATION, SHEET), so the platform hands the agent one hidden instruction for what to make; the App row is hidden; the visible text is unchanged
reason: Harshal Kotti decided this on 2026-12-01, on Atlas LB-1750 (pm:engineering-2026-12-01-lb-1750.md "messageContext.create.type"). The platform part is uacode#67789
door: two-way
decided_by: engineering (Harshal Kotti, 2026-12-01)
date: 2026-12-01
answers: []
changes: [chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section, chat-thread.ask.r.a-create-pill-only-changes-the-words, chat-thread.attach-context.x.grace-puts-the-box-in-create-document-mode, chat-thread.ask.x.a-create-pill-only-changes-the-words, screen.composer.create-app, feat.chat-composer.scope.create-targets, feat.chat-ask.scope.create-targets]
may_change_if: the PM decides what a Create pick should make and where it lands, or the platform renames the field it reads
```

## 3. Why
The visible text already leads a message with the mode, so a person reads what they are making; what
was missing is that the agent is told the same thing in the platform's own words. The platform turns
one field — `messageContext.create.type`, read as DOCUMENT, PRESENTATION or SHEET — into a hidden note
just before the person's message, the same way it already hands over a doc ask, and names no skill, so
each agent's own skills pick the engine. A message with no Create mode carries no create key at all,
so a plain message, a doc ask and a regenerate behave exactly as before.

App comes out because nothing in either engine builds one.

It is a two-way door: the pick sets one field on the message it was already sending; nothing is
stored by the app, no message goes to a real person, nothing is deleted, and no permission changes.
The platform half is not in this repository (uacode#67789).
