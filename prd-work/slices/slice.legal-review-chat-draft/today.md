---
slice: slice.legal-review-chat-draft
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: loop-lb-1793
made_at: 2026-12-04T00:30:00Z
status: draft
slice_kind: bug
---

# Today: the review-table chat answers no draft, though the book decides every draft rule

## 1. The ask
> Atlas LB-1793: Review table chat answers | Drafts | The ask box › Send | Chat drafts a notice or email to a counterparty from its contract

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: legal-review-chat.draft, and its nine rules (draft-non-renewal-notice-kestrel-freight,
draft-counterparty-table-draft-non-renewal, table-chat-draft-reads-answers-needs,
notice-notice-non-renewal-counterparty-under, email-draft-counterparty-edit-before-send,
answer-drafts-isnt-verified-message-says, draft-several-renewal-reminder-ones-due,
no-counterparty-contract-name-counterparty-example, nothing-sent-drafts-copied-message-copy).

The ticket says "The book has no worked example for these rules yet. Write one in the book first." That is stale:
`prd/part-10-review-tables/legal-review-chat/draft.md` carries all nine rules at `status: decided` with five
worked examples, and both of its open questions are `status: answered`. Nothing is built (`ours: no-code-yet`), so
this is a code error and the book is not changed (build_slice step 5d).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.f.messages | part-1-chat/chat-thread/00-about.md | reads | named by legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example / named by legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy | n/a: a row this change reads and does not change |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | named by eight of the nine draft rules | n/a: a row this change reads and does not change |
| dec.2026-11-30.home-adds-the-review-table-paths | decisions/dec.2026-11-30.home-adds-the-review-table-paths.md | reads | named by legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight | n/a: a row this change reads and does not change |
| kind.review-home-message.draft-to-one-counterparty | part-10-review-tables/kinds-review-home-message.md | reads | kind calls legal-review-chat.draft | n/a: a row this change reads and does not change |
| kind.review-table-card.confirm-card | part-10-review-tables/kinds-review-table-card.md | reads | kind calls legal-review-chat.draft | n/a: a row this change reads and does not change |
| kind.review-table-message.draft | part-10-review-tables/kinds-review-table-message.md | reads | kind calls legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-repository-document.c.may-use | part-6-vault/legal-repository-document/00-about.md | reads | named by legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight | n/a: a row this change reads and does not change |
| legal-repository-document.f.counterparty | part-6-vault/legal-repository-document/00-about.md | reads | named by legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight | n/a: a row this change reads and does not change |
| legal-review-answer.f.citations | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the table-draft, email and not-verified rules | n/a: a row this change reads and does not change |
| legal-review-answer.f.review-state | part-10-review-tables/legal-review-answer/00-about.md | reads | named by legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says | n/a: a row this change reads and does not change |
| legal-review-answer.f.value | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the table-draft, notice, email and several-drafts rules | n/a: a row this change reads and does not change |
| legal-review-answer.s.not-yet-verified | part-10-review-tables/legal-review-answer/00-about.md | reads | named by legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says | n/a: a row this change reads and does not change |
| legal-review-answer.s.verified | part-10-review-tables/legal-review-answer/00-about.md | reads | named by legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says | n/a: a row this change reads and does not change |
| legal-review-chat | part-10-review-tables/legal-review-chat/00-about.md | reads | the thing every draft rule is a rule of | n/a: a row this change reads and does not change |
| legal-review-chat.draft | part-10-review-tables/legal-review-chat/draft.md | changes | seed action: the action page whose `ours: no-code-yet` this change builds | t.09 |
| legal-review-chat.draft.k.changed-while-open | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.copy | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.deleted-link | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.empty-input | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.input-while-busy | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.outside | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.outside-must-not-hold | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.outside-value | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.read-cap | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.same-time | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.server-check | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.time | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.k.who-may | part-10-review-tables/legal-review-chat/draft.md | reads | case row of legal-review-chat.draft | n/a: a row this change reads and does not change |
| legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says | part-10-review-tables/legal-review-chat/draft.md | changes | seed: an answer drafted from that is not verified is said, with its clause | t.06 |
| legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal | part-10-review-tables/legal-review-chat/draft.md | changes | seed: beside a table, a draft reads the answers it needs from the table | t.01 |
| legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight | part-10-review-tables/legal-review-chat/draft.md | changes | seed: a draft asked on Home is drafted from that document, with no table | t.02 |
| legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due | part-10-review-tables/legal-review-chat/draft.md | changes | seed: a draft to several, one per counterparty up to 5, more asks first | t.07 |
| legal-review-chat.draft.r.email-draft-counterparty-edit-before-send | part-10-review-tables/legal-review-chat/draft.md | changes | seed: an email is the lead line, then Subject, greeting, points with clauses, closing | t.05 |
| legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example | part-10-review-tables/legal-review-chat/draft.md | changes | seed: no counterparty named means Clavia asks which contract | t.08 |
| legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy | part-10-review-tables/legal-review-chat/draft.md | changes | seed: nothing is sent, and a draft is copied with the message's own Copy | t.10 |
| legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under | part-10-review-tables/legal-review-chat/draft.md | changes | seed: the notice's lead line and letter, without our own deadline | t.04 |
| legal-review-chat.draft.r.table-chat-draft-reads-answers-needs | part-10-review-tables/legal-review-chat/draft.md | changes | seed: a draft never adds a column, and reads a missing answer from the document | t.03 |
| legal-review-chat.draft.t.a-draft-to | part-10-review-tables/legal-review-chat/draft.md | reads | the lead line over an email, which the email rule quotes | n/a: a row this change reads and does not change |
| legal-review-chat.draft.t.drafts-cancelled | part-10-review-tables/legal-review-chat/draft.md | reads | the Cancel line of the N-drafts card | n/a: a row this change reads and does not change |
| legal-review-chat.draft.t.n-drafts | part-10-review-tables/legal-review-chat/draft.md | reads | the N-drafts card's question | n/a: a row this change reads and does not change |
| legal-review-chat.draft.t.not-in-the-table | part-10-review-tables/legal-review-chat/draft.md | reads | the sentence for a term read with no column | n/a: a row this change reads and does not change |
| legal-review-chat.draft.t.not-verified-check-the-clause | part-10-review-tables/legal-review-chat/draft.md | reads | the not-verified sentence | n/a: a row this change reads and does not change |
| legal-review-chat.draft.t.notice-letter | part-10-review-tables/legal-review-chat/draft.md | reads | the notice letter's own words | n/a: a row this change reads and does not change |
| legal-review-chat.draft.t.notice-of-non-renewal | part-10-review-tables/legal-review-chat/draft.md | reads | the notice's lead line | n/a: a row this change reads and does not change |
| legal-review-chat.draft.t.which-contract | part-10-review-tables/legal-review-chat/draft.md | reads | the Which contract line | n/a: a row this change reads and does not change |
| legal-review-chat.draft.x.brightline-notice-in-the-table | part-10-review-tables/legal-review-chat/draft.md | reads | the notice example the four rules quote | n/a: a row this change reads and does not change |
| legal-review-chat.draft.x.draft-an-email-to-who | part-10-review-tables/legal-review-chat/draft.md | reads | the empty-input example | n/a: a row this change reads and does not change |
| legal-review-chat.draft.x.fourteen-due-in-december | part-10-review-tables/legal-review-chat/draft.md | reads | the too-many example | n/a: a row this change reads and does not change |
| legal-review-chat.draft.x.kestrel-email-about-the-cap | part-10-review-tables/legal-review-chat/draft.md | reads | the email example the four rules quote | n/a: a row this change reads and does not change |
| legal-review-chat.draft.x.kestrel-notice-from-home | part-10-review-tables/legal-review-chat/draft.md | reads | the Home example | n/a: a row this change reads and does not change |
| legal-review-chat.history.none | part-10-review-tables/legal-review-chat/00-about.md | reads | the chat writes no history row | n/a: a row this change reads and does not change |
| legal-review-chat.keep.as-its-conversation | part-10-review-tables/legal-review-chat/00-about.md | reads | the chat keeps its conversation | n/a: a row this change reads and does not change |
| legal-review-chat.l.chat-thread | part-10-review-tables/legal-review-chat/00-about.md | reads | the link a chat holds to its thread | n/a: a row this change reads and does not change |
| legal-review-chat.l.open-table | part-10-review-tables/legal-review-chat/00-about.md | reads | the link to the table open beside the chat | n/a: a row this change reads and does not change |
| legal-review-column.f.table | part-10-review-tables/legal-review-column/00-about.md | reads | named by the no-new-column rule | n/a: a row this change reads and does not change |
| legal-review-row.f.file | part-10-review-tables/legal-review-row/00-about.md | reads | named by the no-new-column rule | n/a: a row this change reads and does not change |
| legal-review-row.f.name | part-10-review-tables/legal-review-row/00-about.md | reads | named by the table-draft and several-drafts rules | n/a: a row this change reads and does not change |
| legal-review-table.delete | part-10-review-tables/legal-review-table/delete.md | not touched | changes a link to legal-review-chat | n/a: not touched |
| legal-review-table.delete~legal-review-table.l.chat | part-10-review-tables/legal-review-table/delete.md | not touched | ripple on a link to legal-review-chat | n/a: not touched |
| legal-review-table.duplicate | part-10-review-tables/legal-review-table/duplicate.md | not touched | changes a link to legal-review-chat | n/a: not touched |
| legal-review-table.duplicate~legal-review-table.l.chat | part-10-review-tables/legal-review-table/duplicate.md | not touched | ripple on a link to legal-review-chat | n/a: not touched |
| legal-review-table.l.chat | part-10-review-tables/legal-review-table/00-about.md | reads | the link from a table to its chat | n/a: a row this change reads and does not change |
| legal-review-table.rename | part-10-review-tables/legal-review-table/rename.md | not touched | changes a link to legal-review-chat | n/a: not touched |
| legal-review-table.rename~legal-review-table.l.chat | part-10-review-tables/legal-review-table/rename.md | not touched | ripple on a link to legal-review-chat | n/a: not touched |
| legal-review-table.start-from-a-question | part-10-review-tables/legal-review-table/start-from-a-question.md | not touched | changes a link to legal-review-chat | n/a: not touched |
| legal-review-table.start-from-a-question~legal-review-table.l.chat | part-10-review-tables/legal-review-table/start-from-a-question.md | not touched | ripple on a link to legal-review-chat | n/a: not touched |
| legal-review-table.start-from-a-template | part-10-review-tables/legal-review-table/start-from-a-template.md | not touched | changes a link to legal-review-chat | n/a: not touched |
| legal-review-table.start-from-a-template~legal-review-table.l.chat | part-10-review-tables/legal-review-table/start-from-a-template.md | not touched | ripple on a link to legal-review-chat | n/a: not touched |
| legal-review-table.start-from-found-documents | part-10-review-tables/legal-review-table/start-from-found-documents.md | not touched | changes a link to legal-review-chat | n/a: not touched |
| legal-review-table.start-from-found-documents~legal-review-table.l.chat | part-10-review-tables/legal-review-table/start-from-found-documents.md | not touched | ripple on a link to legal-review-chat | n/a: not touched |
| legal-review-table.start-from-sent-documents | part-10-review-tables/legal-review-table/start-from-sent-documents.md | not touched | changes a link to legal-review-chat | n/a: not touched |
| legal-review-table.start-from-sent-documents~legal-review-table.l.chat | part-10-review-tables/legal-review-table/start-from-sent-documents.md | not touched | ripple on a link to legal-review-chat | n/a: not touched |
| screen.composer.send | screens/part-1-chat.md | reads | control calls legal-review-chat.draft | n/a: a row this change reads and does not change |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the draft rules quote; it is a source line of the book, not code, and no claim of this slice cites it |
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store; `chatAnswerIdFor` picks one fixed answer by keyword and has no draft, notice or email branch, and `answerInChat` writes that answer as Clavia's turn |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: the fixed sample answers; none of them is a notice, an email, a not-verified line or a drafts card |
| fe:clavia/reviewTables/ReviewTableChat.tsx | n/a | n/a | yes | added by reader: the chat column; it renders whatever `answerInChat` returns and draws no Copy under a reply |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: part-1's thread screen, whose Copy under a message is the one the book names |
| fe:clavia/home/HomeScreen.tsx | n/a | n/a | yes | added by reader: Home, which mounts the platform's own copilot and has no draft path of this app |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The chat beside a table picks one fixed answer by keyword and has no draft, notice or email branch: a draft message falls through to the last answer, `table-read`. | legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal | fe:data/reviewTables.ts "return 'table-read'" | no |
| t.02 | On Home there is no draft path of this app: Home mounts the platform's own copilot, so no code here drafts a notice from a counterparty's document. | legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight | fe:clavia/home/HomeScreen.tsx "const ClaviaCopilot = lazyWithReload(() => import('@/clavia/assistant/ClaviaCopilot'))" | no |
| t.03 | The sample answers hold no term read with no column: no answer says it read a term from a clause outside the table, and no answer adds a column for a draft. | legal-review-chat.draft.r.table-chat-draft-reads-answers-needs | fe:data/reviewTablesSample.ts "'offer-card': {" | no |
| t.04 | No sample answer is a notice letter: no answer holds a Subject line, a greeting or a signature. | legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under | fe:data/reviewTablesSample.ts "'Reading them now, then answering.'" | no |
| t.05 | No sample answer drafts an email: no answer holds the lead line over a draft, a Subject, the points with their clauses and a closing. | legal-review-chat.draft.r.email-draft-counterparty-edit-before-send | fe:data/reviewTablesSample.ts "'I found 3 documents. Adding them reads" | no |
| t.06 | No sample answer says an answer it drafted from is not verified: no answer names a clause to check. | legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says | fe:data/reviewTablesSample.ts "'It is filling in row by row" | no |
| t.07 | No sample answer drafts to several counterparties and no card offers to write N drafts: the only confirm card is the add-documents card. | legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due | fe:data/reviewTablesSample.ts "question: 'Add 3 documents" | no |
| t.08 | No sample answer asks which contract: the keyword match has no counterparty test and falls through to the last answer. | legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example | fe:data/reviewTables.ts "const t = text.toLowerCase()" | no |
| t.09 | The chat column draws Clavia's answer from whatever `answerInChat` returns and adds no control of its own, so a draft reply needs no new control. | legal-review-chat.draft | fe:clavia/reviewTables/ReviewTableChat.tsx "const reply = await answerInChat(table.id, words)" | yes |
| t.10 | The table chat column draws no Copy under a reply: the app's own Copy sits in part-1's thread screen, and the chat column's markup holds none. | legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy | fe:clavia/chat/ThreadScreen.tsx "<Act label=\"Copy\" g=\"copy\" onClick={() => copy(m.text)} />" | no |
| t.11 | Every Review Tables screen reads the one sample store, which is module state, so a draft answer held in the chat column instead of the store would drift from the table. | legal-review-chat | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" | yes |
| t.12 | Every read and write of the chat answers from sample data held in memory and marked sample, with no backend. | none | fe:data/reviewTablesSample.ts "export const SAMPLE_DATA = true" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of `app/src` and `backend/entities` for a stored draft, notice or email answer: no JSON store and no object holds one | 0 |
| used-by | grep -rn "chatAnswerIdFor\|answerInChat\|askInChat\|sayInChat" app/src: the store itself and ReviewTableChat only, and no delete check reads one | 0 |
| history | grep -rn "history" app/src/data/reviewTables.ts: the store writes a history row on a table write, and no chat turn writes or reads one | 0 |
| timer | grep -n "setTimeout\|setInterval" app/src/clavia/reviewTables/ReviewTableChat.tsx: the chat's one timer, which lands the answer after the reading row | 1 |
| shared-code | grep -rn "from '@/data/reviewTables'" app/src: every Review Tables screen and the chat column read the one store | 1 |
| copy | grep -rn "Copy\|copy(" app/src/clavia: the app's Copy lives in part-1's thread screen, and no copy carries a chat reply | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | timer | the chat column | the fixed answer | `window.setTimeout` in app/src/clavia/reviewTables/ReviewTableChat.tsx (in memory) | a draft answer written outside this timer would land before the reading row finishes, or twice | legal-review-chat.draft.r.email-draft-counterparty-edit-before-send | fe:clavia/reviewTables/ReviewTableChat.tsx "window.setTimeout(async () => {" |
| h.02 | shared-code | the sample store | every Review Tables screen | `store` (app/src/data/reviewTables.ts, in memory) | a draft answer kept in the chat column instead of the store would drift from the table the person just changed | legal-review-chat.draft | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
| h.03 | copy | the chat column | a copied draft | none stored; the app's Copy is in app/src/clavia/chat/ThreadScreen.tsx | a second Copy control in the chat column would drift from part-1's message Copy the book names | legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy | fe:clavia/chat/ThreadScreen.tsx "<Act label=\"Copy\" g=\"copy\" onClick={() => copy(m.text)} />" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal | beside a table a draft reads the answers it needs from that counterparty's row | no draft branch exists; a draft message falls to the last answer | wrong-fact |
| d.02 | t.02 | legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight | a draft asked on Home is drafted from that counterparty's Repository document, with no table | Home mounts the platform's copilot and this app has no Home draft path | wrong-fact |
| d.03 | t.03 | legal-review-chat.draft.r.table-chat-draft-reads-answers-needs | an answer with no column is read from the document, citing the clause, and no column is added | no answer says it read a term outside the table | wrong-fact |
| d.04 | t.04 | legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under | a notice of non-renewal is the lead line then the letter, without our own deadline | no sample answer is a notice letter | wrong-fact |
| d.05 | t.05 | legal-review-chat.draft.r.email-draft-counterparty-edit-before-send | an email is the lead line, then Subject, greeting, the points with their clauses and a closing | no sample answer drafts an email | wrong-fact |
| d.06 | t.06 | legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says | an answer drafted from that is not verified is said, with the clause to check | no sample answer names a clause to check | wrong-fact |
| d.07 | t.07 | legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due | one draft per counterparty up to 5, and above 5 a confirm card first | no answer drafts to several and no card offers to write N drafts | wrong-fact |
| d.08 | t.08 | legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example | with no counterparty named, Clavia writes no draft and asks which contract | no answer asks which contract | wrong-fact |
| d.09 | t.10 | legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy | a draft is copied with the message's own Copy | the table chat column draws no Copy under a reply | wrong-fact |
| d.10 | t.12 | none | no book row names the sample store | every chat read and write answers from sample data in memory | missing-in-book |

## 7. Already true?
Answer: no
- t.01 to t.08 and t.10: nothing of a draft exists — no branch, no notice, no email, no not-verified line, no drafts card, no Which contract reply and no Copy — so the code must follow the book.
- t.09, t.11 and t.12 are already true and are only read: the chat column renders whatever the store returns, every screen reads the one sample store, and the sample data is marked sample.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store stands in for the backend: the draft's reads and writes answer from `app/src/data/reviewTables.ts`, which keeps them in memory for the session and marks them sample data (the ticket's decision, and the store question does not fire). | no | t.12 |
| o.02 | The Copy under a draft is part-1's message Copy, and the chat column draws none today: this slice adds the draft answer and leaves the message's own Copy to the part-1 surface the book names, rather than drawing a second Copy in the chat column. | no | t.10 |
| o.03 | On Home the draft is the platform copilot agent's answer, not this store's: this slice builds the beside-a-table draft answers in the sample store, and the Home path stays with the agent the ticket's parent work uses. | no | t.02 |
