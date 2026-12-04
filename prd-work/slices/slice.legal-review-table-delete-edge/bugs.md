---
id: bugs.lb-1951-deleted-table-refuses-writes
slice: slice.legal-review-table-delete-edge
---

# Bugs found during slice.legal-review-table-delete-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-gone-table-takes-a-write | S1 | A write that reaches a review table the store no longer holds is written as if the table were there: `setAnswer` makes and pushes a new answer for any tableId, a reading is advanced by a write with no table check, and `deleteReviewTable` leaves the table's readings behind. The book's own rule says such a call writes nothing and the page closes with "This review table was deleted." | fe:data/reviewTables.ts "const found = store.answers.find" | code | book is right: legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | n/a | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, so the line already caught this itself
(`bugs.py` "a bug the line caught itself starts no hunt"). Grepped `app/src` for the other writes a page can
send at a table that has gone: the review-table store's other writes (`verifyAnswer`, `flagAnswer`,
`addComment`, `verifyColumn`, `acceptRerun`, `rejectRerun`, `rerunAnswer`, `removeRow`, `removeRows`,
`removeColumn`, `moveColumn`, `editColumn`, `addColumn`, `addRow`, `shareReviewTable`, `setInstruction`) all
find their own row or column first and return null when it is not there, so a gone table leaves them nothing
to write and they are not brothers. The chat's writes (`sayInChat`, `answerInChat`, `askInChat`,
`startChatReading`) already check the table. The list's own row ⋯ Delete and Open/Edit with Chat items name
LB-1988 and are that ticket's, not a brother of this miss.
