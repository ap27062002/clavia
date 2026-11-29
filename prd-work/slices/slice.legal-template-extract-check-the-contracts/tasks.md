---
id: tasks.legal-template-extract-check-the-contracts
kind: tasks
slice: slice.legal-template-extract-check-the-contracts
change: chg.2026-11-30.extract-check-the-contracts-as-built
planned_by: slice-writer agent (Opus 5.5, templates-next-step)
status: draft
---

# Tasks: slice.legal-template-extract-check-the-contracts

Written after the build. The front end is done on templates-fe with an in-memory backend; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-extract | feature-template-extract.md, scope dialog |
| depth | not weighed: written after the build | n/a |
| rows to cover | 9 rules | chg.md |
| proofs | proof.extract-msas-checks-and-grouping-card, proof.extract-msas-use-it-anyway-and-said-so, proof.extract-nothing-usable-builds-nothing, proof.extract-unreadable-and-lone-amendment-left-out, proof.extract-all-on-their-paper, proof.extract-dialog-file-types-and-a-scan, proof.extract-a-note-settles-the-wording | prd/proofs.md |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: readFile (extract checks) | frontend (in-memory API) | the canned checks | fe:clavia/templates/api/chatLibrary.ts "export function readFile(file: ChatFile, mode:" | new, searched: readFile in app/src/clavia |
| code-app: startExtracting, groupItems, groupingCard, noneUsable | frontend (in-memory API) | the Left out list and nothing usable | fe:clavia/templates/api/chat.ts "function groupingCard(r: Run, flow:" | new, searched: groupingCard in app/src |
| code-app: GroupingCard | frontend | draws the Left out list and buttons | fe:clavia/templates/chat/GroupingCard.tsx "export default function GroupingCard" | new, searched: GroupingCard in app/src |
| automation: Extract check | automation | the real signature check, paper check, text recognition | none yet | new, searched: extract in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:extract-left-out-list | each left-out contract on the grouping card with its reason and Use it anyway, Use it or Choose contract; unreadable with no button | frontend | code-app: groupingCard + GroupingCard | legal-template.extract-check-the-contracts.r.file-not-signed-by-every-party, legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper, legal-template.extract-check-the-contracts.r.file-cannot-be-read | proof.extract-msas-checks-and-grouping-card, proof.extract-msas-use-it-anyway-and-said-so | none | frontend | ua:code-app-agent | none | none | done on templates-fe |
| task:extract-repository-is-signed | a Repository contract is taken as signed | frontend | code-app: startExtracting | legal-template.extract-check-the-contracts.r.file-from-the-repository | proof.extract-msas-checks-and-grouping-card | none | frontend | ua:code-app-agent | none | none | done on templates-fe |
| task:extract-amendment | an amendment under its main contract, or left out with Choose contract | frontend | code-app: groupItems, groupingAnswer | legal-template.extract-check-the-contracts.r.file-an-amendment | proof.extract-unreadable-and-lone-amendment-left-out | none | frontend | ua:code-app-agent | none | none | done on templates-fe, reply words owed (today.md d.04) |
| task:extract-working-steps | the working steps while checking | frontend | code-app: readFilesSteps | legal-template.extract-check-the-contracts.r.the-working-steps-of-extract | proof.extract-a-note-settles-the-wording | none | frontend | ua:code-app-agent | none | none | done on templates-fe, compare-step words owed (today.md d.01) |
| task:extract-nothing-usable | every contract out: nothing built, "None of the files could be used:" | frontend | code-app: noneUsable | legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing | proof.extract-nothing-usable-builds-nothing | none | frontend | ua:code-app-agent | none | none | done on templates-fe |
| task:test-extract-checks | vitest named after proof.extract-msas-checks-and-grouping-card, proof.extract-msas-use-it-anyway-and-said-so, proof.extract-nothing-usable-builds-nothing | test | test: api/chat.test.ts, describe "Extract (LB-1503)" | legal-template.extract-check-the-contracts.r.file-not-signed-by-every-party, legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing | proof.extract-msas-checks-and-grouping-card, proof.extract-msas-use-it-anyway-and-said-so, proof.extract-nothing-usable-builds-nothing | task:extract-left-out-list | test | ua:code-app-agent | none | none | done on templates-fe (written; not run while writing this file) |
| task:extract-all-on-their-paper | when every contract is the other side's, build from their wording and say so on the card | frontend | code-app: startExtracting | legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper | proof.extract-all-on-their-paper | none | frontend | ua:code-app-agent | none | none | owed (today.md d.03) |
| task:extract-check-automation | the real checks: the Repository's signature check, the paper check, text recognition for scans | backend | automation: Extract check | legal-template.extract-check-the-contracts.r.file-signed-by-every-party, legal-template.extract-check-the-contracts.r.file-a-scan, legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper | proof.extract-msas-checks-and-grouping-card, proof.extract-dialog-file-types-and-a-scan | none | automation | ua:automation-agent | none: one call per contract added | none | owed |

## 4. Rows that need no build
None: written after the build; every row above has a task.

## 5. Read limits
None: Extract reads only the contracts the person added.

## 6. Notes for the person
- Three code fixes are owed against decided rules: all on their paper, the amendment reply words, the compare step words.
