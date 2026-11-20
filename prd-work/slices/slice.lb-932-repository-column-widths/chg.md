---
id: chg.2026-11-20.lb-932-repository-column-widths
kind: change
title: The Repository list keeps its column widths on a sort
slice: slice.lb-932-repository-column-widths
status: open
skill_version: git:746d10f06 files:882d9a07
---

# The Repository list keeps its column widths on a sort

## 1. Why
Atlas LB-932: each sort on the Repository list refit the columns to the new first page, so the columns moved on every header press. The book already says the list re-sorts the way the Intake list does, and Intake keeps the widths measured from its first rows. The code now follows that, and no book text changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.columns-refit-on-sort, t.01, t.03, t.04, t.05 |
| screen.repository-list.column-sort | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.columns-refit-on-sort, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-20.lb-932-repository-column-widths
why: a sort on the Repository list keeps the column widths measured from the first rows, as the Intake list does; the book's words are unchanged
decisions: []
added: []
changed: [legal-repository-document.r.the-list-loads-as-the-intake-list-does, screen.repository-list.column-sort]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.the-list-loads-as-the-intake-list-does · The list loads, scrolls, keeps its address and fails as the Intake list does
**The system shall** load, scroll, re-sort, keep its filters and search in the page address, run its search, and show its loading and error states the way the Intake list does (see legal-request.r.the-intake-list-loads-in-three-reads, legal-request.x.a-shared-link-opens-the-same-list, feat.intake-list.scope.paging, screen.intake-list.column-sort and screen.intake-list.k.piece-fails), reading documents instead of requests. Grouped by Counterparty or by Type, it **shall** also answer the first groups' rows in the same read as the groups (screen.repository-list.k.speed), so a group in that first set reads itself no further than its own "more"; a group that read could not answer **shall** read itself with its own call there, and only that group **shall** show "This group could not be loaded." with Retry if its own call also fails, never the page-wide error, so one group's failure stays that group's; and once the page's own read answers again, every group it already filled this way **shall** take that new read's rows, never keeping an older read's.

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.column-sort | a column heading: Name, Counterparty, Type, Status, End date, Source | ours: the heading row | no action: sorts by that column (see screen.intake-list.column-sort) | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Every column heading sorts." |
