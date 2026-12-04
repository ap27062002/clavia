---
slice: slice.legal-review-table-delete-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1951
made_at: 2026-12-04T02:20:00Z
status: draft
slice_kind: bug
---

# Today: a call that reaches a deleted review table still writes

The code was read on branch agent/loop-lr4a08ca16671c1d07350d0186, off origin/main (217936b408f).
No browser run was needed: this slice's behaviour is in the sample store and the table screen, and both are
read here; the delete itself and its dialog are another ticket's (the list's row ⋯ Delete says so).

## 1. The ask

> Review table lifecycle | Delete | Delete table dialog › Delete table | Anything reaching a deleted table
> saves nothing and says it is gone.

(Atlas LB-1951.) The rule it names is decided on the book's own page and asks for one thing: anything that
reaches a table after it was deleted writes nothing and closes that page with "This review table was
deleted." Nothing of it is built: no delete reaches the store from the app at all (the list's row ⋯ Delete
only says its dialog comes with LB-1988), and a write that does reach a table the store no longer holds is
written as if the table were there.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends.lb-1951 | rule-differs | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | `setAnswer` makes and pushes a new answer for any tableId with no check the table still exists, and the table's readings are left behind and go on |

Seeds given to find_touched.py: legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision this edge rule is decided by | n/a: the decision is read, not changed |
| legal-review-table | part-10-review-tables/legal-review-table/00-about.md | reads | the thing the rule is on | n/a: the thing row is read, not changed |
| legal-review-table.delete | part-10-review-tables/legal-review-table/delete.md | reads | the action whose page holds the rule | n/a: the action row is read, not changed |
| legal-review-table.delete.k.same-time | part-10-review-tables/legal-review-table/delete.md | reads | the case the rule answers | n/a: the case row is read, not changed |
| legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | part-10-review-tables/legal-review-table/delete.md | changes | the rule this slice makes the code follow | t.01, t.02, t.03, t.04, t.05, t.06 |
| legal-review-table.delete.x.grace-saves-after-the-delete | part-10-review-tables/legal-review-table/delete.md | reads | the example of a save after the delete | t.02, t.03 |
| legal-review-table.delete.x.matt-deletes-old-ndas | part-10-review-tables/legal-review-table/delete.md | reads | the example whose delete leaves the table gone | t.04, t.05 |
| legal-review-table.r.losing-access-closes-the-table-with-its-message | part-10-review-tables/legal-review-table/00-about.md | reads | the message the rule closes the page with | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the rule quotes; it is a source line of the book, not code, and no claim of this slice cites it |
| fe:data/reviewTables.ts | main | main | yes | added by reader: the one sample store; `setAnswer` writes an answer for any tableId, a reading is advanced by a write with no table check, and `deleteReviewTable` already writes nothing on a second delete |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | main | main | yes | added by reader: the table screen; it reads the table once and draws "This review table was deleted." when the read answers nothing, and its cell's Save calls `setAnswer` |
| fe:clavia/reviewTables/ReviewTablesListScreen.tsx | main | main | yes | added by reader: the list; its row ⋯ Delete only says the dialog comes with LB-1988, so no delete call reaches the store |
| fe:data/reviewTablesSample.ts | main | main | yes | added by reader: the shipped sample — `readings` and `chatReplies` are kept per table and `SAMPLE_DATA` marks every answer |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The table screen reads the table once and, when the store no longer holds it, draws "This review table was deleted." in its place. | legal-review-table.r.losing-access-closes-the-table-with-its-message | fe:clavia/reviewTables/ReviewTableScreen.tsx "This review table was deleted." | yes |
| t.02 | `setAnswer` looks for the answer of the row and column and, not finding one, makes a new answer: nothing checks the table still exists. | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | fe:data/reviewTables.ts "const found = store.answers.find" | no |
| t.03 | That new answer is pushed into the same store the table screen and the list read, so a save from a page still open on a deleted table is written. | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | fe:data/reviewTables.ts "const answer: ReviewTableAnswer = {" | no |
| t.04 | A second delete of a table already gone writes nothing: `deleteReviewTable` returns false when the table is not in the store, before touching any list. | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | fe:data/reviewTables.ts "if (at < 0) return false" | yes |
| t.05 | `deleteReviewTable` takes the table's rows, answers, comments, history, instructions and columns out of the store but leaves its readings, so a reading of a deleted table goes on. | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | fe:data/reviewTables.ts "store.instructions = store.instructions.filter" | no |
| t.06 | A running reading is advanced by a write with no check that its table still exists, so a reading's next answer after the delete is written. | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | fe:data/reviewTables.ts "r.done = Math.min(r.total, r.done + 1)" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of `app/src` and `backend/entities` for review_table, reviewTable, legal-review: no JSON store and no object holds one | 0 |
| used-by | grep -rn "reviewTables\|ReviewTableScreen\|ReviewTablesListScreen" app/src: the list, the table screen, the chat, the data module and the tests all read the one module | 0 |
| history | the store writes a history row on every write and `deleteReviewTable` clears a table's rows; nothing reads one back as proof a table was deleted | 0 |
| timer | grep -n "setInterval\|setTimeout" app/src/data/reviewTables.ts: the module's own sample latency and the screens' Undo only; no timer reads these rows | 0 |
| shared-code | grep -n "from '@/data/reviewTables'" app/src: four screens and the tests read the one sample store | 1 |
| copy | grep -n "duplicateReviewTable" app/src: the list's row menu, the data module and its test; a copy goes through `createReviewTable` and carries no readings | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the sample store | every Review Tables screen | `store` (app/src/data/reviewTables.ts, in memory) | a write that skips the table check lands in the same store the list and the table screen read, so the gone table's page and the next open show the stale write | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | a save that reaches a deleted table writes nothing | `setAnswer` makes the answer without checking the table exists | wrong-fact |
| d.02 | t.03 | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | a save that reaches a deleted table writes nothing and closes the page | the new answer is pushed into the store and the open page keeps its data | wrong-fact |
| d.03 | t.05 | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | a reading that was running or waiting stops with the table | the table's readings stay in the store and a running one goes on | wrong-fact |
| d.04 | t.06 | legal-review-table.delete.r.a-gone-table-refuses-what-an-open-page-sends | a reading's next answer on a deleted table writes nothing | the reading is advanced by a write with no check the table exists | wrong-fact |

## 7. Already true?
Answer: no
- t.02, t.03, t.05 and t.06 (d.01 to d.04): a save from a page still open on a deleted table is written, the page keeps its data, and a reading's next answer is written too.
- t.01 and t.04 are already true and are only read: the table screen already draws "This review table was deleted." when it reads nothing, and a second delete already writes nothing; what is missing is the check on the writes that do go through, and the call reaching the delete at all (o.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store stands in for the backend: every read and write answers from `app/src/data/reviewTables.ts`, which keeps them in memory for the session (the ticket's decision, Atlas LB-1951). | no | t.02, t.03, t.05, t.06 |
| o.02 | The delete itself and its dialog are another ticket's: the list's row ⋯ Delete names LB-1988, so this slice builds only the check the rule asks for, on the writes that exist today, and leaves the delete call to that ticket. | no | t.04 |
| o.03 | How a write that reaches a gone table closes the open page: the words are the rule's own message, which the table screen already shows once its read answers nothing. | no | t.01 |
