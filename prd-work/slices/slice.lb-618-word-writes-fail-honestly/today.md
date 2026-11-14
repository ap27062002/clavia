---
slice: slice.lb-618-word-writes-fail-honestly
kind: today
from: code
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb618
made_at: 2026-11-14T10:00:00Z
status: draft
slice_kind: bug
---

# Today: Word add-in writes that fail say the wrong thing, or never answer

The code was read on origin/main ef4a148d.

## 1. The ask
> Word Add-In Scripts review

(Atlas LB-618. The review is in prd-work/notes/lb-618-word-scripts-review.md and the sandbox test in
prd-work/notes/lb-618-sandbox-results.md: 64 cases on the fake Word with the real engine, Word made to fail at
every sync.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.apply-suggestion.r.a-changed-clause-is-refused.word-writes-run-side-by-side | rule-differs | legal-document.apply-suggestion.r.a-changed-clause-is-refused | Apply, Undo and live-sync writes run side by side, with no lock |
| rule-differs:legal-document.apply-suggestion.r.a-changed-clause-is-refused.word-write-has-no-time-limit | rule-differs | legal-document.apply-suggestion.r.a-changed-clause-is-refused | a Word batch that never answers spins forever; a write that stops after accepting says "unchanged"; a failed read-back says done |
| rule-differs:legal-document.apply-suggestion.r.a-changed-clause-is-refused.word-track-changes-left-wrong | rule-differs | legal-document.apply-suggestion.r.a-changed-clause-is-refused | with the Track Changes setting unknown, an Apply leaves it as the write left it |

Seeds: legal-document.apply-suggestion.r.a-changed-clause-is-refused (the gap rows' book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.apply-suggestion.r.a-changed-clause-is-refused | part-4-requests/legal-document/apply-suggestion.md | reads | seed; "a write that fails shall leave the card open with the reason, and the card's Apply menu shall be off while its write runs"; the Word add-in writes the same way (legal-document.apply-suggestion.r.apply-writes-into-the-live-document) | t.01, t.02, t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:word/engine/office.ts | n/a | n/a | yes | `runWord` calls `word.run(batch)` at once, with no lock and no time limit; every engine write and the live sync go through it |
| fe:word/engine/apply/applyClause.ts | n/a | n/a | yes | a batch that throws becomes `status: 'error'`, "Something went wrong in Word. The document is unchanged." |
| fe:word/engine/apply/run/runApply.ts | n/a | n/a | yes | reads Track Changes, then accepts the other side's matching changes (STEP 8b) before planning and writing |
| fe:word/engine/apply/run/trackMode.ts | n/a | n/a | yes | one read of the setting; a failed read is `null`, and `null` is never put back |
| fe:word/engine/apply/run/writePhase.ts | n/a | n/a | yes | a read-back that throws is `status: 'applied'`, shown as done |
| fe:word/engine/undo/undoApply.ts | n/a | n/a | yes | a batch that throws becomes `status: 'error'` |
| fe:word/live/officePort.ts | n/a | n/a | yes | the live sync's writes go through the same `runWord` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Two writes run side by side: each Word batch starts at once, so a second Apply, an Undo or a live-sync write can interleave with a running one. | legal-document.apply-suggestion.r.a-changed-clause-is-refused | fe:word/engine/office.ts "return word.run(batch);" | no |
| t.02 | A Word batch that never answers leaves the card spinning: there is no time limit. | legal-document.apply-suggestion.r.a-changed-clause-is-refused | fe:word/engine/office.ts "return word.run(batch);" | no |
| t.03 | An Apply that accepts the other side's matching changes and then fails says "Word could not save the change. The document is unchanged." (sandbox: fail after sync 7, code save-problem); a read-back that fails is shown as done. | legal-document.apply-suggestion.r.a-changed-clause-is-refused | fe:word/engine/apply/outcome/codeFor.ts "return 'save-problem';" | no |
| t.04 | With the reader's Track Changes setting unknown, the Apply still writes and leaves Track Changes on for everyone (tracked) or off (untracked). | legal-document.apply-suggestion.r.a-changed-clause-is-refused | fe:word/engine/apply/run/trackMode.ts "if (run.userTrackMode === null) return;" | no |

## 5. Bug class
Code error: the book says a failed write leaves the card open with the reason, and the Apply menu is off
while a write runs. The Word engine broke both under failure: it had no lock, no time limit, and messages
that said "unchanged" or "done" when that was not known. The step that should have caught it: write-proofs,
with a proof row per case of k.call-fails and k.same-time for the Word add-in; the fake Word had no way to
fail part way until this slice. Found by a code review (LB-618), confirmed by the sandbox.
