---
id: task
kind: thing
title: Task
part: part-1-work
stored_as: tasks
parent: project
held_by: []
runs: yes
status: draft
old_ids: []
---

# Task

## 1. What it is
One piece of work in a project, with an optional reminder.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| task.f.status | status | `status` | choice | yes | no | n/a: not an id | open or done | app:server/tasks.py:12 "task[\"status\"] = \"done\"" |
| task.f.reminder-at | reminder at | `reminder_at` | date | no | no | n/a: not an id | when the reminder goes | app:server/tasks.py:13 "cancel the reminder" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| task.s.open | Open | still to do | `status = open` | n/a: not in this sample | task.complete | no | app:server/tasks.py:12 "status" |
| task.s.done | Done | finished | `status = done` | task.complete | n/a: nothing reopens a task | yes | app:server/tasks.py:12 "status" |

## 4. Part-way states
| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| task.s.reminder-due | Reminder due | `reminder_at` set | a member sets a reminder | task.complete, task.remind | app:server/tasks.py:13 "cancel the reminder" |

## 5. Part-way things that reach it
None: the reminder is on the task itself.

## 6. Links it stores
None: the project link is not in this sample.

## 7. Points at me
Made by the script.

## 8. Conditions
None: no shared tests.

## 9. Always-true rules
None: every rule belongs to an action.

## 10. Actions
| verb | action | source |
|---|---|---|
| update | task.complete | app:web/TaskBoard.tsx:3 "Mark done" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| task.history.done | task.complete | one task_done log row | n/a: only the task id | no: only the id is kept | no limit | app:server/tasks.py:15 "the history row keeps only the id" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| task.keep.forever | kept until deleted | n/a: no duty | app:server/tasks.py:1 "TASKS = " |

## 13. Conflicts
None: none.

## 14. Open questions
None: none.
