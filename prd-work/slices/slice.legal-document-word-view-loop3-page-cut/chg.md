---
id: chg.2026-11-17.legal-document-word-view-loop3-page-cut
kind: change
title: The Word view puts each footnote on its reference's page and breaks table rows across pages
slice: slice.legal-document-word-view-loop3-page-cut
status: open
---

# The Word view puts each footnote on its reference's page and breaks table rows across pages

## 1. Why
A bug hunt (loop round 3) drew crafted and public files in the view and found two ways the page cut differs
from Word (today.md). Both are code fixes under legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file
("drawn as Word draws it"); no rule changes. The fix touches app/src only: the drawn pages are cut in the
measuring frame, as before. The stored file, Download and every backend item are unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|

## 3. New and changed rows in full

```change
id: chg.2026-11-17.legal-document-word-view-loop3-page-cut
why: the Word view kept every footnote of a cut page on its first part (pages up to 4,596px tall), and never broke a table row across pages (a row taller than a page drew as one page up to 6,117px tall; rows Word breaks moved whole)
decisions: []
added: []
changed: []
removed: []
```
