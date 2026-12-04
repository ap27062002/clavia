---
finder: code
slice: slice.legal-review-column-preview
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `addColumn` is the one write every add goes through: the column card, the Add columns dialog, Create New Review Table, the chat's `applyChatChange` and `answerChatCard` | a preview flag added to its signature must default to off, or a chat column, a suggestion and the first request's columns are previewed too, which the book forbids | fe:data/reviewTables.ts "tableId, name, question, type" |
| code.2 | The column shape already carries `preview?: boolean` and nothing in the app sets or reads it | the tag is there, so the build must not add a second field for it; and no cell reads it today, so every cell outside the first 5 rows draws its ordinary state | fe:data/reviewTablesSample.ts "preview?: boolean" |
| code.3 | The Add columns dialog's "Preview on 5" and "Preview again" are one local boolean, and its `commit()` adds every checked draft with no preview flag | the preview path must add the same checked drafts the Add path adds (the dialog's own checks first) and then read the same 5, not add through a second write | fe:clavia/reviewTables/ReviewTableScreen.tsx "const [preview, setPreview] = useState(false)" |
| code.4 | `CellBody` draws a column's cell from `status`, `generating` and the answer, and knows nothing of the column being in preview | the "···" cell must be decided by the column's preview tag plus the row's place in the table's current order, so it has to be passed in rather than read from the answer | fe:clavia/reviewTables/ReviewTableScreen.tsx "status === 'not-run' ?" |
| code.5 | The screen's only document cap is `MAX_DOCUMENTS = 10_000`; there is no 5-row preview constant | the 5 must be one named constant beside it, and the first 5 must come from the rows in the order drawn, not from the store's array order, because the person's sort is what decides | fe:clavia/reviewTables/ReviewTableScreen.tsx "const MAX_DOCUMENTS = 10_000" |