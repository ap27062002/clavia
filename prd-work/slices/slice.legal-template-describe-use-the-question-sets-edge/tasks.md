---
id: tasks.legal-template-describe-use-the-question-sets-edge
kind: tasks
slice: slice.legal-template-describe-use-the-question-sets-edge
change: chg.2026-11-30.legal-template-describe-use-the-question-sets-edge
planned_by: slice-writer-describe
status: draft
---

# Tasks: slice.legal-template-describe-use-the-question-sets-edge

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-describe | features.md row whose part holds legal-template.describe-use-the-question-sets |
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
| task:hosting-reader | hostingFrom and jurisdictionFrom never read "us" as the United States (done on templates-fe) | frontend | code-app: api/chatLibrary.ts | legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states | proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states | none | code-app | ua:code-app-agent | none: in memory, one chat run | none |
| task:hosting-test | the test named after proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts | legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states | proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states | none | test | ua:automation-agent | none: in memory, one chat run | none |
| task:hosting-agent | the Describe agent's instructions carry the rule; the capital "US" case is checked (owed) | backend | ai_agent: Describe (new) | legal-template.describe-use-the-question-sets.r.us-is-not-the-united-states | proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states | none | ai-agent | ua:agent-builder | none: in memory, one chat run | none |

## 4. Rows that need no build
None: every rule is built on the front end; the backend tasks above are owed.

## 5. Read limits
None: the in-memory store reads every template; the backend task sets its own limits.

## 6. Notes for the person
- Tests that exist and pass (run 2026-11-30): proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states.
- Proof rows with no test yet: none.
- Every "owed" task waits on the real Describe agent and automation; none is started in this PR.
