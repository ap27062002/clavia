---
id: task.task-delete
kind: action
thing: task
verb: delete
title: Delete a task
status: draft
feature: feat.tasks.scope.tasks
old_ids: []
---

# Delete a task

## 1. What it does
A person clicks Delete on a task row. The task is removed.

## 2. Rules

#### task.task-delete.r.confirm · Delete asks to confirm

**When** a person clicks Delete on a task, **the system shall** ask them to confirm first.

```rule
id: task.task-delete.r.confirm
status: decided
decision: none
questions: []
sources:
  - fe:pages/tasks.tsx "deleteTask(task.id)"
```
