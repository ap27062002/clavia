---
id: chg.2026-11-14.legal-repository-list-table
kind: change
title: The Repository list's table, its rows and their menu
slice: slice.legal-repository-list-table
status: open
---

# The Repository list's table, its rows and their menu

## 1. Why
The Repository list (feat.repository-list) is built on branch feat/repository-list. Its rows, their ⋯ menu, View details and how a record opens were gap rows; the book's rows are right and keep their text, and the code now follows them, except the details page's ×, which comes with the details page.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.cut-text-shows-in-full-on-hover | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.02 |
| legal-repository-document.r.status-and-source-show-their-icon | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.03 |
| legal-repository-document.r.the-details-page-opens-in-place | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.04, t.05 |
| screen.repository-list | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: rule-differs:screen.repository-list.how-records-open, t.04, t.05 |
| screen.repository-list.row-more | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.row-more, t.06 |
| screen.repository-list.row-open | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.row-open, t.01, t.02, t.03, t.04, t.08 |
| screen.repository-list.row-view-details | changed | screens/part-6-vault.md | target text kept; the code must follow it; why: missing-screen-control:screen.repository-list.row-view-details, t.06 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-repository-list-table
why: the Repository list's rows follow screen.repository-list, its row controls and the three rules they name
decisions: []
added: []
changed: [legal-repository-document.r.cut-text-shows-in-full-on-hover, legal-repository-document.r.status-and-source-show-their-icon, legal-repository-document.r.the-details-page-opens-in-place, screen.repository-list, screen.repository-list.row-more, screen.repository-list.row-open, screen.repository-list.row-view-details]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.cut-text-shows-in-full-on-hover · Text cut to fit shows in full on hover
**The system shall** cut a list cell's text that does not fit with "…", and show the full text when the pointer rests on it.

#### legal-repository-document.r.status-and-source-show-their-icon · Status and Source show an icon beside their word
**The system shall** show each Status value and each Source value with its icon, in the chips' menus and in the list's cells, and show a document icon before each document's name.

#### legal-repository-document.r.the-details-page-opens-in-place · The details page replaces the list, and closing it gives the list back as it was
**When** a Legal user opens a document (a row click, Enter on a row, or View details), **the system shall** show its details page in place of the list with the navigation kept, and on "← Repository", × or Escape shall bring the list back with its filters, search, grouping and sort as they were; Escape shall first close any open menu, editor, calendar or dialog.

### screens/part-6-vault.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.repository-list | Repository list | ours: the Repository item in the nav rail, after Intake, route /repository; Legal roles only | pm:request-2026-11-12-repository.md "is added to the navigation as a new top-level item. Choosing it opens the list page." · pm:request-2026-11-12-repository.md "/repository; /vault and /vault/:id open the Repository list; the item sits after Intake, where Vault was" |

### screens/part-6-vault.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.repository-list.row-more | ⋯ | ours: the last cell of each row | no action: opens the row menu: View details, Download, a divider, Delete | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "actions button on each row." |
| screen.repository-list.row-open | a row: a document icon and the name, counterparty, type, a status icon and word, End date, a source icon and name; text that does not fit is cut with … and shows in full on hover | ours: the table, anywhere on a row but its ⋯ | no action: opens screen.repository-details; an In process row opens nothing and says so | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "Clicking anywhere on a row (except the ⋯ button) opens its details page." · pm:request-2026-11-12-repository.md "Details open when the import finishes." · pm:request-2026-11-12-repository.md "Text that does not fit is cut with" |
| screen.repository-list.row-view-details | View details | ours: the row menu, first item | no action: opens screen.repository-details | actor.lawyer, actor.legal-admin | pm:request-2026-11-12-repository.md "opens the details page." |
