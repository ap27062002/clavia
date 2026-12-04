---
id: bugs.legal-review-instruction-remove
slice: slice.legal-review-instruction-remove
---

# Bugs found during slice.legal-review-instruction-remove

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.no-remove-exists | S1 | Nothing removes a table's instruction: the sample store keeps one instruction per table and `setInstruction` overwrites its text in place, the chat's message matching has no remove branch, and neither remove reply's words are in the sample, where the book names the action, both its rules and both their reply lines | fe:data/reviewTables.ts "const found = store.instructions.find((i) => i.tableId === tableId)" | code | book is right: legal-review-instruction.remove.r.answers-already-in-the-table-dont-change | n/a | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, and the book already names the remove, its
two rules and their replies. Grepped `app/src` for the other instruction actions of the same page and not built
(`legal-review-instruction.save`, `legal-review-instruction.change`, `legal-review-chat.list-instructions`):
each is another open sibling ticket's own work (LB-1870 save, LB-1866 change, LB-1864 list), named in this
ticket's own "out" list, and not a brother of this miss.
