---
id: chg.2026-11-16.lb-888-end-date-filter-options
kind: change
title: The End date filter's windows look at status first, not only the End date (Atlas LB-888)
slice: slice.lb-888-end-date-filter-options
status: open
---

# The End date filter's windows look at status first, not only the End date (Atlas LB-888)

## 1. Why
The old End date windows (In the next 90 days, Later, Already passed, No end date of its own)
only read a document's stored End date, so a Terminated or Expired document with a future End
date was miscounted as due soon. `dec.2026-11-16.end-date-filter-adds-status` (unmerged book
branch `origin/book/repository-qa-871-887-888`) already decides the fix; the code now follows it
on the frontend (backend done on QA, Legal Repository | List v24).

## 2. Rows
No rows are added, changed or removed in `prd/` by this PR (the book change lives on its own
unmerged branch; this PR does not touch `prd/`, per repo instructions).

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-888-end-date-filter-options
why: the End date chip's windows read only the stored End date (Atlas LB-888); legal-repository-document.r.end-date-windows-count-from-today (origin/book/repository-qa-871-887-888) already decides the five status-first windows the code now sends and reads
decisions: []
added: []
changed: []
removed: []
```
