---
finder: book
slice: slice.legal-review-instruction-remove
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The who-may of a remove is another action's rule: this action's own page names `legal-review-instruction.save.r.owner-edit-and-legal-admin-only`, which reaches `legal-review-table.c.may-change-columns` | a remove that checked nothing, or checked the wrong role, would let a Review or View person take an instruction off the table | legal-review-instruction.remove.k.who-may |
| book.2 | The remove renumbers the instructions after the one it takes off, so the list always reads 1, 2, 3, and each instruction's own words are what the reply says back | a remove that left the numbers alone, or that could not name the rule it removed, would contradict the rule it is the build of | legal-review-instruction.remove.r.answers-already-in-the-table-dont-change |
| book.3 | The cannot-find reply's words point the person at the chat's numbered list (`legal-review-chat.list-instructions`), which another ticket builds | the reply must keep the book's own words; it must not promise a list this ticket does not build | legal-review-instruction.remove.r.an-instruction-it-cannot-find |
