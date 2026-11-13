---
id: dec.2026-11-12.an-erase-leaves-no-trace
kind: decision
title: A retention erase leaves no record that the document existed
status: agreed
---

# A retention erase leaves no record that the document existed

## 1. Question
When the 7 years end, the retention erase removes the document, its custom fields, its import and its file. Does anything record that it happened?

## 2. Choice

```decision
id: dec.2026-11-12.an-erase-leaves-no-trace
question: When the 7-year retention erase removes a document, what record says it happened?
options: [nothing: no row records that the document existed; one history row of ids only, the document's id and the erase date]
chosen: nothing: no row records that the document existed
reason: Hitansh Chandra answered on a question card in chat on 2026-11-12, pm:request-2026-11-12-repository.md "Nothing shows the record ever existed, note it we can solve it later".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.legal-repository-document-erase-leaves-a-trace]
changes: [legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves, legal-repository-document.history.none, feat.repository-download-and-delete.scope.erase-trace]
may_change_if: a trace of erased documents is built (feat.repository-download-and-delete.scope.erase-trace)
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). One-way: law and history. The erase writes no history row. A trace is planned for later, as the out row says. How often the timer runs was not answered: it is q.legal-repository-document-erase-how-often, for the developers.
