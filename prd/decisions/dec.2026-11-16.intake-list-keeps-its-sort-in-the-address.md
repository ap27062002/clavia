---
id: dec.2026-11-16.intake-list-keeps-its-sort-in-the-address
kind: decision
title: The Intake list keeps its sort in the address, with the view, the filters and the search
status: agreed
---

# The Intake list keeps its sort in the address, with the view, the filters and the search

## 1. Question
The open question `q.legal-request-intake-list-keeps-sort` on slice `slice.lb-898-intake-back-keeps-filters`.
QA found on Atlas LB-898 that ← Intake from a request lost the filters and the sort. The rule
legal-request.r.the-intake-list-loads-in-three-reads kept the view, the filters and the search in
the address, and did not name the sort, which lived only on the screen.

## 2. Choice

```decision
id: dec.2026-11-16.intake-list-keeps-its-sort-in-the-address
question: Should the Intake list keep its sort when you come back from a request?
options: [Keep the sort too, in the address like the filters | Keep it only while you stay in the app, not in the link | Leave as is: sort goes back to newest first]
chosen: Keep the sort too, in the address like the filters
reason: pm:answers.md "Keep the sort too, in the address like the filters"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-16
answers: [q.legal-request-intake-list-keeps-sort]
changes: [legal-request.r.the-intake-list-loads-in-three-reads, legal-request.x.a-shared-link-opens-the-same-list, screen.intake-list.column-sort]
may_change_if: people want a copied link to open newest first whatever the sender had picked
```

## 3. Why
Apoorva Ankit replied "1" on Atlas LB-898 (reply e_6afade43f370ac581dfdc5cd), 16 Nov 2026, to the
three options Vinay Khatri put to her. Nothing is stored and nothing is sent to anyone: the sort
is only part of the page address, so the choice can be changed back in one release.

How it is built: `sort=<column>` for A to Z and `sort=-<column>` turned round, next to `view`,
the filter names and `q`. No sort, or a column the list does not sort by, is newest first, as
before. Clear filters keeps the sort, because the sort is not a filter.
