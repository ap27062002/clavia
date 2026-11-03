---
slice: slice.task-reopen
bug: bug.reopen-missing
finder: similar-finder-c
angle: by code
kind_of_miss: a final state the book gives no way out of
---

# Places where the same miss can hide

| place | why it may be the same miss |
|---|---|
| task.s.reminder-due | server/tasks.py sets reminder_at to None when a task is done, and no code sets it back |
