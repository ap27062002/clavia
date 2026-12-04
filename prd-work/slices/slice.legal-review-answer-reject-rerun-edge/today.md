---
slice: slice.legal-review-answer-reject-rerun-edge
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1831
made_at: 2026-12-03T23:15:00Z
status: draft
slice_kind: bug
---

# Today: a Reject's History line says "rejected a new reading", not the book's words

The code was read on branch agent/loop-lr0dd04438f23442015af48ad9, off origin/main (f71b6e13374).

## 1. The ask
> Review table reading | Accept and reject | Cell card › Reject ✕ | Rejecting a re-run's answer shows no
> message and offers no Undo

(Atlas LB-1831.) The book's rule
legal-review-answer.reject-rerun.r.no-message-after-a-reject is decided and right, and the code follows it
for the message: the cell card's Reject shows no toast and no Undo. The one gap the ticket's read-back
names is History's line: the book's screen text legal-review-answer.reject-rerun.t.history-kept reads
`kept <old> over the re-run <new>`, and the sample store writes `rejected a new reading` instead. The
waiting reading is already dropped, so another re-run reads it again.

Seeds given to find_touched.py: legal-review-answer.reject-rerun.r.no-message-after-a-reject,
legal-review-answer.reject-rerun, screen.review-side-panel.tab-history.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision the no-message rule is decided by | n/a: the decision is read, not changed |
| kind.legal-review-answer-event.kept-over-rerun | part-10-review-tables/kinds-legal-review-answer-event.md | reads | the kind of History line a Reject writes | n/a: the kind row is read, not changed |
| kind.legal-review-rerun-outcome.different | part-10-review-tables/kinds-legal-review-rerun-outcome.md | reads | the reading a re-run waits with | n/a: the kind row is read, not changed |
| legal-review-answer | part-10-review-tables/legal-review-answer/00-about.md | reads | the thing the Reject changes | n/a: the thing row is read, not changed |
| legal-review-answer.c.is-counted | part-10-review-tables/legal-review-answer/00-about.md | reads | the count a waiting reading has no part in | n/a: the condition row is read, not changed |
| legal-review-answer.c.is-in-the-queue | part-10-review-tables/legal-review-answer/00-about.md | reads | the queue a Reject leaves alone | n/a: the condition row is read, not changed |
| legal-review-answer.c.verify-all-takes-it | part-10-review-tables/legal-review-answer/00-about.md | reads | Verify all, which a Reject does not touch | n/a: the condition row is read, not changed |
| legal-review-answer.f.waiting-reading | part-10-review-tables/legal-review-answer/00-about.md | reads | the field a Reject empties | n/a: the field row is read, not changed |
| legal-review-answer.history.events | part-10-review-tables/legal-review-answer/00-about.md | reads | the History rule a Reject's line is written under | n/a: the history row is read, not changed |
| legal-review-answer.keep.with-its-row-and-column | part-10-review-tables/legal-review-answer/00-about.md | reads | the keep rule a Reject leaves as it is | n/a: the keep row is read, not changed |
| legal-review-answer.l.column | part-10-review-tables/legal-review-answer/00-about.md | reads | the column an answer belongs to | n/a: the link row is read, not changed |
| legal-review-answer.l.flagged-by | part-10-review-tables/legal-review-answer/00-about.md | reads | the flag a Reject leaves as it is | n/a: the link row is read, not changed |
| legal-review-answer.l.row | part-10-review-tables/legal-review-answer/00-about.md | reads | the row an answer belongs to | n/a: the link row is read, not changed |
| legal-review-answer.l.verified-by | part-10-review-tables/legal-review-answer/00-about.md | reads | the verification a Reject leaves as it is | n/a: the link row is read, not changed |
| legal-review-answer.reject-rerun | part-10-review-tables/legal-review-answer/reject-rerun.md | changes | added by reader: the action whose History line the code must follow | t.01, t.02 |
| legal-review-answer.reject-rerun.k.changed-while-open | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | the case a change by others shows live | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.k.copy | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | n/a: a waiting reading is never copied | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.k.deleted-link | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | the case an act on a removed answer changes nothing | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.k.empty-input | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | n/a: Reject takes no input | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.k.outside | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | n/a: nothing is sent and no one is notified | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.k.read-cap | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | n/a: it reads one answer and its one row | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.k.read-only | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | the case only who may review the row acts | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.k.same-time | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | the case two review acts at once | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.k.server-check | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | the case only who may review the row acts | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.k.time | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | the case the no-message rule names | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.k.who-may | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | the case only who may review the row acts | n/a: the case row is read, not changed |
| legal-review-answer.reject-rerun.r.no-message-after-a-reject | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | the rule the card's Reject already follows | n/a: the rule is right and is read, not changed |
| legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | the rule the History line is written under | n/a: the rule is right and is read, not changed |
| legal-review-answer.reject-rerun.t.history-kept | part-10-review-tables/legal-review-answer/reject-rerun.md | changes | the screen text the History line must read | t.01, t.04 |
| legal-review-answer.reject-rerun.x.grace-keeps-1-mar | part-10-review-tables/legal-review-answer/reject-rerun.md | reads | the example the ticket quotes | n/a: the example is read, not changed |
| legal-review-answer.s.flagged | part-10-review-tables/legal-review-answer/00-about.md | reads | a state a Reject leaves as it is | n/a: the state row is read, not changed |
| legal-review-answer.s.not-yet-verified | part-10-review-tables/legal-review-answer/00-about.md | reads | a state a Reject leaves as it is | n/a: the state row is read, not changed |
| legal-review-answer.s.verified | part-10-review-tables/legal-review-answer/00-about.md | reads | the state the kept answer stays in | n/a: the state row is read, not changed |
| legal-review-comment.add | part-10-review-tables/legal-review-comment/add.md | reads | a comment on the answer a Reject leaves alone | n/a: the action is read, not changed |
| legal-review-comment.add~legal-review-comment.l.answer | part-10-review-tables/legal-review-comment/add.md | reads | the ripple row of that link | n/a: the ripple row is read, not changed |
| legal-review-comment.delete | part-10-review-tables/legal-review-comment/delete.md | reads | the comments an answer keeps through a Reject | n/a: the action is read, not changed |
| legal-review-comment.delete~legal-review-comment.l.answer | part-10-review-tables/legal-review-comment/delete.md | reads | the ripple row of that link | n/a: the ripple row is read, not changed |
| legal-review-comment.edit | part-10-review-tables/legal-review-comment/edit.md | reads | the comments an answer keeps through a Reject | n/a: the action is read, not changed |
| legal-review-comment.edit~legal-review-comment.l.answer | part-10-review-tables/legal-review-comment/edit.md | reads | the ripple row of that link | n/a: the ripple row is read, not changed |
| legal-review-comment.l.answer | part-10-review-tables/legal-review-comment/00-about.md | reads | the link from a comment to the answer | n/a: the link row is read, not changed |
| legal-review-comment.reopen | part-10-review-tables/legal-review-comment/reopen.md | reads | the comments an answer keeps through a Reject | n/a: the action is read, not changed |
| legal-review-comment.reopen~legal-review-comment.l.answer | part-10-review-tables/legal-review-comment/reopen.md | reads | the ripple row of that link | n/a: the ripple row is read, not changed |
| legal-review-comment.reply | part-10-review-tables/legal-review-comment/reply.md | reads | the comments an answer keeps through a Reject | n/a: the action is read, not changed |
| legal-review-comment.reply~legal-review-comment.l.answer | part-10-review-tables/legal-review-comment/reply.md | reads | the ripple row of that link | n/a: the ripple row is read, not changed |
| legal-review-comment.resolve | part-10-review-tables/legal-review-comment/resolve.md | reads | the comments an answer keeps through a Reject | n/a: the action is read, not changed |
| legal-review-comment.resolve~legal-review-comment.l.answer | part-10-review-tables/legal-review-comment/resolve.md | reads | the ripple row of that link | n/a: the ripple row is read, not changed |
| screen.review-cell-card.reject | screens/part-10-review-tables.md | reads | the control that starts a Reject from the card | n/a: the control row is read, not changed |
| screen.review-document-view.entry-reject | screens/part-10-review-tables.md | reads | the control that starts a Reject from the document view | n/a: the control row is read, not changed |
| screen.review-side-panel.tab-history | screens/part-10-review-tables.md | reads | the screen text the History line is drawn on | n/a: the screen-text row is read, not changed by this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store; `rejectRerun` clears the answer's waiting reading and writes History `rejected a new reading` |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: the sample data; `SAMPLE_DATA` marks every answer, and the waiting reading carries its own value |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | n/a | n/a | yes | added by reader: the table screen and its cell card; `onReject` calls `rejectRerun` with no toast and no Undo, and the card draws the last three History lines |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A Reject under a waiting re-run reading writes History's line `rejected a new reading` in the sample store, not the book's `kept <old> over the re-run <new>`. | legal-review-answer.reject-rerun.t.history-kept | fe:data/reviewTables.ts "touch(tableId, 'rejected a new reading')" | no |
| t.02 | The cell card's Reject calls rejectRerun and shows no toast and no Undo entry, so the no-message and no-Undo rule already holds on the card. | legal-review-answer.reject-rerun.r.no-message-after-a-reject | fe:clavia/reviewTables/ReviewTableScreen.tsx "if (a) void rejectRerun(table.id, a.id)" | yes |
| t.03 | Reject clears the answer's waiting reading, so the re-run's reading is gone and another re-run reads it again. | legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading | fe:data/reviewTables.ts "a.waiting = undefined" | yes |
| t.04 | The cell card's History list draws the answer's last three lines, each as the acting person's name and what was done, so a Reject's line reaches the card as the store wrote it. | screen.review-side-panel.tab-history | fe:clavia/reviewTables/ReviewTableScreen.tsx "history.slice(-3).map((h) => (" | yes |
| t.05 | Every answer and History line is sample data held in memory for the session and marked sample. | none | fe:data/reviewTablesSample.ts "export const SAMPLE_DATA = true" | not-in-book |

## 5. Hidden links

### Searched
| kind | how i searched | found |
|---|---|---|
| json | grep of `app/src` and `backend/entities` for review_table, reviewTable, legal-review: no JSON store and no object holds a History line | 0 |
| used-by | grep -rn "reviewTables\|ReviewTableScreen" app/src: App.tsx, railNav.ts, the Review Tables screens, the data module and the tests | 0 |
| history | read of the store's `touch` and the card's History list: the line is written and read inside the one sample store, and nothing outside the table reads one back | 0 |
| timer | grep -n "setInterval\|setTimeout" app/src/data/reviewTables.ts: the module's own sample latency only; a Reject runs no timer | 0 |
| shared-code | grep -n "from '@/data/reviewTables'" app/src: the list, the table screen, the chat panel and the tests all read the one module | 0 |
| copy | grep -n "duplicateReviewTable" app/src: the list's row menu, the data module and its test; a copy carries no History line of a Reject | 0 |

### Found
None: a Reject writes one History line on one answer in the one sample store, and no id is kept in a JSON field, read back as proof, or copied.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-answer.reject-rerun.t.history-kept | History's line for a Reject reads `kept <old> over the re-run <new>` | the store writes `rejected a new reading` | wrong-fact |
| d.02 | t.05 | none | no book row names the sample store | every answer and History line is sample data held in memory for the session | missing-in-book |

## 7. Already true?
Answer: no
- t.01: the store writes `rejected a new reading`, not the book's `kept <old> over the re-run <new>`, so the code must follow the book's screen text.
- t.02, t.03 and t.04 are already true and are only read: the card's Reject shows no message and offers no Undo, the waiting reading is cleared so another re-run reads it again, and the card draws the last three History lines.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The sample store stands in for the backend: a Reject's History line is written in memory for the session, as every Review Tables write is today. | no | t.05 |
