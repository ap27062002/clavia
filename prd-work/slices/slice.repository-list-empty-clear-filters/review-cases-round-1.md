---
slice: slice.repository-list-empty-clear-filters
round: 1
status: done
checked: []
---

# Case review: slice.repository-list-empty-clear-filters, round 1

Rows checked: 0. One-way rows checked: 0. cases.md has no row in sections 3 to 7 (list_rows.py found no required row: the slice only reads documents through Legal Repository | List and changes no record), and no `no one is part way through` line, so the sample is empty and `checked: []`.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 6 to 8), and every code quote the hard parts cite in app/src (each found again on this branch). Every rule the chg names is `status: decided` in book:part-6-vault/legal-repository-document/00-about.md with `questions: []`.

Hard parts and open points, checked for a missing row:
- hp.filters-and-search-both-empty -> out of slice: does not hold, see r1.02.
- hp.in-process-row-beside-an-empty-state -> proof: does not hold, see r1.03.
- today.md d.01 / o.01 ("No documents yet.") has no row and no question anywhere, see r1.01.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | today.md d.01 (no cases row) | should-be-unknown | fe:clavia/repository/RepositoryListScreen.tsx "No documents yet." · slice:today.md "a third state for a Repository with no document at all". The decided rule has only two empty states, chg.md says "target text kept; the code must follow it", and the code shows a third. today.md calls it "a write-prd question for the PM", but no q. in the book, no prd-work/findings.md row and no hard part holds it. It must be a section 7 row, `unknown`, with a question (two-way: screen words). | yes | open |
| r1.02 | hp.filters-and-search-both-empty (no cases row) | should-be-unknown | fe:clavia/repository/repositoryView.ts "The server states only the combined" · slice:hard-parts.md "out of slice: slice.repository-list-book-questions". The hard part itself says "the book does not say which state wins"; the code picks the search state plus Clear filters. The target slice exists nowhere (no folder, no gaps row), so the open case lands nowhere. It must be an `unknown` row with a question. | yes | open |
| r1.03 | hp.in-process-row-beside-an-empty-state (proof) | should-be-unknown | fe:clavia/repository/RepositoryListScreen.tsx "inProcess.length > 0) && body !== 'forbidden'" · slice:hard-parts.md "sees its In process row and no empty-state sentence under it". The proof picks behaviour neither the book nor the code has: the rule reads "If filters leave no document" (In process rows are not added documents, so the sentence would show), and the code shows the sentence. A proof cannot decide what the book leaves open; it must be an `unknown` row with a question (show the sentence, or hide it while an In process row shows). | yes | open |
