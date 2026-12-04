---
finder: code
slice: slice.legal-review-chat-answer-which-ones
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | A counted answer must read the one sample store's rows, columns and answers, and a second copy would make the chat and the table disagree | `let store: SampleStore = createSampleStore()` is one in-memory copy; a chat screen or a counting helper holding its own arrays would count a table the table screen does not show | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
| code.2 | An answer's value is plain words (`value: string`), so an amount comparison, a Yes / No count and a presence count must read the column's type and parse the value themselves | nothing in the store tells an amount from a rule in words, and the book leaves a words answer and another currency out and says so | fe:data/reviewTablesSample.ts "value: string" |
| code.3 | The reply shape carries words, cited documents, suggestions and one table effect; a which ones answer needs chips and a filter effect that shape does not have | `ChatEffect` holds add-column and sync only, so the Filter the table press has no effect kind to make its asker-view change and Undo | fe:data/reviewTablesSample.ts "export type ChatEffect =" |
| code.4 | The chat column draws a turn's reply, its card and its Undo line from the store's own shapes, so the built answer must arrive as one of those and not as a screen's own state | `const reply = await answerInChat(table.id, words)` is the only path a reply takes to the screen; a screen holding its own list would not refresh the table | fe:clavia/reviewTables/ReviewTableChat.tsx "const reply = await answerInChat(table.id, words)" |
