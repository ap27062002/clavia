---
id: chg.2026-11-14.legal-document-word-view-page-layout
kind: change
title: The Word view's pages, columns, merged cells, sections and even headers laid out as Word lays them out
slice: slice.legal-document-word-view-page-layout
status: open
---

# The Word view's pages, columns, merged cells, sections and even headers laid out as Word lays them out

## 1. Why
Round one of the Word view loop drew 33 files (public contracts and crafted ones) in the view and in Microsoft's Word
viewer and found five ways the pages differ from Word's (today.md). Each is a code fix under
legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file ("drawn as Word draws it") and
legal-document.edit-in-place.r.the-word-view-numbers-each-page; no rule changes. The fix touches app/src only: the
parsed tree before docx-preview draws it (`fe:clavia/shared/docxView/leadingBreaks.ts`), the drawn pages
(`fe:clavia/shared/docxView/atLeastSpacing.ts`) and the page cut (`fe:clavia/shared/docxView/paginate.ts`). The stored
file, Download and every backend item are unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | n/a | part-4-requests/legal-document/edit-in-place.md | kept as written; "at least" spacing on a paragraph, merged cells across a cut, pages in columns and section page breaks follow Word; why: t.01 to t.04 |
| legal-document.edit-in-place.r.the-word-view-numbers-each-page | n/a | part-4-requests/legal-document/edit-in-place.md | kept as written; even and odd headers follow the page's own number; why: t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-document-word-view-page-layout
why: the Word view laid pages out unlike Word in five ways; the code now follows the book's rules, and the book is kept
decisions: []
added: []
changed: []
removed: []
```

The finding f.2026-11-14-word-view-still-differs-after-page-layout says what still differs.
