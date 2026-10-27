---
id: dec.2026-01-21.reminders-after-archive
kind: decision
title: People with a reminder already due get no reminder after the archive
status: agreed
---

# People with a reminder already due get no reminder after the archive

## 2. Choice

```decision
id: dec.2026-01-21.reminders-after-archive
question: A member set a reminder before the project was archived. Do they still get it?
options: [yes, old-for-started; no, new-for-all]
chosen: no, new-for-all
reason: members said a reminder for an archived project is noise
door: one-way
decided_by: product owner
date: 2026-01-21
answers: [q.task-reminder-after-archive]
changes: [project.archive.r.stop-reminders]
may_change_if: members ask for it
```
