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
     Each names a rule, an example, a question, or "n/a: <reason>" (check K72). The rule lives on the page
     of the thing it reads. Always: figures (every number or total it shows: which rows it counts, which it
     leaves out, its cap, and what it shows when a value or its default is missing), before-first-answer
     (what shows before the first read answers: the same layout, or a named placeholder), loads-in-pieces
     (the order the pieces come in, and what it shows before the last one). When loads-in-pieces is not
     n/a, also direct-link (what is open and loaded when a link opens one item), filter-cleared (what
     comes back when a filter is cleared), partly-loaded (what the loading sign does once some rows are
     drawn and more are still coming) and piece-fails (what each piece shows when its read fails or is
     refused). Always also speed (check K83): the targets one load of the screen must meet, as target ids
     split by ", " (calls, rows or bytes per load beat a clock), or n/a: <reason>. Each target is named under
     "5. Targets" of a feature page, so the proofs step writes its row.
     Always also (check K87) how-records-open: each record this screen names, and how a person opens it (a link and
     the screen it goes to), or "n/a: <reason>" when it cannot be opened. A name with no way to open it is a dead
     end, even when the name is right.
     The where cell is the one place that says where a thing sits. A control's says how a person reaches it: a loose
     button, the one actions menu, a row menu. A screen's says how it opens: in place, a side panel, its own page.
     A sub-list that opens on its own gets its own screen row. In a book with a reference product (check K89), the
     source quotes what the reference shows, or the where cell starts "ours: " when only our app has it, or it
     names an open question. Once that question is answered, write the place in the cell (check K90).
     Always also keyboard (check K92):
     the rule for the keyboard way to use its menus, popovers, grids and lists (open, move, pick, close,
     where focus goes back), or n/a: <reason>.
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
