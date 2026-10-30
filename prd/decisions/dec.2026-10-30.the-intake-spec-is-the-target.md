---
id: dec.2026-10-30.the-intake-spec-is-the-target
kind: decision
title: The 2026-10-30 Intake spec is what is being built, and its "Works today" means the prototype
status: agreed
reference: [pm]
---

# The 2026-10-30 Intake spec is what is being built, and its "Works today" means the prototype

## 1. Question
A complete spec for Requests arrived on 2026-10-30 (`prd-work/spec/requests-prd-2026-10-30.md`) and replaced the earlier walkthrough as the reference for Intake. Two things about it had to be settled before a single rule was written from it.

Is it a target or a sketch? And what does its own "Works today" column mean? Thirteen rows of that column cannot be true of the deployed `Legal Intake | …` automations — a withdrawn approval, Send disabled until approved, envelopes split by signing rule — so either the book's `status: today` is wrong about the code, or the spec's "today" is about something else. The two cannot both be read as the same word, and a writer who assumed they could would turn thirteen defects into thirteen `today` rows.

## 2. Choice

```decision
id: dec.2026-10-30.the-intake-spec-is-the-target
question: Is the 2026-10-30 Intake spec the thing being built, and does its "Works today" column describe the same thing as the book's status: today?
options: [the spec is the target, and its "Works today" describes the prototype while the book's status: today stays code-verified against the deployed automations | the spec is the target and its "Works today" is read as the book's today, so the book's today rows are corrected from it | the spec is one more input to weigh, and nothing in it is a target until each section is confirmed on its own]
chosen: the spec is the target, and its "Works today" describes the prototype while the book's status: today stays code-verified against the deployed automations
reason: the senior lead answered the first item put to him — pm:ruling-2026-10-30-abhishek.md:18 "this is what we are building. ok with your recommendation" — and the recommendation he agreed to was the second half: that the spec's "Works today" is the prototype and the book's own `today` keeps being read off the deployed automations. The two readings had to be kept apart for a reason that is in the code: the Approval and Signing automations are deployed and reachable by nobody, with no callable, no call node and no trigger, so the spec can truthfully say the prototype does a thing while a `today` row cannot, because a `today` row has to be behaviour a person can start. `K48` is what holds that line: a `today` row with no code source fails.
door: one-way
decided_by: Abhishek Singh
date: 2026-10-30
answers: []
changes: []
may_change_if: a later spec supersedes this one for Requests, or the "Works today" column is rewritten against the deployed layer rather than the prototype
```

## 3. Why

### What this page does and, more importantly, what it does not do
It records that the spec is the target. **It writes none of the spec.** That is the whole of its scope and the boundary is deliberate, because the spec is nine chapters of work that nobody has commissioned yet: approvals, DocuSign, the Settings pages, routing rules, signing rules, notifications, the AI summary, the Word and Google Docs sync, and compare. Each is its own pass, with its own screens, its own refusals read off the code, and its own ripple rows. Turning any of it into rules on the strength of this page would be the largest scope error available here, and would do it under cover of a decision that says only "yes, build this".

The size of what is owed is read, with evidence, in `prd-work/notes/spec-vs-book-2026-10-30.md`: eleven spec concepts with no row of any kind in the book, and the two largest of them — approvals and the envelope — carrying something like ninety rules between them. That note is a reading, not a plan, and nothing in it is a commitment.

### Why `changes` is empty
Same ground as [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md): this is a floor decision, `reference: [pm]`, so `R16` and `D2` skip it and its rules carry it instead. A rule written from the spec in a later pass names this page and quotes a `pm:` row, and `K46` counts any that quotes neither.

### The three traps in the spec a later writer should read before quoting it
The spec's front matter carries its own two warnings and they still stand. Three more are worth naming here, because each one would produce a wrong rule rather than a missing one.

- **Its "Works today" is sometimes right.** Three rows of it are genuinely true of the deployed code — the stage following the status, the force flag on marking a request signed with unsigned documents, and leaving a request unassigned when no routing rule fits. So the column cannot simply be discounted; each row has to be opened.
- **It contradicts itself in eleven places**, the sharpest being that approvals are both off and hidden in Part 1 and specified as visible UI in four other sections. A writer who takes the first passage they find will write the opposite of the next one.
- **It is silent on nine things the book already records**, including the request status the store has and the spec's list does not, and the portal token that is minted and read by nothing. Silence in a target is not deletion from the book.
