---
id: legal-request
kind: thing
title: Legal request
part: part-4-requests
features: [feat.intake-list, feat.intake-submit, feat.intake-triage, feat.intake-work, feat.intake-requester-view]
stored_as: legal_request
parent: none
held_by: []
runs: yes
status: draft
old_ids: []
---

# Legal request

## 1. What it is
One ask from the business to legal, as the Intake screens read and write it today: a number, a title, a type, a path and a stage on that path, a status, who asked, who has it, and when it is due. LB-72 moved the Intake screens off the retired request record onto this one, and every write now goes through the `Legal Intake | …` automations. The retired record, its page and its automations still exist in the repo; nothing the app calls reads or writes them, as chg.2026-10-29.intake-moves-to-legal-objects sets out.

Unlike the retired record, this one copies people and facts in rather than pointing at other records: the person who asked, the counterparty, the deal and the deal team are each stored as a map of values on the row. Its thread is a separate record, legal-activity, and its documents and comments are legal-document and legal-comment, each pointing back here.

What each action does to a request is written on its action page, named in the actions table below.

## 2. Fields
The store declares 58 fields, every one of them optional (`"required": []`). The type of each is the store's own; "personal" is this book's mark.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-request.f.number | request number | `number` | text | no | no | n/a: it is the handle people say out loud, not a pointer | the number people say out loud, taken from the settings row's counter when the request is submitted | be:entities/ENTITY_TYPE/legal_request_1.json:99 "number" |
| legal-request.f.title | title | `title` | text | no | no | n/a: not an id | what the ask is called on the list and in the header | be:entities/ENTITY_TYPE/legal_request_1.json:106 "title" |
| legal-request.f.type | type | `type` | choice | no | no | n/a: not an id | which kind of work it is; the closed list is kind.legal-request-type | be:entities/ENTITY_TYPE/legal_request_1.json:113 "type" |
| legal-request.f.pipe | path | `pipe` | choice | no | no | n/a: not an id | which stage ladder the work walks; the closed list is kind.legal-request-pipe | be:entities/ENTITY_TYPE/legal_request_1.json:151 "pipe" |
| legal-request.f.stage | stage | `stage` | number | no | no | n/a: not an id | how far the work has got, as a place on the ladder its path picks, counted from zero; the ladder's names are not stored | be:entities/ENTITY_TYPE/legal_request_1.json:181 "stage" |
| legal-request.f.status | status | `status` | choice | no | no | n/a: not an id | where the ask stands; the eight values are the states below | be:entities/ENTITY_TYPE/legal_request_1.json:187 "status" |
| legal-request.f.urgent | urgent | `urgent` | bool | no | no | n/a: not an id | true marks the ask urgent | be:entities/ENTITY_TYPE/legal_request_1.json:229 "urgent" |
| legal-request.f.due | due | `due` | date | no | no | n/a: not an id | when legal must be finished, kept as epoch milliseconds | be:entities/ENTITY_TYPE/legal_request_1.json:235 "due" |
| legal-request.f.received | received | `received` | date | no | no | n/a: not an id | when the ask arrived | be:entities/ENTITY_TYPE/legal_request_1.json:243 "received" |
| legal-request.f.source | source | `source` | choice | no | no | n/a: not an id | which channel the ask arrived on; the closed list is kind.legal-request-source | be:entities/ENTITY_TYPE/legal_request_1.json:251 "source" |
| legal-request.f.where | channel or mailbox | `where` | text | no | no | n/a: not an id | the one channel, mailbox or place inside that source | be:entities/ENTITY_TYPE/legal_request_1.json:301 "where" |
| legal-request.f.thread | thread | `thread` | json | no | no | q.legal-request-loose-ids | where the ask came in, so an answer can go back there; the store declares no keys for it | be:entities/ENTITY_TYPE/legal_request_1.json:308 "thread" |
| legal-request.f.submitter | person who asked | `submitter` | json | no | yes | legal-request.l.submitter | the person who asked, copied in as a map of user id, name, email address and team | be:entities/ENTITY_TYPE/legal_request_1.json:313 "submitter" |
| legal-request.f.assignee | assignee | `assignee` | id | no | yes | legal-request.l.assignee | the platform user the request sits with; empty means nobody has it | be:entities/ENTITY_TYPE/legal_request_1.json:332 "assignee" |
| legal-request.f.assignee-name | assignee name | `assigneeName` | text | no | yes | n/a: a name, not an id | the name of the person it sits with, which can stand alone for a legal-team member the tenant has no user for | be:entities/ENTITY_TYPE/legal_request_1.json:344 "assigneeName" |
| legal-request.f.handling | handling | `handling` | choice | no | no | n/a: not an id | how much Clavia does alone; the closed list is kind.legal-request-handling | be:entities/ENTITY_TYPE/legal_request_1.json:351 "handling" |
| legal-request.f.rule-name | routing rule | `ruleName` | text | no | no | n/a: a rule's name kept as words, not its id | the name of the routing rule that placed it | be:entities/ENTITY_TYPE/legal_request_1.json:373 "ruleName" |
| legal-request.f.delegated-to | delegated to | `delegatedTo` | choice | no | no | n/a: not an id | whether Clavia has the whole ask or the first pass; one of clavia, clavia_first_pass | be:entities/ENTITY_TYPE/legal_request_1.json:381 "delegatedTo" |
| legal-request.f.waiting-on | waiting on | `waitingOn` | choice | no | no | n/a: not an id | which side the work is held up on; the closed list is kind.legal-request-waiting-on | be:entities/ENTITY_TYPE/legal_request_1.json:399 "waitingOn" |
| legal-request.f.resolved-by | resolved by | `resolvedBy` | text | no | yes | n/a: kept as words, not an id | who finished it, in words; it can hold a person's name | be:entities/ENTITY_TYPE/legal_request_1.json:421 "resolvedBy" |
| legal-request.f.followers | followers | `followers` | json | no | yes | legal-request.l.followers | the platform users who follow the request, as a list of user ids, one per person; dec.2026-10-29.people-are-lists-on-the-request settles that a follower is an entry here and not a record of its own | be:entities/ENTITY_TYPE/legal_request_1.json:428 "followers" · fe:data/intakeRecords.ts:628 "`followers` holds **platform user ids**" |
| legal-request.f.deal-team | deal team | `dealTeam` | json | no | yes | legal-request.l.deal-team-member | the people working on the deal, each a map of user id, name, title, side, who added them and when; dec.2026-10-29.people-are-lists-on-the-request settles that a deal-team member is an entry here and not a record of its own | be:entities/ENTITY_TYPE/legal_request_1.json:435 "dealTeam" |
| legal-request.f.linked-to | linked requests | `linkedTo` | json | no | no | q.legal-request-loose-ids | other requests this one is linked to; the store says only that each is a string | be:entities/ENTITY_TYPE/legal_request_1.json:464 "linkedTo" |
| legal-request.f.detail | the ask | `detail` | text | no | yes | n/a: not an id | the words the person who asked wrote, kept as free text | be:entities/ENTITY_TYPE/legal_request_1.json:471 "detail" |
| legal-request.f.counterparty | counterparty facts | `counterparty` | json | no | no | n/a: keys are name, legalName, kind, registeredIn, number, address and source, none an id: the counterparty is copied in, not pointed at | the other side of the deal, as facts copied onto the request | be:entities/ENTITY_TYPE/legal_request_1.json:477 "counterparty" |
| legal-request.f.counterparty-name | counterparty | `counterpartyName` | text | no | no | n/a: a name, not an id | the other side's name, kept apart so the list can filter and sort on it | be:entities/ENTITY_TYPE/legal_request_1.json:505 "counterpartyName" |
| legal-request.f.governing-law | governing law | `governingLaw` | text | no | no | n/a: not an id | the law the agreement is under | be:entities/ENTITY_TYPE/legal_request_1.json:512 "governingLaw" |
| legal-request.f.proposed-in | proposed in | `proposedIn` | choice | no | no | n/a: not an id | whose words the work starts from; one of our_template, our_draft, their_paper, their_redline | be:entities/ENTITY_TYPE/legal_request_1.json:519 "proposedIn" |
| legal-request.f.deal | deal facts | `deal` | json | no | yes | legal-request.l.deal-owner · legal-request.l.deal-crm | the sales deal, as facts copied onto the request: name, value, currency, stage, expected close, the owner's user id and the CRM's id | be:entities/ENTITY_TYPE/legal_request_1.json:545 "deal" |
| legal-request.f.deal-name | deal | `dealName` | text | no | no | n/a: a name, not an id | the deal's name, kept apart so the list can filter and sort on it | be:entities/ENTITY_TYPE/legal_request_1.json:573 "dealName" |
| legal-request.f.paper | paper | `paper` | choice | no | no | n/a: not an id | whose paper the work is on; the closed list is kind.legal-request-paper | be:entities/ENTITY_TYPE/legal_request_1.json:580 "paper" |
| legal-request.f.template-ids | templates | `templateIds` | json | no | no | legal-request.l.templates | the templates picked for the first draft, as a list of template ids | be:entities/ENTITY_TYPE/legal_request_1.json:598 "templateIds" |
| legal-request.f.playbook-id | playbook | `playbookId` | id | no | no | legal-request.l.playbook | the playbook the work is read against | be:entities/ENTITY_TYPE/legal_request_1.json:605 "playbookId" |
| legal-request.f.summary | summary | `summary` | json | no | yes | q.legal-request-loose-ids | Clavia's summary of the ask; the store declares no keys, and a summary of an ask names the people in it | be:entities/ENTITY_TYPE/legal_request_1.json:612 "summary" |
| legal-request.f.first-pass | first pass | `firstPass` | json | no | no | q.legal-request-loose-ids | what Clavia's first pass found; the store declares no keys | be:entities/ENTITY_TYPE/legal_request_1.json:617 "firstPass" |
| legal-request.f.main-document-id | main document | `mainDocumentId` | id | no | no | legal-request.l.main-document | the one document the request is about | be:entities/ENTITY_TYPE/legal_request_1.json:622 "mainDocumentId" |
| legal-request.f.portal-token | portal token | `portalToken` | text | no | no | n/a: a secret made at random, not an id of a record | the random token that opens the request to the person who asked, made when the request is created | be:entities/ENTITY_TYPE/legal_request_1.json:629 "portalToken" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "portalToken: UUID.randomUUID()" |
| legal-request.f.open-comments | open comments | `openComments` | json | no | no | n/a: keys are open and onMe, two counts, none an id | how many comment threads are open, and how many of them are on the person looking | be:entities/ENTITY_TYPE/legal_request_1.json:636 "openComments" |
| legal-request.f.signed-count | signed count | `signedCount` | json | no | no | n/a: keys are signed and of, two counts, none an id | how many documents are signed, out of how many | be:entities/ENTITY_TYPE/legal_request_1.json:649 "signedCount" |
| legal-request.f.envelopes | signature requests | `envelopes` | json | no | yes | q.legal-request-loose-ids | each request for signatures: its id, state, when sent and ended, who sent it, the provider, the order, the documents and the signers | be:entities/ENTITY_TYPE/legal_request_1.json:662 "envelopes" |
| legal-request.f.fields | contract fields | `fields` | json | no | no | q.legal-request-loose-ids | the contract's own fields; the store declares no keys | be:entities/ENTITY_TYPE/legal_request_1.json:719 "fields" |
| legal-request.f.obligations | obligations | `obligations` | json | no | no | q.legal-request-loose-ids | what the agreement commits each side to; the store declares no keys for an item | be:entities/ENTITY_TYPE/legal_request_1.json:724 "obligations" |
| legal-request.f.document-count | documents | `documentCount` | number | no | no | n/a: a count, not an id | how many documents the request has | be:entities/ENTITY_TYPE/legal_request_1.json:732 "documentCount" |
| legal-request.f.last-activity-at | last activity | `lastActivityAt` | date | no | no | n/a: not an id | when anything last happened on it; the list orders by it | be:entities/ENTITY_TYPE/legal_request_1.json:738 "lastActivityAt" |
| legal-request.f.draft-case-id | draft chat | `draftCaseId` | id | no | no | legal-request.l.draft-case | the chat a draft request was made in, while the assistant is still filling it | be:entities/ENTITY_TYPE/legal_request_1.json:746 "draftCaseId" |
| legal-request.f.needed-by | needed by | `neededBy` | date | no | no | n/a: not an id | the date the person who asked said they need it by | be:entities/ENTITY_TYPE/legal_request_1.json:753 "neededBy" |
| legal-request.f.purpose | purpose | `purpose` | text | no | no | n/a: not an id | what the document is for, in one line | be:entities/ENTITY_TYPE/legal_request_1.json:761 "purpose" |
| legal-request.f.nda-kind | NDA kind | `ndaKind` | choice | no | no | n/a: not an id | for an NDA, who shares; one of mutual, one_way_ours, one_way_theirs | be:entities/ENTITY_TYPE/legal_request_1.json:768 "ndaKind" |
| legal-request.f.contact | their contact | `contact` | json | no | yes | legal-request.l.contact-crm | the person on the other side, as a map of name, role, email address and CRM id | be:entities/ENTITY_TYPE/legal_request_1.json:790 "contact" |
| legal-request.f.sources | where each fact came from | `sources` | json | no | no | q.legal-request-loose-ids | for each fact on the request, where it was learned; the store declares no keys | be:entities/ENTITY_TYPE/legal_request_1.json:809 "sources" |
| legal-request.f.missing | still missing | `missing` | list | no | no | n/a: labels, not ids | what the request still needs before it can go to legal | be:entities/ENTITY_TYPE/legal_request_1.json:814 "missing" |
| legal-request.f.ready | ready to submit | `ready` | bool | no | no | n/a: not an id | true when nothing that blocks a submit is missing | be:entities/ENTITY_TYPE/legal_request_1.json:821 "ready" |
| legal-request.f.submitted-at | submitted at | `submittedAt` | date | no | no | n/a: not an id | when a draft was sent to legal | be:entities/ENTITY_TYPE/legal_request_1.json:827 "submittedAt" |
| legal-request.f.removed | deleted | `removed` | bool | no | no | n/a: not an id | true hides the request from the list and keeps the row; false puts it back. The PM answered that this flag is not what Delete means: see legal-request.conflict.soft-delete and legal-request.delete | be:entities/ENTITY_TYPE/legal_request_1.json:835 "removed" |
| legal-request.f.contract-id | contract | `contractId` | id | no | no | legal-request.l.contract | the legal work item this request opened | be:entities/ENTITY_TYPE/legal_request_1.json:841 "contractId" |
| legal-request.f.triaged | triaged | `triaged` | bool | no | no | n/a: not an id | true once the routing rules have been run over it | be:entities/ENTITY_TYPE/legal_request_1.json:854 "triaged" |
| legal-request.f.due-source | due source | `dueSource` | text | no | no | n/a: not an id | what set the due date. The store keeps it as plain text, not a pick list, and names four values in its description; see legal-request.conflict.due-source-is-text | be:entities/ENTITY_TYPE/legal_request_1.json:863 "rule \| type_default \| manual \| agent: what set due" |
| legal-request.f.overdue-notified-at | overdue notified at | `overdueNotifiedAt` | date | no | no | n/a: not an id | when the overdue reminder was sent | be:entities/ENTITY_TYPE/legal_request_1.json:871 "when the overdue reminder was sent" |

## 3. States
The `status` field holds the state. The store declares eight values. legal-activity.legal-intake-update-field moves a request between them; the cells below name the automations in words.

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-request.s.draft | Draft, not sent to legal yet | the assistant is still filling the request in a chat; the old record had no such value | `status = draft` | `Legal Intake \| Update Draft`, which makes the chat's draft request | `Legal Intake \| Create Request`, which sends a draft to legal | no | be:entities/ENTITY_TYPE/legal_request_1.json:196 "draft" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_1.json:579 "status: 'draft'" |
| legal-request.s.new | New | sent to legal, and nobody has started on it | `status = new` | `Legal Intake \| Create Request` | `Legal Intake \| Update Field` | no | be:entities/ENTITY_TYPE/legal_request_1.json:200 "new" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "stage: 0, status: 'new'" |
| legal-request.s.drafting | Drafting | a document is being written | `status = drafting` | `Legal Intake \| Update Field` | `Legal Intake \| Update Field` | no | be:entities/ENTITY_TYPE/legal_request_1.json:204 "drafting" |
| legal-request.s.negotiation | Negotiation | the two sides are trading changes | `status = negotiation` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | no | be:entities/ENTITY_TYPE/legal_request_1.json:208 "negotiation" |
| legal-request.s.waiting | Waiting | legal is held up on somebody; who is in `waitingOn` | `status = waiting` | `Legal Intake \| Update Field` | `Legal Intake \| Update Field` | no | be:entities/ENTITY_TYPE/legal_request_1.json:212 "waiting" |
| legal-request.s.signature | Out for signature | the documents are out to be signed | `status = signature` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | no | be:entities/ENTITY_TYPE/legal_request_1.json:216 "signature" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_2.json:699 "outN == n ? 'signature'" |
| legal-request.s.done | Signed | legal has finished with it. The store calls it Signed; the label the request page shows depends on the path: Answered for advice, Sent for a notice, Signed otherwise | `status = done` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | n/a: Done is the end under legal-activity.legal-intake-update-field.r.done-is-the-end; `Legal Intake \| Update Field` refuses every move off it | yes | be:entities/ENTITY_TYPE/legal_request_1.json:220 "done" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "String doneLabel = str(pr.pipe) == 'advice' ? 'Answered'" |
| legal-request.s.cancelled | Cancelled | the ask was dropped without being finished. The retired record had no such value, and q.obj-lb-request-cancelled-stored was answered against it; this store has it | `status = cancelled` | `Legal Intake \| Update Field` | n/a: what may follow Cancelled is not settled; legal-activity.legal-intake-update-field.r.cancelled-from-open-only settles only what may lead to it | yes | be:entities/ENTITY_TYPE/legal_request_1.json:224 "cancelled" |

## 4. Part-way states
While a legal request waits, `waitingOn` says on whom, and the person named is part way through: the work sits with them.

| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| legal-request.s.waiting-on-requester | Waiting on the person who asked | `waitingOn = requester` | `Legal Intake \| Update Field`, when it is told waitingOn requester | `Legal Intake \| Update Field`, when waitingOn is changed or cleared | be:entities/ENTITY_TYPE/legal_request_1.json:408 "requester" |
| legal-request.s.waiting-on-counterparty | Waiting on the other side | `waitingOn = counterparty` | `Legal Intake \| Update Field`, when it is told waitingOn counterparty | `Legal Intake \| Update Field`, when waitingOn is changed or cleared | be:entities/ENTITY_TYPE/legal_request_1.json:412 "counterparty" |
| legal-request.s.waiting-on-legal | Waiting on legal | `waitingOn = legal` | `Legal Intake \| Update Field`, when it is told waitingOn legal | `Legal Intake \| Update Field`, when waitingOn is changed or cleared | be:entities/ENTITY_TYPE/legal_request_1.json:416 "legal" |

## 5. Part-way things that reach it
None: no link carries a wait from another thing into a request. The three waits above are the request's own.

## 6. Links it stores
Every link here is unenforced: the store declares `foreignKeyConstraintEnforced: false` on the two it declares at all, and the rest are plain strings.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-request.l.submitter | unknown | `submitter.userId` | one | nothing | id only | unknown q.legal-request-person-ids | unknown q.legal-request-person-ids | unknown q.legal-request-person-ids | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:318 "userId" |
| legal-request.l.deal-team-member | unknown | `dealTeam[].userId` | many | nothing | id only | unknown q.legal-request-person-ids | unknown q.legal-request-person-ids | unknown q.legal-request-person-ids | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:443 "userId" |
| legal-request.l.deal-owner | unknown | `deal.ownerUserId` | one | nothing | id only | unknown q.legal-request-person-ids | unknown q.legal-request-person-ids | unknown q.legal-request-person-ids | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:565 "ownerUserId" |
| legal-request.l.deal-crm | unknown | `deal.crmId` | one | nothing | id only | unknown q.legal-request-crm-ids | unknown q.legal-request-crm-ids | unknown q.legal-request-crm-ids | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:568 "crmId" |
| legal-request.l.contact-crm | unknown | `contact.crmId` | one | nothing | id only | unknown q.legal-request-crm-ids | unknown q.legal-request-crm-ids | unknown q.legal-request-crm-ids | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:804 "crmId" |
| legal-request.l.templates | legal-template | `templateIds[]` | many | nothing | id only | n/a: no automation deletes a template; the one that touches the table only lists it | n/a: a template has no archived state; `live` false is the nearest, and nothing sets it | n/a: templates are never merged | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:598 "templateIds" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json:59 "Legal Intake \| List Templates" |
| legal-request.l.assignee | n/a: a platform user of the tenant (`USER`), which is not a record of this app and has no page | `assignee` | one | nothing | id only | unknown q.legal-request-person-ids | unknown q.legal-request-person-ids | unknown q.legal-request-person-ids | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:340 "USER" · be:entities/ENTITY_TYPE/legal_request_1.json:342 "foreignKeyConstraintEnforced" |
| legal-request.l.followers | n/a: a platform user of the tenant (`USER`), which is not a record of this app and has no page | `followers[]` | many | nothing | id only | unknown q.legal-request-person-ids | unknown q.legal-request-person-ids | unknown q.legal-request-person-ids | n/a: no automation writes a second request from an existing one | fe:data/intakeRecords.ts:628 "`followers` holds **platform user ids**" |
| legal-request.l.main-document | unknown | `mainDocumentId` | one | nothing | id only | unknown q.legal-request-loose-ids | unknown q.legal-request-loose-ids | unknown q.legal-request-loose-ids | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:622 "mainDocumentId" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "case 'mainDocumentId': set('mainDocumentId', str(value))" |
| legal-request.l.playbook | unknown | `playbookId` | one | nothing | id only | unknown q.legal-request-loose-ids | unknown q.legal-request-loose-ids | unknown q.legal-request-loose-ids | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:605 "playbookId" |
| legal-request.l.contract | n/a: a contract, stored in `OBJ_lb_contract`, whose thing page belongs to part-7-contracts and is not written | `contractId`, written by `LB \| contract.open_from_request` with the new contract's key, which refuses a request whose `contractId` is already set | one | nothing | id only | n/a: no action in the inventory deletes a contract | n/a: contracts have no archive in the store | n/a: contracts are never merged | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:850 "ENTITY_ID:OBJ_lb_contract" · be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_2.json:1312 "properties.contractId" |
| legal-request.l.draft-case | n/a: a chat case, stored in `service_hub_case`, which this app does not define; see the Not written table on part-0-front/features.md | `draftCaseId` | one | nothing | id only | n/a: no action in this app deletes a chat case | n/a: chat cases have no archive in this app | n/a: chat cases are never merged in this app | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_1.json:746 "draftCaseId" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_1.json:1098 "n_req.outputs.properties.draftCaseId" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_1.json:1103 "service_hub_case" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Delete a request for good](../../answers/legal-request-delete.md), [Make and fill the assistant's draft request in a chat](../../answers/legal-request-legal-intake-update-draft.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-activity.l.request | [legal-activity](../legal-activity/00-about.md) | id only | cascade legal-request.delete.r.takes-the-thread | n/a: a request has no archived state | n/a: requests are never merged |
| legal-comment.l.request | [legal-comment](../legal-comment/00-about.md) | id only | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | n/a: a request has no archived state | n/a: requests are never merged |
| legal-document.l.request | [legal-document](../legal-document/00-about.md) | id only | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | n/a: a request has no archived state | n/a: requests are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-activity.legal-intake-add-note (Post a note inside legal or a reply to the person who asked) | legal-activity.l.request | keep | the request keeps its thread and gains one line | legal-activity.legal-intake-add-note.r.a-note-or-a-reply | [open](../../answers/legal-activity-legal-intake-add-note.md) |
| legal-activity.legal-intake-change-deal-team (Add a person to a request's deal team, or take them off) | legal-activity.l.request | keep | the request keeps its thread and gains one line | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | [open](../../answers/legal-activity-legal-intake-change-deal-team.md) |
| legal-activity.legal-intake-change-deal-team (Add a person to a request's deal team, or take them off) | legal-request.l.assignee | clear | taking the assignee off the deal team clears the request's assignee | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | [open](../../answers/legal-activity-legal-intake-change-deal-team.md) |
| legal-activity.legal-intake-change-deal-team (Add a person to a request's deal team, or take them off) | legal-request.l.deal-team-member | keep | the user is not changed; only the request's entry for them is added or taken away | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | [open](../../answers/legal-activity-legal-intake-change-deal-team.md) |
| legal-activity.legal-intake-update-field (Change one field of a request, and say so on its thread) | legal-activity.l.request | keep | the request keeps every line already on its thread and gains the line for this change | legal-activity.legal-intake-update-field.r.one-named-field-and-a-line | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request, and say so on its thread) | legal-request.l.assignee | keep | the user given the request is not changed; only the request's pointer at them is | legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request, and say so on its thread) | legal-request.l.followers | keep | the users on the list are not changed; only the list is | legal-activity.legal-intake-update-field.r.followers-is-the-whole-list | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request to legal) | legal-activity.l.request | keep | the new request gets its first two thread lines | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request to legal) | legal-request.l.templates | keep | the templates picked are named on the request and are not changed | legal-intake-settings.legal-intake-create-request.r.reads-the-type-and-the-path | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-activity.legal-intake-update-field (Change one field of a request, and say so on its thread) | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request, and say so on its thread) | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request, and say so on its thread) | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting, and taken out of it when the status leaves Waiting, with a line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| Clavia (agent) (`actor.clavia`) | legal-request.legal-intake-update-draft | [open](../../answers/legal-request-legal-intake-update-draft.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no test is shared by two rules on this record.

## 9. Always-true rules

#### legal-request.r.names-stay-and-free-text-is-masked · A request is kept for ever, a person's name on it stays, and its free text is masked once it is done
**The system shall** keep a request for ever, keep every person copied onto it, and **when** the request is done mask its free text — the words the person who asked typed — and nothing else. Today the move into Done made by `Legal Intake | Update Field` or `Legal Intake | Signing` calls `Legal Intake | Mask at completion`, which replaces `detail` whole by the sentence dec.2026-10-29.masked-text-reads-masked-once-done names, and refuses a request that is not done. Still open: requests done before the masking was built (q.legal-request-mask-requests-done-before), a failed mask (q.legal-request-mask-fails-half-way; the build keeps the move and says so), and the run history (q.legal-request-mask-run-logs).

```rule
id: legal-request.r.names-stay-and-free-text-is-masked
ears: ubiquitous
uses: [legal-request.f.submitter, legal-request.f.detail]
cases: []
states: [legal-request.s.done]
status: decided
decision: dec.2026-10-29.kept-for-ever-and-only-free-text-masked
questions: []
examples: [legal-request.x.ana-s-words-are-masked]
proofs: []
sources:
  - pm:answers.md:26 "what is masked once the request is done is the free text only, the words a requester typed and the bodies of messages"
  - pm:answers.md:29 "a name and an email sit on every request row and a name on every thread entry"
  - be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json:445 "is not done, so nothing was masked"
  - be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json:654 "properties.detail"
```

```example
id: legal-request.x.ana-s-words-are-masked
rules: [legal-request.r.names-stay-and-free-text-is-masked]
case: time
states: [legal-request.s.done]
given:
  - RQ-1052 holds the words Ana typed about why she needs the NDA, and Ana's name and email as the person who asked
when: RQ-1052 is done, and years pass
then:
  - the words Ana typed are masked
  - Ana's name and email on the request stay, and nothing sweeps the request away
proof: none
```

#### legal-request.r.a-read-asks-who-is-reading · Reading a request, its thread or its documents asks who is reading, at the server
**When** anybody reads a request, its thread or its documents, **the system shall** decide at the server, from the signed-in person and not from anything the browser sends, whether that person may read it, and return nothing they may not. Who may read what is not decided yet (q.legal-request-who-may-read), and neither is where that test is enforced (q.legal-request-where-the-read-boundary-sits).

```rule
id: legal-request.r.a-read-asks-who-is-reading
ears: event
uses: [legal-request.f.submitter, legal-request.f.deal-team]
cases: [who-may]
states: []
status: unknown
decision: none
questions: [q.legal-request-who-may-read, q.legal-request-where-the-read-boundary-sits]
examples: [legal-request.x.a-crafted-read-gets-nothing]
proofs: []
sources:
  - fe:data/bindings.ts:52 "{{object_type}}"
  - fe:data/bindings.ts:58 "overridable: ["
  - fe:data/intakeRecords.ts:1281 "property: 'properties.internal', filter: { operator: 'EQUAL' as const, value: false }"
```

```example
id: legal-request.x.a-crafted-read-gets-nothing
rules: [legal-request.r.a-read-asks-who-is-reading]
case: who-may
states: []
given:
  - Priya is signed in, works in sales, did not ask for RQ-1052 and is not on its deal team
  - RQ-1052 has an internal note from Tom on its thread
when: Priya sends the app's own read call by hand, naming `legal_activity` and leaving out every filter
then:
  - she gets none of RQ-1052's rows, and no internal note of any request
  - the answer does not tell her whether RQ-1052 exists
proof: none
```

Today no read of a request asks anything. Every screen reads `legal_request`, `legal_activity` and `legal_document` through one general data source that serves every object in the app, and the browser names the object and writes the whole filter itself, so the store returns whatever the call asks for to anybody signed in. That includes the two narrowings LB-85 put on the requester view: the requester view asks for the marked rows only, but the same data source answers a call that leaves the clause out. A filter the browser writes is the app being polite, not a boundary, and it stays that way while the general data source is open to every object. The one read with a test of its own on the server is `Legal Intake | Get Request`, which LB-84 gated, and the app never calls it.

#### legal-request.r.stored-ids-must-resolve · An id a request stores must point at a record that exists, and any may be empty
**The system shall** refuse a write that stores a template, contract, main document or playbook id, or an assignee, with nothing behind it, and **shall** accept any of them left empty. Today no write checks any of them.

```rule
id: legal-request.r.stored-ids-must-resolve
ears: ubiquitous
uses: [legal-request.l.templates, legal-request.l.contract, legal-request.l.main-document, legal-request.l.playbook, legal-request.l.assignee]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-made-up-template-is-refused]
proofs: []
sources:
  - pm:answers.md:22 "any of the five may be left empty, but a key that is stored must point at a row that exists or the write is refused"
```

```example
id: legal-request.x.a-made-up-template-is-refused
rules: [legal-request.r.stored-ids-must-resolve]
case: outside
states: []
given:
  - no template has the id a caller sends
when: a request is submitted naming that template
then:
  - the write is refused and no request is stored
  - the same request with no template at all is stored
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: a request is made by legal-intake-settings.legal-intake-create-request, whose page sits under the settings row because it takes the row's counter; a chat draft is made by legal-request.legal-intake-update-draft | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:369 "Legal Intake \| Create Request" |
| update | n/a: a request's fields are changed by legal-activity.legal-intake-update-field, whose page sits under the thread because every change writes a line there | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:221 "Legal Intake \| Update Field" |
| delete | legal-request.delete | pm:answers.md:8 "away for good at once" |
| archive | n/a: the store declares no archived state; a hidden request is the deleted flag, not an archive | be:entities/ENTITY_TYPE/legal_request_1.json:187 "status" |
| restore | n/a: a deleted request is gone for good under dec.2026-10-28.delete-is-a-hard-delete; the Undo the deleted flag offers is the gap the PM named | pm:answers.md:27 "so the Undo goes" |
| move | n/a: a request has no field naming a folder or a workspace, so there is nowhere to move it | be:entities/ENTITY_TYPE/legal_request_1.json:18 "One request the business made to legal" |
| copy | n/a: no automation writes a request from another one; a second ask is a second request | be:entities/ENTITY_TYPE/legal_request_1.json:18 "One request the business made to legal" |
| merge | n/a: two requests are linked through `linkedTo`, never merged into one row | be:entities/ENTITY_TYPE/legal_request_1.json:464 "linkedTo" |
| update a chat draft | legal-request.legal-intake-update-draft | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_1.json:220 "Legal Intake \| Update Draft" |

## 11. History rule
A request's history is its thread: every write puts rows on legal-activity, which is its own record and its own page.

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-request.history.thread | legal-intake-settings.legal-intake-create-request, legal-activity.legal-intake-update-field, legal-activity.legal-intake-change-deal-team | one or more legal-activity rows per write, of a kind from kind.legal-activity-ev. Submitting copies the person who asked in as who acted; a field change puts the new value into the words of the line | legal-request.f.submitter · legal-request.f.assignee-name · legal-request.f.title · legal-request.f.counterparty-name · legal-request.f.deal-name · dec.2026-10-29.kept-for-ever-and-only-free-text-masked | yes, for ever: the thread row keeps the person map and the words it copied, and under dec.2026-10-29.kept-for-ever-and-only-free-text-masked a name stays and only free text is masked once the request is done | for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "acts << [who: submitter, ev: 'submit'" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "act('assigned this to ' + str(p.name)" · pm:answers.md:26 "kept for ever and nothing sweeps them away" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-request.keep.for-ever | A request is kept for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked: no date falls and no timer sweeps it away. Once the request is done its free text is to be masked, which on this record is the words the person who asked typed in `detail`; `Legal Intake \| Mask at completion` masks it at the move into Done (dec.2026-10-29.masked-text-reads-masked-once-done), and requests done before that are untouched (q.legal-request-mask-requests-done-before). A person copied onto the row is not free text, so the decision keeps them; q.obj-lb-request-member-name-erasure asks how such a person could ever be taken out. Deleting a request hides it and keeps the row, so a delete erases nothing either; see legal-request.conflict.soft-delete | duty.intake-keep-request | pm:answers.md:26 "kept for ever and nothing sweeps them away" · pm:answers.md:26 "the words a requester typed and the bodies of messages" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "a soft delete the list stops showing" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-request.conflict.soft-delete | the PM decided a delete takes the request away for good (dec.2026-10-28.delete-is-a-hard-delete), and on 2026-10-29 confirmed it stands and that the code is the gap | the code that runs today deletes nothing: `Legal Intake \| Update Field` sets `removed` to true, the list stops showing the request, and false is the toast's Undo. No screen sends it yet. legal-request.delete is the target | q.obj-lb-request-delete-code-soft-deletes | pm:answers.md:27 "the decision stands and the code is wrong" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "a soft delete the list stops showing" |
| legal-request.conflict.copied-facts-not-keys | the PM settled that a stored key must point at a row that exists, answered for the retired record's five keys: `counterparty`, `deal`, `submitter`, `assignee` and the routing `rule` | this record keeps no key for the counterparty, the deal or the person who asked: each is a map of values copied in. `stage` is a place on a ladder, not a stage name, and the routing rule is kept by name only. So the same stored names mean other things here than on the retired record | q.legal-request-copied-facts-not-keys | pm:answers.md:22 "a key that is stored must point at a row that exists" · be:entities/ENTITY_TYPE/legal_request_1.json:477 "counterparty" · be:entities/ENTITY_TYPE/legal_request_1.json:545 "deal" |
| legal-request.conflict.due-source-is-text | the retired record kept where a due date came from as a closed list of three values: requester, rule and default | this record keeps `dueSource` as plain text, with no pick list, and its description names four other values: rule, type_default, manual and agent. No value is shared but rule | q.legal-request-due-source-values | be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:584 "due_source" · be:entities/ENTITY_TYPE/legal_request_1.json:863 "rule \| type_default \| manual \| agent: what set due" |

## 14. Open questions

```question
id: q.legal-request-person-ids
blocks: [legal-request.l.submitter, legal-request.l.deal-team-member, legal-request.l.deal-owner, legal-request.l.assignee, legal-request.l.followers]
ask: A request stores five kinds of person id - the person who asked, each deal-team member, the deal owner, the assignee and each follower - and the store declares none of them as a key except the assignee, which it points at the tenant's users without enforcing it. The code reads the followers as platform user ids (`fe:data/intakeRecords.ts:628 "`followers` holds **platform user ids**"`). What do the five name, and what happens to a request when that user is removed from the tenant?
options: [all five are platform user ids; when the user is removed the request keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names (recommended); all five are platform user ids, and removing a user clears the id but keeps the copied name; they are member ids of the legal team, not platform users, and the store should say so]
recommended: all five are platform user ids; when the user is removed the request keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names
default_if_no_answer: all five are platform user ids; when the user is removed the request keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68), with the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-crm-ids
blocks: [legal-request.l.deal-crm, legal-request.l.contact-crm]
ask: The deal and the contact each carry a `crmId`. Nothing in the export reads one. Are they handles of the outside CRM only, or ids of a record this app keeps?
options: [handles of the outside CRM only, so each is data and not a link into this app (recommended); the deal's id names a row of `OBJ_lb_deal`, and the contact's names nothing in this app; both name records this app keeps]
recommended: handles of the outside CRM only, so each is data and not a link into this app
default_if_no_answer: handles of the outside CRM only, so each is data and not a link into this app
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```

```question
id: q.legal-request-loose-ids
blocks: [legal-request.l.main-document, legal-request.l.playbook, legal-request.f.thread, legal-request.f.linked-to, legal-request.f.summary, legal-request.f.first-pass, legal-request.f.envelopes, legal-request.f.fields, legal-request.f.obligations, legal-request.f.sources]
ask: Several fields of a request are plain strings or free maps whose contents the store does not declare. `mainDocumentId` and `playbookId` are plain strings; `Legal Intake | Update Field` stores whatever string it is given for the main document and checks nothing. `linkedTo` is a list of strings. `thread`, `summary`, `firstPass`, `fields`, `sources` and the items of `obligations` declare no keys, and a signature request carries lists of documents and signers with no declared keys. Which of these hold ids, and of what?
options: [`mainDocumentId` names a legal-document, `playbookId` a playbook, `linkedTo` other requests by id, and the free maps hold no ids of this app; each is confirmed by reading the automations that write them once LB-103 re-exports them (recommended); the same, except that `linkedTo` holds request numbers rather than ids; leave all of them as data with no link until a screen reads one]
recommended: `mainDocumentId` names a legal-document, `playbookId` a playbook, `linkedTo` other requests by id, and the free maps hold no ids of this app; each is confirmed by reading the automations that write them once LB-103 re-exports them
default_if_no_answer: `mainDocumentId` names a legal-document, `playbookId` a playbook, `linkedTo` other requests by id, and the free maps hold no ids of this app; each is confirmed by reading the automations that write them once LB-103 re-exports them
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```

```question
id: q.legal-request-copied-facts-not-keys
blocks: [legal-request.conflict.copied-facts-not-keys, legal-activity.conflict.copied-person]
ask: The PM answered that a stored key must point at a row that exists (pm:answers.md:22), for the retired record's five keys. This record keeps no key at all for the counterparty, the deal or the person who asked, and a thread line keeps none for the person who acted: it copies their facts onto the row when the request is made, so the facts do not change when the counterparty or the deal does. The only ids it still stores that point at a record are the templates and the contract. Does the answer carry over as it stands?
options: [yes: the rule now reaches the ids this record still stores, the templates and the contract, and copied facts are allowed (recommended); no: the counterparty and the deal go back to being keys, so the facts stay in one place; copied facts are allowed, and each is also given the key of the record it came from]
recommended: yes: the rule now reaches the ids this record still stores, the templates and the contract, and copied facts are allowed
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-due-source-values
blocks: [legal-request.conflict.due-source-is-text]
ask: Where a due date came from is plain text on this record, and its description names rule, type_default, manual and agent. The answer to q.obj-lb-request-due-source-when-the-floor-wins was given in the retired record's words, requester, rule and default. Should `dueSource` be a closed list, and with which values?
options: [a closed list of the four values the description names, and the answer is re-read in those words (recommended); a closed list of the retired record's three values; leave it as plain text]
recommended: a closed list of the four values the description names, and the answer is re-read in those words
default_if_no_answer: a closed list of the four values the description names, and the answer is re-read in those words
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-who-may-read
blocks: [legal-request.r.a-read-asks-who-is-reading]
ask: Nobody has decided who may read a request. The PM has said who may post on one (pm:answers.md:30, the person who asked, the person it is assigned to, the deal team and legal) and that a stakeholder reads only the rows marked for the requester's side (pm:answers.md:21), and dec.2026-10-29.only-people-on-the-request-may-post says in so many words that who may read is not settled there. Today anybody signed in can read every request, every internal note and every document. Who may read a request, its thread and its documents?
options: [legal (a lawyer or a legal admin on the member list) reads every request with its whole thread and every document; the person who asked and the deal team read only their own requests, and only the rows and documents marked for the requester's side; anybody else, and anybody with no member row, reads nothing and is not told whether the request exists (recommended); the same, and the person it is assigned to reads the whole of that one request even when they are not legal; anybody signed in reads everything, which is what the code does today; legal only, and the requester view is closed to everybody else]
recommended: legal (a lawyer or a legal admin on the member list) reads every request with its whole thread and every document; the person who asked and the deal team read only their own requests, and only the rows and documents marked for the requester's side; anybody else, and anybody with no member row, reads nothing and is not told whether the request exists
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-where-the-read-boundary-sits
blocks: [legal-request.r.a-read-asks-who-is-reading]
ask: Whatever the answer on who may read, the app cannot enforce it today. Every screen reads through one data source that takes the object's name and the whole filter from the browser, so any signed-in person can send it by hand and read any object, and the same is true of the general create, update and delete data sources. Moving the screens onto reads that go through a gated automation does not close this by itself, because the general data source would still answer. Closing it needs the platform to refuse a direct read of `legal_request`, `legal_activity` and `legal_document` to people outside legal, which is a change to the tenant's roles (object permissions), and then the screens read through gated automations that run on legal's behalf. Which should it be?
options: [take direct read and write of the legal objects away from every role but legal's through object permissions, and move the Intake list, the request page and the requester view onto gated read automations that apply the answer to q.legal-request-who-may-read (recommended); keep the general data source open and move the screens onto gated automations only, accepting that a hand-made call still reads everything; keep things as they are and treat the browser's filters as enough]
recommended: take direct read and write of the legal objects away from every role but legal's through object permissions, and move the Intake list, the request page and the requester view onto gated read automations that apply the answer to q.legal-request-who-may-read
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with whoever owns the tenant's roles
status: open
answer: none
```

```question
id: q.legal-request-mask-requests-done-before
blocks: [legal-request.r.names-stay-and-free-text-is-masked, legal-activity.r.names-stay-and-free-text-is-masked]
ask: Free text is now masked at the moment a request moves to Done. Requests that were already Done before the masking was built still hold their words, and so do their notes and replies. Masking them rewrites stored rows for good. Should those requests be masked too?
options: [yes: run the masking once over every request already Done, then never again (recommended); no: only requests that reach Done from now on are masked; ask the customer, request by request]
recommended: yes: run the masking once over every request already Done, then never again
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-mask-after-done-writes
blocks: [legal-activity.r.names-stay-and-free-text-is-masked]
ask: `Legal Intake | Add Note` still posts a note or a reply on a request that is already Done, and nothing masks it afterwards, because masking runs only at the move to Done and Done is the end. What should happen to free text written on a request after it is done?
options: [mask it as it is written, so the line keeps who wrote it and when but never holds the words (recommended); refuse a note or a reply on a done request; keep it as written, with nothing masked]
recommended: mask it as it is written, so the line keeps who wrote it and when but never holds the words
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-mask-fails-half-way
blocks: [legal-request.r.names-stay-and-free-text-is-masked, legal-activity.r.names-stay-and-free-text-is-masked]
ask: The move to Done is written first, and the masking runs straight after it. If the masking fails part way, the request is Done and some of its free text is still readable. The build keeps the move, says so in the run's answer, and the masking can be run again on that request, since a second run changes only what is not masked yet. Is that right, or should a failed mask take the move to Done back?
options: [keep the move to Done, say the masking failed, and run the masking again on that request (recommended); take the move to Done back and tell the person nothing changed; refuse the move to Done unless the masking succeeds first, which masks the words of a request that may then not be done]
recommended: keep the move to Done, say the masking failed, and run the masking again on that request
default_if_no_answer: keep the move to Done, say the masking failed, and run the masking again on that request
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-mask-run-logs
blocks: [legal-request.r.names-stay-and-free-text-is-masked, legal-activity.r.names-stay-and-free-text-is-masked]
ask: The automations that write and mask free text log their inputs and outputs on every run, so the platform's run history keeps the words a requester typed and the bodies of notes and messages after the stored rows are masked. How long run history is kept is the tenant's setting, not the book's. Should the masking reach the run history too?
options: [turn off input and output logging on the steps that carry free text, in every Legal Intake automation that reads or writes it, and say in the book how long the tenant keeps run history (recommended); keep the logs, and record that the run history keeps the words for as long as the tenant keeps runs; ask the tenant owner to shorten run history for these automations]
recommended: turn off input and output logging on the steps that carry free text, in every Legal Intake automation that reads or writes it, and say in the book how long the tenant keeps run history
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with whoever owns the tenant
status: open
answer: none
```
