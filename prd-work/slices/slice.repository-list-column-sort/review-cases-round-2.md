---
slice: slice.repository-list-column-sort
round: 2
status: done
checked: [screen.repository-list.k.default-sort-no-heading, screen.repository-list.k.sorted-column-grouped-away]
---

# Case review: slice.repository-list-column-sort, round 2

Rows checked: 2. One-way rows checked: 0 (cases.md has no one-way row and no `no one is part way through` line). Round 1's `checked:` was empty; both rows the decider added are checked.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 4 to 8), review-cases-round-1.md, book:part-6-vault/legal-repository-document/00-about.md (legal-repository-document.r.every-heading-sorts-and-blanks-go-last, legal-repository-document.r.one-level-of-grouping, legal-repository-document.f.created-on), and pm:request-2026-11-12-repository.md sections 7.2 and 8.1.

Per row:
- screen.repository-list.k.default-sort-no-heading: `unknown`, q.repository-list-default-sort-has-no-heading. Source fe:data/repository.ts "DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }" holds. But the reason "the book does not say it" does not hold, see r2.01.
- screen.repository-list.k.sorted-column-grouped-away: `unknown`, q.repository-list-sorted-column-grouped-away. Source fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)" holds, and setList({ group }) leaves the sort as it is. But the reason "the book does not say it" does not hold, see r2.02.

Both rows are screen only (two-way is right for the door). The fault is the answer: the decided book rules already answer each case the way the code does, so `unknown` reopens decided text and puts to the PM a question the PM's request already answered. Round 1 r1.01/r1.02 asked only that these points be held somewhere; a row that carries the book's answer (as the decided rule says, two-way, no question) would hold them.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.the-default-order-has-no-heading (no cases row) | unclear | fe:data/repository.ts "export const DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }". Round 2: slice:hard-parts.md "screen.repository-list.k.default-sort-no-heading; q.repository-list-default-sort-has-no-heading": the point is now held by a row (its answer is wrong, see r2.01). | no | fixed |
| r1.02 | hp.sorted-column-hidden-by-grouping (no cases row) | unclear | fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)". Round 2: slice:hard-parts.md "screen.repository-list.k.sorted-column-grouped-away; q.repository-list-sorted-column-grouped-away": the point is now held by a row (its answer is wrong, see r2.02). | no | fixed |
| r2.01 | screen.repository-list.k.default-sort-no-heading | wrong-fact | slice:cases.md "hp.the-default-order-has-no-heading: the book does not say it" · book:part-6-vault/legal-repository-document/00-about.md "it shall never turn sorting off, shall start newest first by Created on" · book:part-6-vault/legal-repository-document/00-about.md "Not a visible column; the list's default order" · pm:request-2026-11-12-repository.md "A sort cannot be switched off, only moved to another column." The decided rule says it: Created on has no heading, so no arrow shows at first; headings go ascending then descending, so no click returns to Created on. That is the code's way (fe:clavia/repository/repositoryView.ts "now.dir === 'asc' ? 'desc' : 'asc'"). The question's other options (a Created on column; a third click back to newest first) go against decided text. The answer should be the book's, citing that rule, with no question. | yes | open |
| r2.02 | screen.repository-list.k.sorted-column-grouped-away | wrong-fact | slice:cases.md "hp.sorted-column-hidden-by-grouping: the book does not say it" · book:part-6-vault/legal-repository-document/00-about.md "hide the grouped column, order rows inside a group by the current sort" · pm:request-2026-11-12-repository.md "Inside a group, rows follow the current sort." The decided rule keeps the sort when grouping and hides the grouped column; nothing in it resets the sort. Option 2 ("grouping by the sorted column moves the sort back to newest first") goes against it. The answer should be keep, citing legal-repository-document.r.one-level-of-grouping, with no question. | yes | open |
