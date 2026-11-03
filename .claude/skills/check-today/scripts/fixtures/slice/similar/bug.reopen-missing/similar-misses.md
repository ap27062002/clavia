---
slice: slice.task-reopen
bug: bug.reopen-missing
kind_of_miss: a final state the book gives no way out of
finders: [similar-finder-a, similar-finder-b, similar-finder-c]
judge: similar-judge-1
---

# Similar misses for bug.reopen-missing

<!-- Made by bugs.py merge from the finder files. The judge fills result and evidence.
     result: confirmed, or rejected: <why>. status: open, fixed, question or rejected.
     becomes (confirmed): chg.<id> or q.<id>; gap: <gap id> or gap: none: <why>; proof.<id> or todo.<n>. -->

| id | place | found by | why | result | evidence | becomes | status |
|---|---|---|---|---|---|---|---|
| sm.01 | project | similar-finder-a, similar-finder-b | a project has a done-like state with no way back / the project page names no undo for any final state | rejected: a project has no done state at all | part-1-work/project/00-about.md section 3 lists no states | todo | open |
| sm.02 | project.l.pinned-task | similar-finder-b | a pinned task that is done cannot be unpinned or reopened | confirmed | part-1-work/project/00-about.md project.l.pinned-task says nothing on reopen | todo | open |
| sm.03 | task.s.reminder-due | similar-finder-c | server/tasks.py sets reminder_at to None when a task is done, and no code sets it back | rejected: the reminder is cleared on purpose by a rule | task.complete.r.cancel-reminder | todo | open |
