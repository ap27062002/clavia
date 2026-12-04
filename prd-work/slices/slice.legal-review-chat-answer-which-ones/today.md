---
slice: slice.legal-review-chat-answer-which-ones
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1854
made_at: 2026-12-03T22:20:00Z
status: draft
slice_kind: bug
---

# Today: nothing answers a which ones question in a table's chat

The code was read on branch agent/loop-lra7457ef30fea569e27a5da33, off origin/main (be298c002a5).

## 1. The ask
> Review table chat answers | Which ones | The ask box › Send | Chat lists or filters the documents that match a which ones question

(Atlas LB-1854, parent LB-1855.) The book names the answer and the code has none of it: the Review Tables list
(LB-1986) and the chat column beside a table (LB-1989) are built, and the chat answers a message from a fixed
sample answer, so no which ones question is counted from the cells and nothing lists or filters the documents
that match. The book's rules are all `decided` (dec.2026-10-27.pm-is-the-reference and
dec.2026-12-02.seven-answer-types-with-yes-no) and both of the page's open questions are answered, so this is a
code error: the book keeps its text and the code follows it (d.01 to d.10).

Seeds given to find_touched.py: legal-review-chat.answer-which-ones, its eight rules, and
feat.review-table-chat-answers.scope.which-ones.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | named by legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed; named by legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips; named by legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter; named by legal-review-chat.answer-which-ones.r.none-none-documents-column-value; named by legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days; named by legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer; named by legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | n/a: a row this change reads and does not change |
| dec.2026-12-02.seven-answer-types-with-yes-no | decisions/dec.2026-12-02.seven-answer-types-with-yes-no.md | reads | named by legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option | n/a: a row this change reads and does not change |
| feat.review-table-chat-answers.scope.which-ones | part-10-review-tables/feature-review-table-chat-answers.md | reads | seed: the scope the which-ones answer belongs to; the code must follow it | n/a: a row this change reads and does not change |
| kind.review-chat-change.view-only | part-10-review-tables/kinds-review-chat-change.md | reads | kind calls legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| kind.review-table-card.list-them-or-filter | part-10-review-tables/kinds-review-table-card.md | reads | kind calls legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| kind.review-table-message.question | part-10-review-tables/kinds-review-table-message.md | reads | kind calls legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-answer.f.empty-kind | part-10-review-tables/legal-review-answer/00-about.md | reads | named by legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer; named by legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | n/a: a row this change reads and does not change |
| legal-review-answer.f.value | part-10-review-tables/legal-review-answer/00-about.md | reads | named by legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed; named by legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips; named by legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter; named by legal-review-chat.answer-which-ones.r.none-none-documents-column-value; named by legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days; named by legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option; named by legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer; named by legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | n/a: a row this change reads and does not change |
| legal-review-chat | part-10-review-tables/legal-review-chat/00-about.md | reads | thing of a seed; thing of legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | seed; seed action; action of the eight rules this slice builds | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.changed-while-open | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.copy | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.deleted-link | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.empty-input | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.none-none-documents-column-value | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.input-while-busy | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.outside | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.outside-must-not-hold | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.outside-value | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.read-cap | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.same-time | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.server-check | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.time | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.k.who-may | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days | part-10-review-tables/legal-review-chat/answer-which-ones.md | changes | seed: amounts compared as numbers in one currency, words answers and another currency left out and said; the code must follow it | t.05 |
| legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips | part-10-review-tables/legal-review-chat/answer-which-ones.md | changes | seed: These N: with a chip per document carrying its value; the code must follow it | t.02 |
| legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed | part-10-review-tables/legal-review-chat/answer-which-ones.md | changes | seed: 5 or fewer listed in the chat, more ask first with the card; the code must follow it | t.01 |
| legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | part-10-review-tables/legal-review-chat/answer-which-ones.md | changes | seed: the count, then List them here, or filter the table? with Filter the table recommended and Undo; the code must follow it | t.03, t.04, t.11 |
| legal-review-chat.answer-which-ones.r.none-none-documents-column-value | part-10-review-tables/legal-review-chat/answer-which-ones.md | changes | seed: None of the M documents has a <Column> that is <value>; the code must follow it | t.01 |
| legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option | part-10-review-tables/legal-review-chat/answer-which-ones.md | changes | seed: Single select, Multi-select and Yes / No counted by option, the option asked about first; the code must follow it | t.06 |
| legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer | part-10-review-tables/legal-review-chat/answer-which-ones.md | changes | seed: N of the M documents have an answer for <Column>, the rest counted as not mentioning it; the code must follow it | t.07 |
| legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | part-10-review-tables/legal-review-chat/answer-which-ones.md | changes | seed: up to 3 most common answers with counts, the Not found count and and N others, for example:; the code must follow it | t.08 |
| legal-review-chat.answer-which-ones.t.column-across | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.t.column-is-value-for-n-of-m | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.t.counted-by-option | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.t.filtered-to-n | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.t.left-out-in-words | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.t.none-of-the | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.none-none-documents-column-value | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.t.presence | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.t.these-n | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.t.these-n-numbered | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | row of legal-review-chat.answer-which-ones; names legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.x.caps-over-a-million | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | named by legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.x.exit-without-cause | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | named by legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.x.four-with-30-days | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | named by legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed; named by legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.x.non-solicit | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | named by legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.x.none-with-120-days | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | named by legal-review-chat.answer-which-ones.r.none-none-documents-column-value | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.x.seven-with-60-days | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | named by legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed; named by legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | n/a: a row this change reads and does not change |
| legal-review-chat.answer-which-ones.x.what-are-the-notice-periods | part-10-review-tables/legal-review-chat/answer-which-ones.md | reads | named by legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | n/a: a row this change reads and does not change |
| legal-review-chat.history.none | part-10-review-tables/legal-review-chat/00-about.md | reads | history rule of legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-chat.keep.as-its-conversation | part-10-review-tables/legal-review-chat/00-about.md | reads | keep rule of legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-chat.l.chat-thread | part-10-review-tables/legal-review-chat/00-about.md | reads | row of legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-chat.l.open-table | part-10-review-tables/legal-review-chat/00-about.md | reads | row of legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-column.f.answer-type | part-10-review-tables/legal-review-column/00-about.md | reads | named by legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days | n/a: a row this change reads and does not change |
| legal-review-column.f.options | part-10-review-tables/legal-review-column/00-about.md | reads | named by legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option | n/a: a row this change reads and does not change |
| legal-review-table.delete | part-10-review-tables/legal-review-table/delete.md | reads | changes a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.delete~legal-review-table.l.chat | part-10-review-tables/legal-review-table/delete.md | reads | ripple on a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.duplicate | part-10-review-tables/legal-review-table/duplicate.md | reads | changes a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.duplicate~legal-review-table.l.chat | part-10-review-tables/legal-review-table/duplicate.md | reads | ripple on a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.l.chat | part-10-review-tables/legal-review-table/00-about.md | reads | points at legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.rename | part-10-review-tables/legal-review-table/rename.md | reads | changes a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.rename~legal-review-table.l.chat | part-10-review-tables/legal-review-table/rename.md | reads | ripple on a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.start-from-a-question | part-10-review-tables/legal-review-table/start-from-a-question.md | reads | changes a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.start-from-a-question~legal-review-table.l.chat | part-10-review-tables/legal-review-table/start-from-a-question.md | reads | ripple on a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.start-from-a-template | part-10-review-tables/legal-review-table/start-from-a-template.md | reads | changes a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.start-from-a-template~legal-review-table.l.chat | part-10-review-tables/legal-review-table/start-from-a-template.md | reads | ripple on a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.start-from-found-documents | part-10-review-tables/legal-review-table/start-from-found-documents.md | reads | changes a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.start-from-found-documents~legal-review-table.l.chat | part-10-review-tables/legal-review-table/start-from-found-documents.md | reads | ripple on a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.start-from-sent-documents | part-10-review-tables/legal-review-table/start-from-sent-documents.md | reads | changes a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-table.start-from-sent-documents~legal-review-table.l.chat | part-10-review-tables/legal-review-table/start-from-sent-documents.md | reads | ripple on a link to legal-review-chat | n/a: a row this change reads and does not change |
| legal-review-view.f.filters | part-10-review-tables/legal-review-view/00-about.md | reads | named by legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | n/a: a row this change reads and does not change |
| screen.composer.send | screens/part-1-chat.md | reads | control calls legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |
| screen.question-card.option | screens/part-1-chat.md | reads | control calls legal-review-chat.answer-which-ones | n/a: a row this change reads and does not change |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the which-ones rules quote; it is a source line of the book, not code, and no claim of this slice cites it |
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store; `chatAnswerIdFor` picks one of the fixed answers and `sayChatAnswer` writes it, so no count over the cells exists |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: the sample data; `SAMPLE_CHAT_ANSWERS` is the fixed answer list, `ChatEffect` holds add-column and sync only, and a column's type and an answer's value are declared here |
| fe:clavia/reviewTables/ReviewTableChat.tsx | n/a | n/a | yes | added by reader: the chat column that draws a turn's reply, its card and its Undo line, so a counted answer would show on this screen |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The chat picks a fixed answer by matching the message's words; no branch counts the table's cells for a which ones question. | legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed | fe:data/reviewTables.ts "if (/sync/.test(t)) return 'sync'" | no |
| t.02 | Every reply is one of the fixed sample answers: the store writes the answer its id names and nothing counts documents per value. | legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips | fe:data/reviewTables.ts "const answer = SAMPLE_CHAT_ANSWERS[answerId]" | no |
| t.03 | The chat's cards are the offer card and the confirm card only, so no List them here, or filter the table? card exists. | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | fe:data/reviewTablesSample.ts "question: 'Add 3 documents to Northwind acquisition: material contracts?'" | no |
| t.04 | A chat answer can change the table only by adding a column or syncing documents: no view change and no filter exist. | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | fe:data/reviewTablesSample.ts "export type ChatEffect =" | no |
| t.05 | A column's answer is held as plain words, so an amount cannot be compared as a number nor left out as a rule in words. | legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days | fe:data/reviewTablesSample.ts "value: string" | no |
| t.06 | A column carries a type, and a Single select, Multi-select or Yes / No column is one of them; nothing counts the answers by option. | legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option | fe:data/reviewTablesSample.ts "type: ReviewTableColumn['type']" | no |
| t.07 | The store can list a table's answers and columns, so presence could be counted, but no function reads them for a question. | legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer | fe:data/reviewTables.ts "export async function listAnswers(tableId: string): Promise<ReviewTableAnswer[]> {" | no |
| t.08 | Nothing sums a column's answers across the table: no reader counts answers by value or says Not found. | legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | fe:data/reviewTables.ts "export async function listColumns(tableId: string): Promise<ReviewTableColumn[]> {" | no |
| t.09 | The chat column draws the reply the store returns under the person's message, so a counted answer would show on this screen. | legal-review-chat.answer-which-ones | fe:clavia/reviewTables/ReviewTableChat.tsx "const reply = await answerInChat(table.id, words)" | yes |
| t.10 | Every read and write answers from sample data held in memory and marked sample. | none | fe:data/reviewTablesSample.ts "export const SAMPLE_DATA = true" | not-in-book |
| t.11 | The card's answer adds a column or documents and writes the follow-up turn; nothing filters the asker's own view. | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | fe:clavia/reviewTables/ReviewTableChat.tsx "const made = await answerChatCard(table.id, card, choice)" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of `app/src` and `backend/entities` for review_table, reviewTable, legal-review: no JSON store and no object holds a table, a column or an answer | 0 |
| used-by | grep -rn "reviewTables\|ReviewTableChat" app/src: the list, the table page, the chat column, the data module and the tests; nothing else reads a table's answers | 0 |
| history | the store writes a history row on every write; nothing outside the table reads one back | 0 |
| timer | grep -n "setInterval\|setTimeout" app/src/data/reviewTables.ts: the module's own sample latency only; no count is timed | 0 |
| shared-code | grep -n "from '@/data/reviewTables'" app/src: the list, the Create page, the table page, the chat column and the tests all read the one module | 1 |
| copy | grep -n "duplicateReviewTable" app/src: the list's row menu, the data module and its test; no copy carries the chat | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the sample store | every Review Tables screen | `store` (app/src/data/reviewTables.ts, in memory) | a second copy of the rows, columns or answers would make the count a which ones answer gives disagree with the table the person sees | legal-review-chat.f.open-table | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed | 5 or fewer matches are listed in the chat; more ask first with the card | no which ones branch exists: the answer is picked from fixed ids and no cell is counted | wrong-fact |
| d.02 | t.02 | legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips | These N: with a chip per document carrying its value | the reply is one fixed sample answer; no per-document chip is built | wrong-fact |
| d.03 | t.03 | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | more than 5 says the count and asks with the card List them here, or filter the table? | the chat has the offer card and the confirm card only; no such card exists | wrong-fact |
| d.04 | t.04 | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | Filter the table filters the asker's own view with Undo | a chat answer can add a column or sync documents; no view change or filter exists | wrong-fact |
| d.05 | t.05 | legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days | amounts are compared as numbers in one currency, and answers in words are left out and said | an answer is plain words, so nothing compares an amount or leaves a words answer out | wrong-fact |
| d.06 | t.06 | legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option | Single select, Multi-select and Yes / No columns are counted by option, the option asked about first | a column's type exists and no answer counts by option | wrong-fact |
| d.07 | t.07 | legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer | N of the M documents have an answer for a column, the rest counted as not mentioning it | nothing reads the answers for a question, so no presence is counted | wrong-fact |
| d.08 | t.08 | legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | up to 3 most common answers with counts, the Not found count, and and N others, for example: | nothing sums a column's answers across the table | wrong-fact |
| d.09 | t.10 | none | no book row names the sample store | every read and write answers from sample data held in memory | missing-in-book |
| d.10 | t.11 | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | Filter the table is the asker's own view change through legal-review-view.change-from-chat, with Undo | the card's answer adds a column or documents; no view change is offered | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.08 and t.11: nothing counts the cells, so no which ones answer, no chip list, no count, no List them here, or filter the table? card, no amount comparison, no count by option, no presence and no column summary exists, and the card's answer never filters the asker's view; the code must follow the book's rules.
- t.09 is already true and is only read: the chat column already draws a reply, a card and an Undo line, so the built answer shows on this screen.
- t.10 is the sample store standing in for the backend (the ticket's decision) and has no book row.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store stands in for the backend: the which-ones count reads `app/src/data/reviewTables.ts`, which keeps every change in memory for the session and marks its answers sample data (the ticket's decision, and the store question does not fire). | no | t.10, h.01 |
| o.02 | The filter a Filter the table press makes is the asker's own view through legal-review-view.change-from-chat, kept in the sample store for the session with Undo, so no other person's view changes. | no | t.04, t.11 |
