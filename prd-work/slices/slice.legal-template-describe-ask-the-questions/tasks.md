---
id: tasks.legal-template-describe-ask-the-questions
kind: tasks
slice: slice.legal-template-describe-ask-the-questions
change: chg.2026-11-30.legal-template-describe-ask-the-questions
planned_by: slice-writer-describe
status: draft
---

# Tasks: slice.legal-template-describe-ask-the-questions

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-describe | features.md row whose part holds legal-template.describe-ask-the-questions |
| rows to cover | 6 | chg.md (the rules it builds) |
| proofs | 5 | prd/proofs.md rows naming these rules |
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
| task:questions-canned | describeQuestions and describePlan build the plan and the card of at most four (done on templates-fe) | frontend | code-app: api/chat.ts | legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items, legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked, legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most, legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered, legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field, legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda, proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states | none | code-app | ua:code-app-agent | none: in memory, one chat run | none |
| task:questions-card | QuestionCard draws needed and skippable questions (done on templates-fe) | frontend | code-app: chat/QuestionCard.tsx | legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items, legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked, legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most, legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered, legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field, legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda, proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states | none | code-app | ua:code-app-agent | none: in memory, one chat run | none |
| task:questions-tests | tests named after proof.describe-a-mutual-nda-from-the-create-page and proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts | legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items, legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked, legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most, legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered, legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field, legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda, proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states | none | test | ua:automation-agent | none: in memory, one chat run | none |
| task:questions-agent | the Describe agent picks the questions from the evidence, and asks another round past four (owed) | backend | ai_agent: Describe (new) | legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items, legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked, legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most, legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered, legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field, legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question | proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields, proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis | none | ai-agent | ua:agent-builder | none: in memory, one chat run | none |
| task:agreement-proof | a test named after proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis (owed) | test | test: an agreement | legal-template.describe-ask-the-questions.r.the-questions-are-the-to-decide-items, legal-template.describe-ask-the-questions.r.only-positions-set-once-are-asked, legal-template.describe-ask-the-questions.r.the-four-that-change-the-wording-most, legal-template.describe-ask-the-questions.r.direction-questions-must-be-answered, legal-template.describe-ask-the-questions.r.a-value-question-offers-recommended-alternatives-and-a-field, legal-template.describe-ask-the-questions.r.the-plan-comes-before-the-first-question | proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields, proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis | none | test | ua:automation-agent | none: in memory, one chat run | none |

## 4. Rows that need no build
None: every rule is built on the front end; the backend tasks above are owed.

## 5. Read limits
None: the in-memory store reads every template; the backend task sets its own limits.

## 6. Notes for the person
- Tests that exist and pass (run 2026-11-30): proof.describe-a-mutual-nda-from-the-create-page, proof.describe-who-shares-must-be-answered-and-makes-a-one-way-nda, proof.describe-a-dpa-for-us-sets-processor-and-not-the-united-states.
- Proof rows with no test yet: proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields, proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis.
- Every "owed" task waits on the real Describe agent and automation; none is started in this PR.
