---
finder: book
slice: slice.lb-1988-review-table-cells-and-columns
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | A removed row or column keeps everything Undo must put back: its answers with their review states, comments and history, and a mention in another column's prompt becomes plain text and turns back on Undo | the book says Undo puts back the whole thing (legal-review-column.remove.r.undo-puts-the-column-back), so the store cannot simply splice it out; the ticket adds the keep | legal-review-column.remove.r.undo-puts-the-column-back |
| book.2 | Verify clears a flag and Flag on a verified answer removes the verification, so the two writes are not independent booleans | the book's two rules cross (legal-review-answer.verify.r.verify-clears-a-flag, legal-review-answer.flag.r.flagging-verified-answer-removes-verification-state); the current store writes each boolean alone | legal-review-answer.verify.r.verify-clears-a-flag |
| book.3 | A saved edit makes the answer Verified by the person and removes any flag, where the current store only replaces the value | legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces says the saved answer is Verified | legal-review-answer.edit.r.saving-changed-answer-new-answer-replaces |
