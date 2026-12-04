---
finder: code
slice: slice.legal-review-answer-verify-edge
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `verifyAnswer` writes the review state from its own argument, so a refusal has to be added before that write and must leave the answer exactly as it was (Not yet verified, Needs review, both readings) | a refusal written after the write would leave a Verified answer behind, which is what the rule forbids | fe:data/reviewTables.ts "a.verified = verified" |
| code.2 | The answer has no field for two possible answers, so the off rule depends on a field that does not exist yet | the refusal and the off button both read a mark nothing writes today; the field must land with the seeded case | fe:data/reviewTablesSample.ts "export interface ReviewTableAnswer {" |
| code.3 | The undo a verify needs must put back one answer's state, flag/who set it, Needs review mark and empty who verified it and when, and touch no other answer of the row | `undoRemove` restores whole removed rows and columns; a verify isn't a removal, so it needs its own captured "just before" and its own second call | fe:data/reviewTables.ts "export async function undoRemove" |
| code.4 | The cell card's action row gates all four buttons on one condition (`status !== 'not-run' && mayReview`), so turning Verify off must not also hide Flag, History and Run again | splitting the condition wrongly hides the other three actions or leaves Verify on | fe:clavia/reviewTables/ReviewTableScreen.tsx "status !== 'not-run' && mayReview" |
| code.5 | The Verified message's Undo is drawn from the same 10-second `undo` state that removes use (`say(...)` + `runUndo`), so a verify undo has to be a second kind of undo, not a removal | `runUndo` calls `undoRemove(undo.removed)` only; a verify undo passed through it puts back nothing | fe:clavia/reviewTables/ReviewTableScreen.tsx "await undoRemove(undo.removed)" |
