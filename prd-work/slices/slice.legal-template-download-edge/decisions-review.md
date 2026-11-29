---
slice: slice.legal-template-download-edge
kind: decision-review
round: 1
reviewer: slice-writer-word (Opus 5.5 agent, did not build the code)
status: done
date: 2026-11-30
---

# Decision review: slice.legal-template-download-edge

The two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code, and choices made without one). A one-way door is never decided here; it is in questions.md.

None: the build made no choice the book does not already make.

## Findings
- wordModeLive (api/word.ts) tests `sharePointConnected` truthy while isWordMode (who.ts) tests `!== false`; an unset flag reads as Clavia for the button but Word for the band. Harmless today (the seed sets it); worth one helper.

Reviewed by slice-writer-word (Opus 5.5 agent, did not build the code): pass
