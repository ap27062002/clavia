---
id: chg.2026-12-04.lb-1951-deleted-table-refuses-writes
kind: change
title: A call that reaches a deleted review table writes nothing, and the page says the table is gone
slice: slice.legal-review-table-delete-edge
status: open
---

# A call that reaches a deleted review table writes nothing, and the page says the table is gone

## 1. Why
Atlas LB-1951 (parent LB-1985) is the edge of the Review Tables delete: what happens when something reaches a
table after it was deleted. The book already decides it, word for word, in
legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends: a second delete, a save from a page
still open or a reading's next answer writes nothing and closes that page with "This review table was
deleted." The app does not follow it today: `setAnswer` makes and pushes an answer for any tableId, a reading
is advanced by a write with no check its table exists, and `deleteReviewTable` leaves a table's readings
behind. This ticket's decision (Harshal Kotti, 2 Dec 2026: the Review Tables UI is built now with the backend
hard coded in the app) makes the store the place to hold the check. The book's rule keeps its text and the
code follows it, so no page of `prd/` changes and no stored field, automation or object changes. The delete
itself and its dialog are another ticket's: the list's row ⋯ Delete names LB-1988, so this slice adds only the
check the rule asks for, on the writes that exist today.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | changed | part-10-review-tables/legal-review-table/delete.md | target text kept; the code must follow it: every write that reaches a table the store no longer holds writes nothing, and the open page closes with the rule's message; why: rule-differs:legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends.lb-1951, d.01, d.02, d.03, d.04 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.lb-1951-deleted-table-refuses-writes
why: a call that reaches a deleted review table writes nothing, and the page says the table is gone
decisions: []
added: []
changed: [legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends]
removed: []
```

### part-10-review-tables/legal-review-table/delete.md, 2. Rules

#### legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends · A call that reaches a deleted table changes nothing
**If** anything reaches a table after it was deleted (a second delete, a save from a page still open, a reading's next answer), **then the system shall** write nothing and close that page with "This review table was deleted." (legal-review-table.r.losing-access-closes-the-table-with-its-message).
