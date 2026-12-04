---
finder: code
slice: slice.legal-review-answer-unverify
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The answer has no verified-on, so Undo has nothing to put back | the rule empties verified-on and Undo must restore "the person and the date it had before"; the sample answer carries verifiedBy only | fe:data/reviewTablesSample.ts "verifiedBy?: string" |
| code.2 | verifyAnswer returns the answer itself and keeps no copy of who verified it | the unverify path must hand Undo the person and the date, and the store's one write is verifyAnswer(tableId, answerId, verified) | fe:data/reviewTables.ts "return { ...a }" |
| code.3 | The card's message area is the one Undo toast (rv-toast) and the unverify path today only calls toast.success | "Verification removed" with Undo for 10 seconds must use the same one message area the row and column removals use | fe:clavia/reviewTables/ReviewTableScreen.tsx "await undoRemove(undo.removed)" |
| code.4 | The card's control already toggles, so the pressed state and the words live in one place | the book gives Verified its own control id and its own words, and the same control must not grow a second behaviour | fe:clavia/reviewTables/ReviewTableScreen.tsx "onClick={() => onVerify(!answer?.verified)}" |
