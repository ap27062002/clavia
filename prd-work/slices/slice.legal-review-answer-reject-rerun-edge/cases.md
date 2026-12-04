---
id: cases.legal-review-answer-reject-rerun-edge
kind: cases
slice: slice.legal-review-answer-reject-rerun-edge
change: chg.2026-12-03.lb-1831-reject-rerun-history-line
status: draft
---

# Cases: slice.legal-review-answer-reject-rerun-edge

## 1. What changes
a Reject's History line read `rejected a new reading`; the decided screen text says `kept <old> over the re-run <new>` and the code follows it

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-review-answer.reject-rerun | legal-review-answer | update | chg names legal-review-answer.reject-rerun | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-answer.reject-rerun~legal-review-answer.history.events | history | legal-review-answer.history.events | copies legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by; personal legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by | copy | unchanged by this change: a Reject still writes its line with the answers it kept and who acted, exactly as legal-review-answer.reject-rerun.r.reject-keeps-the-answer-and-drops-the-reading says and dec.2026-11-30.answer-history-lives-as-long-as-the-answer settles; this slice changes only the line's words, not the fields it copies or how long it stays | q.legal-review-answer-history-store-and-keep | one-way | see legal-review-answer.history.events |

## 7. Other rows
None: no other row. The hard-part judge adds them.

## 8. Questions
None: the one question this slice touches is the book's own, q.legal-review-answer-history-store-and-keep, and a person answered it on 2026-11-30 by dec.2026-11-30.answer-history-lives-as-long-as-the-answer. Nothing new waits on a person; questions.md carries the same question as answered, so make-decisions reads it as the row's one outcome.
