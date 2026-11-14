---
id: chg.2026-11-14.legal-document-word-view-page-breaks
kind: change
title: The Word view cuts pages the file saved no break for, and draws header logos and watermarks
slice: slice.legal-document-word-view-page-breaks
status: open
---

# The Word view cuts pages the file saved no break for, and draws header logos and watermarks

## 1. Why
A file saved without Word's page marks was drawn as a few very long pages, so its page numbers and "Page X of Y"
were those of the long pages; a header's logo sat in the wrong place and a "DRAFT" watermark was not drawn. The fix
touches app/src only: `fe:clavia/shared/docxView/paginate.ts` cuts the drawn pages where they run past their foot,
laid out in a hidden frame with no script, and `fe:clavia/shared/docxView/headerImages.ts` places header pictures
and draws watermarks. The stored file, Download and every backend item are unchanged. No book rule changes: the
book is right (code error). The screen row screen.request-page.version-docx is left as it is (its source quote
still holds); the finding says what the cut does.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.the-word-view-numbers-each-page | n/a | part-4-requests/legal-document/edit-in-place.md | kept as written; the drawn pages are now cut where the file saved no break, so each page's number and the count follow Word's more closely; why: t.01, t.02 |
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | n/a | part-4-requests/legal-document/edit-in-place.md | kept as written; header pictures placed and watermarks drawn; why: t.03, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-document-word-view-page-breaks
why: the Word view drew one long page where the file saved no break, and lost header logos and watermarks; the code now follows the book's rules, and the book is kept
decisions: []
added: []
changed: []
removed: []
```

The finding f.2026-11-14-the-word-view-cannot-lay-out-pages-itself says what the cut does and does not do.
