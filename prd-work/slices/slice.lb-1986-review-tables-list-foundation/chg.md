---
id: chg.2026-12-02.lb-1986-review-tables-list
kind: change
title: The Review Tables list is built, and its column order and Start in chat's second line follow the prototype
slice: slice.lb-1986-review-tables-list-foundation
status: open
---

# The Review Tables list is built, and its column order and Start in chat's second line follow the prototype

## 1. Why
Atlas LB-1986 (parent LB-1985) builds the Review Tables foundation. Harshal Kotti decided on 2 Dec 2026 that
the Review Tables UI is built now in six tickets, matching the prototype completely, and that where the book
says nothing about, or differs from, a control the prototype shows, the book changes to fit the prototype
(decided_by Harshal Kotti, source Atlas LB-1986). Most of this change is a code error: the book already names
the rail item, the page and its controls, and the app has none of them, so those rows keep their text and the
code follows them (d.01, d.02). Two list controls do differ, and the book changes to fit the prototype: the
book lists the Source column third where the prototype draws Documents third and Source fourth (d.03), and the
book's Start in chat row carries no second line where the prototype draws one (d.04). No stored field,
automation or object changes: the Review Tables backend is hard coded in the app (the ticket's decision).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.review-tables-list.scope.menu-item | changed | part-10-review-tables/feature-review-tables-list.md | target text kept; the code must follow it; why: d.01, rule-differs:feat.review-tables-list.scope.menu-item.lb-1986 |
| screen.review-tables-list | changed | screens/part-10-review-tables.md | target text kept; the code must follow it; why: d.02, rule-differs:screen.review-tables-list.lb-1986 |
| feat.review-tables-list.scope.table | changed | part-10-review-tables/feature-review-tables-list.md | the six columns in the prototype's order: Name, Status, Documents, Source, Owner, Last updated; why: d.03, dec.2026-12-02.the-review-tables-list-follows-the-prototype |
| screen.review-tables-list.col-documents | changed | screens/part-10-review-tables.md | the list's third heading, after Status; why: d.03, dec.2026-12-02.the-review-tables-list-follows-the-prototype |
| screen.review-tables-list.col-source | changed | screens/part-10-review-tables.md | the list's fourth heading, after Documents; why: d.03, dec.2026-12-02.the-review-tables-list-follows-the-prototype |
| screen.review-tables-list.new-start-in-chat | changed | screens/part-10-review-tables.md | Start in chat carries the second line Add documents and say what you need. AI sets up the columns.; why: d.04, dec.2026-12-02.the-review-tables-list-follows-the-prototype |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1986-review-tables-list
why: the Review Tables list is built, and its column order and Start in chat's second line follow the prototype, as Harshal Kotti decided on 2 Dec 2026
decisions: [dec.2026-12-02.the-review-tables-list-follows-the-prototype]
added: []
changed: [feat.review-tables-list.scope.menu-item, screen.review-tables-list, feat.review-tables-list.scope.table, screen.review-tables-list.col-documents, screen.review-tables-list.col-source, screen.review-tables-list.new-start-in-chat]
removed: []
```

### part-10-review-tables/feature-review-tables-list.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-tables-list.scope.menu-item | in | Review Tables is a top-level rail item after the Repository, shown to Legal roles only; the app frame stays as it is, and the navigation folds only when the person folds it (dec.2026-11-30.review-tables-is-in-the-rail) | Review tables are for the Legal team only | pm:request-2026-11-30-review-tables.md "is a top-level item in the navigation, after the Repository, shown to Legal roles only." |
| feat.review-tables-list.scope.table | in | the six columns, Name, Status, Documents, Source, Owner, Last updated; the N new mark beside the name for who may add documents (no changed mark: legal-review-table.r.the-changed-mark-on-the-list); cut text shows in full on hover; a table just made is highlighted once | the list says which tables have new files waiting (dec.2026-12-02.sync-replaces-the-watched-folder-bar) | pm:request-2026-11-30-review-tables.md "Columns: Name, Status, Documents, Owner, Last updated" · pm:request-2026-12-02-review-tables-new-design.md "**The Source column is back on the list.**" · pm:request-2026-12-02-review-tables-new-design.md "When anyone last changed anything in the table (documents, columns, answers, review states, comments)" |

### screens/part-10-review-tables.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.review-tables-list | Review Tables list | ours: the Review Tables item in the nav rail, after the Repository, for Legal roles only; its own page (dec.2026-11-30.review-tables-is-in-the-rail) | pm:request-2026-11-30-review-tables.md "is a top-level item in the navigation, after the Repository, shown to Legal roles only." · pm:request-2026-11-30-review-tables.md "every review table the person can see, with a status view, filters and search." |

### screens/part-10-review-tables.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.review-tables-list.col-documents | Documents | ours: the list's third heading, after Status | no action: sorts largest first, a second click reverses (legal-review-table.r.every-column-heading-sorts-first-click) | actor.lawyer, actor.legal-admin: every Legal role; never a Non-legal person (legal-review-table.r.for-the-legal-team-only) | pm:request-2026-11-30-review-tables.md "How many rows the table has" · proto:review-tables/review-tables.html "<div class=\"c-ver\"><button>Documents</button></div>" |
| screen.review-tables-list.col-source | Source | ours: the list's fourth heading, after Documents | no action: sorts the list by its Source words A to Z, a second click reverses (legal-review-table.r.every-column-heading-sorts-first-click); each cell lists every way the table's documents were brought in, in the order first used, such as Uploaded, SharePoint, and never Mixed (dec.2026-12-02.the-source-column-is-back) | actor.lawyer, actor.legal-admin: every Legal role; never a Non-legal person (legal-review-table.r.for-the-legal-team-only) | pm:request-2026-12-02-review-tables-new-design.md "**The Source column is back on the list.** It lists every way the table's documents were brought in, in the order first used, for example " · proto:review-tables/review-tables.html "<div class=\"td c-cl tb-ty\">" |
| screen.review-tables-list.new-start-in-chat | Start in chat, with the line Add documents and say what you need. AI sets up the columns. | ours: the New review table menu, first | no action: opens screen.review-question-page (dec.2026-12-02.start-in-chat-is-question-first) | actor.lawyer, actor.legal-admin: every Legal role; never a Non-legal person (legal-review-table.r.for-the-legal-team-only) | pm:request-2026-12-02-review-tables-new-design.md "New review table › Start in chat opens a page:" · pm:request-2026-11-30-review-tables.md "Add documents and say what you need. AI sets up the columns." |
