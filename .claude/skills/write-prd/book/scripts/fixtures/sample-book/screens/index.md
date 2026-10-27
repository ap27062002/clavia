---
id: book.screens
kind: screens
title: Screens index
status: draft
---

# Screens index

Every screen control, with the one action it calls. Find the words you see in the app, then follow the action id.
A control that calls nothing says why. Behaviour is never written here; it is on the action page.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when you press it.** Each control's action has one answer page.

| control | words shown | answer page |
|---|---|---|
| screen.label-admin.delete | Delete | [answers/label-delete.md](../answers/label-delete.md) |
| screen.project-list.archive | Archive | [answers/project-archive.md](../answers/project-archive.md) |
| screen.project-list.new-project | New project | [answers/project-create.md](../answers/project-create.md) |
| screen.task-board.add-task | Add task | [answers/task-create.md](../answers/task-create.md) |
| screen.task-board.mark-done | Mark done | [answers/task-complete.md](../answers/task-complete.md) |

<!-- made by build.py: end -->

## Screens
| id | screen | where | source |
|---|---|---|---|
| screen.project-list | Project list | the first page after sign-in | app:web/ProjectList.tsx:2 "export function ProjectList" |
| screen.task-board | Task board | one project's page | app:web/TaskBoard.tsx:2 "export function TaskBoard" |
| screen.label-admin | Label settings | the settings menu | app:web/LabelAdmin.tsx:2 "export function LabelAdmin" |

## Controls
| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.project-list.new-project | New project | top of the list | project.create | actor.member | app:web/ProjectList.tsx:5 "New project" |
| screen.project-list.archive | Archive | each project's menu | project.archive | actor.member | app:web/ProjectList.tsx:8 "Archive this project?" |
| screen.task-board.add-task | Add task | top of the board | task.create | actor.member | app:web/TaskBoard.tsx:5 "Add task" |
| screen.task-board.mark-done | Mark done | each task card | task.complete | actor.member | app:web/TaskBoard.tsx:8 "Mark done" |
| screen.task-board.export | Export | bottom of the board | no action: the button is always off | actor.member | app:web/TaskBoard.tsx:11 "Button disabled" |
| screen.label-admin.delete | Delete | each label row | label.delete | actor.member | app:web/LabelAdmin.tsx:5 "Delete" |
