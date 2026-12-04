---
finder: code
slice: slice.legal-review-table-delete-edge
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The check must be on the table, not on the row or column: `setAnswer`'s missing-answer path is the one write that does not find its own row first, so it makes an answer for a tableId nothing holds | the store's other writes find their own row, column or answer and return null when it is not there; only the "make a new answer" path has nothing to find, so it is the one that writes onto a gone table | fe:data/reviewTables.ts "const found = store.answers.find" |
| code.2 | A second delete already writes nothing, so the change must not make it write or throw: `deleteReviewTable` returns false before any list is touched | the rule keeps a second delete as a no-writer; a check added in the wrong place (before the findIndex) would change what it returns | fe:data/reviewTables.ts "if (at < 0) return false" |
| code.3 | A reading is advanced by id, not by table, so its write has no table to check unless the reading's own tableId is looked up first | `advanceChatReading(readingId)` finds the reading and writes to it; a reading of a deleted table is left in the store, so the write lands with no table behind it | fe:data/reviewTables.ts "const r = store.readings.find((x) => x.id === readingId)" |
| code.4 | The page already draws the rule's words from a read, not from a write: the screen shows "This review table was deleted." when `getReviewTableScreen` answers null | the write has no channel of its own to close the page; the rule's message is the sentence the screen already has, so the write only has to write nothing and let the screen's read answer nothing | fe:clavia/reviewTables/ReviewTableScreen.tsx "This review table was deleted." |
| code.5 | One store serves every Review Tables screen through `useSyncExternalStore`, so a stale write shows on the list and the table at once | a guard that only the table screen applied would leave the list and the chat reading the stale write | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
