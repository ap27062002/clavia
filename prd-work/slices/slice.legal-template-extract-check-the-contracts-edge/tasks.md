---
id: tasks.legal-template-extract-check-the-contracts-edge
kind: tasks
slice: slice.legal-template-extract-check-the-contracts-edge
change: chg.2026-11-30.extract-check-the-contracts-edge-as-built
planned_by: slice-writer agent (Opus 5.5, templates-next-step)
status: draft
---

# Tasks: slice.legal-template-extract-check-the-contracts-edge

Written after the build. The front end is done on templates-fe with an in-memory backend; the backend task is owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-extract | feature-template-extract.md, scope dialog |
| depth | not weighed: written after the build | n/a |
| rows to cover | 1 rule | chg.md |
| proofs | proof.extract-a-picked-contract-deleted, proof.journey-ben-extracts-an-msa | prd/proofs.md |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: startExtracting (gone check) | frontend (in-memory API) | marks a deleted pick gone | fe:clavia/templates/api/chat.ts "if (f.repositoryId && (repoGone.has(f.repositoryId)" | new, searched: repoGone in app/src |
| code-app: readFilesSteps | frontend (in-memory API) | the count in the working step | fe:clavia/templates/api/chat.ts "function readFilesSteps(r: Run, flow:" | new, searched: readFilesSteps in app/src |
| automation: Extract check | automation | reads the Repository at run time | none yet | new, searched: extract in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:extract-gone-left-out | a deleted pick is under Left out with "it is no longer in the Repository", no button, never grouped | frontend | code-app: startExtracting (gone check) | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | proof.extract-a-picked-contract-deleted | none | frontend | ua:code-app-agent | none | none | done on templates-fe |
| task:test-extract-gone | vitest named after proof.extract-a-picked-contract-deleted (checks the Left out row only) | test | test: api/chat.test.ts, describe "Extract (LB-1503)" | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | proof.extract-a-picked-contract-deleted | task:extract-gone-left-out | test | ua:code-app-agent | none | none | done on templates-fe (written; not run while writing this file; it does not check the step count) |
| task:extract-gone-not-counted | leave a gone file out of "Read N signed contracts", its rows, and the grouping card title | frontend | code-app: readFilesSteps | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | proof.extract-a-picked-contract-deleted | none | frontend | ua:code-app-agent | none | none | owed (today.md d.01) |
| task:extract-gone-automation | the real check reads each Repository pick at run time and never reads a deleted one's words, in the model or search calls | backend | automation: Extract check | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | proof.extract-a-picked-contract-deleted | none | automation | ua:automation-agent | none: one read per pick | none | owed |

## 4. Rows that need no build
None: written after the build; every row above has a task.

## 5. Read limits
None: one read per picked contract.

## 6. Notes for the person
- The proof's oracle fails today on "Read 3 signed contracts"; task:extract-gone-not-counted fixes it.
