---
id: hard-parts.slice.legal-template-share-edge
kind: hard-parts
slice: slice.legal-template-share-edge
change: chg.2026-11-30.legal-template-share-edge
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-share-edge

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
| hp.removed-editor-in-word | A removed Editor may still have Word open | the Word session is not closed by a share change; only the return can refuse | code.1 | review.ts refuses in createSuggestion; word.ts's return does not yet | proof: proof.template-review-an-editor-removed-while-in-word | kept |
| hp.no-message | Nobody is told | a share sends no email or notice | code.2 | the build sends nothing | proof: proof.template-share-two-changes-at-once | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| in-memory only | every slice here: no stored object or automation yet; owed in tasks.md |
| Undo window | does not apply: no Undo in this slice |
| half-done write | does not apply: one write per call |
| Word session faked | hp.removed-editor-in-word |
