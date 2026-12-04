---
id: hard-parts.slice.lb-1988-review-table-cells-and-columns
kind: hard-parts
slice: slice.lb-1988-review-table-cells-and-columns
change: chg.2026-12-03.lb-1988-review-table-cells-and-columns
status: draft
---

# Hard parts: slice.lb-1988-review-table-cells-and-columns

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 3 |
| code | the code of the touched actions, at the newest version | finders/code.md | 6 |
| reference | the reference product docs (none: Legal Brain copies no product; the prototype is the screens source) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.undo-keeps-what-it-put-back | A removed row or column keeps what Undo must put back: its answers, their review states, their comments and history, and a mention in another column's prompt turns plain and turns back | the book's Undo puts back the whole thing (legal-review-column.remove.r.undo-puts-the-column-back), so the store cannot splice it out and forget it | book.1, code.2 | fe:data/reviewTables.ts "const [gone] = store.rows.splice(at, 1)" | legal-review-column.remove~legal-review-answer.l.column; legal-review-row.remove~legal-review-answer.l.row; proof: a removed column's answers and a removed row's answers come back on Undo | kept |
| hp.verify-and-flag-cross | Verify clears a flag and Flag on a verified answer removes the verification, so the two writes are not independent booleans | the book crosses the two rules (legal-review-answer.verify.r.verify-clears-a-flag, legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state) and today each write sets its own boolean alone | book.2, code.3 | fe:data/reviewTables.ts "a.flagged = flagged" | proof: verifying a flagged answer puts the flag down, and flagging a verified answer puts the verification down | kept |
| hp.a-saved-edit-is-verified | A saved edit makes the answer Verified by the person and removes any flag, and the pencil and the double-click both reach it | legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces says the saved answer is Verified; today the store only replaces the value | book.3, code.4 | fe:data/reviewTables.ts "a.value = value" | proof: an edit of a Not yet verified answer leaves it Verified, with any flag gone, and an unchanged edit changes nothing | kept |
| hp.a-rerun-waits-for-accept | A re-run whose reading differs is held until a person accepts or rejects it; only Accept makes it the answer | today a re-run records a reading already done and returns no differing reading, so nothing on screen can offer Accept or Reject | code.5 | fe:data/reviewTables.ts "return { ...reading }" | proof: a re-run that differs offers Accept and Reject, where Accept makes it the answer and Reject keeps the answer with its verification | kept |
| hp.one-store-for-both-screens | One sample store serves the list screen and the table screen, and every read and write goes through it | the store is module state read by `useSyncExternalStore`; a screen holding its own array of rows or columns would show stale data | code.1 | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" | out of slice: slice.lb-1986-review-tables-list-foundation | kept |
| hp.no-placeholder-left | The list screen's Open, Edit with Chat and Delete toasts a placeholder naming this ticket; the table screen replaces the Open one and the table's own entry points | a placeholder left in place after the screen exists is a broken control | code.6 | fe:clavia/reviewTables/ReviewTablesListScreen.tsx "opens with LB-1988." | proof: the list's Open opens the table screen, and no control on the table toasts a placeholder | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.undo-keeps-what-it-put-back: the sample store must keep what it removes for the session, so Undo can put it back |
| Scale and read limits | does not apply: the sample holds a handful of rows and columns per table and every read is one pass over arrays in memory |
| Abuse | does not apply: nothing here is reachable by a caller who skips the screen, and the who-may checks read the book's own conditions (`mayUseRowItem`, `mayChangeDocuments`) |
| Who may do it | hp.no-placeholder-left: each control on the card, the column menu and the selection bar shows only to who may, and a wrong reading shows an act to someone who may not |
| How it reaches people | does not apply: no message is sent, no timer runs beyond the Undo's 10 seconds, and no outside client reads anything |
| Links to other things | hp.undo-keeps-what-it-put-back: a removed column's answers are a cascade and a mention in another prompt is cleared, and Undo must turn both back |
| History that must survive a delete | hp.undo-keeps-what-it-put-back: the row's and column's answers keep their history through the remove, and Undo brings it back |
| People part way through | does not apply: a person is on a table, not inside a run, a queue or a wait; a reading is recorded as done in the sample |
| Different behaviour per kind | hp.a-rerun-waits-for-accept: a reading's outcome (same, differs, found nothing) decides whether the cell offers Accept and Reject, and a kind row names it |
| Two things at the same time | does not apply: the store is one in-memory copy in one browser tab, so two people cannot reach it at once |
| A trigger or timer that runs twice | does not apply: nothing here is triggered, and the only timer is the Undo's own 10 seconds |
| Old data and the move to the new rule | does not apply: there is no stored review table anywhere to move, so nothing old has to be cleaned or rewritten |