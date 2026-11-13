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
| screen.project-list | Project list | the first page after sign-in | app:web/ProjectList.tsx "export function ProjectList" |
| screen.task-board | Task board | one project's page | app:web/TaskBoard.tsx "export function TaskBoard" |
| screen.label-admin | Label settings | the settings menu | app:web/LabelAdmin.tsx "export function LabelAdmin" |

## Controls
| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.project-list.new-project | New project | top of the list | project.create | actor.member | app:web/ProjectList.tsx "New project" |
| screen.project-list.archive | Archive | each project's menu | project.archive | actor.member | app:web/ProjectList.tsx "Archive this project?" |
| screen.task-board.add-task | Add task | top of the board | task.create | actor.member | app:web/TaskBoard.tsx "Add task" |
| screen.task-board.mark-done | Mark done | each task card | task.complete | actor.member | app:web/TaskBoard.tsx "Mark done" |
| screen.task-board.export | Export | bottom of the board | no action: the button is always off | actor.member | app:web/TaskBoard.tsx "Button disabled" |
| screen.label-admin.delete | Delete | each label row | label.delete | actor.member | app:web/LabelAdmin.tsx "Delete" |

## Screen cases
| id | case | rule, example or reason |
|---|---|---|
| screen.project-list.k.figures | figures | n/a: the list shows names only, no number or total |
| screen.project-list.k.before-first-answer | before-first-answer | n/a: the list draws one layout, and fills its rows when the read answers |
| screen.project-list.k.loads-in-pieces | loads-in-pieces | n/a: one read returns every project |
| screen.project-list.k.how-records-open | how-records-open | n/a: each row shows the project itself, and names no other record |
| screen.project-list.k.speed | speed | n/a: one read of a team's projects, and a team holds a few dozen |
| screen.project-list.k.keyboard | keyboard | n/a: the list has links only, and the browser's Tab and Enter move through them |
| screen.project-list.k.where-items-show | where-items-show | n/a: the list shows one kind of item, projects, in one list |
| screen.project-list.k.dialogs | dialogs | project.archive.r.asks-first |
| screen.task-board.k.figures | figures | n/a: the board shows cards only, no count |
| screen.task-board.k.before-first-answer | before-first-answer | n/a: the board draws its columns at once, and adds cards when the read answers |
| screen.task-board.k.loads-in-pieces | loads-in-pieces | n/a: one read returns every task of the project |
| screen.task-board.k.how-records-open | how-records-open | n/a: a card shows the task itself, and names no other record |
| screen.task-board.k.speed | speed | n/a: one read returns every task of one project |
| screen.task-board.k.keyboard | keyboard | n/a: the board has buttons only, no menu, popover, grid or list to move through |
| screen.task-board.k.where-items-show | where-items-show | n/a: the board shows one kind of item, task cards, one column per state |
| screen.task-board.k.dialogs | dialogs | n/a: the board opens no dialog; the Add task box sits at the top of the board |
| screen.label-admin.k.figures | figures | n/a: the page shows label names only |
| screen.label-admin.k.before-first-answer | before-first-answer | n/a: the page has one layout |
| screen.label-admin.k.loads-in-pieces | loads-in-pieces | n/a: one read returns every label |
| screen.label-admin.k.how-records-open | how-records-open | n/a: each row shows the label itself, and names no other record |
| screen.label-admin.k.speed | speed | n/a: one read returns every label, and a project holds at most 50 |
| screen.label-admin.k.keyboard | keyboard | n/a: the page has buttons only, no menu, popover, grid or list to move through |
| screen.label-admin.k.where-items-show | where-items-show | n/a: the page shows one kind of item, labels, in one list |
| screen.label-admin.k.dialogs | dialogs | n/a: Delete deletes at once and opens no dialog |
