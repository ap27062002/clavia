---
id: task
kind: thing
title: Task
status: draft
old_ids: []
---

# Task

## 1. What it is
A task on a project board.

## 9. Always-true rules

#### task.r.who-may · Only a project member may act on its tasks
**While** a task belongs to a project, **the system shall** let only a member of that project
archive, close or edit it.

```rule
id: task.r.who-may
ears: state
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: []
proofs: []
sources:
  - app:server/tasks.py:5 "member of project"
```

## 14. Open questions
