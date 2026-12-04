---
finder: code
slice: slice.legal-review-reading-read-the-rest-edge
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | A reading records nothing about what started it or which stopped reading it continues, so a rest cannot be told apart from a fresh reading | `startChatReading` builds a reading from the table's document count alone; without a kind and a link back to the stopped reading, a second press has nothing to look up and N cannot count what is left | fe:data/reviewTablesSample.ts "export interface ReviewTableReading {" |
| code.2 | The only existing guard against a double start is "a reading of this table is already running", which is not the rule | a stopped reading's rest may be read while the table has no running reading at all, and once the rest is Done nothing running is left, so the guard alone would let a second press read everything again | fe:data/reviewTables.ts "if (running) return { ...running }" |
| code.3 | What a stopped reading left has to be worked out from the store's rows, columns and answers, which no reader does today | the rule leaves out the rows and columns removed since the Stop and the cells another reading has written since, so the count needs the table's own rows and columns and the answers already written for them | fe:data/reviewTables.ts "export async function stopChatReading(readingId: string)" |
| code.4 | A reading's progress is drawn from a single reading the chat holds in its own state, so the rest must be that same reading or the row would show two | the chat ticks the one reading it keeps and draws Reading the table… or Stopped after N of M from it; a rest tracked beside it would draw a second row | fe:clavia/reviewTables/ReviewTableChat.tsx "`Stopped after ${reading.done} of ${reading.total}`" |
