---
slice: slice.legal-repository-list-end-date-range
round: 2
status: done
checked: [screen.repository-list.k.range-taken-off-alone]
---

# Case review: slice.legal-repository-list-end-date-range, round 2

Rows checked: 1. One-way rows checked: 0 (cases.md has no one-way row and no `no one is part way through` line). Round 1's `checked:` was empty; the one row the decider added is checked.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 6 to 8), review-cases-round-1.md, book:screens/part-6-vault.md screen.repository-list.filter-end-date-custom and screen.repository-list.clear-filters, and pm:request-2026-11-12-repository.md sections 6.2, 6.6, 6.7 and 6.9.

Per row:
- screen.repository-list.k.range-taken-off-alone: `unknown`, q.repository-list-range-taken-off-alone, two-way. Source fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => onChange({ ...value, from: '', to: '' })}" holds (line 953, the "Remove the range" ×, shown only while a range is set; it keeps the windows). "book says" holds: the control row names only Custom range… or the chosen range, opening the calendar; Clear filters and All N empty every chip. Screen only: two-way is right. Given/When/Then tried: windows and a range ticked, the × pressed; the windows stay (value spread), which the question's ask names.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.range-x-not-in-the-book (no cases row) | should-be-unknown | slice:today.md "an × beside a chosen range (Remove the range) takes it off on its own". Round 2: slice:hard-parts.md "screen.repository-list.k.range-taken-off-alone; q.repository-list-range-taken-off-alone" and the row is `unknown` with that question. | yes | fixed |
