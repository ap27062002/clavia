---
id: chg.2026-11-02.row-menu-delete
kind: change
title: The Intake row menu says Delete
status: done
---

# The Intake row menu says Delete

## 1. Why
Harshal Kotti asked on 2026-11-02 for the row menu's delete item to say only Delete (`prd-work/pm/request-2026-11-02-row-menu-delete.md`), as the prototype's row menu does. The book had **missed** this: the row named the label Delete Request from the code. The request page's own menu keeps Delete Request, as the prototype's does. Nothing about what the item does changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.intake-list.row-delete | changed | screens/part-4-requests.md | label Delete, not Delete Request |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.row-menu-delete
why: the PM asked for the row menu item to say Delete; the label quoted only the code
decisions: []
added: []
changed: [screen.intake-list.row-delete]
removed: []
```

The rows are on their pages.
