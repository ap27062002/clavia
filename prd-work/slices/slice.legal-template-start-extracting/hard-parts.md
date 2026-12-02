---
id: hard-parts.slice.legal-template-start-extracting
kind: hard-parts
slice: slice.legal-template-start-extracting
change: chg.2026-11-30.start-extracting-as-built
status: draft
---

# Hard parts: slice.legal-template-start-extracting

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | start-extracting.md and the three run pages | read in place, no finder file | 2 |
| code | ExtractDialog.tsx, FileDialog.tsx, api/chat.ts | read in place, no finder file | 1 |
| reference | none: Legal Brain copies no product | none | 0 |
| findings | prd-work/findings/ for part-3 | none | 0 |
| scale | none | none | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.in-memory-only | the run and the templates live only in the browser | a reload loses a run part way; the real automation must keep the run and refuse a call with no screen | code.1 | fe:clavia/templates/OWNERS.md "There is no backend." | proof: proof.extract-non-legal-is-refused against the real automation | kept |
| hp.dialog-left-open | a person's Legal role is taken away while the dialog is open | a check at open time only is not enough | book.1 | fe:clavia/templates/chat/ExtractDialog.tsx "proof.extract-refused-from-the-open-dialog" | proof: proof.extract-refused-from-the-open-dialog | kept |
| hp.thinking-is-canned | the six steps and the one or many cases need the real agent | the front end can only show canned steps and counts | book.2 | fe:clavia/templates/api/chat.ts "'**Kept from your signed contracts**'," | out of slice: the Extract agent and automation (owed, task:extract-start-automation) | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| who may, at the server | hp.in-memory-only |
| a state that changes while a screen is open | hp.dialog-left-open |
| outside services | hp.thinking-is-canned |
| stored data shape | does not apply: starting stores nothing |
