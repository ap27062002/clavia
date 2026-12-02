---
id: tasks.legal-template-describe-use-the-question-sets
kind: tasks
slice: slice.legal-template-describe-use-the-question-sets
change: chg.2026-11-30.legal-template-describe-use-the-question-sets
planned_by: slice-writer-describe
status: draft
---

# Tasks: slice.legal-template-describe-use-the-question-sets

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-describe | features.md row whose part holds legal-template.describe-use-the-question-sets |
| rows to cover | 6 | chg.md (the rules it builds) |
| proofs | 5 | prd/proofs.md rows naming these rules |
| proofs with a test in the app | 2 | api/chat.test.ts, api/chatGaps.test.ts |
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
| task:question-sets-canned | QUESTION_SETS and the answer handling in describeAnswer and describeDraft (done on templates-fe) | frontend | code-app: api/chatLibrary.ts, api/chat.ts | legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked, legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda, legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller, legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in, legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa | proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda, proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states | none | code-app | ua:code-app-agent | none: in memory, one chat run | none |
| task:question-sets-tests | tests named after proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda and proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts | legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked, legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda, legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller, legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in, legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa | proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda, proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states | none | test | ua:automation-agent | none: in memory, one chat run | none |
| task:question-sets-agent | the question sets go into the Describe agent's instructions as worked examples (owed) | backend | ai_agent: Describe (new) | legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked, legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda, legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller, legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in, legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa | proof.describe-points-the-ask-already-answers-are-not-asked, proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis, proof.describe-the-delivery-answer-is-written-into-the-notice | none | ai-agent | ua:agent-builder | none: in memory, one chat run | none |
| task:question-sets-proofs | tests named after proof.describe-the-delivery-answer-is-written-into-the-notice and proof.describe-points-the-ask-already-answers-are-not-asked (owed) | test | test: the proofs.md rows | legal-template.describe-use-the-question-sets.r.an-answered-point-is-not-asked, legal-template.describe-use-the-question-sets.r.question-sets-are-worked-examples, legal-template.describe-use-the-question-sets.r.only-we-or-they-share-makes-a-one-way-nda, legal-template.describe-use-the-question-sets.r.our-dpa-role-sets-processor-and-controller, legal-template.describe-use-the-question-sets.r.the-delivery-answer-is-written-in, legal-template.describe-use-the-question-sets.r.an-agreement-with-no-clearer-kind-is-an-msa | proof.describe-points-the-ask-already-answers-are-not-asked, proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis, proof.describe-the-delivery-answer-is-written-into-the-notice | none | test | ua:automation-agent | none: in memory, one chat run | none |

## 4. Rows that need no build
None: every rule is built on the front end; the backend tasks above are owed.

## 5. Read limits
None: the in-memory store reads every template; the backend task sets its own limits.

## 6. Notes for the person
- Tests that exist and pass (run 2026-11-30): proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda, proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states.
- Proof rows with no test yet: proof.describe-points-the-ask-already-answers-are-not-asked, proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis, proof.describe-the-delivery-answer-is-written-into-the-notice.
- Every "owed" task waits on the real Describe agent and automation; none is started in this PR.
