---
id: chg.2026-12-02.lb-1987-create-review-page
kind: change
title: The Create New Review Table page is built, and its + menu holds the prototype's two items
slice: slice.lb-1987-create-new-review-table-page
status: open
---

# The Create New Review Table page is built, and its + menu holds the prototype's two items

## 1. Why
Atlas LB-1987 (parent LB-1985) builds the Create New Review Table page (`screen.review-create-page`) on the merged
LB-1986 foundation. Harshal Kotti decided on 2 Dec 2026 that the Review Tables UI is built now in six tickets,
matching the prototype completely, with the backend hard coded in the app, and that where the book says nothing
about, or differs from, a control the prototype shows, the book changes to fit the prototype (decided_by Harshal
Kotti, source Atlas LB-1987). Here the book already names every control and rule of this page, so this is a code
error: the app has none of it. The book's rows keep their text and the code follows them (d.01 to d.04). The
sample store standing in for the store is a fact of the build and has no book row (d.05). No stored field,
automation or object changes: the Review Tables backend is hard coded in the app (the ticket's decision). Four rows
change, because Harshal Kotti decided on 3 Dec 2026 that these screens match the prototype completely and the design's
+ menu has 2 items, not 4 (d.06 to d.09, dec.2026-12-03.the-create-pages-plus-menu-has-two-items): the Create page's + menu
holds Upload files and Add from Repository, its Repository item takes that name, and SharePoint and Google Drive leave the
menu — they stay under Add files, where the design's seven ways are (LB-1988). It is look-only: one menu's items, and
nothing else.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.review-create-page | changed | screens/part-10-review-tables.md | target text kept; the code must follow it: the page exists, in the list's place, reached from New review table › Start from a template; why: d.01, d.02 |
| screen.review-create-page.plus-menu | changed | screens/part-10-review-tables.md | the + menu holds Upload files and Add from Repository; why: d.06, dec.2026-12-03.the-create-pages-plus-menu-has-two-items |
| screen.review-create-page.repository | changed | screens/part-10-review-tables.md | the item reads Add from Repository; why: d.08, dec.2026-12-03.the-create-pages-plus-menu-has-two-items |
| screen.review-create-page.sharepoint | changed | screens/part-10-review-tables.md | the item leaves this menu, kept as gone; it stays under Add files; why: d.07, dec.2026-12-03.the-create-pages-plus-menu-has-two-items |
| screen.review-create-page.google-drive | changed | screens/part-10-review-tables.md | the item leaves this menu, kept as gone; it stays under Add files; why: d.07, dec.2026-12-03.the-create-pages-plus-menu-has-two-items |
| screen.review-add-files-menu | changed | screens/part-10-review-tables.md | its where cell now says the Create page's + menu holds two, Upload files and Add from Repository; why: d.09, dec.2026-12-03.the-create-pages-plus-menu-has-two-items |
| legal-review-chat.send-from-the-create-page | changed | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | target text kept; the code must follow it: Send makes the table in the sample store and opens it; why: d.03 |
| legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types | changed | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | target text kept, with the smaller menu named: the refusal names the + menu's Upload files and a drop onto the box; why: d.04, dec.2026-12-03.the-create-pages-plus-menu-has-two-items |
| feat.review-table-start.scope.create-page | changed | part-10-review-tables/feature-review-table-start.md | the + menu is Upload files and Add from Repository; the page's other controls keep their text; why: d.05, d.06, dec.2026-12-03.the-create-pages-plus-menu-has-two-items |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1987-create-review-page
why: the Create New Review Table page is built and the book's own rows for it are kept
decisions: [dec.2026-12-03.the-create-pages-plus-menu-has-two-items]
added: []
changed: [screen.review-create-page, screen.review-create-page.plus-menu, screen.review-create-page.repository, screen.review-create-page.sharepoint, screen.review-create-page.google-drive, screen.review-add-files-menu, legal-review-chat.send-from-the-create-page, legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types, feat.review-table-start.scope.create-page]
removed: []
```

### part-10-review-tables/legal-review-chat/send-from-the-create-page.md, 2. Rules

#### legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types · The Create page refuses a file that is not PDF, DOC or DOCX
**If** a person adds a file that is not PDF, DOC or DOCX to the Create page's ask box (from its + menu, Upload files, SharePoint or Google Drive, or by dragging it onto the box), **then the system shall** refuse that file before it is uploaded, show no chip for it and say legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx; the PDF, DOC and DOCX files of the same pick or drop are added as chips.

### screens/part-10-review-tables.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.review-create-page.plus-menu | + | ours: the ask box's corner | no action: opens the + menu: Upload files, Add from Repository (dec.2026-12-03.the-create-pages-plus-menu-has-two-items) | actor.lawyer, actor.legal-admin: every Legal role; never a Non-legal person (legal-review-table.r.for-the-legal-team-only) | pm:request-2026-11-30-review-tables.md "The box's **+** menu: **Upload files** (PDF, DOC, DOCX), **Repository**, **SharePoint**, **Google Drive**, each opening its own picker (13.2)." |
| screen.review-create-page.repository | Add from Repository | ours: the + menu, second | no action: opens screen.review-repository-picker; its documents come back as one chip | actor.lawyer, actor.legal-admin: every Legal role; never a Non-legal person (legal-review-table.r.for-the-legal-team-only) | pm:request-2026-11-30-review-tables.md "The box's **+** menu: **Upload files** (PDF, DOC, DOCX), **Repository**, **SharePoint**, **Google Drive**, each opening its own picker (13.2)." |
| screen.review-create-page.sharepoint | SharePoint; with no company connection the item is off, reading Connect SharePoint in Settings, its hover saying the platform team connects it until Settings can | ours: none since dec.2026-12-03.the-create-pages-plus-menu-has-two-items; it was the + menu, third | no action: gone: dec.2026-12-03.the-create-pages-plus-menu-has-two-items; the item stays under Add files (screen.review-add-files-menu.sharepoint) | actor.lawyer, actor.legal-admin: every Legal role; never a Non-legal person (legal-review-table.r.for-the-legal-team-only) | pm:request-2026-11-30-review-tables.md "Without a company connection the item reads" · pm:request-2026-11-30-review-tables.md "the item shows, off; its hover says the platform team connects it until Settings can;" |
| screen.review-create-page.google-drive | Google Drive; with no company connection the item is off, reading Connect Google Drive in Settings, its hover saying the platform team connects it until Settings can | ours: none since dec.2026-12-03.the-create-pages-plus-menu-has-two-items; it was the + menu, fourth | no action: gone: dec.2026-12-03.the-create-pages-plus-menu-has-two-items; the item stays under Add files (screen.review-add-files-menu.google-drive) | actor.lawyer, actor.legal-admin: every Legal role; never a Non-legal person (legal-review-table.r.for-the-legal-team-only) | pm:request-2026-11-30-review-tables.md "Without a company connection the item reads" · pm:request-2026-11-30-review-tables.md "the item shows, off; its hover says the platform team connects it until Settings can;" |

### screens/part-10-review-tables.md, Screens

| id | screen | where | source |
|---|---|---|---|
| screen.review-add-files-menu | Add files menu | ours: a menu under the toolbar's Add files, or the review mode list's Add documents: Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox (dec.2026-12-02.add-files-has-seven-ways); the Create page's + menu holds two, Upload files and Add from Repository (dec.2026-12-03.the-create-pages-plus-menu-has-two-items) | pm:request-2026-11-30-review-tables.md "**Add files** opens a menu: **Upload files**, **Repository**, **SharePoint**, **Google Drive**." · pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker." |
