---
id: task
kind: thing
title: Task
part: part-1-work
features: [feat.tasks, feat.labels]
stored_as: tasks
parent: none
held_by: []
runs: yes
status: draft
old_ids: []
---

# Task

## 1. What it is
One piece of work inside one project, given to one person. A task with a due date gets one reminder email when that date comes.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| task.f.title | title | `title` | text | yes | no | n/a: not an id | what the work is | app:server/tasks.py "title" |
| task.f.project | project | `project_id` | id | yes | no | task.l.project | the project the task is in | app:server/tasks.py "project_id" |
| task.f.assignee-email | assignee email | `assignee_email` | text | yes | yes | n/a: not an id | where the reminder goes | app:server/tasks.py "assignee_email" |
| task.f.due-at | due at | `due_at` | date | no | no | n/a: not an id | when the reminder is sent | app:server/tasks.py "due_at" |
| task.f.done | done | `done` | bool | yes | no | n/a: not an id | the work is finished | app:server/tasks.py "done" |
| task.f.labels | tags | `tags` | json | no | no | task.l.labels | the labels on the task, as a list of label ids | app:server/tasks.py "label_id" |
| task.f.reminder-state | reminder state | `reminder_state` | choice | yes | no | n/a: not an id | none, due, sent or cancelled | app:server/tasks.py "reminder_state" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| task.s.open | Open | the work is not finished | `done = false` | task.create | task.complete | no | app:server/tasks.py "False" |
| task.s.done | Done | the work is finished | `done = true` | task.complete | n/a: a done task is never opened again | yes | app:server/tasks.py "True" |

## 4. Part-way states
The person who owns a task waits for one reminder email. That wait is the only part-way state in this app.

| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| task.s.reminder-due | Waiting for a reminder | `reminder_state = due` | task.create, when the task has a due date | task.remind (sent), task.complete (cancelled), project.archive (cancelled) | app:server/tasks.py "due" |

## 5. Part-way things that reach it
None: the task's own actions name its reminder in their part-way rows. A project reaches it through its reach row.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| task.l.project | project | `project_id` | one | foreign key | project.f.status | n/a: projects are never deleted | keep project.archive.r.tasks-stay | n/a: projects are never merged | n/a: tasks are never copied | app:server/tasks.py "db.get(" |
| task.l.labels | label | `tags[].label_id` | many | nothing | id only | clear label.delete.r.untag | n/a: labels have no archive | n/a: labels are never merged | n/a: tasks are never copied | app:server/tasks.py "label_id" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Mark a task done](../../answers/task-complete.md), [Add a task](../../answers/task-create.md), [Send a task reminder](../../answers/task-remind.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| label.l.scope-task | [label](../../part-2-labels/label/00-about.md) | id only | n/a: tasks are never deleted | n/a: tasks have no archive | n/a: tasks are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| label.delete (Delete a label) | task.l.labels | clear | Deleting a label takes it off every task | label.delete.r.untag | [open](../../answers/label-delete.md) |
| project.archive (Archive a project) | task.l.project | keep | Open tasks stay in an archived project | project.archive.r.tasks-stay | [open](../../answers/project-archive.md) |
| label.delete (Delete a label) | task.l.labels | clear | every task that held the label loses it | label.delete.r.untag | [open](../../answers/label-delete.md) |
| project.archive (Archive a project) | task.l.project | keep | each task keeps its project; the board shows the project as archived | project.archive.r.tasks-stay | [open](../../answers/project-archive.md) |
| project.archive (Archive a project) | task.s.reminder-due | clear | the reminder is cancelled; no email goes | project.archive.r.stop-reminders | [open](../../answers/project-archive.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| Reminder job (timer) (`actor.reminder-timer`) | task.remind | [open](../../answers/task-remind.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| task.c.can-remind | can get a reminder | the task is not done, its reminder is due, its due time has come, and its project is active | app:server/reminders.py "if task.done or project.status" |

## 9. Always-true rules

#### task.r.reminder-to-assignee · A reminder goes to the assignee only
**The system shall** send a task's reminder only to the address in task.f.assignee-email, and to no other member of its project.

```rule
id: task.r.reminder-to-assignee
ears: ubiquitous
uses: [task.f.assignee-email]
cases: [outside]
states: []
status: decided
decision: dec.2026-01-15.reminder-to-assignee
questions: []
examples: [task.x.reminder-to-assignee]
proofs: []
sources:
  - app:server/reminders.py "assignee_email"
```

```example
id: task.x.reminder-to-assignee
rules: [task.r.reminder-to-assignee]
case: outside
states: [task.s.reminder-due]
given:
  - task T1 is assigned to Ana, in project P1 with the members Ana and Ben
  - T1 was due at 09:00 and is not done
when: the reminder job runs at 09:03
then:
  - Ana gets one email
  - Ben gets no email
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | task.create | app:web/TaskBoard.tsx "Add task" |
| update | n/a: editing a task is not written yet; see the Not written list on the features page | app:server/tasks.py "Tasks live in one project." |
| delete | n/a: tasks are finished, never deleted | app:server/tasks.py "Tasks live in one project." |
| archive | n/a: tasks have no archive; archiving their project covers them | app:server/tasks.py "Tasks live in one project." |
| restore | n/a: nothing to restore | app:server/tasks.py "Tasks live in one project." |
| move | n/a: a task cannot move to another project | app:server/tasks.py "Tasks live in one project." |
| copy | n/a: tasks are never copied | app:server/tasks.py "Tasks live in one project." |
| merge | n/a: tasks are never merged | app:server/tasks.py "Tasks live in one project." |
| complete | task.complete | app:web/TaskBoard.tsx "Mark done" |
| remind | task.remind | app:server/reminders.py "Sends one reminder email per due task." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| task.history.events | task.create, task.complete, task.remind | one task history row, of a type from kind.task-event | task.f.title | yes: the row keeps the title it copied | 365 days | app:server/store.py "HISTORY_KEEP_DAYS = 365" · app:server/store.py "copies only the fields named in copy=" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| task.keep.with-project | Tasks are kept as long as their project, which is never deleted. History rows go after a year. | n/a: no duty names tasks yet; see duty.erase-on-request | app:server/store.py "HISTORY_KEEP_DAYS = 365" |

## 13. Conflicts
None: the sources agree.

## 14. Open questions
None: open questions about tasks sit on the action pages.
