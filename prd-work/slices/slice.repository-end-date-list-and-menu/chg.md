---
id: chg.2026-11-15.repository-end-date-list-and-menu
kind: change
title: Back on the list after an edit, the row and End date counts are read again; the End date menu looks as designed (Atlas LB-845, LB-846, LB-847, LB-855)
slice: slice.repository-end-date-list-and-menu
status: open
---

# Back on the list after an edit, the row and End date counts are read again (Atlas LB-845, LB-846, LB-847, LB-855)

## 1. Why
After a save on the details page the list kept its earlier answer for 30 seconds, so the same
document showed two End dates and the End date chip counts moved once a new read came in.
legal-repository-document.set-end-date.x.a-wrong-end-date-is-cleared already reads the change back
on the list; the code now follows it. The End date menu now looks as the prototype draws it.

## 2. Rows
No rows are added, changed or removed.

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-end-date-list-and-menu
why: the list showed a kept answer after an edit on the details page (Atlas LB-845, LB-846, LB-847), and the End date menu looked unlike the design (Atlas LB-855); the book's examples already read the edit back on the list
decisions: []
added: []
changed: []
removed: []
```
