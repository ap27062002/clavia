---
id: book.screens
kind: screens
title: Screens index
status: draft
---
<!-- TEMPLATE for screens/index.md. Every screen control and the action it calls.
     The action cell is one action id, or "no action: <reason>" (check K14). Behaviour is never written here.
     A control that calls one of 2 actions, by state or by row kind, says "<a> or <b>" (task.pause or task.resume).
     A control that runs 2 actions one after the other says "<a>, <b>".
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Screens index

Every screen control, with the one action it calls. Find the words you see in the app, then follow the action id.

## Screens
<!-- EXAMPLE ROW below. -->
| id | screen | where | source |
|---|---|---|---|
| screen.task-board | Task board | one project's page | app:web/TaskBoard.tsx:2 "export function TaskBoard" |

## Controls
<!-- EXAMPLE ROWS below. -->
| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.task-board.add-task | Add task | top of the board | task.create | actor.member | app:web/TaskBoard.tsx:5 "Add task" |
| screen.task-board.export | Export | bottom of the board | no action: the button is always off | actor.member | app:web/TaskBoard.tsx:11 "Button disabled" |
