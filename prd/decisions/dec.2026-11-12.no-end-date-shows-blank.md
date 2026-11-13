---
id: dec.2026-11-12.no-end-date-shows-blank
kind: decision
title: A document with no End date shows End date and Renewal blank
status: agreed
---

# A document with no End date shows End date and Renewal blank

## 1. Question
The request first said a document with no End date of its own follows the agreement it belongs to. Linking a document to its main agreement is planned for later, so nothing can follow anything in this version. What does such a document show?

## 2. Choice

```decision
id: dec.2026-11-12.no-end-date-shows-blank
question: A document with no End date of its own, while linking to a main agreement is planned for later: what do End date and Renewal show?
options: [End date and Renewal show blank, and a person may still set Terminated or an End date by hand; both show the words Follows the main agreement]
chosen: End date and Renewal show blank, and a person may still set Terminated or an End date by hand
reason: Hitansh Chandra answered in chat on 2026-11-12: pm:request-2026-11-12-repository.md "If not found - the end date and renewal would appear blank", pm:request-2026-11-12-repository.md "they would never appear as 'Follows the main agreement'", and pm:request-2026-11-12-repository.md "A person can still set Terminated or an End date by hand."
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: []
changes: [legal-repository-document.r.no-end-date-shows-blank, legal-repository-document.c.has-no-end-date]
may_change_if: related documents (feat.repository-details.scope.related-documents) are built, so a document can follow its main agreement
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). This answer overrides three lines of the request's own text, which no page of the book quotes. With End date blank a document is never Expired, so it is Active unless Terminated. The End date filter's option for a document with no End date of its own keeps its meaning: End date blank.
