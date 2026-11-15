---
id: chg.2026-11-15.repository-list-keep-rows-while-loading
kind: change
title: The grouped Repository list keeps its groups while a new read is out, and All N stays steady (Atlas LB-850)
slice: slice.repository-list-keep-rows-while-loading
status: open
---

# The grouped list keeps what it shows, and All N stays steady (Atlas LB-850)

## 1. Why
The book already says the list loads as Intake's does and that All N is the number of documents
the person can see. Grouped, the screen blanked to a spinner on every click, and All N read 0
before an answer and an older cached N after one. Code only.

## 2. Rows
No rows are added, changed or removed.

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-list-keep-rows-while-loading
why: the screen differed from feat.repository-list.scope.same-as-intake and legal-repository-document.r.all-n-clears-filters-only; the book is right, so only the code changes
decisions: []
added: []
changed: []
removed: []
```
