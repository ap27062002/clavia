---
slice: slice.legal-review-row-upload-a-better-copy
round: 1
status: done
checked: [legal-review-row.upload-a-better-copy~legal-review-row.l.table]
---

# Case review: slice.legal-review-row-upload-a-better-copy, round 1

Rows checked: 1. `list_rows.py` found 2 required grid rows, both ripple rows and both two-way, so there is no
one-way row to check; round 1's sample is the first other row in file order.

Read: `chg.md`, `cases.md`, `hard-parts.md`, and the book rows the change touches
(`legal-review-row.upload-a-better-copy` and its five rules, `legal-review-row.r.an-unreadable-row-says-so-under-its-name`,
`screen.review-better-copy-dialog.choose-file`, `screen.review-better-copy-dialog.cancel`,
`screen.review-table.better-copy-link`, `legal-review-table.c.may-change-documents`,
`legal-review-table.c.is-read-only`, `target.review-table-documents-limit`) and the store in
`app/src/data/reviewTables.ts` over `app/src/data/reviewTablesSample.ts`.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-review-row.upload-a-better-copy~legal-review-row.l.table | holds | the book's own ripple row (prd/part-10-review-tables/legal-review-row/upload-a-better-copy.md, section 4) says keep: the table keeps its rows and columns and only this row's file and answers change; cases.md's answer matches it, and the store's write is the row's own file, never the table's row list | no | fixed |
