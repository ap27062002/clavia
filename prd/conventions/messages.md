---
id: conv.messages
kind: conventions
title: Where a short message after an action appears, and for how long
status: draft
old_ids: [conv.messages.r.where-and-how-long-a-message-shows -> conv.messages.r.repository-messages-copy-intakes]
---

# Where a short message after an action appears, and for how long

## 1. What it covers
Every screen of the app shows its short messages after an action through one message area. That
much holds for the whole app, today. How long a message stays is set message by message, and this
page says it only for the Repository's messages, which copy Intake's.

What each message says belongs to the action that shows it, on that action's page. Other parts'
messages keep their own rules (the Playbooks delete's Undo, Intake's document delete); nothing here
changes them.

## 2. Rules

#### conv.messages.r.every-message-uses-the-one-message-area · Every short message after an action uses the one message area
**The system shall** show every short message after an action through the app's one message area, mounted once for every screen, so every message has the same look and place whatever screen shows it, and shall give each message a close button; how long a message stays may be set message by message.

```rule
id: conv.messages.r.every-message-uses-the-one-message-area
ears: ubiquitous
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [conv.messages.x.a-download-message-on-two-screens]
proofs: []
sources:
  - fe:main.tsx "<Toaster />"
  - fe:clavia/intake/IntakeListScreen.tsx "import { toast } from 'sonner'"
  - fe:components/ui/sonner.tsx "closeButton"
  - fe:clavia/intake/CommentsPane.tsx "duration: 10000,"
```

The Repository's own message table (request §12.4) names the words of each message; each one is a
screen text row on its action's page that cites this rule.

#### conv.messages.r.repository-messages-copy-intakes · A Repository message stays as long as Intake's message of its kind
**While** a Repository message is on screen, **the system shall** keep it as long as Intake keeps a message of the same kind, and no longer: a confirmation for the message area's own time, as Intake's confirmations stay; a message with Undo, "<name> deleted." included, as long as Intake's message with Undo stays; and it shall not go while the pointer rests on it.

```rule
id: conv.messages.r.repository-messages-copy-intakes
ears: state
uses: []
cases: [time]
states: []
ours: yes
status: decided
decision: dec.2026-11-13.repository-messages-copy-intake
questions: []
examples: [conv.messages.x.undo-goes-with-the-message]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Copy the same behaviour as intake"
  - pm:request-2026-11-12-repository.md "Messages and upload progress appear the same way as they do in the Intake section of the app"
  - fe:clavia/intake/CommentsPane.tsx "duration: 10000,"
```

Intake's message with Undo, after a comment is resolved or reopened, sets 10 seconds
(fe:clavia/intake/CommentsPane.tsx "duration: 10000,"); its confirmations, such as a deleted
request's (fe:clavia/intake/IntakeListScreen.tsx "toast.success(`${row.request_key} is deleted.`)"),
set no time, so the message area's own applies. Staying while the pointer rests on a message is our own detail: no Intake line sets it, and the
message library does it unless told not to. The earlier card answer of 5 to 7 seconds is
replaced for the Repository by "Copy the same behaviour as intake". How long Undo stays matters most
for "<name> deleted.": a deleted document is gone for good once that message leaves the screen
(legal-repository-document.delete.r.gone-for-good-once-the-message-goes).

## 3. Examples

```example
id: conv.messages.x.a-download-message-on-two-screens
rules: [conv.messages.r.every-message-uses-the-one-message-area]
case: state
states: []
given:
  - Ravi downloads "Alpen MSA" from the row menu on the Repository list, then again from its details page
when: each download starts
then:
  - both times "Downloading Alpen MSA.pdf" appears in the same place, with the same look as an Intake message
  - each message has a close button
proof: none
```

```example
id: conv.messages.x.undo-goes-with-the-message
rules: [conv.messages.r.repository-messages-copy-intakes]
case: time
states: []
given:
  - Priya deletes "Birch NDA" from the Repository list
when: she waits without touching the message, then deletes "Kestrel NDA" and rests the pointer on its message
then:
  - "Birch NDA deleted." with Undo stays as long as Intake's message with Undo, then goes, and Undo with it
  - "Kestrel NDA deleted." stays while the pointer rests on it
proof: none
```

## 4. Open questions

```question
id: q.conv-messages-position-and-timing
blocks: [conv.messages.r.repository-messages-copy-intakes]
ask: The app sets no place and no time for its short messages, so the message library's own apply. Every message, the "<name> deleted." one with Undo included, uses them. Is that right, or should a message with Undo stay longer?
options: [keep the library's own place and time for every message, as Intake shows them today; keep them, but let a message with Undo stay at least 10 seconds; set a place and a time of our own for every message]
recommended: keep them, but let a message with Undo stay at least 10 seconds
default_if_no_answer: keep them, but let a message with Undo stay at least 10 seconds
door: two-way
level: main
who: [product]
status: answered
answer: for the Repository only, its messages copy Intake's, the deleted one with Undo included; this replaces the earlier 5 to 7 seconds — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "Copy the same behaviour as intake". dec.2026-11-13.repository-messages-copy-intake carries it
```
