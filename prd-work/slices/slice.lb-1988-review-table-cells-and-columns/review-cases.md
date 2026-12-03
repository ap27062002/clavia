---
slice: slice.lb-1988-review-table-cells-and-columns
round: 1
status: done
checked: [legal-review-answer.verify~legal-review-answer.history.events, legal-review-answer.flag~legal-review-answer.history.events, legal-review-answer.edit~legal-review-answer.history.events, legal-review-answer.accept-rerun~legal-review-answer.history.events, legal-review-answer.reject-rerun~legal-review-answer.history.events, legal-review-column.remove~legal-review-answer.l.column, legal-review-column.remove~legal-review-view.l.sort-column, legal-review-row.remove~legal-review-row.l.repository-document]
---

# Case review: slice.lb-1988-review-table-cells-and-columns, round 1

Rows checked: 8 — every one-way row (the five history rows, legal-review-answer.history.events) and the
every-5th sample from section 3 (`list_rows.py` required 22 rows: 17 ripple and 5 history). Each row was
re-opened against its action page in `prd/part-10-review-tables/` and against the store in
`app/src/data/reviewTables.ts`.

Read: `chg.md`, `cases.md`, `hard-parts.md`, `today.md`, and the book rows the change touches
(`legal-review-answer/00-about.md` sections 11 and 12, `legal-review-column/remove.md`,
`legal-review-column/add.md`, `legal-review-row/remove.md`, `legal-review-answer/verify.md`,
`legal-review-answer/flag.md`, `legal-review-answer/edit.md`, `legal-review-answer/accept-rerun.md`,
`legal-review-answer/reject-rerun.md`, and `prd/decisions/dec.2026-12-02.rows-and-columns-go-at-once-with-undo.md`,
`dec.2026-11-30.answer-history-lives-as-long-as-the-answer.md`).

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-review-answer.verify~legal-review-answer.history.events | agree | the action page's History row still reads one line per verify with who verified and when, and its copies are the four fields cases.md names; the ticket changes a boolean's effect, not the line's fields | no | fixed |
| r1.02 | legal-review-answer.flag~legal-review-answer.history.events | agree | the flag's History line still records who flagged and the reason given; removing a verification on flag adds no field to the line | no | fixed |
| r1.03 | legal-review-answer.edit~legal-review-answer.history.events | agree | legal-review-answer.edit.r.history-edited-name-clavia-read-value keeps the same two values (Clavia's reading, the person's saved value), so a saved edit that verifies writes the same line | no | fixed |
| r1.04 | legal-review-answer.accept-rerun~legal-review-answer.history.events | agree | legal-review-answer.accept-rerun.t.history-accepted is the line's own words; Accept replaces the value before the line is written, and the line's fields do not change | no | fixed |
| r1.05 | legal-review-answer.reject-rerun~legal-review-answer.history.events | agree | legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading leaves the answer and writes its line; nothing in the line's fields changes | no | fixed |
| r1.06 | legal-review-column.remove~legal-review-answer.l.column | agree | legal-review-column.remove.r.goes-at-once-with-undo and .r.undo-puts-the-column-back say the answers go with the column and come back on Undo, which cases.md answers cascade, and hp.undo-keeps-what-it-put-back makes the store keep them | no | fixed |
| r1.07 | legal-review-column.remove~legal-review-view.l.sort-column | agree | legal-review-view.r.a-removed-column-leaves-every-view says a person's sort on the removed column goes; the sample store keeps no per-person sort, so the clear holds trivially and no book row changes | no | fixed |
| r1.08 | legal-review-row.remove~legal-review-row.l.repository-document | agree | legal-review-row.remove.r.removes-at-once-and-the-document-stays-where-it-came-from keeps the Repository document; today's `removeRow` drops the row's `documents` entry only inside the table's sample list, never a Repository record | no | fixed |