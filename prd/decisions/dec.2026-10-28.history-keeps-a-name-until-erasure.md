---
id: dec.2026-10-28.history-keeps-a-name-until-erasure
kind: decision
title: A history row keeps a person's name until the keeping period ends, and then it is erased
status: agreed
---

# A history row keeps a person's name until the keeping period ends, and then it is erased

> **Superseded on 2026-10-29 by [dec.2026-10-29.kept-for-ever-and-only-free-text-masked](dec.2026-10-29.kept-for-ever-and-only-free-text-masked.md).**
> Both halves of this decision were replaced by the same person the next day. There is no end to the
> keeping period, so the erasure below never runs; and a member's name is not erased at all, because
> masking reaches the free text only. What still holds from this page is that a name may be stored in a
> history row in the first place, and the reasons for it. The page is kept because the reasoning is the
> record of how the book got here. §3 below sets out what changed.

## 1. Question
A request's history keeps a person in more than one stored place. The create automation copies the submitter key onto the row it writes. Every status row copies the acting member's full name into a field of its own. And an assign row has the owner's full name composed into its routing sentence, where it is words inside a sentence the automation builds and not a field at all. May a history row keep a person's name, and on what grounds? The book's own rule is that history never copies a personal field, and four history rows break it.

## 2. Choice

```decision
id: dec.2026-10-28.history-keeps-a-name-until-erasure
question: May a history row keep a person's name, and on what grounds?
options: [keep every name as it is stored today, and name the ground for it in the keep rule; store no name anywhere: keep the member key on the row, compose the routing sentence with the owner's key in place of their name, and build both names at read time from the member record; keep the name in its own field, where it can be found and erased, but take it out of the composed routing sentence, so no name is buried in free words; keep every name until the keeping period ends, then erase the names and the composed sentence while leaving the rest of each row readable]
chosen: keep every name until the keeping period ends, then erase the names and the composed sentence while leaving the rest of each row readable
reason: the PM answered on 2026-10-28, pm:answers.md:7 "keep every name until the keeping period ends". A thread a reader cannot follow is worth little, and the names are what make it followable, so they stay for as long as the record stays. What the answer buys is an end: at the end of the keeping period the names and the composed routing sentence are erased, and the rest of each row stays readable. The option the question recommended, storing no name at all and building every name at read time, was not taken.
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-28
answers: [q.obj-lb-request-history-personal]
changes: [obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request-activity.r.names-are-kept-then-erased, obj-lb-request.history.submitted, obj-lb-request.history.status-moves, obj-lb-request.history.routed, obj-lb-request.conflict.history-personal, obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.rule-text, obj-lb-request-activity.history.timeline, obj-lb-request-activity.conflict.history-personal]
may_change_if: a law or a customer's own policy says a name may not be stored in a log at all
```

## 3. Why
Two things this answer does not do, and both are written into the rows rather than left to a reader to notice.

It does not stop a name being composed into the routing sentence. Today the routing automation builds that sentence with the owner's full name inside it, and nothing in this answer changes that: `obj-lb-request.history.routed` goes on burying a name in free words, where no field marks it and no masking can find it, until the keeping period expires. The option that would have fixed that is option 3, and it was not taken. So the defect the book's F2 rule exists to catch is now an agreed state of affairs with an end date, not a solved problem.

It does not say when that end date is. This answer settles **what** happens at the end of the keeping period; **how long** the period is, is still asked on the goals page, under the duty rows. So each of the four history rows carries this decision in its own words and keeps `unknown` in its `kept for` cell. Until the period is set, the erasure this decision promises has no date to run on. That dependency is the one thing to watch when the keeping period is answered: the two answers only mean something together.

### What was replaced, on 2026-10-29
The dependency named two paragraphs above was answered, and the answer undid both halves of this decision.
The keeping period turned out to have no end — pm:answers.md:26 "a request and its activity thread are kept
for ever and nothing sweeps them away" — so the erasure this page promised has no date to run on. And a
member's name is now outside what is masked altogether, because a member is staff acting in their job, so the
names this page would have erased stay for ever. What is masked at completion is the free text only.

This page's `may_change_if` did not cover that. It anticipated a change towards keeping *less* — a law or a
policy forbidding a name in a log — and what happened was the opposite. So this is not this decision changing
under its own terms but a later decision replacing it, which is why the pointer at the top of the page is a
supersession rather than an amendment. The rule it changed has been renamed with it, because its old id,
`obj-lb-request.r.history-keeps-a-name-until-erasure`, asserted an erasure that does not happen; the `changes`
list above names the rule under its new id.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md), which makes the PM team's answer rows what confirms a rule this book cannot read out of code.
