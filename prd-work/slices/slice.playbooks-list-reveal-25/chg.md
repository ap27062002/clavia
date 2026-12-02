---
id: chg.2026-11-28.playbooks-list-reveal-25
kind: change
title: The Playbooks list draws 25 rows first, and 25 more only when its end shows
slice: slice.playbooks-list-reveal-25
status: open
---

# The Playbooks list draws 25 rows first, and 25 more only when its end shows

## 1. Why
LB-1419 (QA run 2026-11-28): the Playbooks list drew 50 rows before any scroll. The book says 25 at a time as the person scrolls. The fix is in app/src only: `fe:clavia/shared/ListPage.tsx` passes reach="0px" to its local-reveal ScrollMore. No backend change, and no book row changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | n/a | part-2-playbooks/obj-lb-playbook/00-about.md | kept as written; the code now follows it; why: rule-differs:obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time.first-draw-50, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.playbooks-list-reveal-25
why: the list drew 50 rows at once; the code now draws 25 and 25 more at the end, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
