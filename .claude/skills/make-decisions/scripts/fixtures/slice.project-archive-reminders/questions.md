---
slice: slice.project-archive-reminders
kind: questions
made_by: make-decisions
date: 2026-10-18
---

# Questions for the person: slice.project-archive-reminders

1 question. It blocks 1 row. Until it is answered, waiting reminders stay cancelled, as today.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.task-reminder-after-archive | project.archive~task.s.reminder-due | cancel waiting reminders | cancel waiting reminders |

## q.task-reminder-after-archive

```question
id: q.task-reminder-after-archive
slice: slice.project-archive-reminders
cases: [project.archive~task.s.reminder-due]
ask: When a project is archived, should the reminders of its open tasks still go out?
options: [cancel waiting reminders; still send waiting reminders]
recommended: cancel waiting reminders
default_if_no_answer: cancel waiting reminders
reference: mk:pages/taskboard/archive-a-project.md:7 "Archiving a project cancels every reminder that has not been sent yet."
reference_option: cancel waiting reminders
door: one-way
door_tests:
- stored data: no, the same reminder state field is used
- people part way: yes, people with a reminder due would get a different result than the book says today
- deletes data: no, nothing is removed
- sends to real people: yes, the other option sends emails that today never go
- money: no, nothing is charged
- law or privacy: no, the email goes to the assignee who set it up
- permissions: no, the same people may archive
blocks: [project.archive~task.s.reminder-due]
who: product owner
batch: 1
status: open
answer: none
```

### 1. Restate the case
A user archives a project. Its open tasks keep waiting for a reminder. Do the reminders go?

### 2. Who is hurt, and how many
Each assignee with a task waiting for a reminder. In the sample, 3 tasks.

### 3. What the reference product does
"Archiving a project cancels every reminder that has not been sent yet."

### 4. What our code does today
project.archive.r.stop-reminders cancels them.

### 5. Options
Cancel waiting reminders (the reference, today). Still send waiting reminders.

### 6. Cost to people part way through
Cancel: assignees of open tasks get no reminder. Send: they get one for a project that is over.

### 7. Data shape and undo
No new field. But a sent email cannot be taken back, so sending is one-way.

### 8. Law and privacy
n/a: a task reminder to the assignee is not marketing email.

### 9. Pick and why
Cancel. It is the reference's way and today's rule. Pre-mortem: a user archives by mistake and misses a reminder; unarchive does not bring it back.

### 10. Proof that it works
Given task T1 in project P1 waits for a reminder
When a user archives P1
Then T1's reminder state is cancelled and no email goes
