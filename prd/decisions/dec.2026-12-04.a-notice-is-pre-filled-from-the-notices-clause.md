---
id: dec.2026-12-04.a-notice-is-pre-filled-from-the-notices-clause
kind: decision
title: A drafted non-renewal notice is addressed from the contract's own notices clause, with that clause shown beside it
status: agreed
---

# A drafted non-renewal notice is addressed from the contract's own notices clause, with that clause shown beside it

## 1. Question
The renewal calendar can draft a non-renewal notice to the other side. Who is the notice addressed to when the draft opens?

## 2. Choice

```decision
id: dec.2026-12-04.a-notice-is-pre-filled-from-the-notices-clause
question: The renewal calendar can draft a non-renewal notice to the other side. Who is the notice addressed to when the draft opens?
options: [To is left for the person to fill from the notices clause | the other side's contact, as the shared Chat prototype does | Clavia reads the contract's notices clause and pre-fills To from it, showing the clause it used beside the draft so the person can check it]
chosen: Clavia reads the contract's notices clause and pre-fills To from it, showing the clause it used beside the draft so the person can check it
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "Clavia reads the contract's notices clause and pre-fills To from it, showing the clause it used beside the draft so the person can check it" (answering q.chat-thread-build-a-renewal-calendar-drafting-a-notice). She gave this as a third option; it was added to the question rather than bent into one of the two the book offered.
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.chat-thread-build-a-renewal-calendar-drafting-a-notice]
changes: [chat-thread.build-a-renewal-calendar.k.outside, chat-turn.build-a-calendar.k.outside-value]
may_change_if: the clause read is found to be wrong often enough that a pre-filled address is read without being checked
```

## 3. Why
**Neither option the book offered was hers, and the third is better than both.** A blank To is safe and makes
the lawyer do the work twice, since they go and read the clause anyway. The other side's commercial contact is
convenient and frequently wrong: a notices clause names a particular person, title or address, and often a
particular method, and the person who negotiated the deal is usually not it. A notice served on the wrong
address is in many contracts simply not served, and nobody finds out until the renewal window has closed.

**So the address comes from the one place that governs it, and it arrives with its evidence.** Clavia reads the
notices clause and fills To from it, and the clause it used is shown beside the draft. The showing is not a
nicety: a pre-filled address carries more authority than an extraction has earned, and without the clause
beside it the lawyer has no cheaper way to check than finding the clause themselves, which is the blank-field
option with extra steps.

**What it costs the devs, plainly.** This is a new extraction, not a lookup. It can fail, and it can be
confidently wrong, so the draft owes three states rather than one: an address read from a clause, with the
clause shown; no notices clause found, so To is blank and the draft says why; and a clause found whose address
Clavia could not parse, which is the same blank To with the clause shown anyway so the lawyer can read it. A
draft that silently shows a blank To is the failure this invites.

**What it does not settle.** What the notice says is the job's own drafting, and what may leave in it is
dec.2026-12-04.a-job-sends-out-the-words-it-drafted, answered the same day: the words go as drafted. So the
address is checked and the body is not, and a reviewer should know the two were decided together.

**The work this settles is not live this phase.** Later on 2026-12-04 Apoorva Ankit took the renewal calendar
out of this phase (dec.2026-12-04.the-renewal-calendar-and-the-actionables-inbox-leave-this-phase), and the notice is
drafted from the calendar. She chose to keep this decision rather than drop it, so the three states it names,
and the extraction behind them, are owed by whoever picks the calendar up.
