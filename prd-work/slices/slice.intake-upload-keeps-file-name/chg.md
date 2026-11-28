---
id: chg.2026-11-28.intake-upload-keeps-file-name
kind: change
title: An intake upload is named as the person named the file
slice: slice.intake-upload-keeps-file-name
status: open
---

# An intake upload is named as the person named the file

## 1. Why
LB-1305 and LB-1307 (QA run 2026-11-28): a document uploaded on a request showed _ where its file name had spaces. The
book says the document is titled with the file's name. The fix is in app/src only: each uploaded row is renamed to its picked
File's own name (namedAsPicked, paired by size as the Repository does) before Upload a document, Upload a New Version and
the New Request form send it with toLegalFile.
No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.add.r.a-file-becomes-a-document-or-the-next-version | n/a | part-4-requests/legal-document/add.md | kept as written; the code now follows it; why: rule-differs:screen.request-page.upload-document.picked-file-name, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.intake-upload-keeps-file-name
why: an intake upload was titled from the uploader's cleaned name; the code now sends the picked file's name, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
