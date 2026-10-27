---
id: questions.project-archive-reminders
kind: questions
slice: slice.project-archive-reminders
status: draft
---

# Questions: slice.project-archive-reminders

```question
id: q.task-reminder-after-archive
blocks: [project.archive~task.s.reminder-due]
ask: A member set a reminder before the project was archived. Do they still get it?
options: [yes, old-for-started; no, new-for-all]
default_if_no_answer: no, new-for-all
door: one-way
who: product owner
status: answered
answer: no, new-for-all
```

```question
id: q.project-archive-delete-old-reminders
blocks: [project.archive~reminder.s.queued]
ask: Archived projects already hold 1,240 queued reminders. Delete them, or keep them unsent?
options: [delete them; keep them unsent]
default_if_no_answer: keep them unsent
door: one-way
who: product owner
status: open
answer: none
```
