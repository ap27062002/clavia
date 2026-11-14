---
id: chg.2026-11-14.legal-document-word-view-fidelity
kind: change
title: The Word view draws moved words, each page's own number, and no empty page
slice: slice.legal-document-word-view-fidelity
status: open
---

# The Word view draws moved words, each page's own number, and no empty page

## 1. Why
Vinay Khatri asked for the view to look exactly like the uploaded file, its tracked changes drawn as tracked
changes (pm:request-2026-11-14-word-view-fidelity.md), and the PM answered "yes" on Atlas LB-506 to fixing moved
text, page numbers and empty pages for Monday (dec.2026-11-14.the-word-view-draws-moves-and-page-numbers). The fix
touches app/src only: a copy of the file, kept in memory and never saved, is translated before docx-preview reads it (`fe:clavia/shared/docxView/wordMarkup.ts`,
`prepareDocx.ts`) and the drawn pages are finished after (`drawnMarks.ts`, `pageNumbers.ts`). The stored file,
Download and every backend item are unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.the-word-view-draws-moved-words | added | part-4-requests/legal-document/edit-in-place.md | moves drawn struck where they left and marked where they went |
| legal-document.edit-in-place.r.the-word-view-numbers-each-page | added | part-4-requests/legal-document/edit-in-place.md | each page's own number |
| legal-document.edit-in-place.r.the-word-view-draws-no-empty-page | added | part-4-requests/legal-document/edit-in-place.md | no empty page from a doubled break |
| screen.request-page.version-docx | changed | screens/part-4-requests.md | names what the drawn file shows |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-document-word-view-fidelity
why: the Word view lost moved words, repeated one page number and drew empty pages
decisions: [dec.2026-11-14.the-word-view-draws-moves-and-page-numbers]
added: [legal-document.edit-in-place.r.the-word-view-draws-moved-words, legal-document.edit-in-place.r.the-word-view-numbers-each-page, legal-document.edit-in-place.r.the-word-view-draws-no-empty-page]
changed: [screen.request-page.version-docx]
removed: []
```

The rules' text is on prd/part-4-requests/legal-document/edit-in-place.md, written there in this change.
