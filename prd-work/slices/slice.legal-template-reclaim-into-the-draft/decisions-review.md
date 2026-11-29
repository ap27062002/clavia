---
slice: slice.legal-template-reclaim-into-the-draft
kind: decision-review
round: 1
reviewer: slice-writer-word (Opus 5.5 agent, did not build the code)
status: done
date: 2026-11-30
---

# Decision review: slice.legal-template-reclaim-into-the-draft

The two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code, and choices made without one). A one-way door is never decided here; it is in questions.md.

| choice | where | door | why this way | undo cost |
|---|---|---|---|---|
| Paragraphs from Word are matched to blocks by position; an unchanged paragraph keeps its block | fe:clavia/templates/api/word.ts "x.blocks = structuredClone(blocks)" | two-way | the book does not say how; simplest that keeps ids for unchanged text | medium: a real connector may give stable ids |

## Findings
- hp.paragraph-diff: matching by position can mark the wrong suggestions after an insert. Not a book mismatch; worth a proof run on the real file.

Reviewed by slice-writer-word (Opus 5.5 agent, did not build the code): pass on the in-memory store; timer and connector owed
