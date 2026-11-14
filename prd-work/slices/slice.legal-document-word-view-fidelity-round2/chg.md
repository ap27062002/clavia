---
id: chg.2026-11-14.legal-document-word-view-fidelity-round2
kind: change
title: The Word view's line spacing, tabs, lists, notes and first pages drawn as Word draws them
slice: slice.legal-document-word-view-fidelity-round2
status: open
---

# The Word view's line spacing, tabs, lists, notes and first pages drawn as Word draws them

## 1. Why
A page-by-page comparison of 14 public contracts with Microsoft's Word viewer found seven ways the view draws a file
unlike Word (today.md). Each is a code fix under legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file
("drawn as Word draws it"); no rule changes. The fix touches app/src only: the parsed tree is repaired before
docx-preview draws it and the drawn pages are finished after (`fe:clavia/shared/docxView/wordFidelity.ts`). The stored
file, Download and every backend item are unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-document-word-view-fidelity-round2
why: the Word view drew line spacing, tabs, list numbers, footnote marks and first-page footers unlike Word
decisions: []
added: []
changed: []
removed: []
```
