---
id: chg.2026-11-17.legal-document-word-view-loop3-rtl-columns-objects
kind: change
title: The Word view draws right-to-left text, column breaks, page borders, line numbers and embedded objects as Word does
slice: slice.legal-document-word-view-loop3-rtl-columns-objects
status: open
---

# The Word view draws right-to-left text, column breaks, page borders, line numbers and embedded objects as Word does

## 1. Why
A bug hunt (loop round 3) drew crafted files in the view and found three groups of ways it differs from Word
(today.md). Each is a code fix under legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file ("drawn as Word draws it"); no rule changes. The fix touches app/src only:
the body docx-preview reads is changed in memory, and the drawn pages get their alignment, column breaks, page borders and line numbers.
The stored file, Download and every backend item are unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|

## 3. New and changed rows in full

```change
id: chg.2026-11-17.legal-document-word-view-loop3-rtl-columns-objects
why: the Word view put right-to-left text and tables on the wrong side, drew display equations at the left, dropped column breaks, page borders, line numbers and embedded objects, and drew charts blank with no may-not-match note
decisions: []
added: []
changed: []
removed: []
```
