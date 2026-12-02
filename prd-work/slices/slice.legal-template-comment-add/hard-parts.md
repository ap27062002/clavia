---
id: hard-parts.slice.legal-template-comment-add
kind: hard-parts
slice: slice.legal-template-comment-add
change: chg.2026-11-30.legal-template-comment-add
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-comment-add

## 1. Finders
No finder files were written: the slice was written after the build, from the code and the book. The code reader's rows are the hard parts below.

| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of legal-template-comment.add | none (read inline) | 0 |
| code | app/src/clavia/templates/api/review.ts and the review screens | none (read inline) | 2 |
| reference | none: Legal Brain copies no product | none | 0 |
| findings | prd-work/findings/ for part-3-templates | none (read inline) | 0 |
| scale | no read limit: one template's threads and suggestions are read whole in memory | none | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.in-memory-only | There is no stored comment object for templates | the only legal_comment object is for request documents; the template threads live only in the browser store | code.1 | the screen and the API shape are built to the book; the automation and object are owed tasks | out of slice: backend task owed (task:backend-add-comment) | kept |
| hp.author-from-the-session | The author must come from the session, not the call | a call could name another person as author | code.2 | addComment takes the author from store().me only; the real automation must do the same | proof: proof.template-comment-the-server-names-the-author | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| in-memory only | every slice here: no stored object or automation yet; owed in tasks.md |
| Undo window | does not apply: no Undo in this slice |
| half-done write | does not apply: one write per call |
| Word session faked | does not apply: no Word path in this slice |
