---
id: chg.2026-11-28.request-docs-long-title-ellipsis
kind: change
title: A long document title ends in … in its row and in the switcher, whole on hover
slice: slice.request-docs-long-title-ellipsis
status: open
---

# A long document title ends in … in its row and in the switcher, whole on hover

## 1. Why
LB-1412 (QA run 2026-11-28): on a request page's Documents tab a long title ran out of its row over the v1 tag and ⋯, and the document switcher showed no whole name on hover. The book's proof says the title ends in an ellipsis with the full name on hover. The fix is in app/src only: `fe:clavia/clavia.css`, `fe:clavia/shared/Menus.tsx` and `fe:clavia/intake/RequestPage.tsx`. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file | n/a | part-4-requests/legal-document/edit-in-place.md | kept as written; the code now follows it; why: rule-differs:legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file.long-title-ellipsis, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.request-docs-long-title-ellipsis
why: a long title ran out of its row and had no hover name in the switcher; the code now ends it in … with the whole name on hover, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
