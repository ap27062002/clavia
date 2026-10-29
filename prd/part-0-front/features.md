---
id: book.features
kind: front
title: Features
status: draft
---

# Features

Every feature of the app, with its depth and whether it is in. Depth: small (the happy path), medium (plus refusals and links), full (every case answered for every action).

Nine features are in and one is out, across two parts. part-4's six were settled on 2026-10-28: their depths by [dec.2026-10-28.intake-depth](../decisions/dec.2026-10-28.intake-depth.md), and the one that is out by [dec.2026-10-28.intake-documents-out](../decisions/dec.2026-10-28.intake-documents-out.md). part-1's four were settled on 2026-10-29: the PM chose **full for all four**, under q.chat-depth below. Three of the three written at medium — Ask, Threads and Canvas — still owe that depth; the scope of what it adds is in prd-work/notes/front-pages.md.

| feature | name | part | depth | in or out | chapter | one-line job | why this depth |
|---|---|---|---|---|---|---|---|
| feat.chat-ask | Ask Clavia | part-1-chat | full | in | [feature-chat-ask.md](../part-1-chat/feature-chat-ask.md) | ask a question in your own words and see what was read to answer it | mostly a read with one write, but what a reader must not take on trust is the trace, so the refusals and the links are where the work is |
| feat.chat-threads | Your conversations | part-1-chat | full | in | [feature-chat-threads.md](../part-1-chat/feature-chat-threads.md) | keep, find, rename and delete your conversations | only renaming and deleting do anything; every other item in its menus shows a message and changes nothing, so medium is what it takes to write which is which without writing a happy path for each stub |
| feat.chat-flows | Every AI flow starts here | part-1-chat | full | in | [feature-chat-flows.md](../part-1-chat/feature-chat-flows.md) | every AI flow starts in one surface, and the right one picks the job up | this is the PM's own sentence for the part; which flow runs turns on how a handle begins, and one flow tells a person their work is filed when nothing holds it |
| feat.chat-canvas | The canvas beside the conversation | part-1-chat | full | in | [feature-chat-canvas.md](../part-1-chat/feature-chat-canvas.md) | watch the thing a flow is working on, beside the conversation | the frame only, and three of the five things a reply can card cannot go in it, which is the one case worth the extra depth |
| feat.intake-list | Find a request | part-4-requests | medium | in | [feature-intake-list.md](../part-4-requests/feature-intake-list.md) | find the request you need among all of them | mostly a read, but the row menu moves a status, so its refusals matter; dec.2026-10-28.intake-depth |
| feat.intake-submit | Submit a request | part-4-requests | full | in | [feature-intake-submit.md](../part-4-requests/feature-intake-submit.md) | turn an ask into a tracked request, in a conversation or on a form | it makes the record every other part of this book reads, and one of its two ways writes nothing real today; dec.2026-10-28.intake-depth |
| feat.intake-triage | Route it and chase what is missing | part-4-requests | full | in | [feature-intake-triage.md](../part-4-requests/feature-intake-triage.md) | decide who owns a request and chase what is missing | routing decides who sees confidential work, how much Clavia does alone, and when it is due; dec.2026-10-28.intake-depth |
| feat.intake-work | Work a request | part-4-requests | full | in | [feature-intake-work.md](../part-4-requests/feature-intake-work.md) | move a request along and keep everyone told | a reply the requester can see cannot be taken back, and a status move changes what their own page says; dec.2026-10-28.intake-depth |
| feat.intake-requester-view | Requester view | part-4-requests | medium | in | [feature-intake-requester-view.md](../part-4-requests/feature-intake-requester-view.md) | show the person who asked where their request stands | read by people outside legal, so what it shows is a boundary, but it has one write; dec.2026-10-28.intake-depth |
| feat.intake-documents | A request's documents | part-4-requests | small | out | [feature-intake-documents.md](../part-4-requests/feature-intake-documents.md) | keep the request's drafts and their versions | out: every control on it is a message with nothing behind it, so there is no happy path to write yet; dec.2026-10-28.intake-documents-out |

## Not written

### Whole parts
Seven of the nine parts beside this one hold no pages: `part-2-playbooks`, `part-3-templates`, `part-5-agents`, `part-6-vault`, `part-7-contracts`, `part-8-projects` and `part-9-settings`. Every one of the seven is empty for the same reason, which is that no run has reached it yet: the run of 2026-10-28 wrote part-4-requests and the run of 2026-10-29 wrote part-1-chat. A part name is not an inventory id, so none of the seven has a row in the table below.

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
| service-hub-case | the platform's own stored chat conversation | not-written: it is the other chat surface's, not the master chat's. Nothing in this app's code names it; one Legal automation renames the case after the draft request it belongs to. The master chat has no stored conversation of any kind, which is q.chat-is-not-stored |
| service-hub-message | the turns stored against one of those conversations | not-written: the other chat surface's too, keyed by its case. A Legal automation reads the ten newest; the turns themselves are written by a platform automation and never by this app |
| e-ai-agent-conversation-state | the platform's record of which agent is answering in a chat | not-written: two Legal automations read one field of it to ask whether the agent is in that chat, and nothing writes the row. The master chat answers under a name with nothing behind it |
| e-artifact-detail | the platform's stored canvas record, for a document editor and a playbook viewer | not-written: it is the other chat surface's canvas, read by an Intake automation as well as by the playbook import, so it is neither import-only nor only Playbooks'. The master chat's own canvas stores nothing |
| obj-lb-contract.lb-contract-open-from-request | open a contract from a request | not-written: it writes a Contracts record, outside this run |
| obj-lb-contract.lb-playbook-match-contract | match a contract to a playbook | not-written: it writes a Contracts record, outside this run |
| obj-lb-contract-review-clause.lb-review-start | start a clause-by-clause review | not-written: a Contracts action, outside this run |
| obj-lb-contract-review-clause.lb-review-decide-clause | accept or reject one clause | not-written: a Contracts action, outside this run |
| obj-lb-request-activity.lb-review-complete | record that a review finished | not-written: it writes a part-4 table from a part-7 job. The row it writes is one ordinary activity row, described on [obj-lb-request-activity/00-about.md](../part-4-requests/obj-lb-request-activity/00-about.md); what the action itself does belongs with the contract review it closes, which is outside this run. The planner raised this as a must-ask and named this as the default, and the default was taken on 2026-10-28 rather than spent as a PM question |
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

```question
id: q.chat-depth
blocks: [feat.chat-ask, feat.chat-threads, feat.chat-flows, feat.chat-canvas]
ask: How deep should each of the four Chat features be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). One thing is worth knowing before answering: the conversation itself reaches nothing — no model, no automation, nothing stored — so for three of the four features most of what there is to write is what the surface does not do yet. The fourth is not like that: the canvas frames a panel that does call real automations and does write records, so what is open there is how much of the frame's own behaviour to write down.
options: [as proposed: full for Every AI flow starts here, medium for the other three; full for all four; medium for all four; small for all four, because nothing behind the surface is built yet]
recommended: as proposed: full for Every AI flow starts here, medium for the other three
default_if_no_answer: as proposed: full for Every AI flow starts here, medium for the other three, and every depth stays open
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md:64 "full for all four Chat features" — every case answered for every action, across Ask, Threads, Flows and Canvas. Not the option as proposed: three of the four were written at medium and owe the difference
```
