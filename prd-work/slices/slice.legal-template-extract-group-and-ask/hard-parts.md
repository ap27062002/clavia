---
id: hard-parts.slice.legal-template-extract-group-and-ask
kind: hard-parts
slice: slice.legal-template-extract-group-and-ask
change: chg.2026-11-30.extract-group-and-ask-as-built
status: draft
---

# Hard parts: slice.legal-template-extract-group-and-ask

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | extract-group-and-ask.md, its examples and proofs | read in place, no finder file | 2 |
| code | api/chat.ts nextGroupStep, groupItems | read in place, no finder file | 1 |
| reference | none: Legal Brain copies no product | none | 0 |
| findings | prd-work/findings/ for part-3 | none | 0 |
| scale | BlanksCard row cap | read in place | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.real-comparison | counts per section, the per-option basis, ties and "the Northwind one" all need the contracts compared clause by clause | the front end has no contract text; it can only fake counts from the number of contracts | book.1; book.2 | fe:clavia/templates/api/chat.ts "'**Kept from your signed contracts**'," | proof: proof.extract-a-tie-goes-to-the-newest; proof: proof.extract-something-else-followed-or-asked-again; out of slice: the Extract agent (owed) | kept |
| hp.shared-with-upload | nextGroupStep and groupItems serve Upload and Extract | a fix for Extract (side in the key, the tie line) must not change Upload | code.1 | fe:clavia/templates/api/chat.ts "function nextGroupStep(r: Run, flow: 'upload' | 'extract'" | proof: proof.extract-two-laws-two-templates | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| outside services | hp.real-comparison |
| shared code | hp.shared-with-upload |
| stored data shape | does not apply: asking stores nothing |
