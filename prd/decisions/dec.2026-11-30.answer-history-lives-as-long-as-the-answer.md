---
id: dec.2026-11-30.answer-history-lives-as-long-as-the-answer
kind: decision
title: An answer's History lines keep person ids and bold values, as long as the answer
status: agreed
---

# An answer's History lines keep person ids and bold values, as long as the answer

## 1. Question
Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document).

## 2. Choice

```decision
id: dec.2026-11-30.answer-history-lives-as-long-as-the-answer
question: Where are an answer's History lines kept, what do they copy, and how long do they stay? Each line names who acted (a person's id) and the values in bold (contract terms read from the document).
options: [person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table (recommended) | the same, but a person's id is dropped from the line when they leave the company, and the line says a former user | kept a fixed time (one year), then erased, whatever happens to the answer]
chosen: person ids and the event, values in bold as the request shows them (contract values, not personal data), kept as long as the answer, erased with the row or the table (recommended)
reason: Hitansh Chandra, for the PM team, in chat, 2026-11-30: pm:request-2026-11-30-review-tables.md "Life of the answer (Rec.)" (answering q.legal-review-answer-history-store-and-keep).
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: []
changes: [legal-review-answer.history.events, legal-review-answer.keep.with-its-row-and-column, legal-review-answer.conflict.history-names-people]
may_change_if: a person who leaves the company must be dropped from History
```

## 3. Why
The recommended option, a privacy door: each line keeps the acting person's id (a personal field) for the life of the answer, and is erased with the row, the column or the table. The values in bold are contract terms read from the document, not personal data. Where the lines are stored stays the developers'. The answer is saved word for word in prd-work/pm/request-2026-11-30-review-tables.md, under One-way answers in chat, 2026-11-30.
