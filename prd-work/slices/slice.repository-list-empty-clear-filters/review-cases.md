---
slice: slice.repository-list-empty-clear-filters
round: 2
status: done
checked: [screen.repository-list.k.empty-repository, screen.repository-list.k.filters-and-search-both-empty, screen.repository-list.k.in-process-beside-empty-state]
---

# Case review: slice.repository-list-empty-clear-filters, round 2

Rows checked: 3. One-way rows checked: 0 (cases.md has no one-way row and no `no one is part way through` line). Round 1's `checked:` was empty; the 3 rows are every row the decider added in section 7, so all are checked.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 6 to 8), review-cases-round-1.md, and every code quote the rows cite (each found again in app/src/clavia/repository on this branch).

Per row:
- screen.repository-list.k.empty-repository: `unknown`, q.repository-list-empty-repository-words. Source fe:clavia/repository/repositoryView.ts "return 'none-yet'" holds (listBody falls to it with no row, no search text, no filter). The book row it names has only the two nothing-matches states, as "book says" reads. Screen words only: two-way is right. Given/When/Then tried: a Repository with no document but the person's own In process row; covered by the in-process row below.
- screen.repository-list.k.filters-and-search-both-empty: `unknown`, q.repository-list-filters-and-search-both-empty. fe:clavia/repository/repositoryView.ts "if (s.query.trim()) return 'no-match-search'" comes before the filters test, and the screen adds Clear filters only when filtersOn; the quoted source holds. Two-way is right.
- screen.repository-list.k.in-process-beside-empty-state: `unknown`, q.repository-list-in-process-beside-empty-state. fe:clavia/repository/RepositoryListScreen.tsx "inProcess.length > 0) && body !== 'forbidden'" holds: the table shows with In process rows while body is a none/no-match state. Two-way is right.

hard-parts.md now points hp.filters-and-search-both-empty and hp.in-process-row-beside-an-empty-state at these rows and questions; today.md d.01 / o.01 has its row.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | today.md d.01 (no cases row) | should-be-unknown | fe:clavia/repository/RepositoryListScreen.tsx "No documents yet." · slice:today.md "a third state for a Repository with no document at all". Round 2: slice:cases.md "screen.repository-list.k.empty-repository" is now an `unknown` section 7 row with q.repository-list-empty-repository-words. | yes | fixed |
| r1.02 | hp.filters-and-search-both-empty (no cases row) | should-be-unknown | fe:clavia/repository/repositoryView.ts "The server states only the combined". Round 2: slice:hard-parts.md "screen.repository-list.k.filters-and-search-both-empty; q.repository-list-filters-and-search-both-empty" and the row is `unknown` with that question. | yes | fixed |
| r1.03 | hp.in-process-row-beside-an-empty-state (proof) | should-be-unknown | fe:clavia/repository/RepositoryListScreen.tsx "inProcess.length > 0) && body !== 'forbidden'". Round 2: slice:hard-parts.md "screen.repository-list.k.in-process-beside-empty-state; q.repository-list-in-process-beside-empty-state"; the proof target is gone and the row is `unknown` with that question. | yes | fixed |
