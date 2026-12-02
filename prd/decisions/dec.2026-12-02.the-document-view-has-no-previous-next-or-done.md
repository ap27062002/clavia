---
id: dec.2026-12-02.the-document-view-has-no-previous-next-or-done
kind: decision
title: The document view has no Previous, Next or Done
status: agreed
---

# The document view has no Previous, Next or Done

## 1. Question
The document view had Previous, Next and Done. The new design has none. Keep them?

## 2. Choice

```decision
id: dec.2026-12-02.the-document-view-has-no-previous-next-or-done
question: The document view had Previous, Next and Done. The new design has none. Keep them?
options: [remove them; the back arrow and the document name ▾ stay | keep them]
chosen: remove them; the back arrow and the document name ▾ stay
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "Previous, Next and Done (the back arrow, and the document name ▾ to pick another document, stay)".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-table-review.scope.document-switcher, legal-review-answer.verify.r.in-review-mode-verify-moves-on, legal-review-answer.flag.r.in-review-mode-the-flagged-answer-stays-in-the-queue, screen.review-document-view.previous, screen.review-document-view.next, screen.review-document-view.done, legal-review-answer.verify.t.everything-has-been-reviewed, legal-review-answer.verify.t.nothing-left-to-review]
may_change_if: reviewers cannot step through answers
```

## 3. Why
Review mode moves by its documents list and by verifying or flagging. The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
