---
id: book.features
kind: front
title: Features
status: draft
---

# Features

Every feature of the app, with its depth and whether it is in. Depth: small (the happy path), medium (plus refusals and links), full (every case answered for every action).

Five features are in and one is out. Every depth below is set by [dec.2026-10-28.intake-depth](../decisions/dec.2026-10-28.intake-depth.md), and the one feature that is out is set by [dec.2026-10-28.intake-documents-out](../decisions/dec.2026-10-28.intake-documents-out.md).

| feature | name | part | depth | in or out | chapter | one-line job | why this depth |
|---|---|---|---|---|---|---|---|
| feat.intake-list | Find a request | part-4-requests | medium | in | [feature-intake-list.md](../part-4-requests/feature-intake-list.md) | find the request you need among all of them | mostly a read, but the row menu moves a status, so its refusals matter; dec.2026-10-28.intake-depth |
| feat.intake-submit | Submit a request | part-4-requests | full | in | [feature-intake-submit.md](../part-4-requests/feature-intake-submit.md) | turn an ask into a tracked request, in a conversation or on a form | it makes the record every other part of this book reads, and one of its two ways writes nothing real today; dec.2026-10-28.intake-depth |
| feat.intake-triage | Route it and chase what is missing | part-4-requests | full | in | [feature-intake-triage.md](../part-4-requests/feature-intake-triage.md) | decide who owns a request and chase what is missing | routing decides who sees confidential work, how much Clavia does alone, and when it is due; dec.2026-10-28.intake-depth |
| feat.intake-work | Work a request | part-4-requests | full | in | [feature-intake-work.md](../part-4-requests/feature-intake-work.md) | move a request along and keep everyone told | a reply the requester can see cannot be taken back, and a status move changes what their own page says; dec.2026-10-28.intake-depth |
| feat.intake-requester-view | Requester view | part-4-requests | medium | in | [feature-intake-requester-view.md](../part-4-requests/feature-intake-requester-view.md) | show the person who asked where their request stands | read by people outside legal, so what it shows is a boundary, but it has one write; dec.2026-10-28.intake-depth |
| feat.intake-documents | A request's documents | part-4-requests | small | out | [feature-intake-documents.md](../part-4-requests/feature-intake-documents.md) | keep the request's drafts and their versions | out: every control on it is a message with nothing behind it, so there is no happy path to write yet; dec.2026-10-28.intake-documents-out |

## Not written

### Whole parts
Five of the nine parts beside this one hold no pages: `part-2-playbooks`, `part-5-agents`, `part-6-vault`, `part-7-contracts` and `part-8-projects`. Every one of them is empty for the same reason, which is that it was not in the 2026-10-28 run; that run wrote part-4-requests only. A part name is not an inventory id, so none of them has a row in the table below.

Three more hold one record each, because a request points at them: `part-3-templates` holds legal-template and its kinds page, `part-9-settings` holds legal-intake-settings with the submit action that takes its counter, and `part-1-chat` holds service-hub-message, a planned page with nothing but what it is. All three were added under chg.2026-10-29.intake-moves-to-legal-objects; the rest of each part is not written.

### Things and actions
Things and actions the code has that this book leaves out on purpose. The build copies this table into generated/coverage.md, and the inventory check accepts each row in place of a page.

| inventory id | what | reason |
|---|---|---|
| obj-lb-routing-rule | the ordered rules that decide owner, handling and due date | not-written: the rule record belongs to Settings; this run writes only the action that runs the rules over a request |
| obj-lb-connector | the channels asks arrive on, and whether each is listening | not-written: the channel record belongs to Settings, with the five steps that happen to every ask |
| obj-lb-workspace | the one row that holds the workspace's own defaults | not-written: a Settings record; nothing in this run writes it |
| obj-lb-member | a person in the company, in legal or in the business | not-written: a Settings record; this run reads it to name a submitter and an assignee, and never writes it |
| obj-lb-counterparty | the other side of a request, with its registered details | not-written: the Details tab reads it; its own page waits for the part that owns parties |
| obj-lb-deal | the opportunity a request hangs off | not-written: it arrives from Salesforce and nothing in this run writes it |
| obj-lb-request-document | a document on a request, with its versions | not-written: documents are out this run, as feat.intake-documents says. The table is still written: `LB \| intake.create_request` inserts one row of it per attachment, which is described on [obj-lb-request/lb-intake-create-request.md](../part-4-requests/obj-lb-request/lb-intake-create-request.md) |
| obj-lb-document-version | one saved version of a document | not-written: documents are out this run, as feat.intake-documents says. The table is still written: `LB \| intake.create_request` inserts the first version of each attached document, which is described on [obj-lb-request/lb-intake-create-request.md](../part-4-requests/obj-lb-request/lb-intake-create-request.md) |
| obj-lb-contract | a contract once a request turns into one | not-written: a Contracts record, outside this run |
| obj-lb-contract-review-clause | one clause of a contract under review | not-written: a Contracts record, outside this run |
| obj-lb-playbook | the rules legal negotiates by | not-written: a Playbooks record, outside this run |
| obj-lb-playbook-clause | one clause of a playbook | not-written: a Playbooks record, outside this run |
| obj-lb-playbook-version | one published version of a playbook | not-written: a Playbooks record, outside this run |
| e-playbook | the playbook shape an import reads | not-written: an import-only shape in Playbooks, outside this run |
| e-artifact-detail | the artifact shape an import reads | not-written: an import-only shape in Playbooks, outside this run |
| obj-lb-contract.lb-contract-open-from-request | open a contract from a request | not-written: it writes a Contracts record, outside this run. It also writes the request: it refuses a request whose `contractId` is set, and stores the new contract's key in it; see legal-request.l.contract |
| obj-lb-contract.lb-playbook-match-contract | match a contract to a playbook | not-written: it writes a Contracts record, outside this run |
| obj-lb-contract-review-clause.lb-review-start | start a clause-by-clause review | not-written: a Contracts action, outside this run |
| obj-lb-contract-review-clause.lb-review-decide-clause | accept or reject one clause | not-written: a Contracts action, outside this run |
| obj-lb-contract.lb-review-complete | record that a contract review finished | not-written: a Contracts action, outside this run. The inventory used to put it under the retired thread record; it now puts it on the contract, and it writes `OBJ_lb_contract` and `legal_activity`. What the action does belongs with the contract review it closes |
| service-hub-case | the platform chat case a draft request is made in | not-written: a record of the platform's chat, which this app does not define. `Legal Intake \| Update Draft` writes its subject, and legal-request.l.draft-case is the link to it |
| e-ai-agent-conversation-state | the assistant's state for one conversation | not-written: a record of the platform's agents, which this app does not define. `Legal Intake \| Update Draft` and `Legal Document \| Save Version` read it, and nothing in the app writes it |
| legal-document.add | add a document, or a new version of one, to a request | not-written: documents are out of this run (dec.2026-10-28.intake-documents-out). The table is still written: `Legal Intake \| Create Request` adds a document per attachment, and `Legal Document \| Add` adds one. The stored shape is on [legal-document/00-about.md](../part-4-requests/legal-document/00-about.md) |
| legal-document.change | change a document | not-written: documents are out of this run; `Legal Document \| Change` |
| legal-document.compare | compare two versions of a document | not-written: documents are out of this run; `Legal Document \| Compare` |
| legal-document.approval | ask for and record approval of a version | not-written: documents are out of this run; `Legal Document \| Approval` |
| legal-document.save-version | save a version from the editable doc | not-written: documents are out of this run; `Legal Document \| Save Version` |
| legal-document.legal-intake-after-turn | save what the assistant wrote in a chat turn onto a document | not-written: documents are out of this run; `Legal Intake \| After Turn` |
| legal-document.legal-intake-signing | send documents for signature and record who has signed | not-written: documents are out of this run; `Legal Intake \| Signing`. It also writes the request: it moves the status to Negotiation, Out for signature or Signed, moves the stage with it, and keeps the request's signature requests and signed count |
| legal-comment.legal-intake-change-comment | start, reply to, resolve, reopen, edit or delete a comment thread on a document version | not-written: nothing in the app calls `Legal Intake \| Change Comment`: no screen control and no callable in the app names it, and comments hang off documents, which are out of this run. The stored shape is on [legal-comment/00-about.md](../part-4-requests/legal-comment/00-about.md) |
| legal-intake-settings.update | save one part of the Clavia Settings window onto the settings row | not-written: nothing in the app calls `Legal Intake \| Settings`; the app's Settings pages read the row and save nothing. The stored shape is on [legal-intake-settings/00-about.md](../part-9-settings/legal-intake-settings/00-about.md) |
| obj-lb-playbook.lb-playbook-import-from-eb | import playbooks from the reference | not-written: a Playbooks action, outside this run |
| obj-lb-playbook.lb-playbook-duplicate | copy a playbook | not-written: a Playbooks action, outside this run |
| obj-lb-playbook.lb-playbook-archive-archive | archive a playbook | not-written: a Playbooks action, outside this run |
| obj-lb-playbook.lb-playbook-archive-unarchive | bring an archived playbook back | not-written: a Playbooks action, outside this run |
| obj-lb-playbook.lb-playbook-archive-delete | delete a playbook | not-written: a Playbooks action, outside this run |
| obj-lb-playbook.lb-playbook-restore-version | go back to an earlier playbook version | not-written: a Playbooks action, outside this run |
| obj-lb-playbook.lb-playbook-on-clause-change | keep a playbook in step with its clauses | not-written: a Playbooks action, outside this run |
| obj-lb-playbook-version.lb-playbook-publish | publish a playbook version | not-written: a Playbooks action, outside this run |

## Open questions

```question
id: q.intake-depth
blocks: [feat.intake-list, feat.intake-submit, feat.intake-triage, feat.intake-work, feat.intake-requester-view]
ask: How deep should each of the five Intake features be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action).
options: [as proposed: full for Submit, Route and Work, medium for Find a request and the Requester view; full for all five; medium for all five; small for all five and come back after the first release]
recommended: as proposed: full for Submit, Route and Work, medium for Find a request and the Requester view
default_if_no_answer: as proposed: full for Submit, Route and Work, medium for Find a request and the Requester view, and every depth stays open
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: dec.2026-10-28.intake-depth
```

```question
id: q.intake-documents-in-or-out
blocks: [feat.intake-documents]
ask: Are a request's documents and their versions in scope for this book now? Today the request page can show a draft that create_request put there, but upload, Email with Outlook and Open in Word are all messages with nothing behind them, and the compare dialog is imported nowhere.
options: [out, until file storage lands, and then as its own change note; in, as a small feature covering only the draft create_request already attaches; in, as a full feature including upload, sending and compare as targets]
recommended: out, until file storage lands, and then as its own change note
default_if_no_answer: out, until file storage lands, and then as its own change note
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: dec.2026-10-28.intake-documents-out
```

```question
id: q.intake-prototype-is-the-target
blocks: [feat.intake-list.scope.prototype-controls, feat.intake-work.scope.prototype-controls, feat.intake-requester-view.scope.progress-tracker, feat.intake-triage.scope.clavia-first-pass, actor.clavia]
ask: The prototype you walked through is ahead of the live app. Should the book write the prototype's way as the target for each of these, or drop them? They are Follow on a row, Delete a request, a Cancelled status, an assignee picker, the "Needs My Approval" view, the Due filter, "Add a stakeholder" on the Deal Team tab, the five-step progress tracker on the requester view, and Clavia doing its first pass with nobody clicking anything.
options: [all of them are targets, written as rules marked ours no-code-yet; only the ones that change who sees or owns a request are targets, and the rest are dropped: the assignee picker, Delete, Cancelled and Clavia's own first pass; none of them are targets, and the book writes only what the code does today]
recommended: all of them are targets, written as rules marked ours no-code-yet
default_if_no_answer: none of them are targets, and the book writes only what the code does today
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: dec.2026-10-28.prototype-is-the-target
```
