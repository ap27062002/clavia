---
id: chg.2026-11-05.lb-494-position-order
kind: change
title: A clause's positions read Starting Position, Not acceptable, Fallback (LB-494)
status: done
---

# A clause's positions read Starting Position, Not acceptable, Fallback (LB-494)

## 1. Why
QA asked in LB-494 (`prd-work/pm/request-2026-11-05-lb-494-position-order.md`) for the playbook page to lay out a clause's positions as the reference app does: Starting Position, then Not acceptable, then Fallback, with the first fallback named just Fallback. The page had Starting Position, Fallback 1 … Fallback N, Not acceptable. The order is only on screen; what is stored does not change. The Word add-in keeps its own numbered names.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbook-view.fallback | changed | screens/part-2-playbooks.md | named Fallback, then Fallback 2 to Fallback 4, after Starting Position and Not acceptable |
| screen.playbook-view.fallback-remove | changed | screens/part-2-playbooks.md | its tooltip follows the card's name |

## 3. New and changed rows in full

```change
id: chg.2026-11-05.lb-494-position-order
why: QA asked for the reference app's order and names of a clause's positions
decisions: []
added: []
changed: [screen.playbook-view.fallback, screen.playbook-view.fallback-remove]
removed: []
```

The rows are on their pages.
