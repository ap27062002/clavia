---
finder: code
slice: slice.legal-review-column-rename-edge
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The name comparison must live in the store's `editColumn`, which today looks only for the column being renamed and never at the table's other columns | the card and the chat both reach the store, so a check only in the card would let a rename from the chat save a taken name | fe:data/reviewTables.ts "const c = store.columns.find((x) => x.tableId === tableId && x.id === columnId)" |
| code.2 | A mention is stored as `@<columnId>` and nothing renders it by its column's name, so a renamed column's prompt shows a column id instead of the new name | the mention keeps the column id, so the fix must render the mention from the column, not store its words | fe:data/reviewTables.ts "c.question.replace(new RegExp" |
| code.3 | The card replaces a cleared name with one made from the prompt, so an empty name is never kept | the empty-name rule needs the card to stop making a name up and the store to keep the old one | fe:clavia/reviewTables/ReviewTableScreen.tsx "name.trim() \|\| question.trim().slice(0, 40)" |
| code.4 | The card closes on every save and says "Column saved", so a refused rename must keep the card open and show the name-taken words instead | the refusal has no way back to the card today | fe:clavia/reviewTables/ReviewTableScreen.tsx "onSaved('Column saved. Clavia is reading it again.')" |
| code.5 | Every Review Tables screen reads the one sample store, which is module state, so the rename must go through it so the header and every prompt agree | a screen keeping its own column name would show a header the table does not have | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
