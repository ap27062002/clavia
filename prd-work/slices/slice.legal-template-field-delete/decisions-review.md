---
slice: slice.legal-template-field-delete
kind: decision-review
round: 1
reviewer: agent-templates-editor-slices (Opus 5.5, 2026-11-30)
---

# Decision review: slice.legal-template-field-delete

Two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code). A one-way door is never decided here; none was found for this slice.

| id | choice | why | source | door |
|---|---|---|---|---|
| d.undo-takes-activity | Undo also takes back the "deleted a field" Activity line. | The delete is taken back, so its line goes too; the book is silent. | fe:clavia/templates/api/editor.ts "PM: the book says nothing of the Activity line after Undo" | two-way |
| d.empty-fields-words | The empty Fields tab repeats the hint's words. | The book gives no words for an empty Fields tab. | fe:clavia/templates/page/fields/FieldsTab.tsx "PM: the book gives no words for an empty Fields tab" | two-way |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | all | none | every claim in today.md agrees with the book or is a two-way choice above | no | closed |

Reviewed by agent-templates-editor-slices (Opus 5.5, 2026-11-30): pass; every choice above is two-way, reversible in the front end, and none touches stored data shape, real people, deletes, money, law, privacy or permissions.
