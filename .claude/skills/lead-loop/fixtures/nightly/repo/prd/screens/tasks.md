---
id: book.screens
kind: screens
title: Screens index
status: draft
---

# Screens index

## Screens
| id | screen | where | source |
|---|---|---|---|
| screen.tasks | Tasks | the task list | fe:pages/tasks.tsx "export function TaskRow" |

## Controls
| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.tasks.delete | Delete | each task row | task.task-delete | actor.member | fe:pages/tasks.tsx "deleteTask(task.id)" |
| screen.tasks.label | Delete | a label | no action: the label only shows a tip | actor.member | fe:pages/tasks.tsx "Delete task" |
