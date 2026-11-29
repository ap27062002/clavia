---
id: hard-parts.slice.legal-template-extract-check-the-contracts
kind: hard-parts
slice: slice.legal-template-extract-check-the-contracts
change: chg.2026-11-30.extract-check-the-contracts-as-built
status: draft
---

# Hard parts: slice.legal-template-extract-check-the-contracts

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | extract-check-the-contracts.md | read in place, no finder file | 2 |
| code | api/chat.ts, api/chatLibrary.ts | read in place, no finder file | 1 |
| reference | none: Legal Brain copies no product | none | 0 |
| findings | prd-work/findings/ for part-3 | none | 0 |
| scale | none | none | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.checks-are-canned | signatures, paper and scans are guessed from the file name | the real checks need the signature check and text recognition, which the front end does not have | code.1 | fe:clavia/templates/api/chatLibrary.ts "r.out = 'not-signed'" | out of slice: the Extract agent and automation (owed) | kept |
| hp.all-on-their-paper | when every contract is theirs the book builds from their wording | the shared "every file out builds nothing" path catches it first | book.1 | fe:clavia/templates/api/chat.ts "if (r.items.every((i) => i.out)) {" | proof: proof.extract-all-on-their-paper | kept |
| hp.bring-back-regroups | Use it, Use it anyway and Choose contract change the grouping after the card is shown | the card must be redrawn, and a brought-back file must not be checked again | book.2 | fe:clavia/templates/api/chat.ts "r.broughtBack.push(i.file.name)" | proof: proof.extract-msas-use-it-anyway-and-said-so | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| outside services | hp.checks-are-canned |
| a rule that only applies when all items match | hp.all-on-their-paper |
| a choice that changes an earlier card | hp.bring-back-regroups |
| stored data shape | does not apply: the checks store nothing |
