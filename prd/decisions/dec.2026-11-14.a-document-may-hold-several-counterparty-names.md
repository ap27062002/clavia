---
id: dec.2026-11-14.a-document-may-hold-several-counterparty-names
kind: decision
title: A Repository document may hold several Counterparty names
status: agreed
---

# A Repository document may hold several Counterparty names

## 1. Question
For a contract signed by more than one other company, does the Repository keep one Counterparty
and put the rest in a custom field, or does a document hold several Counterparty names, Atlas
LB-788?

## 2. Choice

```decision
id: dec.2026-11-14.a-document-may-hold-several-counterparty-names
question: For a contract with more than one other company, what does the Repository keep as its Counterparty?
options: [the first company named is the Counterparty, and the others go in a custom field; allow several Counterparty names on one document]
chosen: allow several Counterparty names on one document
reason: Hitansh Chandra answered on Atlas LB-788, pm:request-2026-11-14-repository-hitansh-answers.md "B: allow several Counterparty names on one document (same as LB-772)."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-14
answers: []
changes: [legal-repository-document.f.counterparty]
may_change_if: n/a
```

## 3. Why
This is the same stored-data-shape door LB-772 already decided elsewhere in the book, so the PM
team decided it rather than an agent, over the recommended option (one Counterparty, the rest in a
custom field). legal-repository-document.f.counterparty moves from one stored name to a list of
stored names, each one still drawn from legal-counterparty-name's company-wide list. How the
Counterparty chip, grouping, counterparty matching on arrival, and a group's .zip file names treat
a document with several names are not settled by this answer and stay open
(q.legal-repository-document-several-counterparty-names-filters-and-groups,
q.legal-repository-document-several-counterparty-names-matching-on-arrival,
q.legal-repository-document-several-counterparty-names-zip-names).
