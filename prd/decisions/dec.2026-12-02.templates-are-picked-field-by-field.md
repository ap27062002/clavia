---
id: dec.2026-12-02.templates-are-picked-field-by-field
kind: decision
title: Templates are picked field by field, in both places
status: agreed
---

# Templates are picked field by field, in both places

## 1. Question
The template picker ticked whole templates (Use N templates, Add N templates). The new design picks fields. Which?

## 2. Choice

```decision
id: dec.2026-12-02.templates-are-picked-field-by-field
question: The template picker ticked whole templates (Use N templates, Add N templates). The new design picks fields. Which?
options: [field by field: templates on the left, the open template's fields with type and tick, Select all, N of M fields selected, Already in the table, button Add columns; in both places | whole templates]
chosen: field by field: templates on the left, the open template's fields with type and tick, Select all, N of M fields selected, Already in the table, button Add columns; in both places
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "**Templates are picked field by field**, in both places" and pm:request-2026-12-02-review-tables-new-design.md "The right side shows the open template" and pm:request-2026-12-02-review-tables-new-design.md "In a table, a field already in the table says" and pm:request-2026-12-02-review-tables-new-design.md "The button says Add columns.".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-table-templates.scope.pick-at-start, legal-review-table.f.templates-used, legal-review-table.start-from-a-template.r.the-picked-fields-become-a-chip, legal-review-table.start-from-a-template.r.fields-of-several-templates, legal-review-column.add-from-templates.r.who-adds-a-template, legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice, legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so, screen.review-template-picker, screen.review-tables-list.new-start-from-a-template, screen.review-template-picker.template, screen.review-template-picker.field-tick, screen.review-template-picker.select-all, screen.review-template-picker.tick, screen.review-template-picker.chevron, screen.review-template-picker.add-columns-new-table, screen.review-template-picker.use, screen.review-template-picker.add, screen.review-table.add-template, screen.review-add-columns-menu.from-a-template, screen.review-template-picker.k.how-records-open, legal-review-column.add-from-templates.t.added, legal-review-column.add-from-templates.t.already-in-the-table, legal-review-column.add-from-templates.t.n-of-m-fields, legal-review-column.add-from-templates~legal-review-table.l.templates-used]
may_change_if: people need whole templates back
```

## 3. Why
Replaces the whole-template picking of the 30 Nov request. A template still holds only its columns (dec.2026-11-30.a-review-template-holds-only-its-columns). The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
