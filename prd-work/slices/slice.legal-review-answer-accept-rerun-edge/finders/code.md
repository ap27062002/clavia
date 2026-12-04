---
finder: code
slice: slice.legal-review-answer-accept-rerun-edge
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | Accept throws away what it replaced: it sets the value, clears the verification, marks Needs review and empties `waiting`, and keeps no copy of any of them | the Undo must put back only that answer as it was — its value, review state, verified-by, edited-by-hand and the waiting reading the Accept cleared — so the store must hold the whole answer, not just its value | fe:data/reviewTables.ts "a.waiting = undefined" |
| code.2 | The store's one Undo token is shaped for a removal (rows, a column, their answers, comments and history), not for an answer | reusing it for an answer would carry row and column fields an answer has none of; the answer's own token is a second, small type beside it | fe:data/reviewTables.ts "export type RemovedThing = RemovedRows" |
| code.3 | The screen's Undo message takes exactly one token type and calls `undoRemove` on it | the card's Accept must hand its own token to the same message and the same 10-second timer, so `say` and `runUndo` must take either token, or the screen draws a second toast the book does not name | fe:clavia/reviewTables/ReviewTableScreen.tsx "await undoRemove(undo.removed)" |
| code.4 | Every History line is written by `touch`, which only takes a table id and words | the undid-rerun line names the old answer, so the words must carry it and `touch` must not be the only way an answer's own line is written | fe:data/reviewTables.ts "function touch(tableId: string, what: string): void {" |
