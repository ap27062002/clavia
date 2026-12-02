---
id: feat.review-table-templates
kind: feature
title: Review table templates
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.clavia]
load: [q.feat-review-table-templates-load-and-cost]
cost: [q.feat-review-table-templates-load-and-cost]
---

# Review table templates

## 1. Job
When my team has refined the columns of a review, I want to save them as a template and start the next table, or add to one, from the fields of it I need, so the same questions are asked the same way every time.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-templates.scope.save-as-template | in | Save › Save as template, for the owner, Edit and Legal Admins: its dialog kept (Name, Available to all Legal for a Legal Admin), Save template with Undo; no save to the Repository or the Vault (dec.2026-12-02.repository-is-import-only-and-the-vault-is-later); a template keeps only the column names, prompts with their @mentions, answer types and options with their colours, and no instructions, documents or answers (dec.2026-11-30.a-review-template-holds-only-its-columns) | refined questions are kept for the next review | pm:request-2026-11-30-review-tables.md "Template save only carries the question" · pm:request-2026-12-02-review-tables-new-design.md "Save as template keeps its dialog (Name, Available to all Legal)." |
| feat.review-table-templates.scope.which-templates | in | a person sees their own templates and those a Legal Admin made available to all Legal | a team shares its best columns through a Legal Admin | pm:request-2026-11-30-review-tables.md "Their own, and those a Legal Admin made available to all Legal." |
| feat.review-table-templates.scope.pick-at-start | in | Review table templates, from New review table › Start from a template: templates on the left with search and N columns; the open template's fields on the right, each with its answer type and a tick box, Select all and N of M fields selected; Add columns; the chosen template, with its picked fields, becomes a chip on the Create page, and Send makes the table with those columns (dec.2026-12-02.templates-are-picked-field-by-field) | a review starts from the team's columns, only those it needs | pm:request-2026-11-30-review-tables.md "each chosen template becomes a chip on the Create page (9.1); Send makes the table with their columns." · pm:request-2026-12-02-review-tables-new-design.md "**Templates are picked field by field**, in both places: New review table › Start from a template, and Add columns › From a template." |
| feat.review-table-templates.scope.pick-in-the-table | in | Add columns › From a template on the toolbar opens the same picker, field by field, with Add columns; the ticked fields are added and read, and a field already in the table says Already in the table and cannot be ticked; there is no separate Add template button | a template adds to a table already begun | pm:request-2026-11-30-review-tables.md "their columns are added and read; a column already in the table is not added twice." · pm:request-2026-12-02-review-tables-new-design.md "In a table, a field already in the table says" |
| feat.review-table-templates.scope.by-chat | in | a template named in the chat, use my NDA renewal template, works the same way | the chat does what the picker does | pm:request-2026-11-30-review-tables.md "works the same (B9)." |
| feat.review-table-templates.scope.templates-view | out | a Templates view on the list | round 7's no: templates are made with Save as template and picked in the two pickers (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "S11 No Templates view" |
| feat.review-table-templates.scope.manage-templates | out | renaming, deleting and sharing templates | later: section 31 of the request, Planned for later (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)." |
| feat.review-table-templates.scope.templates-with-playbooks | out | templates checked against a playbook | later: section 31 of the request, Planned for later (dec.2026-11-30.review-tables-is-written-from-the-request) | pm:request-2026-11-30-review-tables.md "Templates never check against a playbook (31)." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-templates.step.save | save the table as a template | screen.review-save-template-dialog.save | legal-review-template.create |
| feat.review-table-templates.step.pick-at-start | open a template in Review table templates, tick its fields and press Add columns | screen.review-template-picker.add-columns-new-table | n/a: it opens the Create page with the template as a chip |
| feat.review-table-templates.step.start | send the Create page with the template chips | screen.review-create-page.send | legal-review-chat.send-from-the-create-page |
| feat.review-table-templates.step.open-from-a-template | open Add columns › From a template in the table | screen.review-add-columns-menu.from-a-template | n/a: it opens the template picker |
| feat.review-table-templates.step.add-in-the-table | tick a template's fields and press Add columns in the table | screen.review-template-picker.add-columns | legal-review-column.add-from-templates |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.review-table-templates.work.start-from-a-template | a table started with templates gets their columns first, then the request's own | actor.clavia | legal-review-table.start-from-a-template |

## 5. Targets
None: no target is set yet; the load and cost are asked in q.feat-review-table-templates-load-and-cost below.

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-templates-load-and-cost
blocks: [feat.review-table-templates]
ask: How many review-table templates are saved and used a day, and what may one save or use cost? A save writes the template's columns; using one adds its columns, and reading them is the reading feature's cost. The request gives no number.
options: [5 people at once, 30 saves and 100 uses a day, a save or a use under 0.1 cent before reading; 20 people at once, 150 saves and 500 uses a day, a save or a use under 0.5 cent before reading]
recommended: 5 people at once, 30 saves and 100 uses a day, a save or a use under 0.1 cent before reading
default_if_no_answer: 5 people at once, 30 saves and 100 uses a day, a save or a use under 0.1 cent before reading
door: two-way
level: main
who: [engineering]
status: open
```
