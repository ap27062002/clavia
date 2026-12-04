---
finder: code
slice: slice.legal-review-chat-draft
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The chat picks its answer by keyword in one function, so a draft message falls through to the last fixed answer unless a draft branch is added ahead of the generic `column|add` test | `chatAnswerIdFor` tests sync, documents, column, review and term words in order and returns `table-read`; a draft word is not tested, and "add" catches "add a clause to the email" | fe:data/reviewTables.ts "return 'table-read'" |
| code.2 | A draft answer needs a body longer than one paragraph and a card whose label carries N, where `ChatAnswer` holds one step line, a body and one optional card | the book's notice is a lead line then a whole letter, and the several-drafts card says Write N drafts; the sample answer shape has no field for a second block or a counted label | fe:data/reviewTablesSample.ts "export interface ChatAnswer {" |
| code.3 | The answer lands through one `setTimeout` after a reading starts, so a draft answer written outside that path would land twice or before the reading row ends | `send` writes the person's turn, starts a reading, then answers in the timer; a draft branch added anywhere else would not be ordered with the reading | fe:clavia/reviewTables/ReviewTableChat.tsx "window.setTimeout(async () => {" |
| code.4 | Every read and write goes through the one module-level sample store, so a draft answer kept in the chat column would drift from the table the person just changed | `let store: SampleStore = createSampleStore()` is one in-memory copy shared by every screen and the chat | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
