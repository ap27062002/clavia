---
id: hard-parts.slice.settings-drives-org-connections
kind: hard-parts
slice: slice.settings-drives-org-connections
change: chg.2026-12-01.settings-drives-org-connections
status: done
---

# Hard parts: slice.settings-drives-org-connections

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | n/a: the pages were written in this PR; their cases are in cases.md | 0 |
| code | the code of the touched screens and automations | finders/code.md | 4 |
| reference | the reference product docs | n/a: Legal Brain copies no product | 0 |
| findings | the findings file | prd-work/findings/part-1-chat.md (the privacy finding written in this PR) | 1 |
| scale | read limits and sizes | n/a: one status read per menu open, as before; list and copy unchanged in size | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.app-user-blind | an app user cannot see another user's connection through the CONNECTION lookup | the active check must not use it | code.1 | memory of LB SharePoint token v3/v4 on QA; fe:data/organizationConnections.ts | status from the admin API (Organization connection status); list and copy pass the id as a runtime connection | kept |
| hp.no-id-from-browser | the browser must never name the connection | any browser could read any connection | code.2 | be:QA Cloud List Files "connectionId" input | c.09: the automations ignore it | kept |
| hp.token-in-logs | the admin API answer holds credentials | run logs keep variables | code.3 | Organization connection status description | logging stays off on that automation; list and copy never call the admin API | kept |
| hp.store-refuses-keys | the settings store has additionalProperties false | an admin could not set the id | code.4 | QA object legal_intake_settings v35 | three optional fields declared on QA | kept |
| hp.privacy | one account per drive for everyone | every person sees and can attach that account's files | findings | prd-work/findings/part-1-chat.md | decided by Harshal Kotti; Apoorva Ankit to confirm | kept |
