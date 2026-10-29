---
id: book.features
kind: front
title: Features
status: draft
old_ids: [obj-lb-request-activity.lb-review-complete]
---

# Features

Every feature of the app, with its depth and whether it is in. Depth: small (the happy path), medium (plus refusals and links), full (every case answered for every action).

Eleven features are in and one is out, across four parts. part-4's six were settled on 2026-10-28: their depths by [dec.2026-10-28.intake-depth](../decisions/dec.2026-10-28.intake-depth.md), and the one that is out by [dec.2026-10-28.intake-documents-out](../decisions/dec.2026-10-28.intake-documents-out.md). part-1's four were settled on 2026-10-29: the PM chose **full for all four**, under q.chat-depth below. Three of the three written at medium — Ask, Threads and Canvas — still owe that depth; the scope of what it adds is in prd-work/notes/front-pages.md.

The last two came in on 2026-10-29 with the Intake re-point rather than with a run of their own, and that is why each carries an unknown depth and a question: the re-point needed the stored template and the stored settings row written down so the Legal automations had somewhere to point, and nobody has yet said how much of either part the book should cover. Both are in, because both parts now hold pages; what is open is the depth, and for templates there is a prior question about who owns the library at all.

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
| feat.templates-library | The template library | part-3-templates | unknown (q.templates-depth) | in | [feature-templates-library.md](../part-3-templates/feature-templates-library.md) | keep legal's approved paper in one place, so a request's first draft starts from it and not from a blank page | nothing in the app writes a template and the screens that maintain one keep their own list in the browser, so there is no happy path to write until q.legal-template-who-writes-one says which of the two lists is the library; q.templates-depth |
| feat.settings-intake | Intake settings | part-9-settings | unknown (q.settings-depth) | in | [feature-settings-intake.md](../part-9-settings/feature-settings-intake.md) | say what Intake asks for, where asks arrive, and what every request starts out with | the screens read the live settings row and two of them say in their own words that they offer no save, so most of what there is to write is what a legal admin cannot change yet; q.settings-depth |
| feat.intake-documents | A request's documents | part-4-requests | small | out | [feature-intake-documents.md](../part-4-requests/feature-intake-documents.md) | keep the request's drafts and their versions | out: every control on it is a message with nothing behind it, so there is no happy path to write yet; dec.2026-10-28.intake-documents-out |

## Not written

### Whole parts
Five of the nine parts beside this one still hold no pages: `part-2-playbooks`, `part-5-agents`, `part-6-vault`, `part-7-contracts` and `part-8-projects`. Every one of the five is empty for the same reason, which is that no run has reached it yet: the run of 2026-10-28 wrote part-4-requests and the run of 2026-10-29 wrote part-1-chat.

Two more parts were opened on 2026-10-29 by the Intake re-point, each with one stored record the Legal automations read: `part-3-templates` holds the Template page and its kinds list, and `part-9-settings` holds the Intake settings row. Neither was opened by a run of its own, so neither has anything like the coverage of part-1 or part-4 — one thing page each, and in part-9's case not even the kinds list. The two features below say what each part does and does not cover, and the questions at the foot of this page are what the person has to settle before either becomes a part in its own right.

A part name is not an inventory id, so no part — empty or open — has a row in the table below.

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
| legal-document.add | make a request's first draft from a template, bring an uploaded file in as a document, or put a new version on one | not-written: documents are out this run under [dec.2026-10-28.intake-documents-out](../decisions/dec.2026-10-28.intake-documents-out.md). This is the one door into the feature and nothing gets through it: the request form calls it once per chosen template and once per uploaded file, each its own call, and every call fails before any write, because its own call to `Legal Document \| Doc API` answers 404 today. The six rows below it are reachable only through a document this action never makes |
| legal-document.change | rename a document or one of its versions, delete a document, or restore a deleted one | not-written: documents are out this run, and nothing reaches this action from any screen. Its delete sets a flag the readers stop showing and its restore turns the same flag off, so the one erasure story this book has written — a person pressing Delete, and nothing else — does not reach a document at all |
| legal-document.compare | a read-only redline between any two versions, kept as its own document or as a new version with its PDF | not-written: documents are out this run. The automation is deployed and unreachable: the compare dialog on the request page is wired to nothing, so the comparison row it would write — the second value on [kinds-legal-document-kind.md](../part-4-requests/kinds-legal-document-kind.md) — is a shape in the store that nothing in the app can produce |
| legal-document.approval | the approvals on one version: ask, approve, ask for changes, remind, reassign, cancel, withdraw, and being replaced by a newer version | not-written: documents are out this run. No screen in the app asks for an approval or answers one, and the activity lines this action writes — who was asked, who answered — would be the book's only record of a decision nobody can currently make |
| legal-document.save-version | name the document's editable doc as it stands as the next version, and list that version on the request | not-written: documents are out this run. It is the only way a version is ever cut, and both the things that would call it are outside this run too: the doc editor inside the platform's own chat, and the end of one of Clavia's turns |
| legal-document.legal-intake-after-turn | after one of Clavia's turns, list on the request the versions it named and the documents it made during that turn | not-written: documents are out this run. It is the Intake agent's own hook on the end of a turn, so the surface that would start it is the master chat, where nothing answers at all — which is the first row of feat.chat-ask |
| legal-document.legal-intake-signing | send an envelope for signature, record a signature or a decline, void an envelope, remind, resend, or change a signer | not-written: documents are out this run. It also writes the request, and those fields are not lost with this row: legal-request.f.signed-count and legal-request.f.envelopes name them on [legal-request/00-about.md](../part-4-requests/legal-request/00-about.md). Signature is one of the seven request types, so a request can be raised for exactly this and find nothing that does it |
| legal-activity.legal-intake-change-deal-team | put somebody on a request's deal team, or take them off it again | not-written: in scope, and started by nothing. `Legal Intake \| Change Deal Team` is built and deployed and is the only write that touches a request's deal-team list, and no callable the frontend imports declares it, so there is no behaviour on it a person can reach and K13 refuses a page for an action nothing starts. That is a different reason from the seven legal-document rows above, which are out by a decision about what this run covers: this one is in the run and has no door. The finished page is held word for word in `prd-work/notes/uncalled-legal-automations.md` and goes back in unchanged on the day a control lands; screen.request-page.add-stakeholder on [screens/part-4-requests.md](../screens/part-4-requests.md) is where the missing control is recorded |
| legal-comment.legal-intake-change-comment | start a comment thread on words in a document, or reply to, resolve, reopen, edit or delete one | not-written: in scope, and unreachable for want of a caller — which here leaves a whole store dark. This single automation owns all eight operations on a comment thread, start, reply, edit, status, resolve, reopen, assign and delete; the app names `legal_comment` once in its table of object names and queries it nowhere; and the automation's id is in no callable. So sixteen columns, a status ladder, replies, mentions, an assignee and four authority refusals have nothing that can open them. Its reading is held beside the deal-team one in `prd-work/notes/uncalled-legal-automations.md`, `f.the-whole-comment-store-has-no-caller` in `prd-work/findings.md` is the gap, and [legal-comment/00-about.md](../part-4-requests/legal-comment/00-about.md) is what the gap is measured against |
| legal-intake-settings.update | save one named part of the settings window's `design` column | not-written: in scope, and out of reach twice over. `Legal Intake \| Settings` is deployed with no callable naming it, and the two Settings screens that show these values carry no control that could write — every switch on them is disabled and every box read-only. Reached, it would still write `design.<part>` while the create run reads the row's own columns, so the save would look as though it had worked and nothing Intake does would change. The Actions table on [legal-intake-settings/00-about.md](../part-9-settings/legal-intake-settings/00-about.md) says so in place of a page, and legal-intake-settings.conflict.switches-reach-nothing is where the screens half of it sits |
| obj-lb-contract.lb-contract-open-from-request | open a contract from a request | not-written: it writes a Contracts record, outside this run |
| obj-lb-contract.lb-playbook-match-contract | match a contract to a playbook | not-written: it writes a Contracts record, outside this run |
| obj-lb-contract-review-clause.lb-review-start | start a clause-by-clause review | not-written: a Contracts action, outside this run |
| obj-lb-contract-review-clause.lb-review-decide-clause | accept or reject one clause | not-written: a Contracts action, outside this run |
| obj-lb-contract.lb-review-complete | record that a review finished | not-written: it writes a part-4 table from a part-7 job, and since LB-72 the table it writes is the live one. The action was renamed — it was obj-lb-request-activity.lb-review-complete until the re-point — and it now writes the contract as well as one ordinary activity row, of a kind on [kinds-legal-activity-ev.md](../part-4-requests/kinds-legal-activity-ev.md). What the action itself does belongs with the contract review it closes, which is outside this run. The planner raised this as a must-ask and named this as the default, and the default was taken on 2026-10-28 rather than spent as a PM question |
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

```question
id: q.templates-depth
blocks: [feat.templates-library]
ask: How deep should the template library be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). One fact decides most of the answer: nothing anywhere in this app writes a template. The stored object has nine columns and three readers, and the Templates screens a person actually uses keep their own list inside the browser and never touch it, so there is no write to describe and no refusal to describe either. Who owns the library is a separate and prior question, q.legal-template-who-writes-one on the Template page, and answering that one will change what this part has to cover; this question is only how much to write in the meantime.
options: [small, covering the stored template and the three automations that read it, and come back when q.legal-template-who-writes-one is answered; medium, adding what each reader refuses and how a template reaches a draft; full, which would mean writing the library the screens imply rather than the one the store holds; out this run, leaving the thing page as the whole of part-3-templates until a run reaches it]
recommended: small, covering the stored template and the three automations that read it, and come back when q.legal-template-who-writes-one is answered
default_if_no_answer: small, covering the stored template and the three automations that read it, and come back when q.legal-template-who-writes-one is answered, with the depth staying open
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.settings-depth
blocks: [feat.settings-intake]
ask: How deep should Intake settings be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). What is worth knowing before answering: the settings row is read live by the Channels, Request details and Routing rules screens, and Channels and Request details each say in their own code that they offer no Save, because the one save that exists writes a column Intake never reads. So a feature written at any depth is mostly a record of settings a legal admin can see and cannot change. The two things that do write — the request-number counter the create run raises, and the one routing-rule toggle — belong to two different objects, only one of which is this part's.
options: [small, covering what the settings row holds and the one save that exists; medium, adding why two screens offer no save and what the one save does not reach; full, which would mean writing every one of the row's 22 columns as something a person can set, most of which nothing sets; out this run, leaving the thing page and its two action pages as the whole of part-9-settings until a run reaches it]
recommended: medium, adding why two screens offer no save and what the one save does not reach
default_if_no_answer: small, covering what the settings row holds and the one save that exists, with the depth staying open
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```
