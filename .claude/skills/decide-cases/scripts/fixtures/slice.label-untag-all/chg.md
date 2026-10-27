---
id: chg.2026-10-18.task-fixture
kind: change
title: Fixture change
status: open
---

# Fixture change

## 1. Why
A test change that touches every kind of row.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| label.delete.r.untag | changed | part-2-labels/label/delete.md | untag every task, not 500 |

## 3. New and changed rows in full

```change
id: chg.2026-10-18.task-fixture
why: label delete must untag every task; steps and done rows change too
decisions: []
added: []
changed: [label.delete.r.untag, task.complete.r.notify, project.edit-steps.r.live, label.f.kind]
removed: []
```
