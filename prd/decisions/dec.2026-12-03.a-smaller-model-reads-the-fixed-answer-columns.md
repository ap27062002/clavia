---
id: dec.2026-12-03.a-smaller-model-reads-the-fixed-answer-columns
kind: decision
title: A smaller model reads Date, Number, Single select, Multi-select and Yes / No columns; the chat's model reads Free text; one ceiling per reading
status: agreed
---

# A smaller model reads Date, Number, Single select, Multi-select and Yes / No columns; the chat's model reads Free text; one ceiling per reading

## 1. Question
Which model reads the cells of a review table, and what may one reading cost at most, given up to 10,000 documents and 100 columns in one table?

## 2. Choice

```decision
id: dec.2026-12-03.a-smaller-model-reads-the-fixed-answer-columns
question: Which model reads a review table's cells, and what may one reading cost at most? A table may hold 10,000 documents and 100 columns.
options: [the model the app's chat uses, with a cost ceiling per reading on the goals page, set from the reading feature's load and cost answer (recommended) | a smaller model for Date, Number, Single select, Multi-select and Yes / No columns and the chat's model for Free text, under the same ceiling | no ceiling: every reading runs to the end whatever it costs]
chosen: a smaller model for Date, Number, Single select, Multi-select and Yes / No columns and the chat's model for Free text, under the same ceiling
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-03, answering q.legal-review-reading-model-and-cost (an engineering question he answered so the build is not blocked): pm:answers.md "a smaller model for Date, Number, Single select, Multi-select and Yes / No columns and the chat's model for Free text, under the same ceiling"
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-03
answers: [q.legal-review-reading-model-and-cost]
changes: [legal-review-reading.start.r.each-cell-is-read-by-the-model]
may_change_if: the smaller model reads dates, numbers or choices noticeably worse than the chat's model on the firm's documents
```

## 3. Why
**Not the recommended option.** The book recommended one model, the chat's, for every cell. Hitansh Chandra chose two: a smaller model for the five column types whose answer has a fixed shape (Date, Number, Single select, Multi-select, Yes / No) and the chat's model for Free text, under the same one ceiling per reading.

**What it costs.** Two models to run, test and keep in step with conv.review-reading, and a cell's answer may differ from what the chat would say about the same clause. A fixed-shape answer from the smaller model may still need the whole file read, so the saving is in the model's price per cell, not in what is read. In return a large table costs much less to read, since most columns of a typical table are not Free text.

**What is still open.** The ceiling's number is not set by this answer: it is the goals page's cost for a reading, from q.feat-review-table-reading-load-and-cost (legal-review-reading.start.r.a-reading-stays-within-its-cost-ceiling). Which smaller model is the developers' pick.

**Who decided.** The question was the engineering team's (`who: [engineering]`, "Dev team to decide" in the request). Hitansh Chandra answered it for the PM team so the build is not blocked.
