---
slice: slice.legal-review-answer-verify-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: loop-lb-1945
made_at: 2026-12-04T02:00:00Z
status: draft
slice_kind: bug
---

# Today: Verify is off while an answer holds two possible answers, and Undo puts back only that answer

The code was read on this branch off origin/main (217936b408f). The review-table answer module, its sample
data and the cell card that draws Verify are the same as main: no screen in `app/src` mounts the review table
page yet (LB-1988), and the sample store's `verifyAnswer` is the only place a verify is written.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-review-answer.verify.r.off-on-two-possible-answers.lb-1945 | rule-differs | legal-review-answer.verify.r.off-on-two-possible-answers | verifyAnswer never checks a two-answers state and always sets Verified; no verify-undo puts a single answer back (Atlas LB-1945) |
| rule-differs:legal-review-answer.verify.r.undo-puts-back-only-answer-never.lb-1945 | rule-differs | legal-review-answer.verify.r.undo-puts-back-only-answer-never | verifyAnswer never checks a two-answers state and always sets Verified; no verify-undo puts a single answer back (Atlas LB-1945) |

Seeds given to find_touched.py: legal-review-answer.verify.r.off-on-two-possible-answers, legal-review-answer.verify.r.undo-puts-back-only-answer-never.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision both rules stand on; the rules are decided and keep their words | n/a: the decision is read, not changed |
| legal-review-answer | part-10-review-tables/legal-review-answer/00-about.md | reads | the thing both rules live on | n/a: the thing's rows are read, not changed |
| legal-review-answer.choose-an-answer | part-10-review-tables/legal-review-answer/choose-an-answer.md | not touched | the rule names it as the way off two answers; Use is its own action with its own slice | n/a: built by another slice |
| legal-review-answer.choose-an-answer.x.grace-uses-90-days | part-10-review-tables/legal-review-answer/choose-an-answer.md | not touched | the example of the way off two answers | n/a: built by another slice |
| legal-review-answer.f.flagged-by | part-10-review-tables/legal-review-answer/00-about.md | reads | the undo rule puts back the flag and who set it | n/a: the field is read, not changed |
| legal-review-answer.f.needs-review | part-10-review-tables/legal-review-answer/00-about.md | reads | the undo rule puts back the Needs review mark | n/a: the field is read, not changed |
| legal-review-answer.f.review-state | part-10-review-tables/legal-review-answer/00-about.md | reads | both rules work on the one review state of the answer | n/a: the field is read, not changed |
| legal-review-answer.f.two-answers | part-10-review-tables/legal-review-answer/00-about.md | reads | the field the off rule reads to turn Verify off | n/a: the field is read, not changed |
| legal-review-answer.f.verified-by | part-10-review-tables/legal-review-answer/00-about.md | reads | the undo rule empties who verified it | n/a: the field is read, not changed |
| legal-review-answer.f.verified-on | part-10-review-tables/legal-review-answer/00-about.md | reads | the undo rule empties when it was verified | n/a: the field is read, not changed |
| legal-review-answer.r.what-an-undo-writes-in-history | part-10-review-tables/legal-review-answer/00-about.md | reads | it names what the undo line says; still open as a question | n/a: the rule is read, not changed |
| legal-review-answer.s.flagged | part-10-review-tables/legal-review-answer/00-about.md | reads | a state the undo rule puts back | n/a: the state is read, not changed |
| legal-review-answer.s.not-yet-verified | part-10-review-tables/legal-review-answer/00-about.md | reads | the state both rules leave the answer in | n/a: the state is read, not changed |
| legal-review-answer.s.verified | part-10-review-tables/legal-review-answer/00-about.md | reads | the state Verify writes and Undo takes back | n/a: the state is read, not changed |
| legal-review-answer.verify | part-10-review-tables/legal-review-answer/verify.md | reads | the action both rules belong to | n/a: the action is read, not changed |
| legal-review-answer.verify.k.time | part-10-review-tables/legal-review-answer/verify.md | reads | the undo rule's own case (the 10 seconds the message shows) | n/a: the case is read, not changed |
| legal-review-answer.verify.k.two-answers | part-10-review-tables/legal-review-answer/verify.md | reads | the off rule's own case (a verify call for a two-answers answer) | n/a: the case is read, not changed |
| legal-review-answer.verify.r.off-on-two-possible-answers | part-10-review-tables/legal-review-answer/verify.md | changes | seed and gap row; its target text is kept and the code must follow it | t.01, t.02, t.04 |
| legal-review-answer.verify.r.undo-puts-back-only-answer-never | part-10-review-tables/legal-review-answer/verify.md | changes | seed and gap row; its target text is kept and the code must follow it | t.03, t.05 |
| legal-review-answer.verify.t.pick-one-of-the-two-first | part-10-review-tables/legal-review-answer/verify.md | reads | the hover the off rule names; the card draws no such text | n/a: the text row is read, not changed |
| legal-review-answer.verify.x.brightline-has-two-answers | part-10-review-tables/legal-review-answer/verify.md | reads | the example of an answer holding two readings | n/a: the example is read, not changed |
| legal-review-answer.verify.x.grace-undoes-one-verify | part-10-review-tables/legal-review-answer/verify.md | reads | the example of an undo that puts back one answer | n/a: the example is read, not changed |
| legal-review-table.r.undo-stays-10-seconds | part-10-review-tables/legal-review-table/00-about.md | reads | the 10 seconds the Verified message shows in | n/a: the rule is read, not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store's verifyAnswer, flagAnswer and the remove/undo pair |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: the ReviewTableAnswer shape and the seeded answers |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | n/a | n/a | yes | added by reader: the cell card's Verify button and the 10-second Undo toast |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | verifyAnswer writes the review state straight from the argument and never looks at any two-answers mark, so a verify call for such an answer succeeds and the answer reads Verified. | legal-review-answer.verify.r.off-on-two-possible-answers | fe:data/reviewTables.ts "a.verified = verified" | no |
| t.02 | An answer has no field for two possible answers at all, so no answer of the store can hold two readings with their clauses and pages. | legal-review-answer.f.two-answers | fe:data/reviewTablesSample.ts "export interface ReviewTableAnswer {" | no |
| t.03 | verifyAnswer is a one-way write: nothing beside it puts a single answer's earlier review state, flag and Needs review mark back. | legal-review-answer.verify.r.undo-puts-back-only-answer-never | fe:data/reviewTables.ts "export async function verifyAnswer" | no |
| t.04 | The cell card draws Verify turned on for every answer a reviewer may change, with no off state and no hover naming two answers. | legal-review-answer.verify.r.off-on-two-possible-answers | fe:clavia/reviewTables/ReviewTableScreen.tsx "className={`ci${answer?.verified ? ' on ok' : ''}`}" | no |
| t.05 | The only undo the table has puts back removed rows or columns; a verify writes no second call and the Verified message has no Undo. | legal-review-answer.verify.r.undo-puts-back-only-answer-never | fe:data/reviewTables.ts "export async function undoRemove" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON id path; grep of app/src for twoAnswers, two-answers and choices finds nothing, so no id is kept inside a JSON field | 0 |
| used-by | grep of app/src for verifyAnswer: the only callers are the sample module's own tests and the cell card; no used-by list or delete check reads it | 0 |
| history | read of touch(): a verify writes one History line on the table; nothing reads a history row back as proof of a verify | 0 |
| timer | the only timer near this is the table screen's 10-second Undo timeout; no scheduled job reads or changes an answer | 0 |
| shared-code | read of flagAnswer and acceptRerun: each writes its own answer in place; the store is a module-local sample store, not shared with another app area | 0 |
| copy | read of duplicateReviewTable and undoRemove: a copied table carries its own answers, and nothing copies a verify onto another answer | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02, t.03, t.04, t.05 | legal-review-answer.verify.r.off-on-two-possible-answers | an answer may hold two possible answers, Verify is off while it does, a verify call for it is refused, and Undo puts only that answer back | the answer has no two-answers field, Verify is always on, verifyAnswer always verifies, and no undo puts one answer back | wrong-fact |

d.01 is a code error: the book's two rules are right and the code does not follow them. The book keeps its
words; the code must gain the field, the refusal and the undo.

## 7. Already true?
Answer: no
- t.01 and t.04: Verify is on for every answer and a verify call always lands.
- t.03 and t.05: nothing puts a single answer back; the only undo restores removed rows and columns.
- t.02: no answer can hold two readings yet.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: both rules are decided (dec.2026-10-27.pm-is-the-reference) and already settle every case the checklist
asks about. The two-answers field is a plan the book already names (legal-review-answer.f.two-answers, planned
`answer_two_answers`), so writing it is following the book, not opening a door; nothing is sent to a real
person, deleted, or made visible to anybody new. What the Undo writes in History stays with
legal-review-answer.r.what-an-undo-writes-in-history, which is open in the book and is not this slice's ask.
