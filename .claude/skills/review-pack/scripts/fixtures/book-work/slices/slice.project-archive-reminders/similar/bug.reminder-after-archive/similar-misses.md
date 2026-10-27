---
slice: slice.project-archive-reminders
bug: bug.reminder-after-archive
kind_of_miss: a job acts on items it picked before a change
finders: [similar-finder-a, similar-finder-b, similar-finder-c]
judge: similar-judge-1
---

# Similar misses for bug.reminder-after-archive

<!-- Made by bugs.py merge from the finder files. The judge fills result and evidence.
     result: confirmed, or rejected: <why>. status: open, fixed, question or rejected.
     becomes (confirmed): chg.<id> or q.<id>; gap: <gap id> or gap: none: <why>; proof.<id> or todo.<n>. -->

| id | place | found by | why | result | evidence | becomes | status |
|---|---|---|---|---|---|---|---|
| sm.01 | project.archive | similar-finder-a | an archive changes nothing for work a job already holds | rejected: it is the place of the bug itself | bugs.md bug.reminder-after-archive | n/a | rejected |
| sm.02 | task.remind.r.send-once | similar-finder-c | a second run may pick a reminder the first run holds | rejected: the book already says send once | part-1-work/task/remind.md task.remind.r.send-once | n/a | rejected |
| sm.03 | task.remind.r.skip-done | similar-finder-b | a done task may already sit in the job's batch | confirmed | part-1-work/task/remind.md task.remind.r.skip-done says nothing on a picked batch | chg.2026-01-19.archive-reminders-book; gap: none: fixed by the job change in this slice; todo.1 | fixed |
