---
id: chg.2026-11-28.playbook-opening-close
kind: change
title: A playbook that is still opening can be closed
slice: slice.playbook-opening-close
status: open
---

# A playbook that is still opening can be closed

## 1. Why
LB-1167 (QA run 2026-11-28): on a slow line the canvas's opening frame had no Close, so a playbook opened from the
list could not be left until its read ended. The book says nothing blocks the close while a read runs. The fix is in
app/src only: `fe:clavia/playbooks/PlaybookOpening.tsx` draws Close when drawn in the canvas. No backend change, and
no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| canvas.close.k.input-while-busy | n/a | part-1-chat/canvas/close.md | kept as written; the code now follows it; why: rule-differs:canvas.close.k.input-while-busy.opening-frame-close, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.playbook-opening-close
why: the opening frame had no Close; the code now draws one, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
