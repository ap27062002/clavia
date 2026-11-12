---
id: chg.2026-11-12.documents-open-and-upload-speed
kind: change
title: One documents read per upload; the open document does not wait for the Word file
slice: slice.request-page-documents-open-and-upload-speed
status: open
skill_version: git:none files:e3b0c442
---

# One documents read per upload; the open document does not wait for the Word file

## 1. Why
LB-580 and LB-581 point 4. A code error: the book rows are right, the code was slow. The editor's reports of the
page's own upload are gathered into the page's own read (`remoteDocs.ts`); the file's look is read once per file and
drawn after the doc (`docxLook`); a failed Word preview reads the version's words then (`versionWords.ts`).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.others-saved-words-reach-the-page | unchanged | part-4-requests/legal-document/edit-in-place.md | the code follows it; why: t.01 |
| legal-document.edit-in-place.r.the-page-follows-the-files-layout | unchanged | part-4-requests/legal-document/edit-in-place.md | the code follows it; why: t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.documents-open-and-upload-speed
why: one upload read the documents three times, and opening a document waited for the whole Word file
decisions: []
added: []
changed: []
removed: []
```

No row changes: the code is brought to the rows. The failed-preview case (t.03) is a finding for the book.
