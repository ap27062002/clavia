---
id: dec.2026-12-03.a-job-email-goes-out-through-a-mailbox-connected-for-the-person
kind: decision
title: A job's email goes out when the person presses Send on the platform's draft, through a mailbox connected for them
status: agreed
---

# A job's email goes out when the person presses Send on the platform's draft, through a mailbox connected for them

## 1. Question
Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). For v1, who sends, and to whom?

## 2. Choice

```decision
id: dec.2026-12-03.a-job-email-goes-out-through-a-mailbox-connected-for-the-person
question: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). For v1, who sends, and to whom?
options: [Send opens the person's own mail app with the draft, addressed to the person the job named, and nothing leaves until they send it there (recommended); the app sends the email itself, as the person; the person presses Send on the platform's draft, and it goes through a mailbox connected for them]
chosen: the person presses Send on the platform's draft, and it goes through a mailbox connected for them
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "the person presses Send on the platform's draft, and it goes through a mailbox connected for them" (answering q.chat-thread-a-job-email-is-really-sent).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.chat-thread-a-job-email-is-really-sent]
changes: [chat-thread.build-a-deal-review-pack.k.outside, chat-thread.build-a-deal-review-pack.k.outside-value, chat-thread.summarise-a-contract.k.outside, chat-thread.summarise-a-contract.k.outside-value, chat-thread.pull-an-issues-list.k.outside, chat-thread.pull-an-issues-list.k.outside-value, chat-turn.draft-an-email.k.outside, chat-turn.draft-an-email.k.outside-value, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action, chat-thread.make-something-else-from-this.k.outside, chat-turn.build-a-negotiation-map.k.outside-value, chat-turn.draft-an-email.k.who-receives, kind.panel-surface.email, chat-turn.build-a-negotiation-map.r.nobody-is-on-the-internal-email-until-the-person-says-so]
may_change_if: the firm is unwilling to have mail leave Clavia in v1, and wants the draft copied out instead
```

## 3. Why
**This reverses a line of her own PRD, knowingly.** The PRD keeps "Sending email" out of v1 and says the
email surface's Send "opens the mail app". She chose the third option: the person presses Send on the
platform's draft and it goes out through a mailbox connected for them. Mail genuinely leaves the building
from inside Clavia in v1. The PRD's own wording is quoted on the rule beside her answer, with both dates,
so the reversal is visible rather than tidied away.

**Her PRD's other line is what makes the choice coherent**: "v1 needs real send, post and tag, or clear
labels". Of the three options, only the recommended one needed a Copy button or a draft of our own,
because the platform's draft cannot open a person's mail app at all — so the PRD's two lines could not
both be honoured by option one. She took real send over a clear label.

**What it costs, and it is the serious one.** A misread recipient reaches the other side of a negotiation
with no second chance. The recipient is the one the job named, drawn from the Repository's contact, so a
wrong contact in the Repository becomes a wrong email to a counterparty. The press is the only guard, and
it is a single press.

**What that demands of the pages.** The draft must show the recipient plainly before the press, and the
rule says the mailbox is connected for that person, so the mail carries their name and not the firm's
robot. It agrees with her Post reply answer of the same day: in both, Clavia drafts, and the person's own
account sends.
