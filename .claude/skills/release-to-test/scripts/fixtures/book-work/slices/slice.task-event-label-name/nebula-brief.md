---
id: nebula-brief.task-event-label-name
kind: nebula-brief
slice: slice.task-event-label-name
status: draft
---

# UnifyApps Headless briefs: slice.task-event-label-name

## brief.1 · Remove label copies the label name

### What to take care of

| care | for this build | source |
|---|---|---|
| read-limit | Remove label takes at most 100 tasks per call; the name read adds no new limit | see label.remove-from-task.r.at-most-100 |
| paging | n/a: one label per call | n/a |
