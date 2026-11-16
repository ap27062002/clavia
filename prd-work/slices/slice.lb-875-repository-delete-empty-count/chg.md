---
id: chg.2026-11-16.lb-875-repository-delete-empty-count
kind: change
title: Repository's empty message and "All" count update the moment the last visible row is deleted, no reload needed
slice: slice.lb-875-repository-delete-empty-count
status: open
---

# Repository's empty message and "All" count update the moment the last visible row is deleted, no reload needed

## 1. Why
LB-875 (Hitansh Chandra): search or filter the Repository list so a few documents show, delete
them one by one; after the last one, only the column headers remain with a blank body — the
right empty message ("Nothing matches…" / "No documents match these filters") shows only after a
reload, and the "All" count stays at the pre-delete number until then too. The book already says
the row leaves the list at once (legal-repository-document.delete.r.the-row-goes-and-undo-shows)
and that an empty result says why (legal-repository-document.r.nothing-matches-says-why). The code
disagreed with its own already-decided rules: it fed the empty-state and count logic the raw
server numbers, never the view's own `removedIds`. No book row changes; this is a code error.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.nothing-matches-says-why | n/a | part-6-vault/legal-repository-document/00-about.md | kept as written; the list now feeds it the row count after `removedIds`, not the server's raw count, so it fires the same render the last row is removed; why: rule-differs:legal-repository-document.r.nothing-matches-says-why.after-a-delete-with-no-reload, t.01/t.02 |
| legal-repository-document.delete.r.the-row-goes-and-undo-shows | n/a | part-6-vault/legal-repository-document/delete.md | kept as written; the row already left the list at once — this fix makes the empty state and the "All" chip agree with that, not lag it; why: rule-differs:legal-repository-document.delete.r.the-row-goes-and-undo-shows.all-n-after-a-delete, t.01/t.02 |
| feat.repository-list.scope.count | n/a | part-6-vault/feature-repository-list.md | kept as written; "All N" now drops at the same moment a row this view deleted is still in the latest read; why: t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-875-repository-delete-empty-count
why: the Repository list's empty message and "All" count lagged a reload after the last visible row was deleted; the view's own removedIds now feeds both, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
