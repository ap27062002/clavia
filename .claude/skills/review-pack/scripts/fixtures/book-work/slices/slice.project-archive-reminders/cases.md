---
id: cases.project-archive-reminders
kind: cases
slice: slice.project-archive-reminders
status: draft
---

# Cases: slice.project-archive-reminders

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| project.archive~task.l.project | end-of-life | task.l.project | keep | keep | tasks keep their project id | none | two-way | see project.archive.r.keep-tasks |
| project.archive~reminder.l.task | ripple | reminder.l.task | keep | clear | an archived project must send nothing | none | two-way | see dec.2026-01-20.archive-checks-before-send; task.remind.r.send-once; task.remind.r.skip-done |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| project.archive~task.s.reminder-due | part-way | task.s.reminder-due | keep | new-for-all | members already waiting get no reminder | q.task-reminder-after-archive | one-way | see dec.2026-01-21.reminders-after-archive |
| project.archive~reminder.s.queued | part-way | reminder.s.queued | keep | clear | old queued rows would stay forever | q.project-archive-delete-old-reminders | one-way | app:server/reminders.py "queue.add(reminder)" |
