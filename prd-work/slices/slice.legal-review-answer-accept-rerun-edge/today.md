---
slice: slice.legal-review-answer-accept-rerun-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1829
made_at: 2026-12-03T23:10:00Z
status: draft
slice_kind: bug
---

# Today: nothing undoes an Accept, and the store keeps no copy of the answer an Accept replaced

The code was read on this run's branch, off origin/main (e8ee59898).

## 1. The ask
> Atlas ticket LB-1829: Review table reading | Accept and reject | Cell card › Accept ✓ | Undo after accepting a re-run's answer puts the old answer back

(the ticket's own words.) Its rule: when a person presses Undo on the Answer updated message that follows an Accept, while it shows (10 seconds), the system shall put back only that answer as it was before the Accept, verified or edited as it was, with the new reading waiting under it again with Accept and Reject, and write the History line "You undid the re-run and went back to <the old answer>". The table screen, its cell card and its Accept are LB-1988 (merged, PR #1293); this slice adds only the Undo of an Accept.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer.lb-1829 | rule-differs | legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer | acceptRerun sets the new reading as the answer, drops the waiting reading and touches History, but keeps no copy of the answer as it was before the Accept and returns no restorable token; nothing offers Undo after an Accept and no code undoes one (Atlas LB-1829) |

Seeds given to find_touched.py: legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer (touched.json: 1 seed, 13 book rows, 0 code files, 0 json paths).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision the seeded rule carries | n/a: the decision is read, not changed |
| legal-review-answer | part-10-review-tables/legal-review-answer/00-about.md | reads | thing of the seeded rule | n/a: the thing is read, not changed |
| legal-review-answer.accept-rerun | part-10-review-tables/legal-review-answer/accept-rerun.md | reads | the action the seeded rule sits on; the rule changes, the action block keeps its shape | n/a: the action's own fields and history kinds are kept; only its rule's code is missing |
| legal-review-answer.accept-rerun.k.time | part-10-review-tables/legal-review-answer/accept-rerun.md | reads | names the seeded rule: the time case it covers | t.04 |
| legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer | part-10-review-tables/legal-review-answer/accept-rerun.md | changes | target text kept; the code must follow it | t.01, t.02, t.03, t.05 |
| legal-review-answer.accept-rerun.x.grace-undoes-the-accept | part-10-review-tables/legal-review-answer/accept-rerun.md | reads | named by the seeded rule: its example | n/a: the example is read, not changed |
| legal-review-answer.f.edited-by-hand | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the seeded rule: what the Undo must put back as it was | t.05 |
| legal-review-answer.f.review-state | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the seeded rule: what the Undo must put back as it was | t.01 |
| legal-review-answer.f.value | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the seeded rule: the old reading the Undo puts back | t.01 |
| legal-review-answer.f.verified-by | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the seeded rule: Verified by the person it was before the Accept | t.01 |
| legal-review-answer.f.waiting-reading | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the seeded rule: the reading the Undo puts back under the answer | t.01 |
| legal-review-answer.s.verified | part-10-review-tables/legal-review-answer/00-about.md | reads | named by the seeded rule: the state the Undo returns the answer to | t.01 |
| legal-review-answer.reread.t.history-undid-rerun | part-10-review-tables/legal-review-answer/reread.md | reads | added by reader: the History line the Undo writes, named by the seeded rule | t.05 |
| legal-review-table.r.undo-stays-10-seconds | part-10-review-tables/legal-review-table/00-about.md | reads | named by the seeded rule: the 10 seconds the Undo shows for | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store; acceptRerun, undoRemove and touch (the History writer) |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: the sample data, the answer shape and its waiting reading |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | n/a | n/a | yes | added by reader: the cell card's Accept and the screen's own Undo toast |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Accept on a waiting reading makes it the answer, clears the waiting reading and writes a History line, and keeps no copy of the answer it replaced, so the old reading, its verification and its edited-by-hand state are gone. | legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer | fe:data/reviewTables.ts "a.waiting = undefined" · fe:data/reviewTables.ts "touch(tableId, 'accepted a new reading')" | no |
| t.02 | No function undoes an Accept: the store's only Undo puts back what a row or column removal took, and no accept-undo token exists. | legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer | fe:data/reviewTables.ts "export async function undoRemove(removed: RemovedThing): Promise<boolean> {" | no |
| t.03 | The cell card's Accept answers with a plain "Answer updated" toast, with no Undo on it. | legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer | fe:clavia/reviewTables/ReviewTableScreen.tsx "toast.success('Answer updated')" | no |
| t.04 | The screen already draws an Undo message with a 10-second timer, but the row and column removals are its only callers. | legal-review-table.r.undo-stays-10-seconds | fe:clavia/reviewTables/ReviewTableScreen.tsx "setTimeout(() => setUndo(null), 10_000)" | yes |
| t.05 | Nothing writes the History line an undid re-run writes, and the store holds no copy of an answer as it was before an Accept. | legal-review-answer.reread.t.history-undid-rerun | fe:data/reviewTables.ts "touch(tableId, 'accepted a new reading')" | no |
| t.06 | The Review Tables store is one in-memory sample copy marked as sample data, with no backend behind it. | none | fe:data/reviewTablesSample.ts "export const SAMPLE_DATA = true" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of app/src and backend/entities for review_table, reviewAnswer, undid-rerun: no JSON store and no object keeps an answer | 0 |
| used-by | grep -rn "undoRemove\|acceptRerun" app/src: the table screen and the store's own tests; no other caller to keep in step | 0 |
| history | grep -n "store.history" app/src/data/reviewTables.ts: every line is written by touch, and nothing reads a line back as an undo record | 0 |
| timer | grep -n "setTimeout\|clearTimeout" app/src/clavia/reviewTables/ReviewTableScreen.tsx: the Undo's own 10 seconds and the running-column timers, nothing else | 0 |
| shared-code | grep -n "from '@/data/reviewTables'" app/src: the list screen, the table screen and the store's tests; every Review Tables screen reads the one store | 1 |
| copy | grep -n "duplicateReviewTable" app/src: the list's row menu and the data module; a copy carries no answer's waiting reading | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the sample store | every Review Tables screen | `store` (app/src/data/reviewTables.ts, in memory) | a second copy of an answer kept by the screen, rather than the store, would let the card and the store disagree about the value and the verification the Undo puts back | none | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer | an Undo after an Accept puts back only that answer as it was before the Accept, verified or edited as it was | the Accept keeps no copy of the answer it replaced and clears the waiting reading, so nothing can be put back | wrong-fact |
| d.02 | t.02 | legal-review-answer.accept-rerun.r.undo-goes-back-to-the-old-answer | the Undo takes back the Accept, and an Undo in this product takes back only the one step it follows | the store has no undo for an Accept at all; its one Undo puts back a row or column removal | wrong-fact |
| d.03 | t.03 | legal-review-answer.accept-rerun.r.accept-makes-the-new-reading-the-answer | the Accept shows legal-review-answer.reread.t.answer-updated with Undo | the card's Accept answers with a plain "Answer updated" toast and no Undo | wrong-fact |
| d.04 | t.05 | legal-review-answer.reread.t.history-undid-rerun | the Undo writes History's line "You undid the re-run and went back to <old>" | no code writes that line, and the store keeps nothing of the old answer to name in it | wrong-fact |
| d.05 | t.06 | none | no book row names the sample store | every read and write answers from sample data held in memory | missing-in-book |

## 7. Already true?
Answer: no
- t.01, t.02, t.03 and t.05: the store keeps no copy of the answer an Accept replaces, offers no undo for one, and nothing writes the undid-rerun History line, so the code must follow the rule.
- t.04 is already true and is only read: the screen's Undo toast with its 10-second timer exists and this change is wired to it, not rebuilt.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The store stands in for the backend: the answer the Undo puts back is kept in the one in-memory sample store of app/src/data/reviewTables.ts, for the session (the ticket's decision that the Review Tables backend is hard coded in the app). | no | t.01, t.05, t.06 |
| o.02 | What the Undo restores is the answer as the store had it before the Accept: its value, verified/verifiedBy, needsReview, flagged, reasoning, citation and edited-by-hand, plus the waiting reading the Accept cleared. | no | t.01 |
