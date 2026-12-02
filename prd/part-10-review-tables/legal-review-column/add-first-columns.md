---
id: legal-review-column.add-first-columns
kind: action
thing: legal-review-column
verb: create
title: Add a new table's first columns, from the request or the question card
feature: feat.review-table-start.scope.first-columns
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.question-card.option]
started_by: [legal-review-table.start-from-sent-documents, legal-review-table.start-from-a-search, legal-review-table.start-from-a-template]
touches: [legal-review-column.l.mentions, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.mentions, legal-review-column.f.made-by, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-row]
ours: no-code-yet
status: removed
old_ids: []
---

# Add a new table's first columns, from the request or the question card

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-add-first-columns.md](../../answers/legal-review-column-add-first-columns.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Removed on 2026-11-30 (chg.2026-11-30.split-add-first-columns). It held 16 main rules, and one ticket may
reach at most 10 (check R39). It is split along the two scope rows of feat.review-table-start, which are also
its triggers: the three table starts run the first page when the request says what to find, and the second when
it does not, where each pick on the question card (screen.question-card.option) starts it again. Every rule,
example, case row, ripple row, part-way row, screen text row and question moved to one of these, under the new
action's id:

- legal-review-column.add-first-columns-from-the-request: When the request says what to find (feat.review-table-start.scope.first-columns).
- legal-review-column.add-first-columns-from-the-card: When it does not, and Which suggestions (feat.review-table-start.scope.first-columns-card).

What the page said before it was split:

A new table's rows are made from the documents (legal-review-table.start-from-sent-documents,
legal-review-table.start-from-a-search, legal-review-table.start-from-a-template). Then Clavia gives it
its first columns. **When the request says what to find** (topics, or a question), Clavia adds those
columns and reads them at once, with no card and no preview. **When it does not**, the table opens with
rows and no columns, and Clavia always asks with the existing question card of part 1
(conv.review-table-chat.r.every-choice-uses-the-existing-question-card): "What should I look for in these
documents?", with 1 to 3 suggested columns, Something else and Skip, again and again until Skip or 3
added in a row. Which columns a topic or question needs is kinds-review-column-topic; a column the table
already has is used, never added twice. After a template, its columns come first
(legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first). Clavia makes these
columns, so each is kept as made by Clavia. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules
None: every rule moved to the actions above.

## 3. Examples
None: every example moved with its rules.

## 4. Ripple
None: the page is removed. Its rows moved to legal-review-column.add-first-columns-from-the-request.

## 5. People part way through
None: the page is removed. What it said moved to legal-review-column.add-first-columns-from-the-request and legal-review-column.add-first-columns-from-the-card.

## 6. Other cases
Its case rows moved to the actions above. A removed page owes none.

| id | case | rule, example or reason |
|---|---|---|

## 7. Screen text that must match
None: its rows moved to the actions above.

## 8. Open questions
None: its questions moved to legal-review-column.add-first-columns-from-the-card.
