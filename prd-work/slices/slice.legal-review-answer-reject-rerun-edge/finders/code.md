---
finder: code
slice: slice.legal-review-answer-reject-rerun-edge
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `rejectRerun` clears `a.waiting` before it writes History, so the line's `<new>` value is gone by the time the store could build it | the book's line names both values, so the store must read the waiting reading's value before it empties the field | fe:data/reviewTables.ts "a.waiting = undefined" |
| code.2 | `touch` takes a finished sentence, not the answer or the reading | the line must be built at the call site from the answer's value and the waiting reading's value, and `touch` must stay as it is for every other caller | fe:data/reviewTables.ts "function touch(tableId: string, what: string): void" |
| code.3 | The card draws the last three History lines as the acting person's name plus `h.what`, so the store's words are exactly what a person reads | a line built as `kept 1 Mar 2027 over the re-run 1 Apr 2027` must read as the book's screen text with no wording added by the card | fe:clavia/reviewTables/ReviewTableScreen.tsx "history.slice(-3).map((h) => (" |
