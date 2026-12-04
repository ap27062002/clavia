---
id: bugs.lb-1845-legal-review-column-rename-edge
slice: slice.legal-review-column-rename-edge
---

# Bugs found during slice.legal-review-column-rename-edge

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.rename-follows-no-rule | S1 | The column card's rename follows no rule: the store's `editColumn` assigns the name straight onto the column, so a name another column of the table has, or a name left empty (which the card replaces with one made from the prompt), is saved and the card says "Column saved"; nothing keeps the old name and the card never shows the name-taken words | fe:data/reviewTables.ts "Object.assign(c, patch)" | code | book is right: legal-review-column.rename.r.a-taken-or-empty-name | n/a | n/a |
| bug.mention-shows-a-column-id | S1 | Nothing renders a mention by its column's name: a mention is stored as `@<columnId>`, so a renamed column's prompt would read a column id instead of the new name the book says shows at once | fe:data/reviewTables.ts "c.question.replace(new RegExp" | code | book is right: legal-review-column.rename.r.renaming-renames-the-mention | n/a | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, and the book already names both rules
(`legal-review-column.rename.r.a-taken-or-empty-name`, `legal-review-column.rename.r.renaming-renames-the-mention`).
Grepped `app/src` for the other rename paths of a review table's column (`editColumn`, `addColumn`, `rename`): the
list's row menu renames the table through `renameReviewTable`, which keeps its name and refuses a blank one, and the
Add columns dialog adds a new column through `addColumn`; neither is a brother of this miss.
