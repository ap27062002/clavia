---
id: chg.2026-11-11.lb-494-fallback-numbers
kind: change
title: Two or more fallbacks are numbered from Fallback 1 (LB-494)
status: done
---

# Two or more fallbacks are numbered from Fallback 1 (LB-494)

## 1. Why
After chg.2026-11-05.lb-494-position-order, QA (Nishtha Sharma) reopened LB-494 (`prd-work/pm/request-2026-11-11-lb-494-fallback-numbers.md`): with two fallbacks the first must read Fallback 1. The page read Fallback, Fallback 2, as the reference app does. Now a lone fallback reads Fallback, and two or more read Fallback 1, Fallback 2 and on; the delete tooltip follows the card's name. The order stays Starting Position, Not acceptable, then the fallbacks. The Not acceptable row still said "last card, after the fallbacks" and is put right. The Word add-in's playbook clause sheet already named them this way and now uses the same rule. Its position picker (LB-263) keeps numbering every fallback. Only words on screen change; nothing stored does. The book **missed** this: the 2026-11-05 change wrote the reference app's names and no case for two fallbacks was asked.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbook-view.fallback | changed | screens/part-2-playbooks.md | Fallback alone; Fallback 1, Fallback 2 and on when there are two or more |
| screen.playbook-view.fallback-remove | changed | screens/part-2-playbooks.md | the tooltip follows the card's name |
| screen.playbook-view.not-acceptable | changed | screens/part-2-playbooks.md | the second card, before the fallbacks |
| obj-lb-playbook-clause.edit.x.fallback-2-is-deleted | changed | part-2-playbooks/obj-lb-playbook-clause/edit.md | the cards read Fallback 1, Fallback 2 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.lb-494-fallback-numbers
why: QA asked that two or more fallbacks be numbered from Fallback 1
decisions: []
added: []
changed: [screen.playbook-view.fallback, screen.playbook-view.fallback-remove, screen.playbook-view.not-acceptable, obj-lb-playbook-clause.edit.x.fallback-2-is-deleted]
removed: []
```

The rows are on their pages.
