---
id: tasks.legal-template-describe-run-the-steps
kind: tasks
slice: slice.legal-template-describe-run-the-steps
change: chg.2026-11-30.legal-template-describe-run-the-steps
planned_by: slice-writer-describe
status: draft
---

# Tasks: slice.legal-template-describe-run-the-steps

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-describe | features.md row whose part holds legal-template.describe-run-the-steps |
| rows to cover | 7 | chg.md (the rules it builds) |
| proofs | 7 | prd/proofs.md rows naming these rules |
| proofs with a test in the app | 3 | api/chat.test.ts, api/chatGaps.test.ts |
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
| task:steps-canned | startDescribe, describePlan and describeDraft show the six steps as working steps (done on templates-fe) | frontend | code-app: api/chat.ts | legal-template.describe-run-the-steps.r.runs-all-six-steps, legal-template.describe-run-the-steps.r.the-working-steps-of-describe, legal-template.describe-run-the-steps.r.case-known-type-we-dont-have, legal-template.describe-run-the-steps.r.case-unfamiliar-type, legal-template.describe-run-the-steps.r.case-new-business-line, legal-template.describe-run-the-steps.r.case-precedent-plus-changes, legal-template.describe-run-the-steps.r.case-other-sides-form | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-a-consulting-agreement-is-filed-under-other, proof.describe-basis-from-two-published-ndas | none | code-app | ua:code-app-agent | none: in memory, one chat run | none |
| task:steps-thread | the chat thread draws the working steps one by one (done on templates-fe) | frontend | code-app: chat/TemplateChatThread.tsx, chat/templateChat.ts | legal-template.describe-run-the-steps.r.runs-all-six-steps, legal-template.describe-run-the-steps.r.the-working-steps-of-describe, legal-template.describe-run-the-steps.r.case-known-type-we-dont-have, legal-template.describe-run-the-steps.r.case-unfamiliar-type, legal-template.describe-run-the-steps.r.case-new-business-line, legal-template.describe-run-the-steps.r.case-precedent-plus-changes, legal-template.describe-run-the-steps.r.case-other-sides-form | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-a-consulting-agreement-is-filed-under-other, proof.describe-basis-from-two-published-ndas | none | code-app | ua:code-app-agent | none: in memory, one chat run | none |
| task:steps-tests | tests named after proof.describe-a-mutual-nda-from-the-create-page and proof.describe-a-consulting-agreement-is-filed-under-other (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts | legal-template.describe-run-the-steps.r.runs-all-six-steps, legal-template.describe-run-the-steps.r.the-working-steps-of-describe, legal-template.describe-run-the-steps.r.case-known-type-we-dont-have, legal-template.describe-run-the-steps.r.case-unfamiliar-type, legal-template.describe-run-the-steps.r.case-new-business-line, legal-template.describe-run-the-steps.r.case-precedent-plus-changes, legal-template.describe-run-the-steps.r.case-other-sides-form | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-a-consulting-agreement-is-filed-under-other, proof.describe-basis-from-two-published-ndas | none | test | ua:automation-agent | none: in memory, one chat run | none |
| task:steps-agent | the Describe agent runs the six steps for real, reads the signed contracts the person may open, and handles cases 1, 3, 7 and 8 (owed) | backend | ai_agent: Describe (new) | legal-template.describe-run-the-steps.r.runs-all-six-steps, legal-template.describe-run-the-steps.r.the-working-steps-of-describe, legal-template.describe-run-the-steps.r.case-known-type-we-dont-have, legal-template.describe-run-the-steps.r.case-unfamiliar-type, legal-template.describe-run-the-steps.r.case-new-business-line, legal-template.describe-run-the-steps.r.case-precedent-plus-changes, legal-template.describe-run-the-steps.r.case-other-sides-form | proof.describe-managed-services-asks-how-the-new-line-differs, proof.describe-their-procurement-form-made-ours-flags-their-clauses, proof.describe-a-consultancy-version-asks-about-the-clash-with-clause-7, proof.describe-reads-the-twenty-newest-signed-ndas-ana-may-open | none | ai-agent | ua:agent-builder | none: in memory, one chat run | none |
| task:steps-proofs | tests for the four case proof rows with none yet (owed) | test | test: the proofs.md rows | legal-template.describe-run-the-steps.r.runs-all-six-steps, legal-template.describe-run-the-steps.r.the-working-steps-of-describe, legal-template.describe-run-the-steps.r.case-known-type-we-dont-have, legal-template.describe-run-the-steps.r.case-unfamiliar-type, legal-template.describe-run-the-steps.r.case-new-business-line, legal-template.describe-run-the-steps.r.case-precedent-plus-changes, legal-template.describe-run-the-steps.r.case-other-sides-form | proof.describe-managed-services-asks-how-the-new-line-differs, proof.describe-their-procurement-form-made-ours-flags-their-clauses, proof.describe-a-consultancy-version-asks-about-the-clash-with-clause-7, proof.describe-reads-the-twenty-newest-signed-ndas-ana-may-open | none | test | ua:automation-agent | none: in memory, one chat run | none |

## 4. Rows that need no build
None: every rule is built on the front end; the backend tasks above are owed.

## 5. Read limits
None: the in-memory store reads every template; the backend task sets its own limits.

## 6. Notes for the person
- Tests that exist and pass (run 2026-11-30): proof.describe-a-mutual-nda-from-the-create-page, proof.describe-a-consulting-agreement-is-filed-under-other, proof.describe-basis-from-two-published-ndas.
- Proof rows with no test yet: proof.describe-managed-services-asks-how-the-new-line-differs, proof.describe-their-procurement-form-made-ours-flags-their-clauses, proof.describe-a-consultancy-version-asks-about-the-clash-with-clause-7, proof.describe-reads-the-twenty-newest-signed-ndas-ana-may-open.
- Every "owed" task waits on the real Describe agent and automation; none is started in this PR.
