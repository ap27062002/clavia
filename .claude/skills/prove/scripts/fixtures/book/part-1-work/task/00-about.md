---
id: task
kind: thing
title: Task
status: draft
---

# Task

## 6. Links it stores
| id | to | stored as |
|---|---|---|
| task.l.labels | label | `label_ids` |

## 9. Always-true rules

#### task.r.labels-kept · A task never names a deleted label
**While** a task names a label, **the system shall** keep that label.

```rule
id: task.r.labels-kept
ears: state
status: today
proofs: [proof.task-labels-kept]
sources:
  - app:server/tasks.py:40 "label_ids"
```

#### task.r.open-keeps · An open task keeps its labels while it is worked on
**While** a task is open, **the system shall** keep its labels unchanged.

```rule
id: task.r.open-keeps
ears: state
status: today
proofs: []
sources:
  - app:server/tasks.py:44 "open"
```
