---
id: chg.2026-11-11.lb-494-fallback-numbers
kind: change
title: Two or more fallbacks are numbered from Fallback 1 (LB-494)
slice: slice.playbook-view-fallback-numbers
status: open
skill_version: git:none files:e3b0c442
---

# Two or more fallbacks are numbered from Fallback 1 (LB-494)

## 1. Why
Nishtha Sharma (QA) on LB-494, after PR #376: "in case 2 fallbacks, first fallback should say fallback 1". A
lone fallback still reads Fallback (the reference app's). The fix touches app/src only:
`fe:clavia/playbooks/playbookModel.ts` `fallbackLabel(index, count)` numbers every fallback when there are two or
more, and `fe:review/parts/PlaybookClauseSheet.tsx` uses the same rule (h.01). The order is unchanged. No
backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbook-view.fallback | changed | screens/part-2-playbooks.md | Fallback alone; Fallback 1, Fallback 2 and on with two or more; why: rule-differs:screen.playbook-view.fallback.numbered-from-one, d.01, t.01 |
| screen.playbook-view.fallback-remove | changed | screens/part-2-playbooks.md | the tooltip follows the card's name; why: t.02 |
| screen.playbook-view.not-acceptable | changed | screens/part-2-playbooks.md | the second card, before the fallbacks; why: t.03 |
| obj-lb-playbook-clause.edit.x.fallback-2-is-deleted | changed | part-2-playbooks/obj-lb-playbook-clause/edit.md | the cards read Fallback 1, Fallback 2; why: t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.lb-494-fallback-numbers
why: QA asked that two or more fallbacks be numbered from Fallback 1
decisions: []
added: []
changed: [screen.playbook-view.fallback, screen.playbook-view.fallback-remove, screen.playbook-view.not-acceptable, obj-lb-playbook-clause.edit.x.fallback-2-is-deleted]
removed: []
```

The rows are on their pages in this PR.
