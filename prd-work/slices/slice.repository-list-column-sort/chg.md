---
id: chg.2026-11-14.repository-list-column-sort
kind: change
title: Every Repository list heading sorts
slice: slice.repository-list-column-sort
status: open
---

# Every Repository list heading sorts

## 1. Why
The Repository list (feat.repository-list) is built on branch feat/repository-list. Its sortable headings were a gap row; the book's rows are right and keep their text, and the code now follows them.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.every-heading-sorts-and-blanks-go-last | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.02, t.04, t.05 |
| screen.repository-list.column-sort | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.column-sort, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.repository-list-column-sort
why: the Repository list's headings sort as screen.repository-list.column-sort and its rule say
decisions: []
added: []
changed: [legal-repository-document.r.every-heading-sorts-and-blanks-go-last, screen.repository-list.column-sort]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.every-heading-sorts-and-blanks-go-last · Every heading sorts, newest first by default, blanks last
**The system shall** sort the list by any column heading, ascending then descending on later clicks, with an arrow for the direction; it shall never turn sorting off, shall start newest first by Created on, and shall keep empty values at the bottom in both directions.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.column-sort | a column heading: Name, Counterparty, Type, Status, End date, Source | ours: the heading row | no action: sorts by that column (see screen.intake-list.column-sort) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Every column heading sorts." |
