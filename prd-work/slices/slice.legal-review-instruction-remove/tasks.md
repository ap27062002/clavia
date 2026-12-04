---
id: tasks.legal-review-instruction-remove
kind: tasks
slice: slice.legal-review-instruction-remove
change: chg.2026-12-04.legal-review-instruction-remove
planned_by: build-loop
status: draft
---

# Tasks: slice.legal-review-instruction-remove

This is a build-only slice on the frontend: the change touches one action page of the book but adds no grid row
of its own, so `cases.md` holds no action row, and `plan-tasks`' `start.py` refuses for want of an agreed proof
row (`prd/data/proofs.json` has no row for either of the two rules). The plan below is the same shape the merged
build-only slices `slice.lb-1986-review-tables-list-foundation` and `slice.lb-1989-review-table-chat-panel` use,
one row per piece of the change. Everything it builds reads and writes `app/src/data/reviewTables.ts` over
`app/src/data/reviewTablesSample.ts`; there is no backend.

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | `app/src/data/reviewTables.ts` gains `removeInstruction(tableId, words, personId)`: it matches an instruction by its number ("remove instruction 2") or by its words ("stop following the date rule"), checks who may (`mayChangeColumns`: owner, Edit or Legal Admin), splices that instruction out of the one store and numbers the rest again, leaving every answer as it is and every other table alone, and returns the book's own reply words (the Removed line with the removed rule's words, or the couldn't-find line); `setInstruction`'s one-text-per-table shape stays untouched | UI | legal-review-instruction.remove, legal-review-instruction.remove.r.answers-already-in-the-table-dont-change, legal-review-instruction.remove.r.an-instruction-it-cannot-find | proof.review-table-instruction-remove-takes-one-off (to be written by write-proofs for feat.review-table-chat-changes) | this PR |
| task.2 | `app/src/data/reviewTablesSample.ts` gains the two replies in `SAMPLE_CHAT_ANSWERS` and an instruction seed, so a table starts with three numbered instructions and the Removed reply carries the removed instruction's own words; `chatAnswerIdFor` gains the remove branch ahead of the fallback, and `answerInChat` routes a remove message through `removeInstruction` so the table's chat shows the reply | UI | legal-review-instruction.remove.t.removed, legal-review-instruction.remove.t.couldnt-find, legal-review-instruction.f.number | proof.review-table-chat-removes-an-instruction (to be written by write-proofs for feat.review-table-chat-changes) | this PR |
| task.3 | `app/src/data/reviewTables.test.ts`: the store's own tests — a remove by number and by words, the instructions after it renumbered, no answer changed, an unknown number or words removing nothing, and a Review person refused; the sibling tests on the same file (`app/src/data/reviewTables.lb1988.test.ts`, `app/src/clavia/reviewTables/ReviewTableChat.dom.test.ts`) keep passing, since the chat column already draws no card and no Undo for a reply that carries neither (t.07) | UI | legal-review-instruction.remove.k.who-may, legal-review-instruction.remove.k.bad-input | proof.review-table-instruction-remove-takes-one-off (to be written by write-proofs for feat.review-table-chat-changes) | this PR |

## Not run
None: this slice builds no backend item, so no task waits on UnifyApps Headless, a tenant, or a test Studio case.
The chat column itself (its ask box and Send) is LB-1989's, the numbered list reply is LB-1864's, saving an
instruction is LB-1870's and changing one is LB-1866's, so no task here builds any of them.
