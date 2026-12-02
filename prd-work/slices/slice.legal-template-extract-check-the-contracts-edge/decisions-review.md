---
slice: slice.legal-template-extract-check-the-contracts-edge
kind: decision-review
reviewer: slice-writer agent (Opus 5.5, templates-next-step)
status: done
---

# Decisions: slice.legal-template-extract-check-the-contracts-edge

No two-way-door choice was made by the build here: the PM decided the behaviour (q.legal-template-extract-picked-contract-deleted, Hitansh Chandra, 2026-11-27), and the code has no `// PM:` note for it.

| choice | what the build does | why |
|---|---|---|
| a pick not in the sample Repository at all | treated as gone, the same as a deleted one | in the in-memory backend an unknown id is a deleted document; the real automation reads the Repository |

Reviewed by slice-writer agent (Opus 5.5, templates-next-step): the behaviour follows the decided rule except the count in the working step and the card title (today.md d.01), which is a code fix, not a decision.
