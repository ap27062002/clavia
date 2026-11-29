---
id: hard-parts.slice.legal-template-describe-read-the-ask-edge
kind: hard-parts
slice: slice.legal-template-describe-read-the-ask-edge
change: chg.2026-11-30.legal-template-describe-read-the-ask-edge
status: draft
---

# Hard parts: slice.legal-template-describe-read-the-ask-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched action | n/a: read inline | 0 |
| code | app/src/clavia/templates/api/chat.ts, chatLibrary.ts, chat/* | n/a: read inline | 2 |
| reference | none: Legal Brain copies no product | n/a | 0 |
| findings | prd-work/findings/ part-3-templates | n/a: read inline | 0 |
| scale | read limits in the code: none in this slice (in memory) | n/a | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.closest-is-a-judgement | Which published template is closest | closeness in style and liability wording needs reading the templates; the canned code takes the first | code.1 | fe:clavia/templates/api/chat.ts "closest in style and in how liability is written." | proof: proof.describe-an-msa-for-germany-compares-ours-and-asks-the-base (owed to the agent task) | kept |
| hp.gone-basis-card-shape | A gone basis in this case asks the two-row Basis card | basisAgain draws the B7.3 card (two, Market standard, Both) even when case 16's card was first shown | code.2 | fe:clavia/templates/api/chat.ts "is no longer available. What should I base the new one on?" | out of slice: slice.legal-template-describe-base-and-draft-edge | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| What is canned and must be real later? | hp.closest-is-a-judgement, hp.gone-basis-card-shape |
| Two people at once? | does not apply: the run is one chat; a free name is conv.template-drafting.r.a-taken-name-gets-a-number |
| A step that fails half way? | does not apply in memory; owed to the backend task (tasks.md) |
| Law or privacy door? | does not apply: no new door; the decided rules are built as written |
