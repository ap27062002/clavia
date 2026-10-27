---
id: label.delete
kind: action
thing: label
verb: delete
title: Delete a label
touches: [task.l.labels]
writes_fields: []
writes_history: []
edits_kinds: []
status: draft
---

# Delete a label

## 2. Rules

#### label.delete.r.untag · Deleting a label untags tasks
**When** a label is deleted, **the system shall** remove it from the first 500 tasks that hold it.

```rule
id: label.delete.r.untag
status: today
sources:
  - app:server.py:3 "limit=500"
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| label.delete~task.l.labels | task.l.labels | clear | the label is removed from tasks | label.delete.r.untag | today | see label.delete.r.untag |
