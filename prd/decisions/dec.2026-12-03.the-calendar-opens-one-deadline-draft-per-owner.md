---
id: dec.2026-12-03.the-calendar-opens-one-deadline-draft-per-owner
kind: decision
title: A renewal calendar opens one deadline draft per owner, and each goes only when the person presses Send
status: agreed
---

# A renewal calendar opens one deadline draft per owner, and each goes only when the person presses Send

## 1. Question
R-9.5 lets a calendar's "email deadlines to contract owners". That sends mail to real people. Does the app send it, and who gets it?

## 2. Choice

```decision
id: dec.2026-12-03.the-calendar-opens-one-deadline-draft-per-owner
question: R-9.5 lets a calendar's "email deadlines to contract owners". That sends mail to real people. Does the app send it, and who gets it?
options: [the app opens one draft per owner in the email surface, addressed to the owner the Repository names for each contract, and nothing goes until the person presses Send there (recommended); the app sends the emails itself, one per owner, as the person]
chosen: the app opens one draft per owner in the email surface, addressed to the owner the Repository names for each contract, and nothing goes until the person presses Send there
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "the app opens one draft per owner in the email surface, addressed to the owner the Repository names for each contract, and nothing goes until the person presses Send there" (answering q.chat-thread-build-a-renewal-calendar-email-to-owners).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.chat-thread-build-a-renewal-calendar-email-to-owners]
changes: [chat-thread.build-a-renewal-calendar.k.outside, chat-thread.build-a-renewal-calendar.k.outside-value, chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action]
may_change_if: calendars with many owners make the presses unworkable and the firm asks for one confirmed batch
```

## 3. Why
**Asked straight after the email decision, she kept the same guard and refused the shortcut.** A third
option was offered that she had not been offered before — one confirmed batch, where the lawyer reviews
the list of owners and recipients once and a single press sends them all. She chose one draft per owner,
each pressed on its own.

**The cost is stated and accepted**: a calendar with twenty owners is twenty presses. That is the price of
the guard holding per email rather than per batch.

**Why the batch was the worse one here, even though it is kinder.** The recipient of each deadline email
is the owner the Repository names for that contract, and the Repository's owners are exactly the data
most likely to be stale. Under a batch, one wrong owner among twenty reaches a real person before anyone
reads the list closely; under a press per draft, the wrong name is in front of the lawyer at the moment
they send it.

**It is the same shape as
dec.2026-12-03.a-job-email-goes-out-through-a-mailbox-connected-for-the-person**: Clavia drafts, the
person sends, the press is per email. Reading the two together, there is one rule for mail in this
product rather than one per feature.
