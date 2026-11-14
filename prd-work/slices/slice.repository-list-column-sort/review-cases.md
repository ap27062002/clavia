---
slice: slice.repository-list-column-sort
round: 3
status: done
checked: [screen.repository-list.k.default-sort-no-heading, screen.repository-list.k.sorted-column-grouped-away]
---

# Case review: slice.repository-list-column-sort, round 3

Rows checked: 2. One-way rows checked: 0 (cases.md has no one-way row and no `no one is part way through` line). Round 1's `checked:` was empty; both rows the decider changed since round 2 are checked.

Read: chg.md, cases.md, hard-parts.md, review-cases-round-1.md, review-cases-round-2.md, book:part-6-vault/legal-repository-document/00-about.md (legal-repository-document.r.every-heading-sorts-and-blanks-go-last, legal-repository-document.r.one-level-of-grouping, legal-repository-document.f.created-on), pm:request-2026-11-12-repository.md, and the code quotes in app/src (each found again on this branch).

Per row:
- screen.repository-list.k.default-sort-no-heading: now `keep`, no question, two-way, citing legal-repository-document.r.every-heading-sorts-and-blanks-go-last. The rule says "shall start newest first by Created on" and "never turn sorting off"; the field row says Created on is "Not a visible column; the list's default order"; the request says "A sort cannot be switched off, only moved to another column." Code: fe:data/repository.ts "export const DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }" and fe:clavia/repository/repositoryView.ts "now.dir === 'asc' ? 'desc' : 'asc'" (no third state). After the change the code still does this. Given/When/Then tried: first open shows no arrow on any heading; a click on Name sorts ascending; no later click brings back newest first, which the request accepts ("only moved to another column"). Reloading the page with no sort in the address starts newest first again; the rule covers that. Holds.
- screen.repository-list.k.sorted-column-grouped-away: now `keep`, no question, two-way, citing legal-repository-document.r.one-level-of-grouping. The rule says "hide the grouped column, order rows inside a group by the current sort" and "keep filters, search and sort working"; the request says "Inside a group, rows follow the current sort." Code: fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)", and grouping leaves the sort as it is. Given/When/Then tried: sort by Counterparty, then group by Counterparty: inside one group every row has the same counterparty, so the kept sort orders nothing visible and ties fall to the server's order (already a proof in hp.ties-repeat-or-skip-between-batches); ungrouping brings the column and its arrow back. Holds.

Both rows are screen only: nothing stored, sent, deleted or part way, so two-way is right.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.the-default-order-has-no-heading (no cases row) | unclear | fe:data/repository.ts "export const DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }". Round 2: held by the row screen.repository-list.k.default-sort-no-heading (slice:hard-parts.md "screen.repository-list.k.default-sort-no-heading"). Round 3: still held. | no | fixed |
| r1.02 | hp.sorted-column-hidden-by-grouping (no cases row) | unclear | fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)". Round 2: held by the row screen.repository-list.k.sorted-column-grouped-away (slice:hard-parts.md "screen.repository-list.k.sorted-column-grouped-away"). Round 3: still held. | no | fixed |
| r2.01 | screen.repository-list.k.default-sort-no-heading | wrong-fact | Round 2: the reason said the book does not say it. Round 3: slice:cases.md "the decided rule and the request answer it" · book:part-6-vault/legal-repository-document/00-about.md "shall start newest first by Created on" · pm:request-2026-11-12-repository.md "A sort cannot be switched off, only moved to another column." The row is now `keep`, no question, citing the decided rule; re-read and it holds. | yes | fixed |
| r2.02 | screen.repository-list.k.sorted-column-grouped-away | wrong-fact | Round 2: the reason said the book does not say it. Round 3: slice:cases.md "the decided rule answers it" · book:part-6-vault/legal-repository-document/00-about.md "hide the grouped column, order rows inside a group by the current sort" · pm:request-2026-11-12-repository.md "Inside a group, rows follow the current sort." The row is now `keep`, no question; re-read and it holds. | yes | fixed |
