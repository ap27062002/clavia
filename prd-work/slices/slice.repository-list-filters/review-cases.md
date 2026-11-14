---
slice: slice.repository-list-filters
round: 3
status: done
checked: [screen.repository-list.k.ticked-value-no-document-has]
---

# Case review: slice.repository-list-filters, round 3

Rows checked: 1. One-way rows checked: 0 (cases.md has no one-way row and no `no one is part way through` line). Round 1's `checked:` was empty; the one row the decider changed since round 2 is checked.

Read: chg.md, cases.md, hard-parts.md, review-cases-round-1.md, review-cases-round-2.md, book:part-6-vault/legal-repository-document/00-about.md legal-repository-document.r.a-chip-offers-only-values-in-use, pm:request-2026-11-12-repository.md section 6.2, and the code quote in app/src (found again on this branch, RepositoryListScreen.tsx line 473).

Per row:
- screen.repository-list.k.ticked-value-no-document-has: `unknown`, q.repository-list-ticked-value-no-document-has, two-way. The reason now says "the book and the request say a value no document has is not offered, and the code offers a ticked one with 0; how a value ticked in an older address comes off is not said". That matches the rule ("list in each chip only the values that at least one added document has") and the request ("A value no document has is not offered."). The question now names both ways, says the book's way, and recommends the code's way with the reason. Code: fe:clavia/repository/RepositoryListScreen.tsx "...on.filter((v) => !facets?.[key].some((f) => f.value === v))" adds each ticked value with no facet at count 0. Given/When/Then tried: a value ticked when its last document leaves the Repository between two reads: the question's words "no document has it any more" cover that, not only an old address. Screen only, nothing stored, sent, deleted or part way: two-way is right, and `unknown` with an open question is right while the code goes against decided text.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.a-ticked-value-no-document-has (no cases row) | should-be-unknown | fe:clavia/repository/RepositoryListScreen.tsx "a ticked value no document has now stays". Round 2: slice:hard-parts.md "screen.repository-list.k.ticked-value-no-document-has; q.repository-list-ticked-value-no-document-has" and the row is `unknown` with that question. Round 3: still so. | yes | fixed |
| r2.01 | screen.repository-list.k.ticked-value-no-document-has | unclear | Round 2: the reason overstated the book's silence. Round 3: slice:cases.md "the book and the request say a value no document has is not offered" · pm:request-2026-11-12-repository.md "A value no document has is not offered." The reason and the question now say the decided text leans the other way from the code, and only the older-address case is left open. | no | fixed |
