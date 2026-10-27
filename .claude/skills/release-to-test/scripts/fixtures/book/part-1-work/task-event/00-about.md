---
id: task-event
kind: thing
title: Task event
status: draft
---

# Task event

## 1. What it is
One history row for one thing that happened to a task. Rows are added, never edited.

## 2. Fields
| id | name | stored as | meaning | source |
|---|---|---|---|---|
| task-event.f.label | Label | `label_id` | the label the event is about | app:server/events.py:12 "label_id" |
| task-event.f.label-name | Label name | `label_name` | the label's name, copied when the row is written; display only | app:server/events.py:13 "label_name" |

## 6. Links it stores
| id | to | stored as |
|---|---|---|
| task-event.l.label | label | `label_id` |
