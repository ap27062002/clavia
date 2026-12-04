---
id: chg.2026-12-04.legal-review-table-restore-edge
kind: change
title: A restore that arrives for a table already Active changes nothing
slice: slice.legal-review-table-restore-edge
status: open
---

# A restore that arrives for a table already Active changes nothing

## 1. Why
Atlas LB-1957: the store's `setStatus` writes a table's status without reading the one it already has,
so a Restore that arrives for a table that is already Active — two people restored at once, or a page
still showing the row Archived — still moves Last updated and pushes a new history row `restored the
table`. The book's rule `legal-review-table.restore.r.only-an-archived-table-is-restored` says exactly
what the ticket asks: change nothing and show the table as it is now. The book is right and the app code
is wrong, so the book's rows keep their text and the code follows them (d.01). No stored field, action,
link or automation of the backend changes: the Review Tables backend is hard coded in the app, and this
is the store's own write (`app/src/data/reviewTables.ts`).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-table.restore.r.only-an-archived-table-is-restored | changed | part-10-review-tables/legal-review-table/restore.md | target text kept; the code must follow it; why: rule-differs:legal-review-table.restore.r.only-an-archived-table-is-restored.lb-1957, d.01, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.legal-review-table-restore-edge
why: a second restore of an already Active table still wrote it; the code now follows the book's rule and the book is kept
decisions: []
added: []
changed: [legal-review-table.restore.r.only-an-archived-table-is-restored]
removed: []
```

### part-10-review-tables/legal-review-table/restore.md, 2. Rules

#### legal-review-table.restore.r.only-an-archived-table-is-restored · Only an Archived table is restored
**If** a restore arrives for a table that is already Active (two people restored it at once, or a page still showed it Archived), **then the system shall** change nothing and show the table as it is now.
