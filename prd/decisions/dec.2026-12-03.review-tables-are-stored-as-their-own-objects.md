---
id: dec.2026-12-03.review-tables-are-stored-as-their-own-objects
kind: decision
title: A review table, its rows, columns and answers are each their own object, as are its instructions, templates, watched folders, views and readings
status: agreed
---

# A review table, its rows, columns and answers are each their own object, as are its instructions, templates, watched folders, views and readings

## 1. Question
How are review tables, their rows, columns and answers stored?

## 2. Choice

```decision
id: dec.2026-12-03.review-tables-are-stored-as-their-own-objects
question: How are review tables, their rows, columns and answers stored?
options: [one object each for the table, the row, the column and the answer, as the book's legal_* layer, with instructions, templates, watched folders, views and readings their own objects (recommended) | one object for the table holding its rows, columns and answers as JSON | the table and its rows as objects, with columns and answers as JSON on the table]
chosen: one object each for the table, the row, the column and the answer, as the book's legal_* layer, with instructions, templates, watched folders, views and readings their own objects
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-03, answering q.legal-review-table-store (an engineering question he answered so the build is not blocked): pm:answers.md "one object each for the table, the row, the column and the answer, as the book's legal_* layer, with instructions, templates, watched folders, views and readings their own objects"
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-03
answers: [q.legal-review-table-store]
changes: [legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.chat, legal-review-table.f.people, legal-review-table.f.general-access, legal-review-table.f.templates-used, legal-review-table.f.created-on, legal-review-table.f.last-updated]
may_change_if: a table of 10,000 rows and 100 columns (a million answers) proves too slow to read or write as one record per answer
```

## 3. Why
The recommended option. Every other thing of the book is stored as one `legal_*` object per thing, and this keeps Review tables the same: a table, each of its rows, each of its columns and each answer is its own record, and so are its instructions, its templates, its watched folders, each person's view and each reading. Each page's `stored_as` now names its planned object.

**What it costs.** A full table is up to 10,000 rows and 100 columns, so up to a million answer records for one table. Reading the grid, Verify all and a whole-column re-run touch many records at once; they must page and write in batches, and "all land or none" (legal-review-answer.verify-all.r.all-the-answers-land-or-none) has to hold across many records. The other options keep fewer records but put a table's whole grid in one JSON value, which two people editing different cells would overwrite.

**Who decided.** The question was the engineering team's (`who: [engineering]`). Hitansh Chandra answered it for the PM team so the build is not blocked; engineering may still raise a reason to change it.
