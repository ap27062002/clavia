---
slice: slice.legal-template-update
kind: decision-review
round: 1
reviewer: agent-templates-editor-slices (Opus 5.5, 2026-11-30)
---

# Decision review: slice.legal-template-update

Two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code). A one-way door is never decided here; none was found for this slice.

| id | choice | why | source | door |
|---|---|---|---|---|
| d.save-moment | "A moment" is 700 ms after typing stops. | The book gives no number; short enough that a reload loses little. | fe:clavia/templates/page/editor/editorUi.ts "PM: the book gives no number." | two-way |
| d.track-changes-own | Track changes is the person's own, for this page, off at first. | The book does not say whether it stays on or is shared as Word keeps it in the file. | fe:clavia/templates/page/editor/editorUi.ts "PM: the book does not say whether Track changes stays on" | two-way |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | all | none | every claim in today.md agrees with the book or is a two-way choice above | no | closed |

Reviewed by agent-templates-editor-slices (Opus 5.5, 2026-11-30): pass; every choice above is two-way, reversible in the front end, and none touches stored data shape, real people, deletes, money, law, privacy or permissions.
