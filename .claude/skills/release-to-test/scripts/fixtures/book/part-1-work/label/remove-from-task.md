---
id: label.remove-from-task
kind: action
thing: label
verb: update
title: Take a label off tasks
who_may: [actor.member]
started_from: [screen.task.remove-label]
touches: [task-event.l.label]
status: draft
---

# Take a label off tasks

## 2. Rules

#### label.remove-from-task.r.at-most-100 · At most 100 tasks per call
**If** a call names more than 100 tasks, **then the system shall** refuse it with too_many and change nothing.

```rule
id: label.remove-from-task.r.at-most-100
ears: unwanted
status: today
examples: []
proofs: []
sources:
  - app:server/labels.py:30 "len(task_ids) > 100"
```

#### label.remove-from-task.r.event-keeps-id · The history row keeps the label id
**When** a label is taken off a task, **the system shall** write one task event with the label id.

```rule
id: label.remove-from-task.r.event-keeps-id
ears: event
status: today
examples: []
proofs: [proof.event-keeps-label-id]
sources:
  - app:server/labels.py:41 "label_id"
```
