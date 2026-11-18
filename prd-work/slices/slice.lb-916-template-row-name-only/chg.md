---
id: chg.2026-11-18.lb-916-template-row-name-only
kind: change
title: The template picker shows only each template's name (Atlas LB-916)
slice: slice.lb-916-template-row-name-only
status: open
---

# The template picker shows only each template's name (Atlas LB-916)

## 1. Why
LB-916: the New Request form's template picker showed a template's kind and version ("Agreement · v4")
under its name. screen.request-form.template-row names only the template's name, so the code is fixed to
match (t.01, t.02). The fix touches app/src only. No backend change.

## 2. Rows
No rows are added, changed or removed in `prd/`: the book is right.

## 3. New and changed rows in full

```change
id: chg.2026-11-18.lb-916-template-row-name-only
why: the template picker showed kind and version under each template's name (Atlas LB-916); screen.request-form.template-row already says the row shows the template's name
decisions: []
added: []
changed: []
removed: []
```
