---
slice: slice.lb-1989-review-table-chat-panel
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1989
made_at: 2026-12-03T14:00:00Z
status: draft
slice_kind: bug
---

# Today: nothing of the chat beside a review table exists in the app

The code was read on branch agent/loop-lrdbc135d795c91903eab2d225, off origin/main (e159f16f8b3).

## 1. The ask
> Review Tables 4: the chat beside the table

(Atlas LB-1989, parent LB-1985.) Harshal Kotti decided on 2 Dec 2026 that the Review Tables UI is built now in six
tickets under LB-1985, matching the prototype completely, with the backend HARD CODED in the app, and that where the
book says nothing about, or differs from, a control the prototype shows, the book changes to fit the prototype
(decided_by Harshal Kotti). This ticket builds the chat column beside a table on the merged LB-1986/LB-1987
foundation (`app/src/data/reviewTables.ts` + `reviewTablesSample.ts`, the list and its rail item, the Create page).
Review mode itself is another ticket: the chat's Start review only leads to it.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:feat.review-table-chat.lb-1989 | rule-differs | feat.review-table-chat | no chat column exists beside a table: the table route draws a back link, the name and a document count, so the chat, its ask box, its answer cards, its suggestions and its reading row are absent (Atlas LB-1989) |
| rule-differs:feat.review-table-chat-answers.lb-1989 | rule-differs | feat.review-table-chat-answers | no answer to a question beside a table exists: no cell count, no citation chip and no offer card (Atlas LB-1989) |
| rule-differs:feat.review-table-chat-changes.lb-1989 | rule-differs | feat.review-table-chat-changes | no chat change is built: nothing adds a column or syncs documents from the chat beside a table (Atlas LB-1989) |
| rule-differs:feat.review-table-reading.lb-1989 | rule-differs | feat.review-table-reading | no reading row is drawn beside a table's chat: no pulsing dot, no Reading the table line and no Stop (Atlas LB-1989) |
| rule-differs:legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left.lb-1989 | rule-differs | legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left | a table opens with no chat beside it: the route draws a back link, the name and a document count only (Atlas LB-1989) |
| rule-differs:legal-review-chat.answer-from-the-table.r.the-tables-answers-first.lb-1989 | rule-differs | legal-review-chat.answer-from-the-table.r.the-tables-answers-first | nothing answers a question from the table's cells: the chat replies are one flat list of strings (Atlas LB-1989) |
| rule-differs:legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document.lb-1989 | rule-differs | legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document | no cited cell is drawn as a chip and no press shows and selects the cell (Atlas LB-1989) |
| rule-differs:legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message.lb-1989 | rule-differs | legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message | no suggestion is drawn under a reply beside a table (Atlas LB-1989) |
| rule-differs:legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some.lb-1989 | rule-differs | legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some | a column still being read is never read first: nothing exposes a running reading to the chat (Atlas LB-1989) |

Seeds given to find_touched.py: the four feature pages of the chat (feat.review-table-chat, .chat-answers,
.chat-changes, .chat-reading), their scope rows, feat.review-table-screen.scope.opening, and the five rules above.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision every chat rule of this slice is decided by | n/a: the decision is read, not changed |
| feat.review-table-chat | part-10-review-tables/feature-review-table-chat.md | changes | added by reader: the table's chat feature page, whose chat column this slice builds | t.01, t.13 |
| feat.review-table-chat-answers | part-10-review-tables/feature-review-table-chat-answers.md | changes | added by reader: the answers feature page, whose answers this slice builds | t.03, t.04 |
| feat.review-table-chat-changes | part-10-review-tables/feature-review-table-chat-changes.md | changes | added by reader: the chat-changes feature page, whose column and sync changes this slice builds | t.14 |
| feat.review-table-reading | part-10-review-tables/feature-review-table-reading.md | changes | added by reader: the reading feature page, whose reading row this slice builds | t.06 |
| feat.review-table-chat-answers.scope.answers-from-the-table | part-10-review-tables/feature-review-table-chat-answers.md | reads | the answers-from-the-table scope the build follows | t.03 |
| feat.review-table-chat.scope.shared-chat | part-10-review-tables/feature-review-table-chat.md | reads | seed: one chat per table, shared, is what the column is | t.13 |
| feat.review-table-chat.scope.suggestions | part-10-review-tables/feature-review-table-chat.md | reads | seed: up to three suggestions under the latest reply | t.05 |
| feat.review-table-reading.scope.stop | part-10-review-tables/feature-review-table-reading.md | reads | seed: Stop on the reading row | t.06 |
| feat.review-table-screen.scope.opening | part-10-review-tables/feature-review-table-screen.md | reads | seed: a table opens beside its chat, chat left | t.02 |
| legal-review-answer.f.value | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the cited-cell rule: the value a chip carries | n/a: the field is read, not changed |
| legal-review-chat | part-10-review-tables/legal-review-chat/00-about.md | reads | the thing the chat column is drawn for | t.13 |
| legal-review-chat.answer-from-the-table | part-10-review-tables/legal-review-chat/answer-from-the-table.md | reads | the action the answers come from | t.03 |
| legal-review-chat.answer-from-the-table.k.empty-input | part-10-review-tables/legal-review-chat/answer-from-the-table.md | reads | named by the answers-first rule: the empty-input case | n/a: the case row is read, not changed |
| legal-review-chat.answer-from-the-table.k.same-time | part-10-review-tables/legal-review-chat/answer-from-the-table.md | reads | named by the answers-first rule: the same-time case | n/a: the case row is read, not changed |
| legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some | part-10-review-tables/legal-review-chat/answer-from-the-table.md | changes | seed: a column still being read is read first | t.06 |
| legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document | part-10-review-tables/legal-review-chat/answer-from-the-table.md | changes | seed: a cited cell is a chip that shows and selects the cell | t.04 |
| legal-review-chat.answer-from-the-table.r.the-tables-answers-first | part-10-review-tables/legal-review-chat/answer-from-the-table.md | changes | seed: the table's answers first, counted from the cells | t.03 |
| legal-review-chat.answer-from-the-table.t.reading-them-now | part-10-review-tables/legal-review-chat/answer-from-the-table.md | reads | the words the chat says while it reads the column | t.06 |
| legal-review-chat.answer-from-the-table.x.asked-while-reading | part-10-review-tables/legal-review-chat/answer-from-the-table.md | reads | named by the still-being-read rule: its example | n/a: the example is read, not changed |
| legal-review-chat.answer-from-the-table.x.no-column-for-insurance | part-10-review-tables/legal-review-chat/answer-from-the-table.md | reads | named by the offer card: a question with no column | n/a: the example is read, not changed |
| legal-review-chat.answer-from-the-table.x.press-a-chip-under-a-filter | part-10-review-tables/legal-review-chat/answer-from-the-table.md | reads | named by the cited-cell rule: its example | n/a: the example is read, not changed |
| legal-review-chat.answer-from-the-table.x.which-renew-before-june | part-10-review-tables/legal-review-chat/answer-from-the-table.md | reads | named by the answers-first rule: its example | n/a: the example is read, not changed |
| legal-review-chat.f.open-table | part-10-review-tables/legal-review-chat/00-about.md | reads | named by the table-opens rule: the table open beside the chat | t.02 |
| legal-review-chat.open-a-table | part-10-review-tables/legal-review-chat/open-a-table.md | reads | the action that sets the table open beside the chat | t.02 |
| legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left | part-10-review-tables/legal-review-chat/open-a-table.md | changes | seed: the chat on the left, the table on the right | t.01, t.02 |
| legal-review-chat.open-a-table.x.grace-opens-from-the-card | part-10-review-tables/legal-review-chat/open-a-table.md | reads | named by the table-opens rule: its example | n/a: the example is read, not changed |
| legal-review-chat.open-a-table~legal-review-chat.l.open-table | part-10-review-tables/legal-review-chat/open-a-table.md | reads | the ripple row the table-opens rule carries | n/a: the ripple row is read, not changed |
| legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message | part-10-review-tables/legal-review-chat/offer-suggestions.md | changes | added by reader: the rule the suggestions under the latest reply are built from | t.05 |
| legal-review-reading.s.running | part-10-review-tables/legal-review-reading/00-about.md | reads | named by the still-being-read rule: the running state | t.06 |
| legal-review-table.c.may-change-columns | part-10-review-tables/legal-review-table/00-about.md | reads | named by the answers-first rule: who may add a column | t.14 |
| legal-review-table.c.may-see | part-10-review-tables/legal-review-table/00-about.md | reads | named by the table-opens rule: who may see the table | t.02 |
| legal-review-table.c.may-use-the-chat | part-10-review-tables/legal-review-table/00-about.md | reads | named by the table-opens rule: who may use the chat | t.02 |
| legal-review-table.s.active | part-10-review-tables/legal-review-table/00-about.md | reads | named by the table-opens rule: the state it opens in | t.02 |
| legal-review-view.f.filters | part-10-review-tables/legal-review-view/00-about.md | reads | named by the cited-cell rule: the filters a chip press clears | t.04 |
| legal-review-view.f.hidden-columns | part-10-review-tables/legal-review-view/00-about.md | reads | named by the cited-cell rule: the hidden column a chip press shows | t.04 |
| screen.review-table | screens/part-10-review-tables.md | reads | added by reader: the screen the chat column is drawn beside | t.02 |
| screen.review-table.show-chat | screens/part-10-review-tables.md | reads | added by reader: the control that brings the chat back | t.02 |
| screen.review-chat-reading-row | screens/part-10-review-tables.md | reads | added by reader: the reading row the chat draws | t.06 |
| screen.review-chat-reading-row.stop | screens/part-10-review-tables.md | reads | added by reader: Stop, beside Reading N of M and its bar | t.06 |
| screen.composer.send | screens/part-10-review-tables.md | reads | added by reader: the ask box's Send, greyed while there is nothing to send | t.10 |
| feat.review-table-chat.scope.reading-in-the-chat | part-10-review-tables/feature-review-table-chat.md | reads | added by reader: while reading, the row with a bar and Stop | t.06 |
| feat.review-table-chat.scope.view-changes | part-10-review-tables/feature-review-table-chat.md | reads | added by reader: a view change by chat, at once with Undo | t.14 |
| feat.review-table-chat-changes.scope.column-changes | part-10-review-tables/feature-review-table-chat-changes.md | reads | added by reader: a column added by chat, at once with Undo | t.14 |
| feat.review-table-chat-answers.scope.offer-card | part-10-review-tables/feature-review-table-chat-answers.md | reads | added by reader: the offer card a typed question gets | t.14 |
| legal-review-column.offer-from-a-question | part-10-review-tables/legal-review-column/offer-from-a-question.md | reads | added by reader: the action the offer card belongs to | t.14 |
| legal-review-column.offer-from-a-question.r.a-typed-question-needing-a-column-gets-the-offer-card | part-10-review-tables/legal-review-column/offer-from-a-question.md | reads | added by reader: a typed question with no column gets the offer card | t.14 |
| legal-review-reading.start | part-10-review-tables/legal-review-reading/start.md | reads | added by reader: the action a reading starts from | t.06 |
| legal-review-reading.start.r.the-reading-row-with-stop | part-10-review-tables/legal-review-reading/start.md | reads | added by reader: the chat shows the reading with a bar and Stop | t.06 |
| legal-review-table.r.for-the-legal-team-only | part-10-review-tables/legal-review-table/00-about.md | reads | added by reader: the chat is for Legal roles only | t.13 |
| legal-review-chat.r.view-opens-table-without-chat-cant | part-10-review-tables/legal-review-chat/00-about.md | reads | added by reader: View opens the table with no chat | t.02 |
| legal-review-chat.open-a-table.r.from-the-list-open-hides-the-chat | part-10-review-tables/legal-review-chat/open-a-table.md | reads | added by reader: from the list, Open hides the chat and Edit with Chat shows it | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the chat's rules quote; it is a source line of the book, not code, and no claim of this slice cites it |
| fe:clavia/reviewTables/ReviewTablePage.tsx | n/a | n/a | yes | added by reader: the table route's whole screen today — an access check, a back link, the name and a document count; no chat column |
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store; `listChatReplies` and `replyInChat` answer from one flat string list, no reader for `readings`, and `addRow` and `addColumn` hold the writes the chat changes need |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: the sample data — `readings` holds one finished row and `chatReplies` one string per table, and `SAMPLE_DATA` marks every answer |
| fe:App.tsx | n/a | n/a | yes | added by reader: the Shell's routes; `/review-tables/:tableId` renders the table page behind `LegalOnly` |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the app's own ask box — the placeholder, the + menu, the model picker, Enter to send and a Send greyed while there is nothing to send |
| fe:clavia/reviewTables/reviewTables.css | n/a | n/a | yes | added by reader: the Review Tables styles the list, the Create page and the table page share; the chat column's classes join them |
| fe:clavia/reviewTables/ReviewTablesListScreen.tsx | n/a | n/a | yes | added by reader: the list the table and its chat are opened from; its menu items name the later tickets |
| fe:clavia/railNav.ts | n/a | n/a | yes | added by reader: the Review Tables rail item, marked legalOnly |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The table's route draws only a back link, the table's name and its document count: no chat column, ask box, answer, suggestion or reading row. | legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left | fe:clavia/reviewTables/ReviewTablePage.tsx "{table.documents} {table.documents === 1 ? 'document' : 'documents'}" | no |
| t.02 | The route /review-tables/:tableId renders the table page, so the page exists as a placeholder with no chat beside it. | screen.review-table | fe:App.tsx "import ReviewTablePage from '@/clavia/reviewTables/ReviewTablePage'" | no |
| t.03 | The chat's answers are one flat list of strings: `listChatReplies` returns the stored strings and `replyInChat` appends the words taken from the sample table, so nothing counts cells or cites one. | legal-review-chat.answer-from-the-table.r.the-tables-answers-first | fe:data/reviewTables.ts "store.chatReplies[tableId] = list" | no |
| t.04 | No cited cell is drawn as a chip: the store returns plain strings, so no value, counterparty or document reference reaches a screen. | legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document | fe:data/reviewTables.ts "return [...(store.chatReplies[tableId] ?? [])]" | no |
| t.05 | No suggestion is drawn anywhere: nothing in the Review Tables screens or the store names a suggestion under a reply. | legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message | fe:clavia/reviewTables/ReviewTablePage.tsx "onClick={() => navigate('/review-tables')}" | no |
| t.06 | No reading row exists: the store keeps readings, but nothing exposes a running one, draws a bar or offers Stop. | legal-review-reading.start.r.the-reading-row-with-stop | fe:data/reviewTables.ts "status: 'done', done: 1, total: 1 }" | no |
| t.07 | The sample's readings are a flat list with no reader: `readings: ReviewTableReading[]` holds one finished row and no function reads it for a table. | legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some | fe:data/reviewTablesSample.ts "readings: ReviewTableReading[]" | no |
| t.08 | A person not on the table sees one line and none of the table, as the book's no-access rule says. | legal-review-chat.open-a-table.r.no-access-says-ask-the-owner | fe:clavia/reviewTables/ReviewTablePage.tsx "You don't have access to this review table." | yes |
| t.09 | Every read and write answers from sample data held in memory and marked sample. | none | fe:data/reviewTablesSample.ts "export const SAMPLE_DATA = true" | not-in-book |
| t.10 | The app's own ask box holds the Send the chat column uses: one control, greyed while there is nothing to send. | screen.composer.send | fe:clavia/chat/Composer.tsx "const canSend = !!text.trim() \|\| sorted.length > 0" | yes |
| t.11 | Every Review Tables screen reads the one sample store, so a second store or a screen's own array would make the chat and the table disagree. | legal-review-chat.f.open-table | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" | yes |
| t.12 | The Review Tables styles are one stylesheet the list, the Create page and the table page share. | screen.review-table | fe:clavia/reviewTables/reviewTables.css ".rt-create {" | yes |
| t.13 | The Review Tables pages are for Legal roles only, filtered by side and level, as the rail item is. | legal-review-table.r.for-the-legal-team-only | fe:clavia/railNav.ts "{ to: '/review-tables', label: 'Review Tables', icon: 'review-tables', legalOnly: true }," | yes |
| t.14 | A chat change (a column added, a document synced) has no store call a screen makes: `addColumn` and `addRow` exist but nothing calls them from a chat. | feat.review-table-chat-changes.scope.column-changes | fe:data/reviewTables.ts "documentName: string," | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of `app/src` and `backend/entities` for review_table, reviewTable, legal-review: no JSON store and no object holds one | 0 |
| used-by | grep -rn "reviewTables\|ReviewTablePage\|reviewTables.css" app/src: App.tsx, railNav.ts, the three screens, the data module and the tests | 0 |
| history | the store writes a history row on every write; nothing outside the table reads one back | 0 |
| timer | grep -n "setInterval\|setTimeout" app/src/data/reviewTables.ts: the module's own sample latency only; a reading is not timed | 0 |
| shared-code | grep -n "from '@/data/reviewTables'\|reviewTables.css" app/src: the list, the Create page, the table page and the tests all read the one module | 1 |
| copy | grep -n "duplicateReviewTable" app/src: the list's row menu, the data module and its test; no copy carries the chat | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the sample store | every Review Tables screen | `store` (app/src/data/reviewTables.ts, in memory) | a second store, or the chat column holding its own messages, would make the chat and the table disagree about the table one person just changed | legal-review-chat.f.open-table | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-chat.open-a-table.r.table-opens-beside-chat-chat-left | the table opens beside its chat: the chat on the left and the table on the right, and the chat can be hidden and shown again | no chat column exists; the route draws a back link, the name and a document count | wrong-fact |
| d.02 | t.02 | screen.review-table | the table is drawn beside its chat, the chat on the left | the route renders a placeholder with no chat and no Show chat | wrong-fact |
| d.03 | t.03 | legal-review-chat.answer-from-the-table.r.the-tables-answers-first | a question is answered from the table's answers first, counted from the cells | replies are one flat list of strings; nothing counts or cites a cell | wrong-fact |
| d.04 | t.04 | legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document | a cited cell is a chip and pressing it shows and selects the cell | no chip, citation or cell reference reaches a screen | wrong-fact |
| d.05 | t.05 | legal-review-chat.offer-suggestions.r.after-answer-suggestions-under-latest-message | up to 3 suggestions show under the latest reply | no suggestion is drawn anywhere | wrong-fact |
| d.06 | t.06 | legal-review-reading.start.r.the-reading-row-with-stop | the chat shows the reading with a bar and Stop | nothing draws a reading row, a bar or Stop | wrong-fact |
| d.07 | t.07 | legal-review-chat.answer-from-the-table.r.answer-column-still-being-read-some | a column still being read is read first, or answered from what is read | the sample's readings are a flat list no function reads | wrong-fact |
| d.08 | t.09 | none | no book row names the sample store | every read and write answers from sample data held in memory | missing-in-book |
| d.09 | t.14 | feat.review-table-chat-changes.scope.column-changes | a column added by chat is added at once with Undo | the store's `addColumn` and `addRow` exist and no chat screen calls them | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.07 and t.14: nothing of the chat column, its ask box, its answers, its citations, its suggestions, its reading row or its chat changes exists, so the code must follow the book and the prototype.
- t.08, t.09, t.10, t.11, t.12 and t.13 are already true and are only read: the no-access line, the sample store and its mark, the app's own ask box and its Send, the one store, the one stylesheet, and the Legal-only pages.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store stands in for the backend: the chat's reads and writes answer from `app/src/data/reviewTables.ts`, which keeps them in memory for the session and marks them sample data (the ticket's decision, and the store question does not fire). | no | t.03, t.09 |
| o.02 | Review mode is another ticket: the chat's Start review suggestion exists with the book's words and leads to its own ticket's screen, so this slice draws the entry only. | no | t.05 |
