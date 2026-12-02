---
id: hard-parts.slice.legal-template-comment-resolve-edge
kind: hard-parts
slice: slice.legal-template-comment-resolve-edge
change: chg.2026-11-30.legal-template-comment-resolve-edge
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-comment-resolve-edge

## 1. Finders
No finder files were written: the slice was written after the build, from the code and the book. The code reader's rows are the hard parts below.

| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of legal-template-comment.resolve | none (read inline) | 0 |
| code | app/src/clavia/templates/api/review.ts and the review screens | none (read inline) | 1 |
| reference | none: Legal Brain copies no product | none | 0 |
| findings | prd-work/findings/ for part-3-templates | none (read inline) | 0 |
| scale | no read limit: one template's threads and suggestions are read whole in memory | none | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.server-refusal | The refusal must be on the server, not only a hidden control | a hidden ⋯ is not a permission | code.1 | the API refuses too; the real automation must check the same three | proof: proof.template-comment-who-may-resolve-and-reopen | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| in-memory only | every slice here: no stored object or automation yet; owed in tasks.md |
| Undo window | does not apply: no Undo in this slice |
| half-done write | does not apply: one write per call |
| Word session faked | does not apply: no Word path in this slice |
