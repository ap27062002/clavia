---
slice: slice.legal-template-archive
kind: decisions-review
round: 1
reviewer: slice-writer (templates-next-step, Opus 5.5)
date: 2026-11-30
---

# Decisions review: slice.legal-template-archive

Two-way-door choices the build made where the book is silent (the slice's `// PM:` notes and the code's own choices). A one-way door is never decided here; it goes to questions.md.

| id | choice | why |
|---|---|---|
| d.archive-undo-restores-status-before | Undo of an archive puts back the exact status it had (Draft or Published), carried from the archive call to the Undo call. | the book says Undo puts it back as it was; carrying the status avoids a second read |
| d.archive-line-on-toast-close | The "archived" line is written when the toast closes on its own or is dismissed without Undo. | legal-template.r.what-an-undo-writes forbids writing then removing; the toast's close is the only moment the front end knows |

## Open findings
None.

Reviewed by slice-writer (templates-next-step, Opus 5.5): pass: every choice is a two-way door and matches the book's intent.
