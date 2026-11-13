---
id: dec.2026-11-12.retention-starts-at-the-documents-end
kind: decision
title: The 7 years start at a document's end, and a document in force is never erased
status: agreed
---

# The 7 years start at a document's end, and a document in force is never erased

## 1. Question
A document is kept 7 years after it expires. Some never expire: Renewal Auto, no End date, or Terminated before its End date. When do their 7 years start?

## 2. Choice

```decision
id: dec.2026-11-12.retention-starts-at-the-documents-end
question: When do the 7 years start for a document that never expires: auto-renewing, no End date, or Terminated?
options: [Terminated: 7 years after the termination date, and Auto renewal or no End date: kept while it stays Active, the 7 years start only once it expires or is terminated; for all three, 7 years after Created on; for all three, kept until a person deletes it]
chosen: Terminated: 7 years after the termination date, and Auto renewal or no End date: kept while it stays Active, the 7 years start only once it expires or is terminated
reason: Hitansh Chandra answered on a question card in chat on 2026-11-12, pm:request-2026-11-12-repository.md "Terminated: 7 years from termination; auto or no End date: kept while Active, 7 years start once it expires or is terminated".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.legal-repository-document-retention-when-it-never-expires]
changes: [legal-repository-document.c.past-retention, legal-repository-document.s.past-retention, legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased, legal-repository-document.set-terminated~legal-repository-document.s.past-retention, legal-repository-document.set-end-date~legal-repository-document.s.past-retention, legal-repository-document.set-renewal~legal-repository-document.s.past-retention]
may_change_if: the length or the start becomes a setting
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: law and deleting data. A document's end is its termination date, or the End date once it is Expired. A document still in force is never erased, and the condition is read at each run, so a document brought back in force before the run is not erased.
