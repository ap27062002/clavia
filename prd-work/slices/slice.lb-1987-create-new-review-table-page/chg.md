---
id: chg.2026-12-02.lb-1987-create-review-page
kind: change
title: The Create New Review Table page is built, and the book's own rows for it are kept
slice: slice.lb-1987-create-new-review-table-page
status: open
---

# The Create New Review Table page is built, and the book's own rows for it are kept

## 1. Why
Atlas LB-1987 (parent LB-1985) builds the Create New Review Table page (`screen.review-create-page`) on the merged
LB-1986 foundation. Harshal Kotti decided on 2 Dec 2026 that the Review Tables UI is built now in six tickets,
matching the prototype completely, with the backend hard coded in the app, and that where the book says nothing
about, or differs from, a control the prototype shows, the book changes to fit the prototype (decided_by Harshal
Kotti, source Atlas LB-1987). Here the book already names every control and rule of this page, so this is a code
error: the app has none of it. The book's rows keep their text and the code follows them (d.01 to d.04). The
sample store standing in for the store is a fact of the build and has no book row (d.05). No stored field,
automation or object changes: the Review Tables backend is hard coded in the app (the ticket's decision). The + menu
keeps the book's four ways — Upload files, Repository, SharePoint, Google Drive (`screen.review-create-page.plus-menu`);
Upload folder, OneDrive and Dropbox belong to the Add files menu of LB-1988.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.review-create-page | changed | screens/part-10-review-tables.md | target text kept; the code must follow it: the page exists, in the list's place, reached from New review table › Start from a template; why: d.01, d.02 |
| legal-review-chat.send-from-the-create-page | changed | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | target text kept; the code must follow it: Send makes the table in the sample store and opens it; why: d.03 |
| legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types | changed | part-10-review-tables/legal-review-chat/send-from-the-create-page.md | target text kept; the code must follow it: a file that is not PDF, DOC or DOCX is refused before upload with the book's own words; why: d.04 |
| feat.review-table-start.scope.create-page | changed | part-10-review-tables/feature-review-table-start.md | target text kept; the code must follow it: the page's back link, quill, heading, ask box with chips, + menu of four ways, drag and Send; why: d.05 |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.lb-1987-create-review-page
why: the Create New Review Table page is built and the book's own rows for it are kept
decisions: []
added: []
changed: [screen.review-create-page, legal-review-chat.send-from-the-create-page, legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types, feat.review-table-start.scope.create-page]
removed: []
```

### part-10-review-tables/legal-review-chat/send-from-the-create-page.md, 2. Rules

#### legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types · The Create page refuses a file that is not PDF, DOC or DOCX
**If** a person adds a file that is not PDF, DOC or DOCX to the Create page's ask box (from its + menu, Upload files, SharePoint or Google Drive, or by dragging it onto the box), **then the system shall** refuse that file before it is uploaded, show no chip for it and say legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx; the PDF, DOC and DOCX files of the same pick or drop are added as chips.
