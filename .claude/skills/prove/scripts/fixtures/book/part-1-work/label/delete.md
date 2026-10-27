---
id: label.delete
kind: action
thing: label
verb: delete
title: Delete a label
who_may: [actor.member]
started_from: [screen.labels.delete]
touches: [task.l.labels]
status: draft
---

# Delete a label

## 2. Rules

#### label.delete.r.in-use · A label on an open task is kept
**If** a label is on an open task, **then the system shall** refuse the delete with in_use.

```rule
id: label.delete.r.in-use
ears: unwanted
status: today
examples: []
proofs: []
sources:
  - app:server/labels.py:12 "in_use"
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| label.delete~task.l.labels | task.l.labels | block | an open task keeps its label | task.r.labels-kept | today | see task.r.labels-kept |
