---
id: feat.review-table-screen
kind: feature
title: The table screen
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer]
load: [q.feat-review-table-screen-load-and-cost]
cost: [q.feat-review-table-screen-load-and-cost]
---

# The table screen

## 1. Job
When I open a review table, I want to see every document as a row and every question as a column, beside the table's chat, and move through the cells, rows and each answer's card by mouse or keys, so I can read many answers at once and open the one I need.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-screen.scope.the-grid | in | the grid: each document is a row and each question is a column, and Clavia fills in every cell with the clause it took the answer from; the typical jobs are questions asked of many contracts at once: which supplier agreements renew before June, and what notice do we need to give; which NDAs let the other side assign; what is the liability cap in every MSA | the job of the whole part | pm:request-2026-11-30-review-tables.md "**Each document is a row. Each question is a column.**" · pm:request-2026-11-30-review-tables.md "which supplier agreements renew before June, and what notice do we need to give" · pm:request-2026-11-30-review-tables.md "which NDAs let the other side assign" |
| feat.review-table-screen.scope.opening | in | a table opens beside its chat (the chat on the left), or with the chat hidden from the list's Open; View opens it full width with no chat; from History its chat shows it again; an archived, deleted or no-access table shows its message instead | where a person opens a table decides what they see first | pm:request-2026-11-30-review-tables.md "A table opens **beside its chat**, the chat on the left and the table on the right" |
| feat.review-table-screen.scope.layout | in | the header, the toolbar, the grid and the progress line under it; the cell card over the grid; the Comments and History panel at the right in place of the card; the document view in the table's place; the divider between the chat and the table, its width kept for the person | one layout for every table | pm:request-2026-11-30-review-tables.md "The divider between the chat and the table can be dragged, or moved with ← and → when it has focus. The width is kept for the person." |
| feat.review-table-screen.scope.full-screen-and-close | in | Full screen folds the chat into its rail and leaves the navigation as it was; Exit full screen or Escape brings it back; × Close table hides the table, which stays on the list and in the chat | room for a wide table | pm:request-2026-11-30-review-tables.md "hides the table, and the chat takes the full width." |
| feat.review-table-screen.scope.keys | in | Escape closes the topmost thing first, in the request's order; menus move with ↑ and ↓ and pick with Enter; the grid moves with the arrows and opens with Enter or Space; dividers move with ← and → | the whole table works from the keyboard | pm:request-2026-11-30-review-tables.md "closes the topmost thing first, in this order:" |
| feat.review-table-screen.scope.several-tables-in-one-chat | in | one chat can hold several tables; a switcher above the table lists them by name and picking one shows it; Clavia acts on the table open beside the chat; a table a person is not on shows as A review table you don't have access to | a chat made several tables over time | pm:request-2026-11-30-review-tables.md "A **table switcher** above the table lists the chat's tables by name" |
| feat.review-table-screen.scope.header | in | the header, left to right, each control only for who may: Show chat, the name, Rename, the role note, the archived note with Restore, Save (Save as template), Share, Full screen, × Close table | the header says what the person may do here | pm:request-2026-11-30-review-tables.md "Left to right. Each control shows only to who may use it." |
| feat.review-table-screen.scope.toolbar | in | the toolbar in its order: Add files, Filter, N hidden columns, Add columns, Add template, Assign, the watched-folder, preview or re-run boxes when they apply, Wrap text, Review mode | the tools a person uses most, in a fixed order | pm:request-2026-11-30-review-tables.md "Settings kept **per person per table**: wrap, column widths" · pm:request-2026-11-30-review-tables.md "watched-folder, preview or re-run boxes when they apply" |
| feat.review-table-screen.scope.per-person-settings | in | wrap, column widths (the Name column's too), hidden columns, sort and filters are kept per person per table and change only that person's view | one person's view never changes another's | pm:request-2026-11-30-review-tables.md "They change only that person's view." |
| feat.review-table-screen.scope.name-column | in | the Name column: a tick box for who may, the file's icon, the document's name, No longer in the folder or the Unreadable line under it, the assignee's face and ⋯; clicking the name opens the document view; it resizes and stays in view on sideways scroll | the row's document is one click away | pm:request-2026-11-30-review-tables.md "**Clicking the name** (or the file icon) opens the document view at that row" |
| feat.review-table-screen.scope.row-menu | in | the row ⋯, each item only for who may: Open document, Assign, Re-run row, Remove from table | the acts on one document | pm:request-2026-11-30-review-tables.md "**Open document** — the document view at that row" |
| feat.review-table-screen.scope.selection | in | the header tick selects only the rows in view and clears them when all are ticked; Shift-click ticks a range; rows hidden by a filter are unticked; a Review person ticks only their own rows and View cannot tick | acts on many rows at once | pm:request-2026-11-30-review-tables.md "selects **only the rows in view** (after filters)" |
| feat.review-table-screen.scope.selection-bar | in | while rows are ticked: N selected, Open (one row), Assign, Re-run, Export, Remove from table, × Clear selection, each for who may | the ticked rows' acts in one place | pm:request-2026-11-30-review-tables.md "Shown while rows are ticked:" |
| feat.review-table-screen.scope.empty-and-large | in | a table with no rows says so, with Add files for who may; a large table scrolls smoothly and draws only the rows in view | a table may hold 10,000 documents | pm:request-2026-11-30-review-tables.md "Large tables scroll smoothly; only the rows in view are drawn." |
| feat.review-table-screen.scope.cells | in | what a cell shows in each of its states (being read, preview outside the first 5, the review states, empty, unreadable, comments, two possible answers, a pick list tag, a waiting re-run); a click opens the card, keys move and open, a double-click edits in place for who may | a cell says its state at a glance | pm:request-2026-11-30-review-tables.md "An edited answer looks like any other answer; the edit shows only in History (20.3)." |
| feat.review-table-screen.scope.cell-card | in | the cell card over the grid: its header tools for who may (Verify, Flag, History, Re-run, Close), the answer and its outcome line, the reasoning with citation numbers, the recent comment and a comment box; read only for View and for Review on other rows, except the comment box | everything about one answer in one place | pm:request-2026-11-30-review-tables.md "Nothing on it can be acted on except the comment box" |
| feat.review-table-screen.scope.nav-folds-only-by-hand | in | opening a table never folds the navigation; it folds only when the person folds it | the navigation is the person's own | pm:request-2026-11-30-review-tables.md "The navigation folds only when the person folds it. Opening a table never folds it." |
| feat.review-table-screen.scope.zoom-and-page-picker | out | zoom and a page picker in the document view | the request's own no: the document scrolls, each page numbered at its foot (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "No zoom and no page picker" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-screen.step.open-from-the-card | open a table from its card in the chat | screen.bot-turn.artifact-card | legal-review-chat.open-a-table |
| feat.review-table-screen.step.switch-table | pick another of the chat's tables in the switcher | screen.review-table.switcher-item | legal-review-chat.open-a-table |
| feat.review-table-screen.step.resize-the-chat | drag the divider between the chat and the table | screen.review-table.divider | canvas.set-width |
| feat.review-table-screen.step.full-screen | give the table the room with Full screen | screen.review-table.full-screen | n/a: a screen move that writes nothing |
| feat.review-table-screen.step.open-a-card | click a cell to open its card | screen.review-table.cell | n/a: it opens the card, a read |
| feat.review-table-screen.step.edit-in-place | double-click a cell and save a new answer | screen.review-table.cell-edit-in-place | legal-review-answer.edit |
| feat.review-table-screen.step.tick-rows | tick rows for the selection bar | screen.review-table.name-tick | n/a: screen state |
| feat.review-table-screen.step.close | close the table with × Close table | screen.review-table.close | n/a: a screen move that writes nothing |

## 4. Work with no screen
None: every change on the screen is started from a control; live changes by others are the actions that made them.

## 5. Targets
| target | why it matters here |
|---|---|
| target.review-table-documents-limit | the grid draws a table of up to that many rows |
| target.review-table-columns-limit | the grid holds up to that many columns |

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-screen-load-and-cost
blocks: [feat.review-table-screen]
ask: How many people have a review table open at once, how many opens a day, how large is a usual table, and what may one open cost? An open reads the table, its rows, columns and answers in view and the person's own view settings, and calls no model; a table may hold 10,000 documents and 100 columns. The request gives no number.
options: [30 people at once, 1000 opens a day, a usual table of 200 documents and 15 columns shown in under 3 seconds, an open under 0.1 cent; 100 people at once, 5000 opens a day, a usual table of 2000 documents and 30 columns shown in under 3 seconds, an open under 0.5 cent]
recommended: 30 people at once, 1000 opens a day, a usual table of 200 documents and 15 columns shown in under 3 seconds, an open under 0.1 cent
default_if_no_answer: 30 people at once, 1000 opens a day, a usual table of 200 documents and 15 columns shown in under 3 seconds, an open under 0.1 cent
door: two-way
level: main
who: [engineering]
status: open
```
