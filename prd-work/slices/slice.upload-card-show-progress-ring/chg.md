---
id: chg.2026-11-28.upload-card-show-progress-ring
kind: change
title: Show progress on the upload card shows a focus ring
slice: slice.upload-card-show-progress-ring
status: open
---

# Show progress on the upload card shows a focus ring

## 1. Why
LB-1400 (QA run 2026-11-28): reached by Tab, Show progress on the running upload card showed no ring, so a keyboard
user could not see it had focus; the card's × and Cancel show one. The fix is one CSS rule in
`fe:clavia/repository/repository.css`. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.the-keys-the-request-does-not-give | n/a | part-6-vault/legal-repository-document/00-about.md | kept as written; the code now follows it; why: rule-differs:legal-repository-document.r.the-keys-the-request-does-not-give.show-progress-ring, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.upload-card-show-progress-ring
why: Show progress drew no focus ring; the code now draws the card's ring, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
