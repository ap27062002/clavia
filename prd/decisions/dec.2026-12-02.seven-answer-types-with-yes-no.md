---
id: dec.2026-12-02.seven-answer-types-with-yes-no
kind: decision
title: Answer types are Free text, Single select, Multi-select, Yes / No, Date, Number and Currency
status: agreed
---

# Answer types are Free text, Single select, Multi-select, Yes / No, Date, Number and Currency

## 1. Question
The types were Free text, Date, Number, Currency, Pick list (one), Pick list (many) and Clause text, with no Yes/No type. Which types now?

## 2. Choice

```decision
id: dec.2026-12-02.seven-answer-types-with-yes-no
question: The types were Free text, Date, Number, Currency, Pick list (one), Pick list (many) and Clause text, with no Yes/No type. Which types now?
options: [Free text, Single select, Multi-select, Yes / No, Date, Number and Currency; Clause text goes | keep the 30 Nov types]
chosen: Free text, Single select, Multi-select, Yes / No, Date, Number and Currency; Clause text goes
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "**Answer types:** Free text, Single select, Multi-select, Yes / No, Date, Number and Currency." and pm:request-2026-12-02-review-tables-new-design.md "Single select and Multi-select replace Pick list (one) and Pick list (many)." and pm:request-2026-12-02-review-tables-new-design.md "Yes / No is added; this reverses the earlier" and pm:request-2026-12-02-review-tables-new-design.md "Clause text goes.".
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [kind.legal-review-answer-type.clause-text, feat.review-table-columns.scope.answer-types, feat.review-table-columns.scope.yes-no-type, legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares, legal-review-answer.edit.r.a-select-answer-is-picked-from-its-options, legal-review-answer.edit.r.free-text-takes-any-text, legal-review-answer.edit.r.a-yes-no-answer-is-yes-or-no, legal-review-answer.change-from-chat.r.value-checked-like-cell-edit-enter, legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option, legal-review-column.f.answer-type, legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list, conv.review-reading.r.how-a-pick-list-answer-is-written, conv.review-reading.r.how-a-yes-no-answer-is-written, conv.review-reading.r.how-a-clause-text-answer-is-written, legal-review-answer.change-from-chat.t.not-one-of-the-options, legal-review-chat.answer-which-ones.t.counted-by-option, legal-review-column.edit.t.add-an-option, legal-review-view.sort.t.sort-descending]
may_change_if: a Clause text column is needed again
```

## 3. Why
An answer type is stored on each column, so this is a stored-shape door. It reverses the 30 Nov request's no Yes/No type (feat.review-table-columns.scope.yes-no-type). The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
