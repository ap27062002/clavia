---
id: project.edit-steps
kind: action
thing: project
verb: update
title: Edit the reminder steps
touches: []
writes_fields: [project.f.steps]
writes_history: []
edits_kinds: [kind.reminder-step]
status: draft
---

# Edit the reminder steps

## 2. Rules

#### project.edit-steps.r.live · People walk the new steps
**When** a person saves steps, **the system shall** use the new steps for everyone.

```rule
id: project.edit-steps.r.live
status: today
sources:
  - app:server.py:11 "people part way through walk the new steps"
```

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| project.edit-steps~task.s.reminder-due | task.s.reminder-due | new-for-all | walks the new steps | project.edit-steps.r.live | today | see project.edit-steps.r.live |
