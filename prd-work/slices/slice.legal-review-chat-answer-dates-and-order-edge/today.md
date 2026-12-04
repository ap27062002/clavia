---
slice: slice.legal-review-chat-answer-dates-and-order-edge
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: rt-exports-reader
made_at: 2026-12-04T09:20:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-30.review-tables-feature
skill_version: git:217936b40 files:15578cd5
---

# Today: a document name in a chat answer table opened the document, but not at the column's clause

Read on QA (qa.unifyapps.com) on 2026-12-04, from the Review Tables exports in this PR
(`backend/docs/features/review-tables/`) and the fix ledger `ledger-fix-1871-1792.json`. Before v6, LB | Review
Table Chat Answers v5 wrote each row's link as `'#rvt-doc/' + r.id`, with no column (the export's git history on
branch review-tables-full), so the document opened at its top, not at the clause.

Start checks (check-today start_checks.py, 2026-12-04): two lines stop and are left as they are. "stop automation": the
repo keeps no `backend/entities/WORKFLOW_DEFINITION/<id>_<version>.json` export of this automation; its export is the
TypeScript file in `backend/docs/features/review-tables/automations/` read here, and sync_items.py was not run from this
worktree on purpose (it writes the main checkout's backend/). "stop sign-in": this worktree has no TEST_SESSION_COOKIE,
so no deployed test row was run from it; the tests are the ones in the ledgers. Open PR, questions: ok.

## 1. The ask

> Atlas LB-1792: In a chat answer table, a name opens the document at its clause.

Atlas LB-1792 (Book id slice.legal-review-chat-answer-dates-and-order-edge). No gap row: the book rows were written by
chg.2026-11-30.review-tables-feature and are decided; the code must follow them.

Seeds given to find_touched.py: legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | part-10-review-tables/legal-review-chat/answer-dates-and-order.md | changes | seed: the link must carry the column | t.01, t.02, t.03 |
| legal-review-chat.answer-dates-and-order.k.who-may | part-10-review-tables/legal-review-chat/answer-dates-and-order.md | changes | the edge case row that names the seed | t.04 |
| legal-review-chat.answer-dates-and-order.x.renew-before-january | part-10-review-tables/legal-review-chat/answer-dates-and-order.md | reads | the example; its happy path is built by slice.legal-review-chat-answer-dates-and-order | t.02 |
| legal-review-chat.answer-dates-and-order | part-10-review-tables/legal-review-chat/answer-dates-and-order.md | reads | the action the seed sits on; built by slice.legal-review-chat-answer-dates-and-order | n/a: action page, its rules carry the claims |
| legal-review-chat | part-10-review-tables/legal-review-chat/00-about.md | reads | the thing; built by slice.legal-review-chat-open-a-table | n/a: thing page |
| legal-review-table.c.may-open-the-document | part-10-review-tables/legal-review-table/00-about.md | changes | who the link opens the document for | t.04 |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision on the seed | n/a: a decision page |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | the PM request the seed quotes; not code |
| be:docs/features/review-tables/automations/review-table-chat-answers.ts | n/a | n/a | yes | added by reader: LB \| Review Table Chat Answers (6b11a0c052d0f03f2988afd0) v6, deploy 4 |
| be:docs/features/review-tables/agent/skill-review-table-chat.md | n/a | n/a | yes | added by reader: skill review-table-chat v8 (live), how Clavia passes the link on |
| be:docs/features/review-tables/automations/review-table-access.ts | n/a | n/a | yes | added by reader: the gate that limits a Review person's rows |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Each answer row's document link now names the row and a column: `#rvt-doc/<rowId>/<columnId>`. | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | be:docs/features/review-tables/automations/review-table-chat-answers.ts "document: '#rvt-doc/' + r.id + (docCol" | yes |
| t.02 | The column is the one asked about, else the sort column, else a condition's column, else the first answer column. | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | be:docs/features/review-tables/automations/review-table-chat-answers.ts "Map docCol = asked.find { it != null } ?: sortCol" | yes |
| t.03 | Clavia passes the tool's link on unchanged in the small table (skill v8). | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | be:docs/features/review-tables/agent/skill-review-table-chat.md "unchanged (`#rvt-doc/<rowId>/<columnId>`, opening the document at that column's clause)" | yes |
| t.04 | A Review person's answer rows list only their own rows, so a link is given only for a document they may open. | legal-review-table.c.may-open-the-document | be:docs/features/review-tables/automations/review-table-chat-answers.ts "a Review person's list holds only their own rows" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the link is a string in the tool's answer, never stored; grep for rvt-doc in the exports | 1 |
| used-by | grep for rvt-doc: Chat Answers and the chat skill and agent instructions | 0 |
| history | the answer writes no history | 0 |
| timer | none | 0 |
| shared-code | none: docCol is local to Chat Answers | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | a chat answer row | the document view at a column | the reply's markdown link, `#rvt-doc/<rowId>/<columnId>` | a screen that reads only `#rvt-doc/<rowId>` ignores the column; the screen side is not in this PR (o.01) | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document | be:docs/features/review-tables/automations/review-table-chat-answers.ts "document: '#rvt-doc/' + r.id" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: part

The backend half is true now (t.01, t.02, t.03, t.04): v6 is live on QA. The screen half, opening the document view
at that column, is in the app code of branch review-tables-full, not in this PR and not on main (o.01).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The app must read `#rvt-doc/<rowId>/<columnId>` and open the document view at that column; main's app has no such link reader. It ships with the Review Tables app PR, not this backend-only PR. | no | t.01 |
