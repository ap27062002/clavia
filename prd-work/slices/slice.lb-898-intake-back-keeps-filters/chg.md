---
id: chg.2026-11-16.lb-898-intake-back-keeps-filters
kind: change
title: ← Intake comes back to the list the request was opened from, in the same order
slice: slice.lb-898-intake-back-keeps-filters
status: open
---

# ← Intake comes back to the list the request was opened from, in the same order

## 1. Why
LB-898. The view, the filters and the search were already in the rule: a code error, the code now
follows it. The sort was not named: a book miss. Apoorva Ankit answered on LB-898 to keep the sort
too, in the address like the filters (pm:answers.md "Keep the sort too, in the address like the
filters"), carried by chg.2026-11-16.lb-898-intake-list-keeps-its-sort.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-intake-list-loads-in-three-reads | changed | part-4-requests/legal-request/00-about.md | the address also holds the sort; ← Intake and a link come back in the same order; why: pm:answers.md "Keep the sort too, in the address like the filters" |
| legal-request.x.a-shared-link-opens-the-same-list | changed | part-4-requests/legal-request/00-about.md | the shared list is sorted, and opens sorted the same; why: pm:answers.md "Keep the sort too, in the address like the filters" |
| screen.intake-list.column-sort | changed | screens/part-4-requests.md | the pressed heading is kept in the address; why: pm:answers.md "Keep the sort too, in the address like the filters" |
| q.legal-request-intake-list-keeps-sort | added | part-4-requests/legal-request/00-about.md | the question, answered on the ticket; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-898-intake-back-keeps-filters
why: the Intake list's view, filters, search and sort survive opening a request and coming back
decisions: [dec.2026-11-16.intake-list-keeps-its-sort-in-the-address]
added: [q.legal-request-intake-list-keeps-sort]
changed: [legal-request.r.the-intake-list-loads-in-three-reads, legal-request.x.a-shared-link-opens-the-same-list, screen.intake-list.column-sort]
removed: []
```

The rows read as they are now written on their pages.
