---
id: cases.legal-review-answer-unverify
kind: cases
slice: slice.legal-review-answer-unverify
change: chg.2026-12-04.legal-review-answer-unverify
status: draft
---

# Cases: slice.legal-review-answer-unverify

## 1. What changes
Taking the verification off an answer is built on the review table's cell card: the control's words and
hover become "Verified · click to unverify", the store's unverify path empties verified-by and the new
verified-on and hands Undo both back, the one message area shows "Verification removed" with Undo for
10 seconds, and History gets one line reading "removed the verification". Nothing stored changes: the
sample store stands in for the backend (the ticket's own decision), and the Needs review mark is
derived, so it does not come back.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-review-answer.unverify | legal-review-answer | update | chg names legal-review-answer.unverify | yes |

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-answer.unverify~legal-review-answer.history.events | history | legal-review-answer.history.events | copies legal-review-answer.f.value, legal-review-answer.f.clavias-reading, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by; personal legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by | copy | unchanged by this change: an unverify writes one line of kind.legal-review-answer-event.removed-the-verification on the answer, as legal-review-answer.history.events says; the line is written in the sample store's own history, for the session | q.legal-review-answer-history-store-and-keep | one-way | see legal-review-answer.history.events |

## 7. Other rows
None: no other rows yet. The hard-part judge adds them.

## 8. Questions
None: no one-way door and no open question blocks this slice. All four rules of
legal-review-answer.unverify are `status: decided` under dec.2026-10-27.pm-is-the-reference, the Needs
review question the book carries (q.legal-review-answer-unverify-and-needs-review) is answered, and the
ticket decided the one thing a person might ask: the behaviour is the app's sample store, with no
backend object, automation or data source (Harshal Kotti, 2 Dec 2026). o.01 to o.04 of today.md are
two-way.
