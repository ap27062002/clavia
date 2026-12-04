---
id: hard-parts.lb-1793-legal-review-chat-draft
kind: hard-parts
slice: slice.legal-review-chat-draft
change: chg.2026-12-04.legal-review-chat-draft
status: done
---

# Hard parts: slice.legal-review-chat-draft

The change adds the draft family of fixed chat answers beside a table: a notice of non-renewal read from a
counterparty's row or its document, an email with Subject, greeting, points and clauses, the not-verified
lines, the Which contract reply, and the Write N drafts confirm card. Everything reads and writes the one
sample store, and the chat column already renders whatever the store returns. This is a light slice (no door
word, no screen id, no one-way row), so one code finder writes the hard parts.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | `prd/part-10-review-tables/legal-review-chat/draft.md` | finders/book.md | 0 |
| code | app/src/data/reviewTables.ts, reviewTablesSample.ts and the chat column | finders/code.md | 4 |
| reference | none: Legal Brain copies no product; the prototype is the screens source | finders/reference.md | 0 |
| findings | prd-work/findings | finders/findings.md | 0 |
| scale | none: the sample holds six tables and the chat reads them in one pass | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.answer-order | A draft branch must be tested ahead of the generic column test, or a draft message is answered as a column change | `chatAnswerIdFor` tests sync, documents, column, review and term words in order; a draft word is untested and the word add would catch a draft asking to add a clause | code.1 | fe:data/reviewTables.ts "return 'table-read'" | proof: a draft message beside a table gets a notice or an email, never the table-read answer | kept |
| hp.answer-shape | The notice and the email need a body of several blocks, and the several-drafts card a label carrying N, where the sample answer shape holds one body and one optional card | the book's notice is a lead line then a whole letter, and the card says Write N drafts; `ChatAnswer` has no field for a counted card label | code.2 | fe:data/reviewTablesSample.ts "export interface ChatAnswer {" | proof: the notice draws its lead line, its letter and its signature, and the card says Write N drafts | kept |
| hp.one-answer-timer | The answer lands through one `setTimeout` after the reading starts, so a draft written outside that path lands twice or before the reading row ends | `send` writes the person's turn, starts a reading, then answers in the timer; a second path would break the order the book's answers-first rule sets | code.3 | fe:clavia/reviewTables/ReviewTableChat.tsx "window.setTimeout(async () => {" | proof: one draft answer lands per message, after the reading row | kept |
| hp.one-store | Every read and write goes through the one module-level sample store, so a draft answer kept in the chat column would drift from the table the person just changed | `let store: SampleStore = createSampleStore()` is one in-memory copy shared by every screen and the chat | code.4 | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" | proof: a draft read after a column was added by chat sees the added column | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.answer-shape: the sample answer shape is the only stored shape this change touches, and it is in memory for the session |
| Scale and read limits | does not apply: the sample holds six tables, a handful of rows each and one answer list per table, and the chat reads them in one pass with no paging |
| Abuse | does not apply: nothing here is reachable by a caller who skips the screen, and every draft read answers from the same sample whoever asks |
| Who may do it | does not apply: the draft rules are decided for the Legal roles the chat already serves, and the slice changes no who-may row |
| How it reaches people | does not apply: the book's own rule is that nothing is sent; the draft is Clavia's reply and the person copies it themselves |
| Links to other things | hp.one-store: the draft reads the table's own answers and the counterparty's document, and the one store is what keeps those reads true |
| History that must survive a delete | does not apply: the chat writes no history row (`legal-review-chat.history.none`) and a draft stores nothing of its own |
| People part way through | does not apply: the draft writes no history row, reaches no part-way state and edits no list of kinds |
| Different behaviour per kind | hp.answer-order: the message kinds are the one place behaviour differs, and the draft branch must come before the generic column test |
| Two things at the same time | hp.one-answer-timer: the one timer is what orders the reading row and the answer, so two drafts cannot land out of order |
| A trigger or timer that runs twice | hp.one-answer-timer: the answer timer is the one repeat risk, and it runs once per message |
| Old data and the move to the new rule | does not apply: the sample store is rebuilt fresh each session and there is no stored draft anywhere to move |
