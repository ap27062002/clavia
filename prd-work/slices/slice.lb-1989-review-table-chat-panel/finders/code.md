---
finder: code
slice: slice.lb-1989-review-table-chat-panel
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The sample store holds `readings` and no function reads one for a table, so the reading row, Stop and the answer-column-still-being-read rule have no reader to call | the store's `readings` array is written by `rerunAnswer` alone; a chat screen that kept its own reading would make the chat and the table disagree about which column is still being read | fe:data/reviewTables.ts "store.readings.push(reading)" |
| code.2 | The chat's replies are a flat list of strings (`chatReplies: Record<string, string[]>`), so a fixed sample answer with its citations, its suggestions and its table effect has no shape to come from | the book's answers carry cited cells, up to three suggestions and a change; widening the store's reply shape is required, and a second list beside it would drift | fe:data/reviewTablesSample.ts "chatReplies: Record<string, string[]>" |
| code.3 | The app's own Composer draws the ask box, so the chat must reuse it rather than draw its own box | a second box would drift from the app's own Enter-to-send, Shift+Enter-to-break and Send greyed while empty, which the book's ask box rules follow | fe:clavia/chat/Composer.tsx "export default function Composer({" |
| code.4 | Every Review Tables screen reads the one sample store, which is module state, so a chat screen holding its own messages or columns would make the chat and the table disagree | `let store: SampleStore = createSampleStore()` is one in-memory copy; the chat's writes must go through it so the table a person just changed is the one the chat sees | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
