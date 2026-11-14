---
slice: slice.repository-list-column-sort
round: 1
status: done
checked: []
---

# Case review: slice.repository-list-column-sort, round 1

Rows checked: 0. One-way rows checked: 0. cases.md has no row in sections 3 to 7 (list_rows.py found no required row: the slice only reads documents through Legal Repository | List and changes no record), and no `no one is part way through` line, so the sample is empty and `checked: []`.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 6 to 8), and every code quote the hard parts cite in app/src (each found again on this branch). Every rule the chg names is `status: decided` in book:part-6-vault/legal-repository-document/00-about.md with `questions: []`.

Hard parts and open points, checked for a missing row:
- hp.ties-repeat-or-skip-between-batches -> proof: holds; the paging rule copies Intake's (feat.intake-list.scope.paging names the id tie-break), and fe:data/repository.ts "sort: state.sort," shows the browser sends no tie-break, so only a proof shows it.
- hp.the-default-order-has-no-heading and hp.sorted-column-hidden-by-grouping -> out of slice: slice.repository-list-book-questions, a slice that exists nowhere. See r1.01 and r1.02. Neither is blocking: the decided rule reads consistently with the code (an arrow on the heading that sorts; sorting is never turned off; the Created on field is "Not a visible column; the list's default order"), so the book is not silent in a way a proof would trip on.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.the-default-order-has-no-heading (no cases row) | unclear | slice:hard-parts.md "out of slice: slice.repository-list-book-questions" · fe:data/repository.ts "export const DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }". The target slice has no folder and no gaps row, so the point is held nowhere. The book reads consistently (no arrow until a heading is clicked; never back to the default), so not blocking; it should go to prd-work/findings.md or a real slice. | no | open |
| r1.02 | hp.sorted-column-hidden-by-grouping (no cases row) | unclear | fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)" · slice:hard-parts.md "out of slice: slice.repository-list-book-questions". Same non-existent target. Within one Counterparty or Type group the hidden sort orders nothing visible, so no wrong answer follows; not blocking, but it should be written where someone will read it. | no | open |
