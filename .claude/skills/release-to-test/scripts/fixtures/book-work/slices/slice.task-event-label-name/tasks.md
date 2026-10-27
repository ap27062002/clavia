---
id: tasks.task-event-label-name
kind: tasks
slice: slice.task-event-label-name
status: draft
---

# Tasks: slice.task-event-label-name

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:remove-writes-label-name | Remove label copies the label's name into each new event | backend | automation: Remove label | label.remove-from-task.r.event-names-label | proof.event-has-label-name | none | automation | nebula:automation-agent | none: one read of one label per call | none |
| task:copy-name-to-old-events | old removal events with no name get the label's name today | move | record: task_event | task-event.f.label-name | proof.old-events-show-name | task:remove-writes-label-name | data move | nebula:fde-agent | one filter edit per label, at most 200 labels | q.task-event-copy-old-names |
| task:test-remove-shows-name | a UI test takes a label off a task and sees its name in the history | test | test: remove a label and see its name | label.remove-from-task.r.event-names-label | proof.event-has-label-name | task:remove-writes-label-name | test | nebula:test-author-agent | none: one task | none |
