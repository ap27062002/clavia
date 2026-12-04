---
finder: code
slice: slice.legal-review-column-discard-preview
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The column card's × is a plain close (`onClick={onClose}`) and the card is used for both a new column and an edit of an existing one, preview or not | a build that makes × discard has to know the card's column is in preview, or × on an ordinary column's card would take the column out instead of just closing | fe:clavia/reviewTables/ReviewTableScreen.tsx "className=\"cf2-x\" aria-label=\"Close\" onClick={onClose}" |
| code.2 | `columnItems` always pushes "Delete column" and always calls `doRemoveColumn`, whatever the column is | the menu has to branch on `column.preview`: a preview column discards, any other column keeps the 10-second-Undo remove | fe:clavia/reviewTables/ReviewTableScreen.tsx "label: 'Delete column', icon: 'trash', danger: true" |
| code.3 | `removeColumn` is the no-longer-a-preview path: it returns a `RemovedColumn` for the 10-second Undo, and the chat's own undo (`reviewTables.ts:1709`) also calls it | a discard must not go through `removeColumn`, or it would offer an Undo the book forbids and change the chat's remove too; and it must write no `RemovedColumn` | fe:data/reviewTables.ts "export async function removeColumn(tableId: string, columnId: string): Promise<RemovedColumn \| null>" |
| code.4 | `discardPreviewColumns` takes every preview column of the table at once and writes no Undo | the one-column discard should reuse its body (column, answers and comments gone, one `touch`) rather than write a second discard that could drift | fe:data/reviewTables.ts "const gone = store.columns.filter((c) => c.tableId === tableId && c.preview).map((c) => c.id)" |
| code.5 | The busy state `previewReading` is one screen-level boolean that is off for every preview, and it is the only thing that counts as "the 5 are being read" | the book wants × and Delete column off while that column's 5 rows are still being read, so the build must know which columns are still reading, not just that something is | fe:clavia/reviewTables/ReviewTableScreen.tsx "const [previewReading, setPreviewReading] = useState(false)" |
