---
id: kind.review-chat-change
kind: kinds
title: How a change by chat is done, at once with Undo or after a confirm card
of: nothing stored; the kind of a change a chat message asks for, worked out from what it changes
closed: yes
status: draft
---

# How a change by chat is done, at once with Undo or after a confirm card

## 1. What the list is
Every change a message in a table's chat asks for is one of these eight kinds, the request's table in B12, and the
kind says how it is done: at once with Undo, after the offer card, or after the confirm card (kind.review-table-card.confirm-card)
and then Undo where it can be undone. The kind is worked out from what the message changes and never stored. The list
is closed. G6 of the decisions log says the same:
pm:request-2026-11-30-review-tables.md "- G6 Confirm card before anything that changes answers or removes something (bulk edit, remove column/rows, assign, re-read). View changes at once with Undo."

Each row's "calls actions" cell names the flow pages that do that kind; several read `or`. Undo is a second call to
the same action (screen.review-toast.undo). No kind reaches outside the app; an assignment tells the assignee, which is
legal-review-row.tell-the-assignee, started by the assignment. Nothing is built, so every row is `planned`.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.review-chat-change.view-only | n/a: not stored; worked out from the change | Changes the asker's view only (sort, filter, show only, show all, hide, show): at once, with Undo | planned | legal-review-view.change-from-chat or legal-review-chat.answer-dates-and-order or legal-review-chat.answer-which-ones | n/a: a kind of change stores no id | no | n/a: a kind of change is not a trigger | pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Changes the asker's view only" · pm:request-2026-11-30-review-tables.md "At once, with **Undo**" |
| kind.review-chat-change.adds | n/a: not stored; worked out from the change | Adds (a column asked for by name, a suggestion clicked, the first request's columns): at once, with Undo, which removes it with its answers | planned | legal-review-column.add-from-chat or legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card | n/a: a kind of change stores no id | no | n/a: a kind of change is not a trigger | pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Adds" · pm:request-2026-11-30-review-tables.md "At once, with Undo, which removes it with its answers" |
| kind.review-chat-change.adds-from-a-typed-question | n/a: not stored; worked out from the change | Adds, from a typed question (a column the table lacks): the offer card first | planned | legal-review-column.offer-from-a-question | n/a: a kind of change stores no id | no | n/a: a kind of change is not a trigger | pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Adds, from a typed question" · pm:request-2026-11-30-review-tables.md "Offer card first (B6.11)" |
| kind.review-chat-change.changes-answers | n/a: not stored; worked out from the change | Changes answers (bulk edit, re-run, re-run after an instruction, changing a column's prompt or type): the confirm card first, then Undo where it can be undone (bulk edit) | planned | legal-review-answer.change-from-chat or legal-review-reading.rerun-from-chat or legal-review-reading.rerun-after-an-instruction or legal-review-column.change-from-chat | n/a: a kind of change stores no id | no | n/a: a kind of change is not a trigger | pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Changes answers" · pm:request-2026-11-30-review-tables.md "**Confirm card first**, then Undo where it can be undone (bulk edit)" |
| kind.review-chat-change.removes | n/a: not stored; worked out from the change | Removes (a column, rows): the confirm card first, then Undo | planned | legal-review-column.change-from-chat or legal-review-row.remove-from-chat | n/a: a kind of change stores no id | no | n/a: a kind of change is not a trigger | pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Removes" · pm:request-2026-11-30-review-tables.md "A column, rows" |
| kind.review-chat-change.gives-work-or-access | n/a: not stored; worked out from the change | Gives work or access (assign rows, and the Review it may give): the confirm card first, then Undo | planned | legal-review-row.assign-from-chat | n/a: a kind of change stores no id | no | n/a: a kind of change is not a trigger | pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Gives work or access" · pm:request-2026-11-30-review-tables.md "Assign rows (and the Review it may give)" |
| kind.review-chat-change.adds-documents-by-name | n/a: not stored; worked out from the change | Adds documents by name (Add the MSAs from the Repository): the confirm card first | planned | legal-review-row.add-from-chat | n/a: a kind of change stores no id | no | n/a: a kind of change is not a trigger | pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Adds documents by name" · pm:request-2026-11-30-review-tables.md "Add the MSAs from the Repository" |
| kind.review-chat-change.instructions | n/a: not stored; worked out from the change | Instructions (save, change, remove): at once; the re-run they cause asks first | planned | legal-review-instruction.save or legal-review-instruction.change or legal-review-instruction.remove | n/a: a kind of change stores no id | no | n/a: a kind of change is not a trigger | pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Instructions" · pm:request-2026-11-30-review-tables.md "At once; the re-run they cause asks first" |

Renaming a column or the table, and moving a column, are done at once with Undo (B6.6); B12 does not list them, so they
are read as view-like adds, not as changes to answers: legal-review-column.change-from-chat and legal-review-table.rename
hold them.

## 3. Open questions
None: the list is closed and known.
