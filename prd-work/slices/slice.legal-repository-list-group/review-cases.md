---
slice: slice.legal-repository-list-group
round: 1
status: done
checked: []
---

# Case review: slice.legal-repository-list-group, round 1

Rows checked: 0. One-way rows checked: 0. cases.md has no row in sections 3 to 7 (list_rows.py found no required row: the slice only reads documents through Legal Repository | List and changes no record), and no `no one is part way through` line, so the sample is empty and `checked: []`.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 6 to 8), and every code quote the hard parts cite in app/src (each found again on this branch). Every rule the chg names is `status: decided` in book:part-6-vault/legal-repository-document/00-about.md with `questions: []`.

Hard parts and open points, checked for a missing row:
- hp.no-counterparty-group-sends-a-blank-value -> proof: holds. fe:data/repository.ts "group: state.group ? (page.group ?? '') : ''," sends the blank value; the book already decides a No counterparty group lists only those with none, so a proof, not a question.
- hp.more-than-25-groups -> proof: holds. fe:clavia/repository/RepositoryListScreen.tsx "length: group ? 1 : at + (list.hasMore ? 2 : 1)" reads one batch; the book's grouping rule shows every group, so the proof tests decided text.
- today.md o.01 (groups A to Z, hidden empty groups, counts on orbit) is proof work; no missing row.

## Findings
None: no row is missing and no hard part should have been a row or a question.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
