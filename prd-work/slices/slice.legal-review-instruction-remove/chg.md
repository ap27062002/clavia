---
id: chg.2026-12-04.legal-review-instruction-remove
kind: change
title: A table's chat removes one of its instructions, and the book's own rows for it are kept
slice: slice.legal-review-instruction-remove
status: open
---

# A table's chat removes one of its instructions, and the book's own rows for it are kept

## 1. Why
Atlas LB-1868 (parent LB-1985) builds the remove of one of a table's instructions from its chat, on the
merged LB-1986/LB-1988/LB-1989 foundation. Harshal Kotti decided on 2 Dec 2026 that the Review Tables UI is
built now in six tickets, matching the prototype completely, with the backend HARD CODED in the app, and that
where the book says nothing about, or differs from, a control the prototype shows, the book changes to fit the
prototype (decided_by Harshal Kotti, source Atlas LB-1868). Here the book already names the action, both its
rules and both their reply lines, and the app has none of it, so this is a code error: the rows keep their text
and the code follows them (d.01 to d.05, d.07). The one book gap is the sample store standing in for the backend,
which is a fact of the build and has no book row (d.06). The remove is made at once, with no confirm card and no
Undo, so the chat column's own card and Undo drawing are only read (t.07). No stored field, automation, object or
agent changes: there is no backend work in this ticket (the ticket's decision).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-instruction.remove | changed | part-10-review-tables/legal-review-instruction/remove.md | target text kept; the code must follow it: one instruction is removed from a table's chat by its number or its words, at once, with no card and no Undo, leaving every answer as it is and renumbering the rest; why: d.01, d.02, d.03, d.06 |
| legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | changed | part-10-review-tables/legal-review-instruction/remove.md | target text kept; the code must follow it: remove at once, leave every answer already in the table, have later readings no longer follow it, number the instructions after it again, and say legal-review-instruction.remove.t.removed; why: d.01, d.02, d.03, d.04, d.05 |
| legal-review-instruction.remove.r.an-instruction-it-cannot-find | changed | part-10-review-tables/legal-review-instruction/remove.md | target text kept; the code must follow it: a number or words naming no instruction remove nothing and say legal-review-instruction.remove.t.couldnt-find; why: d.04, d.07 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.legal-review-instruction-remove
why: a table's chat removes one of its instructions, and the book's own rows for it are kept
decisions: []
added: []
changed: [legal-review-instruction.remove, legal-review-instruction.remove.r.answers-already-in-the-table-dont-change, legal-review-instruction.remove.r.an-instruction-it-cannot-find]
removed: []
```

### part-10-review-tables/legal-review-instruction/remove.md, 2. Rules

#### legal-review-instruction.remove.r.answers-already-in-the-table-dont-change · Removed at once; answers already in the table stay
**When** the owner, an Edit person or a Legal Admin writes "remove instruction <N>" or names an instruction by its words ("stop following the date rule"), **the system shall** remove that instruction at once, with no confirm card, leave every answer already in the table as it is, have later readings no longer follow it, number the instructions after it again so the list always reads 1, 2, 3 (the old instruction 3 becomes instruction 2), and say legal-review-instruction.remove.t.removed.

#### legal-review-instruction.remove.r.an-instruction-it-cannot-find · An instruction the table does not have
**If** the number or the words name no instruction of the table, **then the system shall** remove nothing and say legal-review-instruction.remove.t.couldnt-find.
