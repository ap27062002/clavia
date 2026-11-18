---
id: hard-parts.slice.lb-871-repository-status-dropdown
kind: hard-parts
slice: slice.lb-871-repository-status-dropdown
change: chg.2026-11-16.lb-871-repository-status-dropdown
status: done
---

# Hard parts: slice.lb-871-repository-status-dropdown

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| code | the Status field, the confirm dialog and the Update answer reader | finders/code.md | 7 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.page-must-not-work-status-out | a hand-set status wins over the dates, and a hand-set Active can still yield to Expired; a screen that works the status out from the dates would show the wrong one | the rule lives on the server; the page must draw `status` as given | code.5 | fe:clavia/repository/RepositoryDocumentPage.tsx "The page never works the status out itself" | proof: a hand-set Expired with a future End date shows Expired | kept |
| hp.two-warnings-one-dialog | the server can hold a save for the hand-set status, the erase, or both | each kind is agreed with its own flag; one missing flag saves nothing | code.6 | fe:data/repository.ts "export function confirmForOf" | proof: a combined warning resends with confirmStatus and confirm | kept |
| hp.old-server | until the backend is deployed, a needsConfirm answer carries no confirmFor | the page must still show the erase dialog it showed before | code.7 | fe:data/repository.ts "none named (a server older than LB-871) means the erase warning" | proof: a needsConfirm with no confirmFor shows "Erase this document in 24 hours?" | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | three new stored fields, written by the backend (prd-work/notes/lb-871-backend-prompt.md §1); the app only reads them |
| Scale and read limits | does not apply: one document at a time |
| Abuse | does not apply: the server checks the editor on every save |
| Who may do it | the owner or a Legal Admin (PM answer 1); the server checks it, the page hides the dropdown from a viewer |
| How it reaches people | does not apply: nothing is sent to anyone |
