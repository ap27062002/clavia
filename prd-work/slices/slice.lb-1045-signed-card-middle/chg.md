---
id: chg.2026-11-24.lb-1045-signed-card-middle
kind: change
title: The signed card sits in the middle of the document panel
slice: slice.lb-1045-signed-card-middle
status: open
---

# The signed card sits in the middle of the document panel

## 1. Why

Atlas LB-1045 (e_ed2119eb954f4cf28b120143): the "Signed and filed" card sat in the top half of the
document panel. The design handoff draws it in the middle. A code error: the book rule
`legal-document.r.a-signed-document-shows-a-card-not-a-preview` says the card shows in the panel and
is unchanged. The fix is one file, `fe:clavia/clavia.css`.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.r.a-signed-document-shows-a-card-not-a-preview | unchanged | part-4-requests/legal-document/00-about.md | the card's place in the panel follows the design; the rule's text does not say it and needs no change |

## 3. New and changed rows in full

```change
id: chg.2026-11-24.lb-1045-signed-card-middle
why: LB-1045 — the signed card sat in the top half of the document panel, not in the middle as the design draws it
decisions: []
added: []
changed: []
removed: []
```

Styling only. Nothing is saved differently and nobody sees anything new.
