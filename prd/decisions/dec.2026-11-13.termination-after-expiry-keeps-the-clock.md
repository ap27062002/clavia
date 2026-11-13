---
id: dec.2026-11-13.termination-after-expiry-keeps-the-clock
kind: decision
title: Terminating an expired document does not restart its 7 years
status: agreed
---

# Terminating an expired document does not restart its 7 years

## 1. Question
A terminated document's 7 years count from its termination date. A Legal user may terminate a
document that has already expired, which would start its 7 years again from that day. The first card
asked only about a document already past its 7 years; a second card asked which documents the answer
covers, with the example of an MSA that ended on 1 Jan 2026, was not renewed, and was marked
Terminated on 1 Mar 2026.

## 2. Choice

```decision
id: dec.2026-11-13.termination-after-expiry-keeps-the-clock
question: Terminating does not restart the clock: when does that apply, for example to an MSA that ended on 1 Jan 2026, was not renewed, and was marked Terminated on 1 Mar 2026?
options: [no: the 7 years keep counting from the End date, and only a termination while the document is in force starts them from the termination date; yes: the 7 years count from the termination date whenever it is set]
chosen: no: the 7 years keep counting from the End date, and only a termination while the document is in force starts them from the termination date
reason: Hitansh Chandra answered in chat on 2026-11-13, first pm:request-2026-11-12-repository.md "No, keep the original clock", then Any expired document on the question card pm:request-2026-11-12-repository.md "Terminating does not restart the clock: when does that apply (an MSA ends 1 Jan 2026, not renewed, marked Terminated on 1 Mar 2026)?". So any document terminated after it expired keeps the 7 years its End date started.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-13
answers: []
changes: [legal-repository-document.c.past-seven-years, legal-repository-document.r.the-seven-years-start-at-the-documents-end, legal-repository-document.s.past-retention, legal-repository-document.set-terminated~legal-repository-document.s.past-retention]
may_change_if: the 7-year keep rule changes length or becomes a setting (dec.2026-11-12.documents-are-kept-seven-years-after-expiry)
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-13, in the request's own answer
lines (pm:request-2026-11-12-repository.md). One-way: deleting data and law. It narrows
dec.2026-11-12.retention-starts-at-the-documents-end, whose "7 years from termination" now holds only
for a document terminated while still in force; an expired document keeps the clock its End date
started, so a late termination cannot keep it longer. The second card widened it from a document already past its 7 years to any expired document, which settles review finding r1.02. An auto-renewing document past its End date is not expired, so terminating it starts its 7 years that day. The rule has one home, legal-repository-document.r.the-seven-years-start-at-the-documents-end.
