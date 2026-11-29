---
slice: slice.legal-template-update-edge
kind: decision-review
round: 1
reviewer: agent-templates-editor-slices (Opus 5.5, 2026-11-30)
---

# Decision review: slice.legal-template-update-edge

Two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code). A one-way door is never decided here; none was found for this slice.

| id | choice | why | source | door |
|---|---|---|---|---|
| d.track-changes-own | Track changes is the person's own, for this page, off at first. | The book does not say whether it stays on or is shared as Word keeps it in the file. | fe:clavia/templates/page/editor/editorUi.ts "PM: the book does not say whether Track changes stays on" | two-way |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | legal-template.update.r.renaming-a-published-template | code-differs | today.md d.01 | no: a follow-up ticket, not this slice's two-way door | open |

Reviewed by agent-templates-editor-slices (Opus 5.5, 2026-11-30): pass with one code-differs finding (today.md d.01) for a follow-up; every choice above is two-way, reversible in the front end, and none touches stored data shape, real people, deletes, money, law, privacy or permissions.
