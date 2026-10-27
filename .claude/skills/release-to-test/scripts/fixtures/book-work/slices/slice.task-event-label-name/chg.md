---
id: chg.2026-01-20.task-event-label-name
kind: change
slice: slice.task-event-label-name
status: draft
---

# Change: the label removal event keeps the label name

```change
id: chg.2026-01-20.task-event-label-name
why: a removal event shows no label after the label is deleted (history keeps only the id)
added: [label.remove-from-task.r.event-names-label]
changed: []
removed: []
decisions: [dec.2026-01-20.task-event-label-name]
```

#### label.remove-from-task.r.event-names-label · The history row also keeps the label name
**When** a label is taken off a task, **the system shall** copy the label's name into the event's `label_name`.
