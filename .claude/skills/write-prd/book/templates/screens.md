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
     A control the code took out keeps its row and its id, because an id is never used again. Its action cell says
     "no action: gone: <what took it out>", and its source quotes what shows it is gone. Never drop the row.
     Screen cases: what each screen works out for itself from what it reads, one row per screen and case.
     The kinds, when each is asked, and each question are the one table in write-prd's CASES.md (checks K72,
     K83, K87, K92, K104, K107). Each row names a rule, an example, a question, or "n/a: <reason>". The rule lives on the
     page of the thing it reads. A case no kind asks may get its own row, with a new kind name.
     The where cell is the one place that says where a thing sits. A control's says how a person reaches it: a loose
     button, the one actions menu, a row menu. A screen's says how it opens: in place, a side panel, its own page.
     A sub-list that opens on its own gets its own screen row. In a book with a reference product (check K89), the
     source quotes what the reference shows, or the where cell starts "ours: " when only our app has it, or it
     names an open question. Once that question is answered, write the place in the cell (check K90).
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Screens index

Every screen control, with the one action it calls. Find the words you see in the app, then follow the action id.

## Screens
<!-- EXAMPLE ROW below. -->
| id | screen | where | source |
|---|---|---|---|
| screen.task-board | Task board | one project's page | app:web/TaskBoard.tsx "export function TaskBoard" |

## Controls
<!-- EXAMPLE ROWS below. -->
| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.task-board.add-task | Add task | top of the board | task.create | actor.member | app:web/TaskBoard.tsx "Add task" |
| screen.task-board.export | Export | bottom of the board | no action: the button is always off | actor.member | app:web/TaskBoard.tsx "Button disabled" |

## Screen cases
<!-- EXAMPLE ROWS below. -->
| id | case | rule, example or reason |
|---|---|---|
| screen.task-board.k.figures | figures | task.r.open-count |
| screen.task-board.k.before-first-answer | before-first-answer | n/a: the board draws its columns at once, and adds cards when the read answers |
| screen.task-board.k.loads-in-pieces | loads-in-pieces | n/a: one read returns every task of the project |
| screen.task-board.k.speed | speed | target.board-one-read |
| screen.task-board.k.how-records-open | how-records-open | task.r.assignee-opens-profile |
| screen.task-board.k.keyboard | keyboard | n/a: the board has buttons only, no menu, popover, grid or list to move through |
| screen.task-board.k.where-items-show | where-items-show | task.r.cards-by-state |
| screen.task-board.k.dialogs | dialogs | n/a: the board opens no dialog; the Add task box sits at the top of the board |
