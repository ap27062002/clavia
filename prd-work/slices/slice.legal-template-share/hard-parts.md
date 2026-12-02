---
id: hard-parts.slice.legal-template-share
kind: hard-parts
slice: slice.legal-template-share
change: chg.2026-11-30.legal-template-share
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-share

## 1. Finders
No finder files were written: the slice was written after the build, from the code and the book. The code reader's rows are the hard parts below.

| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of legal-template.share | none (read inline) | 0 |
| code | app/src/clavia/templates/api/review.ts and the review screens | none (read inline) | 2 |
| reference | none: Legal Brain copies no product | none | 0 |
| findings | prd-work/findings/ for part-3-templates | none (read inline) | 0 |
| scale | no read limit: one template's threads and suggestions are read whole in memory | none | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.one-list-across-a-chat | One share list for every template of a chat | a change on one template changes access on the others made in the same chat (dec.2026-11-29.the-template-share-list-is-the-chat-share) | code.1 | shareTemplate writes every same-chat template; the dialog warns first | proof: proof.template-share-the-shared-chat-warning | kept |
| hp.permissions-in-memory | Access is a permission door, checked only in the browser | who may see a template must be enforced by the backend read | code.2 | who.ts gates the screens; the backend gate is owed | out of slice: slice.legal-template-list | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| in-memory only | every slice here: no stored object or automation yet; owed in tasks.md |
| Undo window | does not apply: no Undo in this slice |
| half-done write | does not apply: one write per call |
| Word session faked | does not apply: no Word path in this slice |
