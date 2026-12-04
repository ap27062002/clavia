---
id: chg.2026-12-03.lb-1988-review-table-cells-and-columns
kind: change
title: The Review Tables table screen, its cells, its columns and the Add columns dialog are built
slice: slice.lb-1988-review-table-cells-and-columns
status: open
---

# The Review Tables table screen, its cells, its columns and the Add columns dialog are built

## 1. Why
Atlas LB-1988 (parent LB-1985, after LB-1986's merged PR #1217) builds the Review Tables table screen `review/0`,
its cell card, the column card and column menu, the Add columns dialog, rows and columns removed at once with Undo
(10 s), and every read and write through `app/src/data/reviewTables.ts`. Harshal Kotti decided on 2 Dec 2026 that
the Review Tables UI is built now in six tickets, matching the prototype completely, with the backend hard coded
in the app, and that where the book says nothing about, or differs from, a control the prototype shows, the book
changes to fit the prototype (decided_by Harshal Kotti). No book change was needed: every control and rule these
screens carry already has a live decided row, or is a look-only extra the prototype README's book-wins table
covers, so the rows below keep their text and the code follows them. No stored field, automation, object or agent
changes: there is no backend work in this ticket (the ticket's decision). Two rules the store had to reach are
`legal-review-answer.verify` clearing a flag (d.06) and `legal-review-answer.edit` making a saved edit Verified
(d.08); both are decided on the book's own page and neither changes its words.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.review-table-screen | changed | part-10-review-tables/feature-review-table-screen.md | target text kept; the code must follow it; why: d.01, d.02, d.03, rule-differs:feat.review-table-screen.lb-1988 |
| feat.review-table-columns | changed | part-10-review-tables/feature-review-table-columns.md | target text kept; the code must follow it; why: d.04, d.05, d.11, rule-differs:feat.review-table-columns.lb-1988 |
| feat.review-table-review | changed | part-10-review-tables/feature-review-table-review.md | target text kept; the code must follow it; why: d.06, d.08, rule-differs:feat.review-table-review.lb-1988 |
| feat.review-table-reading | changed | part-10-review-tables/feature-review-table-reading.md | target text kept; the code must follow it; why: d.07, rule-differs:feat.review-table-reading.lb-1988 |
| legal-review-answer.verify | changed | part-10-review-tables/legal-review-answer/verify.md | target text kept; the code must follow it; why: d.06, rule-differs:legal-review-answer.verify.lb-1988 |
| legal-review-answer.flag | changed | part-10-review-tables/legal-review-answer/flag.md | target text kept; the code must follow it; why: d.06, rule-differs:legal-review-answer.flag.lb-1988 |
| legal-review-answer.edit | changed | part-10-review-tables/legal-review-answer/edit.md | target text kept; the code must follow it; why: d.08, rule-differs:legal-review-answer.edit.lb-1988 |
| legal-review-answer.accept-rerun | changed | part-10-review-tables/legal-review-answer/accept-rerun.md | target text kept; the code must follow it; why: d.07, rule-differs:legal-review-answer.accept-rerun.lb-1988 |
| legal-review-answer.reject-rerun | changed | part-10-review-tables/legal-review-answer/reject-rerun.md | target text kept; the code must follow it; why: d.07, rule-differs:legal-review-answer.reject-rerun.lb-1988 |
| legal-review-column.add | changed | part-10-review-tables/legal-review-column/add.md | target text kept; the code must follow it; why: d.05, d.11, rule-differs:legal-review-column.add.lb-1988 |
| legal-review-column.remove | changed | part-10-review-tables/legal-review-column/remove.md | target text kept; the code must follow it; why: d.10, rule-differs:legal-review-column.remove.lb-1988 |
| legal-review-row.remove | changed | part-10-review-tables/legal-review-row/remove.md | target text kept; the code must follow it; why: d.09, rule-differs:legal-review-row.remove.lb-1988 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-1988-review-table-cells-and-columns
why: the Review Tables table screen, its cells, its columns and the Add columns dialog are built; every book row keeps its text and the code follows it
decisions: []
added: []
changed: [feat.review-table-screen, feat.review-table-columns, feat.review-table-review, feat.review-table-reading, legal-review-answer.verify, legal-review-answer.flag, legal-review-answer.edit, legal-review-answer.accept-rerun, legal-review-answer.reject-rerun, legal-review-column.add, legal-review-column.remove, legal-review-row.remove]
removed: []
```

No row is written in full: every row above keeps the book's own text, and no page of `prd/` changes.