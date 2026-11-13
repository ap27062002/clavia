---
id: dec.2026-01-15.reminder-to-assignee
kind: decision
title: A reminder goes to the task's assignee only
status: agreed
---

# A reminder goes to the task's assignee only

## 1. Question
Who gets the email when a task is due: the person it is assigned to, or every member of its project?

## 2. Choice

```decision
id: dec.2026-01-15.reminder-to-assignee
question: Who receives a task's reminder email?
options: [the task's assignee only; every member of the task's project]
chosen: the task's assignee only
reason: an email to the whole project cannot be taken back, and most members do not own the task
door: one-way
decided_by: product owner
date: 2026-01-15
answers: []
changes: [task.r.reminder-to-assignee]
may_change_if: teams ask for a copy to the project owner
```

## 3. Why
A sent email cannot be taken back, so who receives it is a one-way door. A person chose it, not the code.
