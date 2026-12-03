---
finder: code
slice: slice.lb-1988-review-table-cells-and-columns
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | One sample store serves the list screen and the table screen, and every write must go through it so the two screens never disagree | the store is module state read by `useSyncExternalStore`; a screen holding its own array of rows or columns would show stale data | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
| code.2 | `removeRow` and `removeColumn` splice the row or column and its answers out with nothing kept, so a 10 s Undo has nothing to put back | the ticket must keep what it removed in the store for the session, in the same module, without changing any stored shape | fe:data/reviewTables.ts "const [gone] = store.rows.splice(at, 1)" |
| code.3 | `verifyAnswer` and `flagAnswer` set one boolean each, where the book makes each write clear the other state | the card's Verify and Flag both call them, so the cross rule lives in the store, not only in the screen | fe:data/reviewTables.ts "a.flagged = flagged" |
| code.4 | `setAnswer` replaces the value and leaves the review state, where a saved edit must be Verified and drop its flag | the card's pencil and a cell's double-click both reach it | fe:data/reviewTables.ts "a.value = value" |
| code.5 | `rerunAnswer` records a reading that is already `done` and returns no differing reading, so nothing on screen can offer Accept or Reject | the ticket needs a re-run whose reading differs, held until a person accepts or rejects it | fe:data/reviewTables.ts "return { ...reading }" |
| code.6 | The list screen's Open, Edit with Chat and Delete toasts a placeholder naming this ticket; the table screen must replace the Open one and the table's own entry points | a placeholder left in place after the screen exists is a broken control | fe:clavia/reviewTables/ReviewTablesListScreen.tsx "opens with LB-1988." |
