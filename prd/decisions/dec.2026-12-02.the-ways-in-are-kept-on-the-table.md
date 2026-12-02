---
id: dec.2026-12-02.the-ways-in-are-kept-on-the-table
kind: decision
title: The ways documents came in are kept on the table, for the Source column
status: agreed
---

# The ways documents came in are kept on the table, for the Source column

## 1. Question
The Source column lists every way a table's documents came in, in the order first used, and rows do not record when they were added. Is the list stored on the table, and does a way stay after its rows are removed?

## 2. Choice

```decision
id: dec.2026-12-02.the-ways-in-are-kept-on-the-table
question: The Source column lists every way a table's documents came in, in the order first used, and rows do not record when they were added. Is the list stored on the table, and does a way stay after its rows are removed?
options: [stored on the table: a way is added at the end the first time it brings a row in, and stays listed even when its rows are all removed; a duplicate copies it | stored, and a way leaves when its last row goes | not stored: worked out from the rows]
chosen: stored on the table: a way is added at the end the first time it brings a row in, and stays listed even when its rows are all removed; a duplicate copies it
reason: Hitansh Chandra, for the PM team, on a question card, 2026-12-02 (round 2 of the request): pm:request-2026-12-02-review-tables-new-design.md "stored on the table. A way is added at the end the first time it brings a row in, and stays listed even when its rows are all removed. A duplicate copies the list.".
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: [q.legal-review-table-sources-kept]
changes: [legal-review-table.f.sources, legal-review-row.add-as-rows.r.a-new-way-in-joins-the-sources, legal-review-table.r.the-source-column-lists-every-way, legal-review-table.duplicate.r.what-is-copied-and-what-is-not, canvas.l.review-table, legal-review-chat.l.chat-thread, legal-review-column.l.mentions, legal-review-column.l.table, legal-review-column.s.preview, legal-review-instruction.l.table, legal-review-reading.l.table, legal-review-row.l.repository-document, legal-review-row.l.table, legal-review-table.duplicate~legal-review-column.l.table, legal-review-table.duplicate~legal-review-instruction.l.table, legal-review-table.duplicate~legal-review-row.l.repository-document, legal-review-table.duplicate~legal-review-row.l.table]
may_change_if: the list misleads after big removals
```

## 3. Why
A stored list on the table is a data shape, so a person decides it. The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
