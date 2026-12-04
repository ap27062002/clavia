---
id: hard-parts.slice.legal-review-chat-answer-dates-and-order-edge
kind: hard-parts
slice: slice.legal-review-chat-answer-dates-and-order-edge
change: chg.2026-12-04.legal-review-chat-answer-dates-and-order-edge
status: draft
skill_version: git:217936b40 files:15578cd5
---

# Hard parts: slice.legal-review-chat-answer-dates-and-order-edge

Light slice: the code finder read all five sources and wrote this file itself (no judge, no review).

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 8 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.preview-column-fallback | With no column, sort or condition asked, the link's fallback can land on a preview column read for only 5 rows, because Chat Answers never fetches properties.preview | the v6 guard `it.preview != true` reads a field the column read does not load, so it is always true | code.1 | be:docs/features/review-tables/automations/review-table-chat-answers.ts "cols.find { it.preview != true && it.deleted != true }" · be:docs/features/review-tables/automations/review-table-add-columns.ts "a preview reading of the first 5 rows" | proof: a table whose first column is a preview column, a question with no column, sort or condition, and every document link names the first full (not preview) column | kept |
| hp.no-citation-at-column | The chosen column's cell can be Not found, not read yet or failed for a row, so the link opens a document at a column with no citation to jump to | one column serves every listed row; the code comment promises a jump to the first citation | code.2 | be:docs/features/review-tables/automations/review-table-chat-answers.ts "the view jumps to its first citation" | out of slice: slice.lb-1989-review-table-chat-panel | kept |
| hp.two-link-shapes | The screen must read both `#rvt-doc/<rowId>/<columnId>` and the older 2-part `#rvt-doc/<rowId>`, kept in replies saved before v6 and still made for a table with no live columns | old chat replies keep their links; the screen half is not on main (today.md o.01) | code.3 | be:docs/features/review-tables/automations/review-table-chat-answers.ts "(docCol ? '/' + docCol.id : '')" | out of slice: slice.lb-1989-review-table-chat-panel | kept |
| hp.screen-checks-who-may | Only the backend limits a Review person's document links to their own rows; the screen that opens a typed or edited `#rvt-doc` link must check legal-review-table.c.may-open-the-document again | the link is a plain hash; the rule says the name opens the document for whoever may open it, and this PR builds only the backend half | code.4, book.2 | be:docs/features/review-tables/automations/review-table-chat-answers.ts "List citable = review ? matched.findAll" · legal-review-table.c.may-open-the-document · legal-review-chat.answer-dates-and-order.k.who-may | proof: a Review person asks about the whole table, and the answer lists document links only for rows assigned to them, each 3-part; out of slice: slice.lb-1989-review-table-chat-panel | kept |
| hp.deleted-row-or-column | A row or column deleted after the reply leaves a saved link pointing at a thing that is gone; the document view must show the deleted state | v6 adds a column id that can go stale apart from the row | code.5 | be:docs/features/review-tables/automations/review-table-chat-answers.ts ".findAll { it.deleted != true }" | out of slice: slice.lb-1989-review-table-chat-panel | kept |
| hp.clavia-passes-link-unchanged | Clavia may shorten or rewrite the tool's 3-part document link, and the same instruction lives in two files that must stay alike | the fix reaches the person only when the model copies the link exactly; older chats show the 2-part shape | code.6 | be:docs/features/review-tables/agent/skill-review-table-chat.md "row's `document` link exactly as the tool gave it" · be:docs/features/review-tables/agent/clavia_review_tables_agent.instructions.md "row's `document` link exactly as the tool gave it" | proof: Clavia's small table reply carries each row's document link exactly as the tool's rows[].document, with the column id | kept |
| hp.which-column-of-several | With several columns in the small table, every name opens at the first asked column only, so the order Clavia sends columns in decides the clause | the book says "that column's clause" and only its example says which one | code.7, book.1 | be:docs/features/review-tables/automations/review-table-chat-answers.ts "Map docCol = asked.find { it != null }" · legal-review-chat.answer-dates-and-order.x.renew-before-january | proof: asked Renewal date then Notice deadline before 1 January 2027, Kestrel Freight's document link names the Renewal date column (the renewal clause) | kept |
| hp.access-gate-sibling | The gate LB \| Review Table Access (review-table-access.ts) feeds role and myId to the Review person filter behind the link | it is the one sibling the link's who-may rests on | code.8 | be:docs/features/review-tables/automations/review-table-chat-answers.ts "String role = str(gate.role)" | still agrees: v6 changes only the link string; the gate's role 'review' and myId and the citable filter are unchanged, so no change is needed | dropped |
| hp.column-read-500 | The 500-column read feeds the link's fallback column | the fallback reads the first column of this list | scale.1 | be:docs/features/review-tables/automations/review-table-chat-answers.ts "limit: 500," | still agrees: a table holds at most 100 columns (Add Columns refuses more), so 500 always reads every column | dropped |
| hp.row-read-10000 | The 10,000 row and answer reads feed the listed rows that get links | links are made from the listed rows | scale.2 | be:docs/features/review-tables/automations/review-table-chat-answers.ts "limit: 10000," | not this change: v6 adds no read, links go only on the at most 50 listed rows, and 10,000 is the book's unchanged document cap | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.two-link-shapes (the link is a string kept inside saved chat replies, in two shapes); hp.preview-column-fallback (a column field the read does not load) |
| Scale and read limits | hp.column-read-500 and hp.row-read-10000, both dropped: the limits cover the caps and v6 adds no read |
| Abuse | hp.screen-checks-who-may: a typed or edited `#rvt-doc` link skips the backend's row filter |
| Who may do it | hp.screen-checks-who-may; hp.access-gate-sibling (dropped, still agrees) |
| How it reaches people | hp.clavia-passes-link-unchanged: the link reaches the person only through the model's reply |
| Links to other things | hp.deleted-row-or-column; hp.no-citation-at-column; hp.which-column-of-several |
| History that must survive a delete | does not apply: the answer writes no history row (today.md section 5, history 0); a stale link after a delete is hp.deleted-row-or-column |
| People part way through | does not apply: the answer is one read-only call with no waits, runs or queues to be inside |
| Different behaviour per kind | hp.no-citation-at-column: Not found, Not applicable, not read and failed cells give a column with nothing to jump to |
| Two things at the same time | does not apply here beyond hp.deleted-row-or-column: Chat Answers writes nothing, so no check and write can race |
| A trigger or timer that runs twice | does not apply: no trigger or timer; the tool is called once per question and a repeat only makes the same links again |
| Old data and the move to the new rule | hp.two-link-shapes: replies saved by v5 keep the 2-part link and are never moved |
