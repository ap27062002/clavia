---
slice: slice.repository-list-filters
round: 1
status: done
checked: []
---

# Case review: slice.repository-list-filters, round 1

Rows checked: 0. One-way rows checked: 0. cases.md has no row in sections 3 to 7 (list_rows.py found no required row: the slice only reads documents through Legal Repository | List and changes no record), and no `no one is part way through` line, so the sample is empty and `checked: []`.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 6 to 8), and every code quote the hard parts cite in app/src (each found again on this branch). Every rule the chg names is `status: decided` in book:part-6-vault/legal-repository-document/00-about.md with `questions: []`.

Hard parts and open points, checked for a missing row:
- hp.or-within-a-chip -> proof: holds; OR within, AND across is decided text (legal-repository-document.r.chips-or-within-and-and-across); prd-work/findings.md f.repository-chips-or-within-a-chip is the engineering doubt, and a proof is the right check.
- hp.a-long-counterparty-menu -> proof: holds; the rule lists every value in use and "a menu has no search box", so 300 rows in one menu is the book's own answer.
- hp.a-ticked-value-no-document-has -> out of slice: does not hold, see r1.01.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.a-ticked-value-no-document-has (no cases row) | should-be-unknown | fe:clavia/repository/RepositoryListScreen.tsx "a ticked value no document has now stays" · book:part-6-vault/legal-repository-document/00-about.md "list in each chip only the values that at least one added document has". The code does what the decided rule forbids (d.01), chg.md says "target text kept; the code must follow it", and the target slice (slice.repository-list-book-questions) exists nowhere; no q. or findings row holds it. A proof from the book fails the code. It must be an `unknown` row with a two-way question (keep a ticked 0 value so it can be unticked, or drop it from the address). | yes | open |
