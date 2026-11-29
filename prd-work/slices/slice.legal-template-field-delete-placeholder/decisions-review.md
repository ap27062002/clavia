---
slice: slice.legal-template-field-delete-placeholder
kind: decision-review
round: 1
reviewer: agent-templates-editor-slices (Opus 5.5, 2026-11-30)
---

# Decision review: slice.legal-template-field-delete-placeholder

Two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code). A one-way door is never decided here; none was found for this slice.

| id | choice | why | source | door |
|---|---|---|---|---|
| d.undo-takes-activity | Undo of "Placeholder and its field deleted" takes back its Activity line (same code as field delete). | The book is silent; it matches the field delete. | fe:clavia/templates/api/editor.ts "PM: the book says nothing of the Activity line after Undo" | two-way |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | all | none | every claim in today.md agrees with the book or is a two-way choice above | no | closed |

Reviewed by agent-templates-editor-slices (Opus 5.5, 2026-11-30): pass; every choice above is two-way, reversible in the front end, and none touches stored data shape, real people, deletes, money, law, privacy or permissions.
