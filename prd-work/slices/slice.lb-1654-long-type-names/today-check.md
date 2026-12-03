---
slice: slice.lb-1654-long-type-names
kind: today-check
checker: lb-1654-today-checker
made_at: 2026-12-03T00:00:00Z
status: done
skill_version: git:082da3a2b files:d57ff6c2
---

# Today check: the contract types read their short labels in the Repository and Templates

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08, t.09, t.10, t.11, t.12, t.13 (13 of 13 claims).

Code re-opened on disk in the worktree before any change; every quote was found as written.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | app/src/clavia/data/templates.ts line 25 in CONTRACT_TYPES; MSA, DPA, SOW are short, the other labels are already full words |
| t.02 | yes | yes | yes | templates.ts line 27 `{ value: 'sow', label: 'SOW' }`; typeLabel reads this list |
| t.03 | yes | yes | yes | app/src/data/repository.ts line 53, TYPE_LABEL is a separate Record from CONTRACT_TYPES, with MSA, DPA, SoW short |
| t.04 | yes | yes | yes | repository.ts line 57 `sow: 'SoW'`, unlike Templates' "SOW" |
| t.05 | yes | yes | yes | repository.ts line 732; labelFrom (line 698-699) is `str(given) || labels[value] || value`, so the server's typeLabel wins |
| t.06 | yes | yes | yes | 6af6f0d52b51f02afcc9084b_53.json is the only version on disk; its `def TYPES` map has MSA, DPA, SoW, and the row sets typeLabel from it |
| t.07 | yes | yes | yes | listRead.ts line 111 `typeName: r.typeLabel \|\| typeLabel(...)`; the server label wins, the app list is only the fallback |
| t.08 | yes | yes | yes | DetailsTab.tsx line 46 maps CONTRACT_TYPES labels unchanged |
| t.09 | yes | yes | yes | RepositoryDocumentPage.tsx line 57; TYPE_LABEL is imported from @/data/repository |
| t.10 | yes | yes | yes | RepositoryDocumentPage.tsx line 582 in fieldUpdateMessage, `Type set to <TYPE_LABEL>.` |
| t.11 | yes | yes | yes | chat.ts line 1765; typeLabel is imported from templates.ts, and the activity log uses the same label |
| t.12 | yes | yes | yes | listModel.ts line 248 in choiceLabel, which names menu, bar chip and group heading values |
| t.13 | yes | yes | yes | templates.ts line 21 ContractType and repository.ts REPOSITORY_TYPES hold the same eight values; the automation's TYPES keys are the same |
