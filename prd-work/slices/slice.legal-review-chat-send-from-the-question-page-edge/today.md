---
slice: slice.legal-review-chat-send-from-the-question-page-edge
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: loop-lb-2011
made_at: 2026-12-03T21:20:00Z
status: draft
slice_kind: bug
---

# Today: the Start in chat page is there, but what was typed is not kept as a draft

The code was read on origin/main (bc6d07a42d6).

## 1. The ask
> Start in chat page: What do you want to find out? › Send | An example question sends at once, and
> typed words stay as a draft

(Atlas LB-2011, parent LB-1985.) An example question, an empty box and a draft: pressing an example
question sends it at once, Send stays off while the box is empty or holds spaces only, and what was
typed and left unsent is kept as a draft in that browser.

Seeds given to find_touched.py: legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft,
legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out,
target.review-table-documents-limit.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-review-chat | part-10-review-tables/legal-review-chat/00-about.md | reads | thing of the two seed rules | n/a: thing row, no behaviour of its own |
| legal-review-chat.send-from-the-question-page | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | reads | the action the page drives | t.01 |
| legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | changes | seed: the rule for the page's title, line, ask box, scope and examples | t.01 |
| legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | changes | seed: an example sends at once, Send off with no words, a draft kept in the browser | t.02, t.03, t.04 |
| legal-review-chat.send-from-the-question-page.k.empty-input | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | reads | the empty-input case the edge rule answers | t.02 |
| legal-review-chat.send-from-the-question-page.t.what-do-you-want-to-find-out | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | reads | the page's title, word for word | t.01 |
| legal-review-chat.send-from-the-question-page.t.ask-a-question | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | reads | the page's line, word for word | t.01 |
| legal-review-chat.send-from-the-question-page.t.all-sources | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | reads | the scope's words | t.01 |
| legal-review-chat.send-from-the-question-page.x.grace-asks-about-ndas | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | reads | the happy-path example the page must satisfy | t.01 |
| legal-review-chat.send-from-the-question-page.x.only-spaces | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | reads | the empty-input example the edge rule answers | t.02 |
| chat-turn.f.text | part-1-chat/chat-turn/00-about.md | reads | named by both seed rules: the field the question is typed into | n/a: field row, no behaviour of its own |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision the edge rule is decided by | n/a: decision page |
| dec.2026-12-02.start-in-chat-is-question-first | decisions/dec.2026-12-02.start-in-chat-is-question-first.md | reads | the decision the page rule is decided by | n/a: decision page |
| target.review-table-documents-limit | part-0-front/goals-duties-cost.md | reads | the target the ticket names for the search these questions run | t.05 |
| screen.review-question-page | screens/part-10-review-tables.md | reads | added by reader: the page the ticket builds | t.01 |
| screen.review-tables-list.new-start-in-chat | screens/part-10-review-tables.md | reads | added by reader: the menu item that opens the page | t.01 |
| screen.review-question-page.ask-box | screens/part-10-review-tables.md | reads | added by reader: the one ask box under the title | t.01 |
| screen.review-question-page.scope | screens/part-10-review-tables.md | reads | added by reader: the scope reading All sources | t.01 |
| screen.review-question-page.example | screens/part-10-review-tables.md | reads | added by reader: the example questions to start from | t.03 |
| screen.review-question-page.send | screens/part-10-review-tables.md | reads | added by reader: Send, off while the box holds no words | t.02 |
| legal-review-chat.send-from-the-question-page.r.send-starts-the-table-from-the-question | part-10-review-tables/legal-review-chat/send-from-the-question-page.md | reads | added by reader: the rule Send follows | t.03 |
| legal-review-table.start-from-a-question.r.legal-people-only | part-10-review-tables/legal-review-table/start-from-a-question.md | reads | added by reader: who may start a table from a question | n/a: not changed; the page shows only to Legal roles |
| legal-review-table.start-from-a-question.r.all-sources-is-searched | part-10-review-tables/legal-review-table/start-from-a-question.md | reads | added by reader: what the scope reads and searches | n/a: not changed; the scope's words are what this slice draws |
| feat.review-table-start.scope.question-first | part-10-review-tables/feature-review-table-start.md | reads | added by reader: the feature this action belongs to | n/a: feature row, no behaviour of its own |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:App.tsx | n/a | n/a | yes | the Shell's routes: `/review-tables/new` draws `CreateReviewTablePage` behind `LegalOnly`, so the question-first page has a route |
| fe:clavia/reviewTables/CreateReviewTablePage.tsx | n/a | n/a | yes | the page itself: the question mode (`mode === 'question'`) draws the title, the line, the ask box, All sources and the example buttons; Send is off via `sendIsOn`; an example calls `sendQuestion` at once; the draft effect returns early unless `mode === 'create'` |
| fe:clavia/reviewTables/createPageModel.ts | n/a | n/a | yes | `sendIsOn` trims the text, so an empty box or three spaces leaves Send off |
| fe:clavia/reviewTables/ReviewTablesListScreen.tsx | n/a | n/a | yes | the New review table menu: Start in chat opens `/review-tables/new` with `{ question: true }` |
| fe:data/reviewTables.ts | n/a | n/a | yes | `startFromQuestion` answers the found documents and the proposed columns from the sample store; an empty question throws `ReviewTablesNotYet` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Start in chat page exists: `CreateReviewTablePage` in question mode draws the title What do you want to find out?, the line, one ask box, All sources under it and the example questions, and New review table > Start in chat opens it with `{ question: true }` behind `LegalOnly`. | screen.review-question-page | fe:clavia/reviewTables/CreateReviewTablePage.tsx "if (mode === 'question') {" · fe:clavia/reviewTables/ReviewTablesListScreen.tsx "else navigate('/review-tables/new', { state: { question: true } })" | yes |
| t.02 | Send is off while the box is empty or holds spaces only: the button's `disabled` is `!sendIsOn(text, [])`, and `sendIsOn` trims the text before it judges. | legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft | fe:clavia/reviewTables/CreateReviewTablePage.tsx "disabled={!sendIsOn(text, [])" · fe:clavia/reviewTables/createPageModel.ts "return text.trim().length > 0" | yes |
| t.03 | An example question sends at once: each example button calls `sendQuestion(q)` on its press, the same function the form's submit uses for a typed question. | legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft | fe:clavia/reviewTables/CreateReviewTablePage.tsx "onClick={() => void sendQuestion(q)}" | yes |
| t.04 | Nothing keeps what was typed: the draft effect writes to the browser store only when `mode === 'create'`, so on the question-first page nothing typed is written and nothing comes back. | legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft | fe:clavia/reviewTables/CreateReviewTablePage.tsx "if (stage !== 'ask' \|\| mode !== 'create') return" · fe:clavia/reviewTables/CreateReviewTablePage.tsx "writeDraft(me.id, text, chips)" | no |
| t.05 | The sample store answers a question with a handful of documents, far under the 10,000-document target, and the page sends one question per press, so nothing here can make a table exceed it. | target.review-table-documents-limit | fe:data/reviewTables.ts "const found = SAMPLE_QUESTION_DOCUMENTS.map" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grepped `app/src/data/reviewTables*.ts` and the inventory's `json_id_paths` for a review-table, chat or draft id kept inside JSON; the sample store keeps every id in plain arrays, and no JSON field holds one | 0 |
| used-by | grepped `app/src` for `sendQuestion`, `readDraft` and `writeDraft`: the page is the only caller of each | 0 |
| history | grepped `app/src/clavia/reviewTables` and `app/src/data/reviewTables.ts` for a history write; the sample history rows are written only by `touch()`, which the page never calls | 0 |
| timer | grepped `app/src/data/reviewTables.ts` and the Review Tables screens for a timeout, poll or scheduled job; the page's timers only step the reading screens, and none reads the draft | 0 |
| shared-code | `readDraft`/`writeDraft`/`DRAFT_KEY` live in `CreateReviewTablePage.tsx` alone and are reached by no other screen | 0 |
| copy | grepped `app/src` for a copy or clone of the question page or its draft; none exists | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft | when the person leaves the page without sending, what was typed is kept as a draft in that browser | the draft effect returns early unless `mode === 'create'`, so on the question-first page nothing typed is written and nothing comes back | wrong-fact |

## 7. Already true?
Answer: part
- t.01, t.02, t.03 are already true: the question-first page exists with its title, line, ask box, All sources and examples; Send is off with no words; and an example sends at once through the same `sendQuestion` a typed send uses. The code must follow the book here, and it already does.
- t.04 is the part to build: the draft is kept on the Create page (`mode === 'create'`) but not on the question-first page.
- t.05 is already true and is only read.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The draft's store and key are not named by the book; the Create page already keeps it in `window.localStorage` under `clavia.reviewTables.createDraft.<personId>`, and the question-first page should use the same store and key so the typed words come back (legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft, decided). | no | t.04 |
