---
id: chg.2026-12-04.verify-off-two-answers-and-undo-one-answer
kind: change
title: Verify is off while an answer holds two possible answers, and Undo puts back only that answer
slice: slice.legal-review-answer-verify-edge
status: open
---

# Verify is off while an answer holds two possible answers, and Undo puts back only that answer

## 1. Why
LB-1945: the book's two rules for Verify were right and the code did not follow them. The sample store's
`verifyAnswer` writes Verified straight through with no look at a two-answers mark, no answer can hold two
readings yet, the cell card's Verify button is always on, and nothing puts a single answer back after a
verify. The fix touches `app/src` only: `fe:data/reviewTablesSample.ts` (the answer's two-answers field and a
seeded two-answers case), `fe:data/reviewTables.ts` (the refusal and the one-answer undo) and
`fe:clavia/reviewTables/ReviewTableScreen.tsx` (Verify off with its hover, and the Verified message's Undo).
No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-answer.verify.r.off-on-two-possible-answers | changed | part-10-review-tables/legal-review-answer/verify.md | target text kept; the code must follow it; why: rule-differs:legal-review-answer.verify.r.off-on-two-possible-answers.lb-1945, d.01, t.01, t.04 |
| legal-review-answer.verify.r.undo-puts-back-only-answer-never | changed | part-10-review-tables/legal-review-answer/verify.md | target text kept; the code must follow it; why: rule-differs:legal-review-answer.verify.r.undo-puts-back-only-answer-never.lb-1945, d.01, t.03, t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.verify-off-two-answers-and-undo-one-answer
why: the code verified an answer that holds two readings and never put one answer back; both rules keep their words and the code must follow them
decisions: []
added: []
changed: [legal-review-answer.verify.r.off-on-two-possible-answers, legal-review-answer.verify.r.undo-puts-back-only-answer-never]
removed: []
```

### part-10-review-tables/legal-review-answer/verify.md, 2. Rules

#### legal-review-answer.verify.r.off-on-two-possible-answers · Verify is off on two possible answers
**If** an answer holds two possible answers (legal-review-answer.f.two-answers is set), **then the system shall** show Verify off, with the hover legal-review-answer.verify.t.pick-one-of-the-two-first, refuse a verify call for it on the server, and leave the answer Not yet verified with Needs review until one is picked with Use (legal-review-answer.choose-an-answer).

#### legal-review-answer.verify.r.undo-puts-back-only-answer-never · Undo puts back only that answer
**When** a person presses Undo on the Verified message while it shows (10 seconds, legal-review-table.r.undo-stays-10-seconds), **the system shall** send a second call that puts back only that answer as it was just before: its review state, its flag and who set it, its Needs review mark, and empty who verified it and when; no other answer in the row changes.
