---
id: hard-parts.slice.legal-template-suggestion-accept-edge
kind: hard-parts
slice: slice.legal-template-suggestion-accept-edge
change: chg.2026-11-30.legal-template-suggestion-accept-edge
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Hard parts: slice.legal-template-suggestion-accept-edge

## 1. Finders
No finder files were written: the slice was written after the build, from the code and the book. The code reader's rows are the hard parts below.

| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of legal-template-suggestion.accept | none (read inline) | 0 |
| code | app/src/clavia/templates/api/review.ts and the review screens | none (read inline) | 2 |
| reference | none: Legal Brain copies no product | none | 0 |
| findings | prd-work/findings/ for part-3-templates | none (read inline) | 0 |
| scale | no read limit: one template's threads and suggestions are read whole in memory | none | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.whole-or-nothing | An accept writes the draft, fields, the suggestion and Activity together | a half-done accept leaves a draft that does not match its suggestion | code.1 | a snapshot before; any throw puts it back and says it did not go through | proof: proof.template-suggestion-an-accept-lands-whole-or-not-at-all | kept |
| hp.only-once | Two settles at once | two owners may press at the same moment | code.2 | the state check refuses the second; the real backend needs the same check in one write | proof: proof.template-suggestion-already-settled-is-not-settled-again | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| in-memory only | every slice here: no stored object or automation yet; owed in tasks.md |
| Undo window | does not apply: no Undo in this slice |
| half-done write | hp.whole-or-nothing |
| Word session faked | does not apply: no Word path in this slice |
