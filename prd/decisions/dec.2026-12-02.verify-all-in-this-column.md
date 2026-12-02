---
id: dec.2026-12-02.verify-all-in-this-column
kind: decision
title: The column menu has Verify all in this column
status: agreed
---

# The column menu has Verify all in this column

## 1. Question
The 2 Dec design draws Verify all in this column in the column menu. Is it in this version?

## 2. Choice

```decision
id: dec.2026-12-02.verify-all-in-this-column
question: The 2 Dec design draws Verify all in this column in the column menu. Is it in this version?
options: [in: it verifies every answer left in that column that can be verified | out]
chosen: in: it verifies every answer left in that column that can be verified
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "The column menu has **Verify all in this column**, which verifies every answer left in that column that can be verified.".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [legal-review-answer.verify-all-in-a-column.r.verifies-every-answer-left-in-the-column, legal-review-answer.verify-all-in-a-column.r.only-who-may-review-sees-it, legal-review-answer.verify-all-in-a-column.r.nothing-left-to-verify, legal-review-answer.verify-all-in-a-column.r.undo-puts-back-the-answers-it-verified, legal-review-answer.verify-all-in-a-column.t.n-answers-verified, legal-review-answer.verify-all-in-a-column.t.two-possible-answers-pick-first]
may_change_if: people verify answers they have not read
```

## 3. Why
A new action, legal-review-answer.verify-all-in-a-column, following the verify rules. Clavia still never verifies (dec.2026-11-30.clavia-never-verifies). The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
