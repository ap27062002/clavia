---
slice: slice.legal-repository-list-count
round: 1
status: done
checked: []
---

# Case review: slice.legal-repository-list-count, round 1

Rows checked: 0. One-way rows checked: 0. cases.md has no row in sections 3 to 7 (list_rows.py found no required row: the slice only reads documents through Legal Repository | List and changes no record), and no `no one is part way through` line, so the sample is empty and `checked: []`.

Read: chg.md, cases.md, hard-parts.md, today.md (sections 6 to 8), and every code quote the hard parts cite in app/src (each found again on this branch). Every rule the chg names is `status: decided` in book:part-6-vault/legal-repository-document/00-about.md with `questions: []`.

Hard parts and open points, checked for a missing row:
- hp.all-n-counted-on-the-server -> proof: holds. fe:data/repository.ts "all: num(out.all)," and fe:clavia/repository/RepositoryListScreen.tsx "{answer?.all ?? 0}" show the browser draws the server's count only; the proof's "In process rows left out" follows the decided chip rule (In process rows left out of every count). A proof is the right target: the book decides it, only the unexported List automation can break it.
- today.md o.01 (count done on orbit) is the same point; no missing row.
- No missing row found: the list stores nothing, sends nothing, deletes nothing; no one-way door hides here.

## Findings
None: no row is missing and no hard part should have been a row or a question.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
