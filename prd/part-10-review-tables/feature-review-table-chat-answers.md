---
id: feat.review-table-chat-answers
kind: feature
title: Answers in the chat
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.clavia]
load: [q.feat-review-table-chat-answers-load-and-cost]
cost: [q.feat-review-table-chat-answers-load-and-cost]
---

# Answers in the chat

## 1. Job
When I have a question about the documents in a table, I want Clavia to answer from the table's own answers, counted from the cells, each cited, saying how many are not verified yet, or from one document when no column has it, or to offer a column first, and to draft the notice or email I need, so I get the answer and its source without building a report by hand.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-chat-answers.scope.review-questions | in | review questions answered from the review states, nothing changed: how many are verified, which need review or are flagged, what is assigned to me, who verified an answer, what changed and where it comes from, which documents could not be read, how many of a type; with Start review or Review your N where it helps | review questions are never off-topic | pm:request-2026-11-30-review-tables.md "Clavia answers from the review states; nothing is changed." |
| feat.review-table-chat-answers.scope.drafts | in | a notice or an email to a counterparty in the table, drafted from the answers it needs and, for any missing, from the document without adding a column; a draft from Home with no table; the words of the notice; the unverified note; up to 5 drafts, more asked first; no counterparty asked for; nothing is sent | drafts are for the person to send | pm:request-2026-11-30-review-tables.md "Nothing is sent; drafts are copied with the message's Copy." |
| feat.review-table-chat-answers.scope.summaries-and-comparisons | in | a summary of one document or family, as on Home; a comparison of named documents on a topic, from the cells when the column exists, else from the documents, each with its clause; a summary of every document through the offer card | the same answer shapes as Home, inside the table | pm:request-2026-11-30-review-tables.md "A name not in the table is said (B7.7), never dropped." |
| feat.review-table-chat-answers.scope.offer-card | in | a typed question across documents that no column answers gets the offer card Add a <Name> column?, with the name and prompt shown and editable, Add column then the answer, or Not now; several columns or two questions each get their card; a person who cannot add columns is told and answered from the columns there are; suggestions clicked and add a … column are added at once | a column is added only when the person agrees | pm:request-2026-11-30-review-tables.md "only typed questions get the offer card." |
| feat.review-table-chat-answers.scope.answers-from-the-table | in | the table's answers first, counted from the cells and never from the question's words; each cited cell a chip that shows and selects it; a column still being read is read first, for who may run a reading | the table's answers are the reviewed ones | pm:request-2026-11-30-review-tables.md "**The table's answers first**, counted from the cells, never from the words of the question." |
| feat.review-table-chat-answers.scope.which-ones | in | which ones: 5 or fewer listed; more than 5, the card List them here, or filter the table? with Filter the table recommended; none said; amounts compared as numbers in one currency, words that cannot be compared said; Single select, Multi-select and Yes / No columns counted by option; presence; a column summed up | a long list belongs in the table, not the chat | pm:request-2026-11-30-review-tables.md "Comparisons with amounts" |
| feat.review-table-chat-answers.scope.dates-and-windows | in | before a date (renewal words use Renewal date, acting words use Notice deadline) with a small table; order, sorting the table with Undo; a window; the window the chat searched; which renews last and list the renewal dates answered as asked | dates are what most review questions are about | pm:request-2026-11-30-review-tables.md "renewal words use Renewal date, acting words use Notice deadline." |
| feat.review-table-chat-answers.scope.unverified-note | in | an answer that cites answers says how many are not verified yet, and nothing when all are; a Review person's note counts their own rows, the ones cited, while the answer's count may cover the whole table | the person knows how far to trust the count | pm:request-2026-11-30-review-tables.md "When every cited answer is verified: no note." |
| feat.review-table-chat-answers.scope.after-reading | in | after the first columns and a large reading, Clavia sums up what stands out from its readings, says they are its readings, and how many need review, with Start review | the reading ends with what matters | pm:request-2026-11-30-review-tables.md "and says its counts are **its readings**, then how many need review:" |
| feat.review-table-chat-answers.scope.one-document | in | a question about one document is answered from the cell when a column has it (its words and its review state), else from the document, citing the clause, without adding a column; intent words (who verified, where it comes from, why, what changed) answered as asked | one document needs no new column | pm:request-2026-11-30-review-tables.md "Without such a column: read from the document, citing the clause, without adding a column (B6.11)." |
| feat.review-table-chat-answers.scope.not-in-the-table | in | a counterparty not in the table is said; for who may add documents, when the Repository has its documents, the card Add them to the table?, then the answer; when it has none, said too | a name is never dropped silently | pm:request-2026-11-30-review-tables.md "and I couldn’t find any in the Repository either." |
| feat.review-table-chat-answers.scope.unread-rows | in | when a reading was stopped, an answer says how many were read so far and offers Read the other N, for who may run a reading | a partial answer says it is partial | pm:request-2026-11-30-review-tables.md "When a reading was stopped, an answer adds" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-chat-answers.step.review-question | ask how many answers are verified | screen.composer.send | legal-review-chat.answer-review-questions |
| feat.review-table-chat-answers.step.ask-the-table | ask a question the table's columns answer | screen.composer.send | legal-review-chat.answer-from-the-table |
| feat.review-table-chat-answers.step.which-ones | ask which documents have 60 days' notice, and answer List them | screen.question-card.option | legal-review-chat.answer-which-ones |
| feat.review-table-chat-answers.step.dates | ask which renew before a date | screen.composer.send | legal-review-chat.answer-dates-and-order |
| feat.review-table-chat-answers.step.add-a-column-for-a-question | answer Add column on the offer card | screen.question-card.next | legal-review-column.offer-from-a-question |
| feat.review-table-chat-answers.step.one-document | ask about one document's governing law | screen.composer.send | legal-review-chat.answer-one-document |
| feat.review-table-chat-answers.step.compare | ask Clavia to compare two documents on a topic | screen.composer.send | legal-review-chat.summarise-and-compare |
| feat.review-table-chat-answers.step.draft | ask Clavia to draft a non-renewal notice | screen.composer.send | legal-review-chat.draft |
| feat.review-table-chat-answers.step.not-in-the-table | ask about a counterparty the table does not hold | screen.composer.send | legal-review-chat.say-who-is-not-in-the-table |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.review-table-chat-answers.work.after-reading | when a reading ends, Clavia sums up what stands out | actor.clavia | legal-review-chat.sum-up-after-reading |

## 5. Targets
None: no target is set yet; the load and cost are asked in q.feat-review-table-chat-answers-load-and-cost below.

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-chat-answers-load-and-cost
blocks: [feat.review-table-chat-answers]
ask: How many questions are answered beside a table at once and a day, and what may one answer cost? An answer from the table is a model call over the asked columns' answers; an answer from one document also reads that file; a draft writes a letter or an email. The request gives no number.
options: [20 answers at once, 1500 answers a day, an answer from the table under 3 cents and one from a document or a draft under 8 cents; 60 answers at once, 8000 answers a day, an answer from the table under 10 cents and one from a document or a draft under 25 cents]
recommended: 20 answers at once, 1500 answers a day, an answer from the table under 3 cents and one from a document or a draft under 8 cents
default_if_no_answer: 20 answers at once, 1500 answers a day, an answer from the table under 3 cents and one from a document or a draft under 8 cents
door: two-way
level: main
who: [engineering]
status: open
```
