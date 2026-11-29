---
id: hard-parts.slice.legal-template-extract-check-the-contracts-edge
kind: hard-parts
slice: slice.legal-template-extract-check-the-contracts-edge
change: chg.2026-11-30.extract-check-the-contracts-edge-as-built
status: draft
---

# Hard parts: slice.legal-template-extract-check-the-contracts-edge

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the edge rule, its example and proof.extract-a-picked-contract-deleted | read in place, no finder file | 1 |
| code | api/chat.ts startExtracting and readFilesSteps | read in place, no finder file | 2 |
| reference | none: Legal Brain copies no product | none | 0 |
| findings | prd-work/findings/ for part-3 | none | 0 |
| scale | none | none | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.never-counted | "never counted" reaches every place a count is shown: the working step, the card title, the plan | the step and the card title count every picked item, gone or not | code.1; book.1 | fe:clavia/templates/api/chat.ts "steps.push(step('read', `Read ${plural(items.length, 'signed contract')}`" | proof: proof.extract-a-picked-contract-deleted | kept |
| hp.deleted-while-dialog-open | the deletion happens between the pick and Continue in Chat, by another person | the real automation must check the Repository when it reads, not when the dialog picked | code.2 | fe:clavia/templates/api/chat.ts "export const deleteFromRepository = (id: string) => void repoGone.add(id)" | out of slice: the Extract check automation (owed) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| a linked thing deleted part way | hp.deleted-while-dialog-open |
| privacy: reading what the person cannot open | hp.never-counted |
| stored data shape | does not apply: nothing is stored about the gone file |
