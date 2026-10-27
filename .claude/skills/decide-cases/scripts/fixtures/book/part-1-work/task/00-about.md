---
id: task
kind: thing
title: Task
status: draft
---

# Task

## 1. What it is
A piece of work in a project.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| task.f.title | title | `title` | text | yes | no | n/a: not an id | the task title | app:server.py:9 "title=task.title" |
| task.f.assignee-email | assignee email | `assignee_email` | text | no | yes | n/a: not an id | where reminders go | app:server.py:9 "email=task.assignee_email" |
| task.f.done | done | `done` | bool | yes | no | n/a: not an id | finished or not | app:server.py:8 "task.done = True" |

## 4. Part-way states
| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| task.s.reminder-due | Waiting for a reminder | `reminder_state = due` | task.complete | task.complete | app:server.py:11 "people part way through walk" |

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| task.l.project | project | `project_id` | one | foreign key | id only | n/a: projects are never deleted | n/a: no archive | n/a: no merge | n/a: no copy | app:server.py:11 "project.steps = steps" |
| task.l.labels | label | `labels[]` | many | nothing | label.f.kind | clear label.delete.r.untag | n/a: no archive | n/a: no merge | n/a: no copy | app:server.py:5 "r.labels.remove(label_id)" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| task.history.events | task.complete | one done row | task.f.title, task.f.assignee-email | yes | 365 days | app:server.py:9 "history.write(\"done\"" |
