---
slice: slice.legal-template-field-add
kind: decision-review
round: 1
reviewer: agent-templates-editor-slices (Opus 5.5, 2026-11-30)
---

# Decision review: slice.legal-template-field-add

Two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code). A one-way door is never decided here; none was found for this slice.

| id | choice | why | source | door |
|---|---|---|---|---|
| d.max-name | A typed name over 120 characters is not taken as a field. | The book sets no longest field name; 120 keeps a whole clause from becoming a field by mistake. | fe:clavia/templates/page/placeholders/chips.ts "PM: the book sets no longest field name" | two-way |
| d.empty-fields-words | The empty Fields tab repeats the hint's words. | The book gives no words for an empty Fields tab. | fe:clavia/templates/page/fields/FieldsTab.tsx "PM: the book gives no words for an empty Fields tab" | two-way |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | all | none | every claim in today.md agrees with the book or is a two-way choice above | no | closed |

Reviewed by agent-templates-editor-slices (Opus 5.5, 2026-11-30): pass; every choice above is two-way, reversible in the front end, and none touches stored data shape, real people, deletes, money, law, privacy or permissions.
