---
id: chg.2026-11-12.version-line-typed-words
kind: change
title: The version's line no longer says Download, Open in Word and Compare use it as uploaded
slice: slice.legal-document-version-line-typed-words
status: open
skill_version: git:none files:e3b0c442
---

# The version's line no longer says Download, Open in Word and Compare use it as uploaded

## 1. Why
The backend follow-up on QA makes the three use a typed-into version's typed words, so the line's sentence is no
longer true. The rule is changed to say so; `fe:clavia/intake/RequestPage.tsx` drops the sentence, and the line reads "You are looking at <document> v<n>." as on any older version (Vinay Khatri, 12 Nov).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.typed-text-stays-on-its-version | changed | legal-document/edit-in-place.md | Download, Open in Word and Compare use the typed words; why: rule-differs:legal-document.edit-in-place.r.typed-text-stays-on-its-version.line-says-typed-words, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.version-line-typed-words
why: the version's line said Download, Open in Word and Compare use it as uploaded
decisions: []
added: []
changed: [legal-document.edit-in-place.r.typed-text-stays-on-its-version]
removed: []
```

The rule keeps the text this PR gave it in legal-document/edit-in-place.md.
