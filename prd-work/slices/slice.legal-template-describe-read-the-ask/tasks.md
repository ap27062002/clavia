---
id: tasks.legal-template-describe-read-the-ask
kind: tasks
slice: slice.legal-template-describe-read-the-ask
change: chg.2026-11-30.legal-template-describe-read-the-ask
planned_by: slice-writer-describe
status: draft
---

# Tasks: slice.legal-template-describe-read-the-ask

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-describe | features.md row whose part holds legal-template.describe-read-the-ask |
| rows to cover | 8 | chg.md (the rules it builds) |
| proofs | 8 | prd/proofs.md rows naming these rules |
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
| task:read-the-ask-canned | readTheAsk, afterTheFile and followFile read the ask for its kind, language, jurisdiction and files (done on templates-fe) | frontend | code-app: api/chat.ts | legal-template.describe-read-the-ask.r.a-clear-kind, legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types, legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction, legal-template.describe-read-the-ask.r.too-little-to-know-the-kind, legal-template.describe-read-the-ask.r.not-a-template-ask, legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template, legal-template.describe-read-the-ask.r.a-language-asked-for, legal-template.describe-read-the-ask.r.files-only | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-review-this-contract-makes-nothing, proof.describe-a-consulting-agreement-is-filed-under-other | none | code-app | ua:code-app-agent | none: in memory, one chat run | none |
| task:read-the-ask-tests | tests named after proof.describe-review-this-contract-makes-nothing and proof.describe-a-consulting-agreement-is-filed-under-other (done on templates-fe) | test | test: clavia/templates/api/chat.test.ts | legal-template.describe-read-the-ask.r.a-clear-kind, legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types, legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction, legal-template.describe-read-the-ask.r.too-little-to-know-the-kind, legal-template.describe-read-the-ask.r.not-a-template-ask, legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template, legal-template.describe-read-the-ask.r.a-language-asked-for, legal-template.describe-read-the-ask.r.files-only | proof.describe-a-mutual-nda-from-the-create-page, proof.describe-review-this-contract-makes-nothing, proof.describe-a-consulting-agreement-is-filed-under-other | none | test | ua:automation-agent | none: in memory, one chat run | none |
| task:read-the-ask-agent | the Describe agent reads the ask with the model: kind, language, jurisdiction, a new-jurisdiction comparison (owed) | backend | ai_agent: Describe (new) | legal-template.describe-read-the-ask.r.a-clear-kind, legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types, legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction, legal-template.describe-read-the-ask.r.too-little-to-know-the-kind, legal-template.describe-read-the-ask.r.not-a-template-ask, legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template, legal-template.describe-read-the-ask.r.a-language-asked-for, legal-template.describe-read-the-ask.r.files-only | proof.describe-files-only-send-is-off-then-the-file-is-the-ask, proof.describe-just-contract-asks-kind-first, proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields, proof.describe-an-msa-for-germany-compares-ours-and-asks-the-base, proof.describe-a-mutual-nda-in-german | none | ai-agent | ua:agent-builder | none: in memory, one chat run | none |
| task:read-the-ask-proofs | run the proof rows with no test yet: just-contract-asks-kind-first, a-mutual-nda-in-german, files-only, northwind, msa-for-germany (owed) | test | test: the proofs.md rows | legal-template.describe-read-the-ask.r.a-clear-kind, legal-template.describe-read-the-ask.r.a-kind-outside-the-contract-types, legal-template.describe-read-the-ask.r.a-type-we-keep-for-a-new-jurisdiction, legal-template.describe-read-the-ask.r.too-little-to-know-the-kind, legal-template.describe-read-the-ask.r.not-a-template-ask, legal-template.describe-read-the-ask.r.a-specific-deal-drafts-the-template, legal-template.describe-read-the-ask.r.a-language-asked-for, legal-template.describe-read-the-ask.r.files-only | proof.describe-files-only-send-is-off-then-the-file-is-the-ask, proof.describe-just-contract-asks-kind-first, proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields, proof.describe-an-msa-for-germany-compares-ours-and-asks-the-base, proof.describe-a-mutual-nda-in-german | none | test | ua:automation-agent | none: in memory, one chat run | none |

## 4. Rows that need no build
None: every rule is built on the front end; the backend tasks above are owed.

## 5. Read limits
None: the in-memory store reads every template; the backend task sets its own limits.

## 6. Notes for the person
- Tests that exist and pass (run 2026-11-30): proof.describe-a-mutual-nda-from-the-create-page, proof.describe-review-this-contract-makes-nothing, proof.describe-a-consulting-agreement-is-filed-under-other.
- Proof rows with no test yet: proof.describe-files-only-send-is-off-then-the-file-is-the-ask, proof.describe-just-contract-asks-kind-first, proof.describe-an-nda-with-northwind-keeps-the-deal-values-as-fields, proof.describe-an-msa-for-germany-compares-ours-and-asks-the-base, proof.describe-a-mutual-nda-in-german.
- Every "owed" task waits on the real Describe agent and automation; none is started in this PR.
