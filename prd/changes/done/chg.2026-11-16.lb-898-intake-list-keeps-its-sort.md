---
id: chg.2026-11-16.lb-898-intake-list-keeps-its-sort
kind: change
title: The Intake list keeps its sort in the address, so ← Intake comes back in the same order (LB-898)
status: done
---

# The Intake list keeps its sort in the address, so ← Intake comes back in the same order (LB-898)

## 1. Why
LB-898, from QA: ← Intake from a request lost the filters, the search and the sort. The view,
filters and search were already in the rule (a code error, fixed in the same slice); the sort was
not named (a book miss). Apoorva Ankit chose, on LB-898, to keep the sort too, in the address like
the filters (pm:answers.md "Keep the sort too, in the address like the filters"). The build is
slice.lb-898-intake-back-keeps-filters.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-intake-list-loads-in-three-reads | changed | part-4-requests/legal-request/00-about.md | the address also holds the sort; a link and ← Intake open the same list in the same order; Clear filters keeps the sort; why: pm:answers.md "Keep the sort too, in the address like the filters" |
| legal-request.x.a-shared-link-opens-the-same-list | changed | part-4-requests/legal-request/00-about.md | the shared list is sorted by Due date turned round, and Tom's opens the same way; why: pm:answers.md "Keep the sort too, in the address like the filters" |
| screen.intake-list.column-sort | changed | screens/part-4-requests.md | the pressed heading and its way round are kept in the address; why: pm:answers.md "Keep the sort too, in the address like the filters" |
| q.legal-request-intake-list-keeps-sort | added | part-4-requests/legal-request/00-about.md | the question, answered on the ticket; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-898-intake-list-keeps-its-sort
why: LB-898, the Intake list keeps its sort in the address, so ← Intake and a link come back in the same order
decisions: [dec.2026-11-16.intake-list-keeps-its-sort-in-the-address]
added: [q.legal-request-intake-list-keeps-sort]
changed: [legal-request.r.the-intake-list-loads-in-three-reads, legal-request.x.a-shared-link-opens-the-same-list, screen.intake-list.column-sort]
removed: []
```

The rows read as they are now written on their pages: the rule, its example and the question in
part-4-requests/legal-request/00-about.md, and the heading row in screens/part-4-requests.md.
