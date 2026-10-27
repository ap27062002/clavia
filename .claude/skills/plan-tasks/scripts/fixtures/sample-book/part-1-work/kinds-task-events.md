---
id: kind.task-event
kind: kinds
title: Task history types
of: task_history.type
closed: yes
status: draft
---

# Task history types

## 1. What the list is
The closed list of history row types about a task. Each row in the `task_history` table names one type.
A history type calls no action. The actions that write a type name it in their `writes_history`.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.task-event.created | `created` | Created | built | n/a: a history row calls nothing | n/a: it names its task only | no | n/a: a history row is not a trigger | app:server/store.py:9 "HISTORY_TYPES" |
| kind.task-event.done | `done` | Done | built | n/a: a history row calls nothing | n/a: it names its task only | no | n/a: a history row is not a trigger | app:server/store.py:9 "HISTORY_TYPES" |
| kind.task-event.reminded | `reminded` | Reminder sent | built | n/a: a history row calls nothing | n/a: it names its task only | no | n/a: a history row is not a trigger | app:server/store.py:9 "HISTORY_TYPES" |

## 3. Open questions
None: the list is closed and known.
