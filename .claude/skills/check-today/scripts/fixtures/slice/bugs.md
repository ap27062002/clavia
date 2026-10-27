---
id: bugs.task-reopen
slice: slice.task-reopen
---

# Bugs found during slice.task-reopen

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.reopen-missing | S1 | a member cannot reopen a task marked done by mistake | request | book | write-prd action-page-writer: it wrote no undo for done because no screen button starts one | chg.2026-01-20.task-reopen-book | todo.1 |
| bug.reminder-after-done | S1 | the reminder still goes out for a task that is done | t.03 | code | book is right: task.complete.r.cancel-reminder | n/a | n/a |
