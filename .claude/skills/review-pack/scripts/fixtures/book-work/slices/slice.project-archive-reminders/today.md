---
id: today.project-archive-reminders
kind: today
slice: slice.project-archive-reminders
status: draft
slice_kind: bug
---

# Today: slice.project-archive-reminders

## 1. What the code does now
Archiving a project does not stop the reminder job. A reminder already picked by the job still goes out.
Source: app:server/reminders.py:22 "for task in due_tasks(batch)".
