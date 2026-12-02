---
slice: slice.legal-template-open-in-editor
kind: decision-review
round: 1
reviewer: slice-writer-word (Opus 5.5 agent, did not build the code)
status: done
date: 2026-11-30
---

# Decision review: slice.legal-template-open-in-editor

The two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code, and choices made without one). A one-way door is never decided here; it is in questions.md.

| choice | where | door | why this way | undo cost |
|---|---|---|---|---|
| A second press by someone already in the file writes no second "opened in Word" | fe:clavia/templates/api/word.ts "if (!already) logActivity(id, 'opened-in-word')" | two-way | the book says each open writes one; one per session avoids noise. `// PM:` note in word.ts asks | low |
| A made-up SharePoint site and folder id stand in for the real ones | fe:clavia/templates/api/word.ts "if (!settings().templateLibraryFolder) {" | two-way | no backend; replaced by the real call | none: goes with the backend |
| The press shows a toast instead of opening a tab | fe:clavia/templates/page/word/WordButton.tsx "toast(`“${name}” is open in Word`" | two-way | no real file to open | none: goes with the backend |

## Findings
- The real SharePoint call and new tab are not built (d.01, d.02): not a code error, the backend is owed.

Reviewed by slice-writer-word (Opus 5.5 agent, did not build the code): pass for the front end; the Word session itself is owed
