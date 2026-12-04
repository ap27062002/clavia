---
finder: code
slice: slice.legal-review-instruction-remove
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The sample store keeps one instruction per table and has no write that takes one off: `setInstruction` finds the table's instruction and overwrites its text | a remove must splice the instruction out of `store.instructions` and reach the store's one write path, not a screen's own list | fe:data/reviewTables.ts "const found = store.instructions.find((i) => i.tableId === tableId)" |
| code.2 | `chatAnswerIdFor` has no remove branch, so a remove message falls through to the table read and nothing happens | the message matching must gain a removed/couldn't-find branch, in the book's own message order, before the fallback | fe:data/reviewTables.ts "if (/non-compete\|noncompete\|insurance\|governing law/.test(t)) return 'offer-card'" |
| code.3 | The fixed replies live in `SAMPLE_CHAT_ANSWERS` by id, and neither remove reply's words are there | both replies must be added there with the book's own words, and the Removed one must carry the removed rule's words | fe:data/reviewTablesSample.ts "export const SAMPLE_CHAT_ANSWERS: Record<string, ChatAnswer> = {" |
| code.4 | `ReviewTableInstruction` holds id, tableId and text only, so no instruction has a number to match "instruction 2" against | the number must be derived from the table's instruction order, and every instruction of the table read through the one store | fe:data/reviewTablesSample.ts "export interface ReviewTableInstruction {" |
| code.5 | Every Review Tables screen and its chat read the one in-memory store, which is module state | a remove made outside the store's write would leave the chat and the table disagreeing about the table a person just changed | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
