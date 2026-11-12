---
id: chg.2026-11-12.one-row-per-version
kind: change
title: A version typed into before the next upload keeps one row and opens with its typed words
slice: slice.legal-document-one-row-per-version
status: open
skill_version: git:none files:e3b0c442
---

# A version typed into before the next upload keeps one row and opens with its typed words

## 1. Why
LB-590: two v1 rows after typing into v1 and uploading v2. The PM answered that only an upload makes a
version, and Vinay Khatri asked that the edited v1 be the only v1 shown
(prd-work/pm/request-2026-11-12-lb-590-one-v1.md). The rule listed the typed words as their own menu
entry, so it was changed first (book class). The fix touches app/src only:
`fe:clavia/intake/RequestPage.tsx`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.edit-in-place.r.typed-text-stays-on-its-version | changed | legal-document/edit-in-place.md | one row per version; that row opens with the typed words, read only, with Show as uploaded and back, and a line that Download, Open in Word and Compare use it as uploaded; why: rule-differs:legal-document.edit-in-place.r.typed-text-stays-on-its-version.one-row, t.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.one-row-per-version
why: a version typed into before the next upload showed as two v<n> rows
decisions: []
added: []
changed: [legal-document.edit-in-place.r.typed-text-stays-on-its-version]
removed: []
```

The rule keeps the text this PR gave it in legal-document/edit-in-place.md.
