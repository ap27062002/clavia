---
id: tasks.legal-template-describe-base-and-draft-edge
kind: tasks
slice: slice.legal-template-describe-base-and-draft-edge
change: chg.2026-11-30.legal-template-describe-base-and-draft-edge
planned_by: slice-writer-describe
status: draft
---

# Tasks: slice.legal-template-describe-base-and-draft-edge

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-describe | features.md row whose part holds legal-template.describe-base-and-draft |
| rows to cover | 1 | chg.md (the rules it builds) |
| proofs | 1 | prd/proofs.md rows naming these rules |
| proofs with a test in the app | 1 | api/chat.test.ts, api/chatGaps.test.ts |
| build items | 2 | section 2 |
| data moves | 0 | nothing is stored by the front end beyond the in-memory store |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/chat.ts | code-app | the canned Describe flow | fe:clavia/templates/api/chat.ts "allow('describe')" | clavia app (fe alias) |
| code-app: api/chatLibrary.ts | code-app | readers and question sets | fe:clavia/templates/api/chatLibrary.ts "export function readFile(file: ChatFile, mode:" | clavia app (fe alias) |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:basis-again | basisAgain and the re-check in describeAnswer ask Basis again for a gone basis (done on templates-fe) | frontend | code-app: api/chat.ts | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | proof.describe-the-basis-is-archived-or-deleted-before-the-draft | none | code-app | ua:code-app-agent | none: in memory, one chat run | none |
| task:basis-again-test | the test named after proof.describe-the-basis-is-archived-or-deleted-before-the-draft (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | proof.describe-the-basis-is-archived-or-deleted-before-the-draft | none | test | ua:automation-agent | none: in memory, one chat run | none |
| task:basis-again-backend | the Describe draft automation refuses a basis no longer published, in the same call that copies it (owed) | backend | automation: Describe draft (new) | legal-template.describe-base-and-draft.r.a-basis-gone-before-drafting | proof.describe-the-basis-is-archived-or-deleted-before-the-draft | none | automation | ua:automation-agent | none: in memory, one chat run | none |

## 4. Rows that need no build
None: every rule is built on the front end; the backend tasks above are owed.

## 5. Read limits
None: the in-memory store reads every template; the backend task sets its own limits.

## 6. Notes for the person
- Tests that exist and pass (run 2026-11-30): proof.describe-the-basis-is-archived-or-deleted-before-the-draft.
- Proof rows with no test yet: none.
- Every "owed" task waits on the real Describe agent and automation; none is started in this PR.
