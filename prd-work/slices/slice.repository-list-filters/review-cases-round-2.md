---
slice: slice.repository-list-filters
round: 2
status: done
checked: [screen.repository-list.k.ticked-value-no-document-has]
---

# Case review: slice.repository-list-filters, round 2

Rows checked: 1. One-way rows checked: 0 (cases.md has no one-way row and no `no one is part way through` line). Round 1's `checked:` was empty; the one row the decider added is checked.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 6 to 8), review-cases-round-1.md, the rule book:part-6-vault/legal-repository-document/00-about.md legal-repository-document.r.a-chip-offers-only-values-in-use, and pm:request-2026-11-12-repository.md section 6.2.

Per row:
- screen.repository-list.k.ticked-value-no-document-has: `unknown`, q.repository-list-ticked-value-no-document-has, two-way. Source fe:clavia/repository/RepositoryListScreen.tsx "...on.filter((v) => !facets?.[key].some((f) => f.value === v))" holds (line 473 adds each ticked value the answer has no facet for, count 0; nameOf falls back to the raw value, so nothing hidden is named). Screen only, nothing stored or sent: two-way is right. `unknown` with a question is a fair answer: the decided rule speaks of what a chip offers, not of a value already ticked in the address. The reason overstates the silence, see r2.01.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.a-ticked-value-no-document-has (no cases row) | should-be-unknown | fe:clavia/repository/RepositoryListScreen.tsx "a ticked value no document has now stays". Round 2: slice:hard-parts.md "screen.repository-list.k.ticked-value-no-document-has; q.repository-list-ticked-value-no-document-has" and the row is `unknown` with that question. | yes | fixed |
| r2.01 | screen.repository-list.k.ticked-value-no-document-has | unclear | slice:cases.md "the book does not say it and the code picks one way" · book:part-6-vault/legal-repository-document/00-about.md "list in each chip only the values that at least one added document has". The book (and pm:request-2026-11-12-repository.md "A value no document has is not offered.") does speak, against the code; what it leaves open is only how a value already ticked from an old address is taken off. The reason and the question should say the decided rule leans to "list only values in use", so the PM sees the code goes against decided text, not into a silence. | no | open |
