---
id: bugs.lb-1854-answer-which-ones
slice: slice.legal-review-chat-answer-which-ones
---

# Bugs found during slice.legal-review-chat-answer-which-ones

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.no-which-ones-answer | S1 | The chat beside a table cannot answer a which ones question: `chatAnswerIdFor` picks one of the fixed sample answers and nothing counts the table's cells, where the book names 5 or fewer listed with a chip each, the card List them here, or filter the table? above 5 with the asker's own filter and Undo, none said, amounts compared as numbers, options counted, presence and a column summed up, and this ticket builds them | fe:data/reviewTables.ts "return sayChatAnswer(tableId, chatAnswerIdFor(text))" | code | book is right: legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | n/a | n/a |

## Hunt for brothers
No hunt: the gap rows are the build loop's, not a person's report, and the book already names the which ones
answer, its screen text and its two answers. Grepped `app/src` for the other places a table's cells are read
(`listAnswers`, `listColumns`, `SAMPLE_CHAT_ANSWERS`): the chat's other answers (LB-1989), the table's cells
(LB-1988) and the offer card are the later tickets' entry points, each named in the list's row menu, not
brothers of this miss.
