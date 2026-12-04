---
finder: code
slice: slice.legal-review-row-upload-a-better-copy
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The Unreadable lane's button is drawn with no `onClick` and no dialog exists, and the lane's words are "Scanned copy, so Clavia could not read the text." where the book's line is "No text could be read from this file." | a dialog drawn as a second floating thing must join the screen's one Escape reader (`useCloseOnEscapeOrOutside`); the lane's words are the one string the book's own row names, so a paraphrase leaves the row wrong | fe:clavia/reviewTables/ReviewTableScreen.tsx "Upload a better copy</button>" |
| code.2 | The store has no write that replaces a row's file: `addRow` appends a new row and document, and `addRowsFromRepository` appends many | a dialog that made its own row would add a row instead of replacing one, and the row would lose its name, place and assignee | fe:data/reviewTables.ts "export async function addRow(" |
| code.3 | The screen reads `mayChange` once from `mayChangeDocuments` at the top and gates its menus and inputs on it, so the link and the store's own refusal must both use that one condition | a second who-may reading (say, a role check written in the dialog) would show the link to someone the store would refuse, or refuse someone the link was shown to | fe:clavia/reviewTables/ReviewTableScreen.tsx "const mayChange = mayChangeDocuments(table.id, me.id)" |
| code.4 | No call starts a reading of one row: `startChatReading` reads a whole table and `rerunAnswer` pushes a done reading of one answer | the row's reading has nowhere to come from unless the store gains a per-row reading write, and a screen that faked one would disagree with the store the table reads | fe:data/reviewTables.ts "export async function startChatReading(tableId: string)" |
| code.5 | A row's unreadable mark is stored on the row (`unreadable: true`), and `cellStatus` makes every cell of such a row read Unreadable whatever the answers say | clearing the mark and writing the row's new answers must go through the store; a dialog that cleared its own copy would leave the row Unreadable on the table | fe:clavia/reviewTables/reviewTable.ts "if (unreadable) return 'unreadable'" |
