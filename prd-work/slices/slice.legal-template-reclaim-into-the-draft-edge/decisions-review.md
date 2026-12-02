---
slice: slice.legal-template-reclaim-into-the-draft-edge
kind: decision-review
round: 1
reviewer: slice-writer-word (Opus 5.5 agent, did not build the code)
status: done
date: 2026-11-30
---

# Decision review: slice.legal-template-reclaim-into-the-draft-edge

The two-way-door choices the build made where the book is silent (the `// PM:` notes in the slice's code, and choices made without one). A one-way door is never decided here; it is in questions.md.

| choice | where | door | why this way | undo cost |
|---|---|---|---|---|
| Bracketed words already in the paragraph as plain text stay plain | fe:clavia/templates/api/word.ts "if (keep.has(whole)) return whole" | two-way | without it every round trip turns ordinary parentheses into fields | low |
| A Word comment writes "commented" in Activity by its author | fe:clavia/templates/api/word.ts "for (const c of threads) logActivity(id, 'commented', { who: c.authorId, at, threadId: c.id })" | two-way | matches a comment added in Clavia; `// PM:` note asks | low |

## Findings
- Both choices are two-way and noted; o.01 goes to the PM as a light question.

Reviewed by slice-writer-word (Opus 5.5 agent, did not build the code): pass
