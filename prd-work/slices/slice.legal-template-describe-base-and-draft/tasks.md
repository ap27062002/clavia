---
id: tasks.legal-template-describe-base-and-draft
kind: tasks
slice: slice.legal-template-describe-base-and-draft
change: chg.2026-11-30.legal-template-describe-base-and-draft
planned_by: slice-writer-describe
status: draft
---

# Tasks: slice.legal-template-describe-base-and-draft

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-describe | features.md row whose part holds legal-template.describe-base-and-draft |
| rows to cover | 9 | chg.md (the rules it builds) |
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
| task:basis-and-draft-canned | describeQuestions, describeAnswer and describeDraft pick the basis and write the draft (done on templates-fe) | frontend | code-app: api/chat.ts | legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis, legal-template.describe-base-and-draft.r.basis-options, legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording, legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis, legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields, legal-template.describe-base-and-draft.r.group-a-values-are-fields, legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field, legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-basis-from-two-published-ndas | none | code-app | ua:code-app-agent | none: in memory, one chat run | none |
| task:basis-and-draft-tests | tests named after proof.describe-a-mutual-nda-from-the-create-page and proof.describe-basis-from-two-published-ndas (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts | legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis, legal-template.describe-base-and-draft.r.basis-options, legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording, legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis, legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields, legal-template.describe-base-and-draft.r.group-a-values-are-fields, legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field, legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-basis-from-two-published-ndas | none | test | ua:automation-agent | none: in memory, one chat run | none |
| task:basis-and-draft-backend | the Describe automation writes the draft template, its v1 and the created row; Both merges the company wording (owed) | backend | automation: Describe draft (new) | legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis, legal-template.describe-base-and-draft.r.basis-options, legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording, legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis, legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields, legal-template.describe-base-and-draft.r.group-a-values-are-fields, legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field, legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field | proof.describe-points-the-ask-already-answers-are-not-asked, proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields, proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis | none | automation | ua:automation-agent | none: in memory, one chat run | none |
| task:northwind-proof | a test named after proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields (owed) | test | test: an NDA with Northwind | legal-template.describe-base-and-draft.r.only-published-templates-are-a-basis, legal-template.describe-base-and-draft.r.basis-options, legal-template.describe-base-and-draft.r.a-basis-copies-the-published-wording, legal-template.describe-base-and-draft.r.no-basis-means-market-standard-and-stance, legal-template.describe-base-and-draft.r.sections-follow-the-type-or-the-basis, legal-template.describe-base-and-draft.r.answers-are-written-in-and-skips-are-fields, legal-template.describe-base-and-draft.r.group-a-values-are-fields, legal-template.describe-base-and-draft.r.group-b-is-written-in-or-a-field, legal-template.describe-base-and-draft.r.a-named-counterparty-stays-a-field | proof.describe-points-the-ask-already-answers-are-not-asked, proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields, proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis | none | test | ua:automation-agent | none: in memory, one chat run | none |

## 4. Rows that need no build
None: every rule is built on the front end; the backend tasks above are owed.

## 5. Read limits
None: the in-memory store reads every template; the backend task sets its own limits.

## 6. Notes for the person
- Tests that exist and pass (run 2026-11-30): proof.describe-a-mutual-nda-from-the-create-page, proof.describe-basis-from-two-published-ndas.
- Proof rows with no test yet: proof.describe-points-the-ask-already-answers-are-not-asked, proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields, proof.describe-an-agreement-takes-the-msa-set-and-value-questions-have-a-basis.
- Every "owed" task waits on the real Describe agent and automation; none is started in this PR.
