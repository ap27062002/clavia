---
id: dec.2026-11-14.the-renewal-field-holds-its-own-term
kind: decision
title: Renewal holds its own term, not an assumed 12 months
status: agreed
---

# Renewal holds its own term, not an assumed 12 months

## 1. Question
For a document whose Renewal is Auto, is every renewal 12 months long, or does the Renewal field
keep the term itself, Atlas LB-785?

## 2. Choice

```decision
id: dec.2026-11-14.the-renewal-field-holds-its-own-term
question: Should the Repository take every Auto renewal as 12 months long?
options: [yes for now, and the field says it takes 12 months. A Renewal term field comes later; add a Renewal term field now; keep the renewal term inside the existing Renewal field]
chosen: keep the renewal term inside the existing Renewal field, which holds both the kind (Auto, Manual or None) and the term, for example "Auto, 12 months"
reason: Hitansh Chandra answered on Atlas LB-785, pm:request-2026-11-14-repository-hitansh-answers.md "Neither option as written." pm:request-2026-11-14-repository-hitansh-answers.md "field, which then holds two things:" pm:request-2026-11-14-repository-hitansh-answers.md "Last renewal, the In the next 90 days filter and the 7-year clock should use this term instead of assuming 12 months."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-14
answers: []
changes: [legal-repository-document.f.renewal, legal-repository-document.r.last-renewal-names-the-latest-anniversary, legal-repository-document.r.end-date-windows-count-from-today, legal-repository-document.c.past-seven-years]
may_change_if: a separate Renewal term field is added later
```

## 3. Why
Stored data shape is a one-way door, so the PM team decided it rather than an agent picking
between the two options as filed. Hitansh Chandra rejected both: not a flat 12-month assumption,
and not a brand-new field either. The term moves into the Renewal field itself, which from now on
reads as a pair (Auto, Manual or None, plus the term when there is one). Everything that counted a
12-month year — Last renewal's "latest anniversary", the In the next 90 days filter, and the 7-year
retention clock — now reads the stored term instead. The term's units and how a Legal user edits
the field are not settled by this answer and stay open
(q.legal-repository-document-renewal-term-units-and-editing).
