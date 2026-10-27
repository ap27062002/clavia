---
id: task.complete
kind: action
thing: task
verb: update
title: Complete a task
touches: [task.l.project]
writes_fields: [task.f.done]
writes_history: [kind.task-event.done]
edits_kinds: []
status: draft
---

# Complete a task

## 2. Rules

#### task.complete.r.notify · Completing writes a done row
**When** a task is completed, **the system shall** write a done history row.

```rule
id: task.complete.r.notify
status: today
sources:
  - app:server.py:9 "history.write(\"done\""
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| task.complete~task.l.project | task.l.project | keep | the project is not changed | task.complete.r.notify | today | see task.complete.r.notify |
