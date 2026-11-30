---
id: dec.2026-11-30.a-review-template-holds-only-its-columns
kind: decision
title: A review-table template holds only its columns, never the table's instructions
status: agreed
---

# A review-table template holds only its columns, never the table's instructions

## 1. Question
The request says a template keeps the table's column names, prompts, answer types, options and instructions
(A27.1, and "Instructions are saved with a template"). The open-question groups asked what a template carries
(group 10, with q.legal-review-column-a-templates-instructions-in-the-table: when a template is added in a table, do
its instructions join the table's?). What does Save as template keep?

## 2. Choice

```decision
id: dec.2026-11-30.a-review-template-holds-only-its-columns
question: What does a review-table template keep, and when a template is added in a table, do its instructions join the table's?
options: [the table's columns and its instructions, and a template added in a table adds its instructions after the table's own | the table's columns and its instructions, and a template's instructions join only a table started from it | only the questions: the columns with their names, prompts with their @mentions, answer types and options with their colours; no instructions, no documents, no answers]
chosen: only the questions: the columns with their names, prompts with their @mentions, answer types and options with their colours; no instructions, no documents, no answers
reason: Hitansh Chandra, for the PM team, in chat, 2026-11-30, answering group 10 of the open-question groups: pm:request-2026-11-30-review-tables.md "Template save only carries the question". On the follow-up he kept the duplicate's old rule (pm:request-2026-11-30-review-tables.md "Keep the old rule"), and the coordinator's note says the template half of the answer stands. It overrides two lines of the request, which put instructions in a template: pm:request-2026-11-30-review-tables.md "A template keeps the table's **column names, prompts (with their @mentions), answer types, options (with their colours) and instructions**." and pm:request-2026-11-30-review-tables.md "Instructions are saved with a template (A27.1)."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: [q.legal-review-column-a-templates-instructions-in-the-table]
changes: [legal-review-template.r.what-a-template-keeps, legal-review-template.create.r.who-saves, legal-review-template.create.t.saved-template, legal-review-table.start-from-a-template.r.start-template-templates-columns-added-first, legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice, feat.review-table-templates.scope.save-as-template, legal-review-template.x.nda-renewals, legal-review-template.create.x.grace-saves-nda-renewals, legal-review-table.start-from-a-template.x.nda-renewals-and-dpas, legal-review-table.f.instructions, legal-review-table.delete~legal-review-instruction.l.table, feat.review-table-chat-changes.scope.instructions, word.review-table-template, legal-review-column.add-from-templates.t.added, legal-review-table.start-from-a-template~legal-review-table.l.chat, legal-review-table.start-from-a-template~legal-review-table.l.templates-used, legal-review-template.create~legal-review-template.l.owner]
may_change_if: the PM wants a template to carry standing rules again, when the two template-instruction options are asked again
```

## 3. Why
One-way: it is stored data shape (a template record no longer holds instructions, so the planned field
legal-review-template.f.instructions is dropped) and it overrides two plain lines of the request.

What follows:
- Save as template keeps the columns only; the table's instructions stay with the table.
- A table started from a template gets the template's columns first and no instructions from it; the
  person's own words and later chat messages may still save instructions on the new table.
- Add template in a table adds columns only, so q.legal-review-column-a-templates-instructions-in-the-table is answered
  by this decision: nothing of instructions joins the table.
- A duplicate is not a template: it keeps its old rule, the documents, columns and instructions, read fresh, and
  nothing of the review (legal-review-table.duplicate.r.what-is-copied-and-what-is-not).
- The template half of the earlier answer to q.legal-review-instruction-who-reads-who-saved-it ("a copy in a duplicate
  or a template keeps them") no longer applies to templates, which hold no instruction; it still holds for a duplicate.
