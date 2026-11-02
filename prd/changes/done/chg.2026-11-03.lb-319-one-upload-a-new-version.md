---
id: chg.2026-11-03.lb-319-one-upload-a-new-version
kind: change
title: A document's ⋯ menu has one Upload a New Version (LB-319)
status: done
---

# A document's ⋯ menu has one Upload a New Version (LB-319)

## 1. Why
Hitansh Chandra asked in LB-319 (`prd-work/pm/request-2026-11-03-lb-319-document-menu.md`) for the request page's document ⋯ menu to match the prototype's: Open in Word, Download, Upload a New Version, Compare and Rename. Upload Their Markup and Upload Our Revision, which uploaded a file at once as theirs or ours, are gone from the code. The menu's Upload a New Version opens the same Upload v<n> dialog as the version menu, which names the version and says whose paper it is before anything uploads. Compare stays out of the menu: the book has it out (feat.intake-documents.scope.compare) and it has no automation yet. Delete stays, as the prototype keeps Delete Document.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.doc-menu-upload-new | added | screens/part-4-requests.md | the ⋯ menu's Upload a New Version; opens screen.request-page.version-upload-dialog |
| screen.request-page.upload-their-markup | changed | screens/part-4-requests.md | gone from the code and gone on purpose; the row stays as the record |
| screen.request-page.upload-our-revision | changed | screens/part-4-requests.md | gone from the code and gone on purpose; the row stays as the record |
| screen.request-page.version-upload-dialog | changed | screens/part-4-requests.md | also opened by screen.request-page.doc-menu-upload-new |
| legal-document.add | changed | part-4-requests/legal-document/add.md | not started from the two gone controls; its intro, example and t.only-docx name Upload a New Version |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.lb-319-one-upload-a-new-version
why: QA asked for the prototype's document menu; one Upload a New Version replaces Upload Their Markup and Upload Our Revision
decisions: []
added: [screen.request-page.doc-menu-upload-new]
changed: [screen.request-page.upload-their-markup, screen.request-page.upload-our-revision, screen.request-page.version-upload-dialog, legal-document.add]
removed: []
```

The rows are on their pages.
