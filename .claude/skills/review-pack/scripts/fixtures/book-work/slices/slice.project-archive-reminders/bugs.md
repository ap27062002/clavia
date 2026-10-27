---
id: bugs.project-archive-reminders
slice: slice.project-archive-reminders
---

# Bugs found during slice.project-archive-reminders

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.reminder-after-archive | S1 | an archived project still sends a reminder the job picked before the archive | request | book | write-prd action-page-writer: it wrote no rule for reminders a running job already picked | chg.2026-01-19.archive-reminders-book | todo.1 |
| bug.remind-twice | S8 | a task in a live project got 2 emails | proof.remind-once-still | code | book is right: task.remind.r.send-once | n/a | n/a |
