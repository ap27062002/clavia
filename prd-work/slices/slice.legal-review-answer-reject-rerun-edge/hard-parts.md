---
id: hard-parts.slice.legal-review-answer-reject-rerun-edge
kind: hard-parts
slice: slice.legal-review-answer-reject-rerun-edge
change: chg.2026-12-03.lb-1831-reject-rerun-history-line
status: done
---

# Hard parts: slice.legal-review-answer-reject-rerun-edge

The change is one line of History: a Reject under a re-run's different reading must write the book's words
`kept <old> over the re-run <new>` instead of `rejected a new reading`. Everything else the ticket names
(no message, no Undo, the waiting reading dropped) already holds on main. The code finders found three hard
parts, and the real one is that the waiting reading's value must be read before the field is emptied.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 0 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (none: Legal Brain copies no product; the PM request is the reference) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.read-the-waiting-reading-before-it-is-cleared | `rejectRerun` empties `a.waiting` before it writes History, so the line's `<new>` value must be read first and built into the sentence handed to `touch`, which stays the one History writer taking a finished sentence | the book's line names both the kept answer's value and the dropped reading's value, and after `a.waiting = undefined` the second one is not in the store any more; a second History writer, or `touch` learning about answers, would put the other actions' lines at risk | code.1, code.2 | fe:data/reviewTables.ts "touch(tableId, 'rejected a new reading')" | legal-review-answer.reject-rerun~legal-review-answer.history.events; proof: a Reject's History line reads kept 1 Mar 2027 over the re-run 1 Apr 2027 | kept |
| hp.the-cards-own-words | The card draws each History line as `<person's name> <h.what>`, so the store's own words are exactly what a person reads on the card | the book's screen text must reach the screen unchanged; a card that added words around `h.what` would break the row this slice follows | code.3 | fe:clavia/reviewTables/ReviewTableScreen.tsx "history.slice(-3).map((h) => (" | legal-review-answer.reject-rerun~legal-review-answer.history.events; proof: the cell card's History list shows the kept-over-rerun line | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.read-the-waiting-reading-before-it-is-cleared: the one History line the store writes and what it must read before it empties the waiting reading |
| Scale and read limits | does not apply: a Reject writes one line on one answer and reads no list |
| Abuse | does not apply: nothing here is reachable by a caller who skips the card, and the card's Reject is drawn only to who may review the row |
| Who may do it | does not apply: the who-may reading (legal-review-answer.reject-rerun.k.who-may) is unchanged; the card's control is not touched |
| How it reaches people | does not apply: no message is sent, no timer runs and no outside client reads the line |
| Links to other things | does not apply: a Reject changes only the answer's own waiting reading, and the book's Ripple section says it reaches no link |
| History that must survive a delete | hp.read-the-waiting-reading-before-it-is-cleared: the line is the change, and its fields are the ones legal-review-answer.history.events already names |
| People part way through | does not apply: an answer has no part-way state, and no reach row names one |
| Different behaviour per kind | does not apply: the line is written for one act on one answer, and the reading's kind is fixed by the book |
| Two things at the same time | does not apply: the store is one in-memory copy in one browser tab, so two people cannot reach it at once |
| A trigger or timer that runs twice | does not apply: nothing here is triggered and nothing is timed |
| Old data and the move to the new rule | does not apply: the sample store holds nothing stored to move, and no earlier line is rewritten |
