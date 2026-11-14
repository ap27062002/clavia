---
id: tasks.legal-counterparty-name-add
kind: tasks
slice: slice.legal-counterparty-name-add
change: chg.2026-11-14.legal-counterparty-name-add
planned_by: me
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.legal-counterparty-name-add

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-details | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 3 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 2 | section 4 |
| rows to build | 1 | rows to cover minus section 4 |
| proofs | 6 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | automation |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 7 to 12 | weigh.py, the size sum in SKILL.md |
| first range | 7 to 12 | size-first.json |

## 2. Build items
<!-- LAYERS, KINDS AND AGENTS (start.py, from scripts/common.py). A task's layer, side, entity kind
     and agent come from one line here: <layer> (<side>): <kind> <agent>, ...
     object (backend): object ua:fde-agent, env-variable ua:fde-agent, api ua:fde-agent, connector ua:fde-agent, governance ua:fde-agent
     automation (backend): automation ua:automation-agent
     ai agent (backend): ai-agent ua:agent-builder, dataset ua:agent-builder, metric ua:agent-builder, experiment ua:agent-builder
     page (frontend): code-app ua:code-app-agent, app ua:app-agent, page ua:app-agent
     data move (move): record ua:fde-agent, automation ua:automation-agent
     test (test): test: the agent "Which agent runs a test" in SKILL.md picks
-->
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: Legal Intake \| Create Request | automation | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit says a chat draft's counterparty name joins the stored list "on submit (legal-intake-settings.legal-intake-create-request)", but this automation writes only legal_activity, legal_intake_settings and legal_request (prd-work/inventory.json, made 2026-11-13, automation version 24: "writes": ["legal_activity", "legal_intake_settings", "legal_request"]), and its two sub-calls (Legal Document \| Add, Legal Intake \| Show Request) write no legal_counterparty_name row either. The locally saved copy is version 7, 17 versions behind the tenant's 24, so this must be re-read from the tenant (SKILL.md "Sync before quoting") before build starts, in case a later version already added this step | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "Legal Intake \| Create Request" | 6adca356a9322f77ca4a336b |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-counterparty-name.add~legal-counterparty-name.history.none  (cases.md)
     legal-counterparty-name.add.r.a-drafts-name-joins-on-submit  (chg.md changed)
     legal-counterparty-name.add.r.spaces-around-a-name  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-counterparty-typed-new-name-trimmed  proves: legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored, legal-counterparty-name.add.r.spaces-around-a-name, legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list
     proof.repository-details-counterparty-typed-exact-match-adds-nothing  proves: legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored
     proof.repository-details-counterparty-two-near-names-at-once  proves: legal-counterparty-name.add.r.two-near-names-at-once
     proof.repository-details-counterparty-add-fails-leaves-record-saved  proves: legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved
     proof.repository-details-counterparty-drafts-name-joins-only-on-submit  proves: legal-counterparty-name.add.r.a-drafts-name-joins-on-submit, legal-counterparty-name.add.r.a-new-name-is-stored-as-saved
     proof.repository-details-counterparty-fast-typed-name  proves: legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:intake-submit-joins-counterparty-list | the Create Request automation, when a submitted request's counterparty name approximately matches no stored name, adds one new row to legal_counterparty_name in the exact spelling the request holds, the same moment the request is created; nothing is added while the request is only a draft, and an approximate match (not exact) adds nothing, mirroring the Update automation's own decide-new-or-matched step (n_plan/n_nameW) rather than the typed-on-document exact-match path | backend | automation: Legal Intake \| Create Request | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit | proof.repository-details-counterparty-drafts-name-joins-only-on-submit | none | automation | ua:automation-agent | none: one request, one counterparty name | none |
| task:test-drafts-joins-on-submit | a screen test proves a chat draft's counterparty name does not appear in any document's Counterparty dropdown until the request is submitted, and appears right after | test | test: a Clavia draft request with a counterparty name, left unsubmitted then submitted | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit | proof.repository-details-counterparty-drafts-name-joins-only-on-submit | task:intake-submit-joins-counterparty-list | test | ua:test-author-agent | none: one draft, one request | none |
| task:test-drafts-joins-on-submit-stored | an automation test run proves no legal_counterparty_name row exists while the draft is unsubmitted, exactly one row exists once the request is submitted, and the submit writes no history, audit, log or activity row | test | test: read legal_counterparty_name before and after a request submit with a new counterparty name | legal-counterparty-name.add.r.a-drafts-name-joins-on-submit, legal-counterparty-name.add~legal-counterparty-name.history.none | proof.repository-details-counterparty-drafts-name-joins-only-on-submit | task:intake-submit-joins-counterparty-list | test | ua:automation-agent | none: one draft, one request | none |
| task:test-counterparty-trimmed-new-name | a screen test proves a typed counterparty name with leading, trailing or repeated spaces saves trimmed, and an only-spaces type-in commits nothing | test | test: type a spaced counterparty name, then an only-spaces one, into the Counterparty field | legal-counterparty-name.add.r.spaces-around-a-name | proof.repository-details-counterparty-typed-new-name-trimmed | none | test | ua:test-author-agent | none: one document, one counterparty field | none |
| task:test-counterparty-trimmed-new-name-stored | an automation test run proves the stored counterparty name has no leading, trailing or repeated space, and the only-spaces try adds no second row | test | test: read legal_counterparty_name after a spaced typed name is saved, then after an only-spaces try | legal-counterparty-name.add.r.spaces-around-a-name | proof.repository-details-counterparty-typed-new-name-trimmed | none | test | ua:automation-agent | none: one document, one counterparty field | none |
| task:test-counterparty-exact-match-screen | a screen test proves a typed name that exactly matches a stored one, case and spaces aside, is offered in the dropdown and saves as the stored spelling | test | test: type an exact (case/space-different) match of a stored counterparty name | legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored | proof.repository-details-counterparty-typed-exact-match-adds-nothing | none | test | ua:test-author-agent | none: one document, one stored name | none |
| task:test-counterparty-exact-match-stored | an automation test run proves an exact (case/space-different) match adds no new legal_counterparty_name row | test | test: read legal_counterparty_name after an exact-match typed name is saved | legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored | proof.repository-details-counterparty-typed-exact-match-adds-nothing | none | test | ua:automation-agent | none: one document, one stored name | none |
| task:test-counterparty-two-near-names-stored | an automation test run holds both saves' own stored-list read until both are waiting, releases them 1 s apart, and proves exactly one legal_counterparty_name row is written for the pair, with both documents' counterparty values reading as the same company and no error surfaced to either save's caller (the screen part names no behaviour the stored read and the save's own response do not already cover) | test | test: hold two near-matching saves' reads, release 1 s apart, read legal_counterparty_name and both documents after | legal-counterparty-name.add.r.two-near-names-at-once | proof.repository-details-counterparty-two-near-names-at-once | none | test | ua:automation-agent | none: one held pair of near-matching saves | none |
| task:test-counterparty-add-fails-stored | an automation test run proves the document's counterparty field still saves when the name-store write fails, with no error returned to the save's caller, and the name is added once a later save carries it (the screen part names no behaviour the save's own response and the stored read do not already cover) | test | test: fail the name-store write once, read the document row, then save a second record with the same name and read legal_counterparty_name | legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved | proof.repository-details-counterparty-add-fails-leaves-record-saved | none | test | ua:automation-agent | none: one document, one failed write, one later save | none |
| task:test-counterparty-fast-typed-name | a screen test proves a 64-character counterparty name typed without a pause saves in full and in order, after a reload | test | test: fast-typed long counterparty name into the Counterparty field | legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored | proof.repository-details-counterparty-fast-typed-name | none | test | ua:test-author-agent | none: one document, one 64-character name | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-counterparty-name.add~legal-counterparty-name.history.none | this change wires no new history, audit, log or activity write; both the Repository side (n_plan/n_nameW) and, once built, the Intake submit path write only the legal_counterparty_name row itself | see legal-counterparty-name.history.none | a document or a submitted request saved with a new counterparty name | task:test-drafts-joins-on-submit-stored |
| legal-counterparty-name.add.r.spaces-around-a-name | already built and deployed: the Update automation's counterparty op trims before matching (be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "replaceAll(/\s+/, ' ')"), and the frontend's CounterpartyField.commit() refuses an only-spaces type-in before it is ever sent (fe:clavia/repository/RepositoryDocumentPage.tsx "if (!trimmed") | see legal-counterparty-name.add.r.spaces-around-a-name | a Legal user types a spaced or only-spaces counterparty name into a document's Counterparty field | task:test-counterparty-trimmed-new-name-stored |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit. (The 5000-row page limit on the stored-names read, and the unenforced two-near-names race, are real limits of the shared counterparty-name logic, but neither is named by a rule this slice's chg.md changes; both are reported out of slice in hard-parts.md — hp.match-reads-5000-names-only and hp.two-near-names-no-enforcement.)

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Major finding of this plan: legal-counterparty-name.add.r.a-drafts-name-joins-on-submit is NOT built. today.md's section 7 ("Already true? Answer: part... the backend rule is already true, deployed") is wrong for this rule: it only read the Repository document path (legal-repository-document.set-counterparty, via the Update automation), never the Intake submit path (legal-intake-settings.legal-intake-create-request) that this exact rule is about. prd-work/inventory.json (made 2026-11-13) shows that automation (and its two sub-calls) write legal_activity, legal_intake_settings, legal_request and legal_document only — never legal_counterparty_name. This plan adds a real build task (task:intake-submit-joins-counterparty-list) for it, where the slice's own earlier documents (chg.md, today.md, cases.md) treated it as needing no build. Recommend check-today re-open today.md for this rule and log why S1's "already true" claim missed the Intake path (same class of miss as this plan's own hp.unverified-other-starters).
- The build task's section 2 source is the locally saved automation at version 7; prd-work/inventory.json already shows the tenant is at version 24. Before building, re-read the automation from the tenant (dev-loop's sync_items.py --only automation:6adca356a9322f77ca4a336b) in case version 24 already added this step — if so, this task becomes a no-build row with a proof-only test task instead.
- 3 kept hard parts from decide-cases went out of slice, not built here: hp.same-document-resave-never-retries-failed-name and hp.two-near-names-no-enforcement to slice.legal-counterparty-name-add-backend-gaps (proposed, not yet created); hp.match-reads-5000-names-only to the same proposed slice. hp.unverified-other-starters went to slice.legal-counterparty-name-add-edge (existing).
- No one-way door: questions.md has none, so no task waits on a q. id.
