---
id: chg.2026-11-14.legal-document-word-view-loop1-content
kind: change
title: The Word view keeps content controls' words, numbers notes once, joins run-in headings, and checks its text truly
slice: slice.legal-document-word-view-loop1-content
status: open
---

# The Word view keeps content controls' words, numbers notes once, joins run-in headings, and checks its text truly

## 1. Why
A bug hunt (loop round 1) drew crafted and public files in the view and in Microsoft's Word viewer and found four
ways the view loses or misdraws words (today.md). Each is a code fix under legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file
("drawn as Word draws it"); no rule changes. The fix touches app/src only: the markup docx-preview reads is changed in memory
before docx-preview parses it (`fe:clavia/shared/docxView/wordMarkup.ts`), and the text check reads both sides alike
(`fe:clavia/shared/docxText.ts`). The stored file, Download and every backend item are unchanged.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|

## 3. New and changed rows in full

```change
id: chg.2026-11-14.legal-document-word-view-loop1-content
why: the Word view dropped words in content controls around table rows and cells, counted note references twice, split run-in headings, and warned "may not match" on files it drew right
decisions: []
added: []
changed: []
removed: []
```
