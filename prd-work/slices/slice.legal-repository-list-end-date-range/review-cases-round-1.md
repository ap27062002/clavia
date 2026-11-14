---
slice: slice.legal-repository-list-end-date-range
round: 1
status: done
checked: []
---

# Case review: slice.legal-repository-list-end-date-range, round 1

Rows checked: 0. One-way rows checked: 0. cases.md has no row in sections 3 to 7 (list_rows.py found no required row: the slice only reads documents through Legal Repository | List and changes no record), and no `no one is part way through` line, so the sample is empty and `checked: []`.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 6 to 8), and every code quote the hard parts cite in app/src (each found again on this branch). Every rule the chg names is `status: decided` in book:part-6-vault/legal-repository-document/00-about.md with `questions: []`.

Hard parts and open points, checked for a missing row:
- hp.a-shaped-but-impossible-day-in-the-address -> proof: fair. The list keeps its address as the Intake list does (legal-repository-document.r.the-list-loads-as-the-intake-list-does); dropping a bad value is a test of that rule, not a new rule.
- hp.today-kept-while-the-tab-stays-open -> proof: holds; the rule says "counting from the day the list is opened" and fe:clavia/repository/RepositoryListScreen.tsx "const [today] = useState(todayIso)" does that.
- hp.windows-and-range-or-together, hp.window-edges-off-by-one -> proof: hold; both are decided book text (OR within a chip; day 90 included) proved in the browser because List is not exported.
- hp.range-x-not-in-the-book -> out of slice: does not hold, see r1.01.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.range-x-not-in-the-book (no cases row) | should-be-unknown | slice:today.md "an × beside a chosen range (Remove the range) takes it off on its own" · slice:hard-parts.md "out of slice: slice.repository-list-book-questions". The code ships a control no book row names (d.01) while chg.md says "target text kept; the code must follow it". The target slice exists nowhere (no folder in prd-work/slices, no row in prd-work/gaps), and no q. in the book or row in prd-work/findings.md holds the question, so the case lands nowhere. It must be a section 7 row, `unknown`, with a two-way question (keep the × and add it to screen.repository-list.filter-end-date-custom, or take it out of the code). | yes | open |
