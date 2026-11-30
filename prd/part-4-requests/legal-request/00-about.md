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
old_ids: [legal-request.r.names-stay-and-free-text-is-masked]
---

# Legal request

## 1. What it is
A single piece of work the business has handed to legal, held as one row: what was asked, who holds it, which ladder it walks and how far along it has got, when it is owed, and where it stands. This is the record the Intake screens read and write today: the frontend reads it and calls the `Legal Intake | …` automations against it. The object carries 58 columns, which is what the store itself counts: `be:entities/ENTITY_TYPE/legal_request_29.json "columnCounts"`. Its activity thread, its documents and its comments are separate records that point back at it.

A request begins life twice over. The assistant makes a **draft** row in the chat before anybody in legal sees it, and submitting that draft is what gives it a number and sends it to legal. Everything else about it — who has it, where it stands, what is still missing — is one field changed at a time by one automation that writes an activity line for each change.

LB-72 moved the Intake screens off the retired request record onto this one, and chg.2026-10-29.intake-moves-to-legal-objects sets that out.

The older `OBJ_lb_request` record and its six `LB | intake.*` automations are all still in the repo and still run; what changed is that the Intake frontend no longer calls them. Their pages stay in this book as the historical record.

## 2. Fields
The store declares 65 fields in version 4, every one of them optional (`"required": []`). Five of them have no row here yet: `artifactId`, `view`, `gist`, `gistAt` and `gistRefreshingSince`. The type of each is the store's own; "personal" is this book's mark.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-request.f.number | request number | `number` | text | no | no | n/a: it is this record's own handle, not a pointer | the handle people say out loud, shaped RQ-nnnn; the create run takes the next one from the settings counter, and a draft has none at all until it is submitted | be:entities/ENTITY_TYPE/legal_request_29.json "number" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "String number = 'RQ-' + next" |
| legal-request.f.title | title | `title` | text | no | no | n/a: not an id | what the ask is called on the list and in the header; a draft starts as New request, the assistant renames it once it knows the type or the counterparty, and the create run falls back to Untitled request | be:entities/ENTITY_TYPE/legal_request_29.json "title" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "title ?: 'Untitled request'" |
| legal-request.f.type | type | `type` | choice | no | no | n/a: not an id | which kind of work it is, stored as the label itself and not a code; the closed list is on [kinds-legal-request-type.md](../kinds-legal-request-type.md) | be:entities/ENTITY_TYPE/legal_request_29.json "type" |
| legal-request.f.pipe | path | `pipe` | choice | no | no | n/a: not an id | which stage ladder the work walks. The create run works it out once, from the type and whose paper it is on, and it is not one of the twenty fields the change-one-field run can set, while the type and the paper both are — so a request whose type is changed afterwards stays on the ladder its first type chose. The closed list is on [kinds-legal-request-pipe.md](../kinds-legal-request-pipe.md) | be:entities/ENTITY_TYPE/legal_request_29.json "pipe" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "String pipe = type == 'Advice' ? 'advice'" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "title \| status \| stage \| assignee \| urgent \| due \| waitingOn \| paper \| proposedIn" |
| legal-request.f.stage | stage | `stage` | number | no | no | n/a: not an id | how far along its own ladder the work has got, as a position counted from zero and not as a named rung; which names those positions stand for depends on the path | be:entities/ENTITY_TYPE/legal_request_29.json "stage" · fe:data/intakeRecords.ts "an index into the pipe's stages" |
| legal-request.f.status | status | `status` | choice | no | no | n/a: not an id | where the ask stands for legal; one of the eight values in section 3, which is twice what the retired record declared | be:entities/ENTITY_TYPE/legal_request_29.json "status" |
| legal-request.f.urgent | urgent | `urgent` | bool | no | no | n/a: not an id | true shows the ask as urgent on the list and in the header | be:entities/ENTITY_TYPE/legal_request_29.json "urgent" |
| legal-request.f.due | due | `due` | date | no | no | n/a: not an id | when legal must be finished, as epoch milliseconds. The create run stamps it as so many working days after the ask arrived, landing at 17:00 in the settings timezone; Legal Intake \| Route Request then rewrites it as the later of the needed-by date and the floor, which is the matched rule's days or, when no rule days apply, the due already stamped on the row; Legal Intake \| Update Field sets it when a person changes it by hand | be:entities/ENTITY_TYPE/legal_request_29.json "due" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "long ruleDue = dueIn > 0 ? dueAfter(received, dueIn, st) : 0L" · be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "due = Math.max(neededBy, floorMs)" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "set('due', d)" |
| legal-request.f.received | received | `received` | date | no | no | n/a: not an id | when the ask itself arrived, which may be earlier than the row was made; the due date is counted from this moment and not from the write | be:entities/ENTITY_TYPE/legal_request_29.json "received" |
| legal-request.f.source | source | `source` | choice | no | no | n/a: not an id | which channel the ask arrived on. The column declares a closed list of ten, and the create run does not check against it: it stores whatever word the caller sent and falls back to manual when none came, so a value outside the ten can be written. The change-one-field run cannot set it at all. The closed list is on [kinds-legal-request-source.md](../kinds-legal-request-source.md). The request page's header says it after the person who asked, as the prototype's does, set off with its own dot like the header's other parts: From <name> · via <the channel's logo and name>, or via the quill and Manual for one made in the app, as the list's Source column says it | be:entities/ENTITY_TYPE/legal_request_29.json "source" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "String source = str(p.source) ?: 'manual'" · proto:src/modules-work.js "...(r.source ? [' via '" · fe:clavia/intake/RequestPage.tsx "isManualSource(r.source) && <ManualMark className=" · pm:request-2026-11-02-request-page-via.md "we also need to show via where" |
| legal-request.f.where | channel or mailbox | `where` | text | no | no | n/a: not an id | the one channel, mailbox or deal inside that source, kept as the words the caller sent | be:entities/ENTITY_TYPE/legal_request_29.json "where" |
| legal-request.f.thread | thread | `thread` | json | no | yes | q.legal-request-undeclared-json-shapes | where to answer the person who asked: the create run copies the caller's whole thread map onto the row without reading it, so the store declares no keys for it. Marked personal because an unread map of channel handles cannot be shown to be free of the address the ask came from, and q.legal-request-undeclared-json-shapes asks what the keys are | be:entities/ENTITY_TYPE/legal_request_29.json "thread" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "req.thread = p.thread" |
| legal-request.f.submitter | submitted by | `submitter` | json | no | yes | legal-request.l.submitter | the person who asked, embedded rather than pointed at: their platform user key, their name, their email address and the part of the business they are in, all written when the row is made. On a channel ask the caller may name somebody else as the submitter | be:entities/ENTITY_TYPE/legal_request_29.json "submitter" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Map submitter = [userId: channelAsk ? str(p.submitterUserId) : userId" |
| legal-request.f.assignee | assigned to | `assignee` | id | no | yes | legal-request.l.assignee | the platform user key of the lawyer it sits with; empty means nobody has it, and the one action that sets it unsets this and the name together when it is given no key | be:entities/ENTITY_TYPE/legal_request_29.json "assignee" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "act('unassigned this', 'assign')" |
| legal-request.f.assignee-name | assignee name | `assigneeName` | text | no | yes | n/a: not an id | the owner's name as the picker showed it, kept beside the key so somebody on the legal team the tenant has no platform user for can still hold a request by name alone | be:entities/ENTITY_TYPE/legal_request_29.json "assigneeName" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "someone on the legal team known by name only" |
| legal-request.f.handling | handling | `handling` | choice | no | no | n/a: not an id | how much Clavia does alone; the three-way split pm:answers.md "routing leaves the status alone and Clavia moves it itself when it starts work" speaks of, as one of ai, ai_then_lawyer and lawyer. The matched routing rule sets it. As with the channel, the column declares the three and the create run does not check against them: it takes the rule's word and falls back to lawyer when there is none. The change-one-field run cannot set it at all | be:entities/ENTITY_TYPE/legal_request_29.json "handling" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "String handling = str(rt.handling) ?: 'lawyer'" |
| legal-request.f.rule-name | routing rule | `ruleName` | text | no | no | n/a: a rule's name and not its key, so no row stands behind it | which routing rule placed the request, kept as the rule's own name; the create run writes it on every request, including the fallback name when no rule fitted | be:entities/ENTITY_TYPE/legal_request_29.json "The Settings › Routing rules rule that placed it" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "req.ruleName = str(rt.rule)" |
| legal-request.f.delegated-to | delegated to | `delegatedTo` | choice | no | no | n/a: not an id | that Clavia has the work and how far: clavia means end to end, clavia_first_pass means a first pass before a lawyer. Giving the request to a person clears the end-to-end value and leaves a first pass alone | be:entities/ENTITY_TYPE/legal_request_29.json "delegatedTo" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "a person has it now: Clavia stops working it alone" |
| legal-request.f.waiting-on | waiting on | `waitingOn` | choice | no | no | n/a: not an id | which side the work is sitting with; one of requester, counterparty and legal, and unlike the channel and the handling this one is checked: the change-one-field run refuses a fourth word outright. Moving the status to waiting sets it to requester on its own, and leaving waiting clears it. The closed list is on [kinds-legal-request-waiting-on.md](../kinds-legal-request-waiting-on.md) | be:entities/ENTITY_TYPE/legal_request_29.json "waitingOn" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "set('waitingOn', 'requester')" |
| legal-request.f.resolved-by | resolved by | `resolvedBy` | text | no | yes | n/a: not an id | unknown: the column is declared with a title and nothing else, no Legal Intake or Legal Document automation writes or reads it, and the frontend adapter does not carry it, so what it is meant to hold could not be read off any file. q.legal-request-resolved-by-meaning asks. Marked personal because a Resolved by column of this shape most likely holds a person, and the cautious mark is the honest one until that is answered | be:entities/ENTITY_TYPE/legal_request_29.json "resolvedBy" |
| legal-request.f.followers | followers | `followers` | list | no | yes | n/a: not an id column this book links through: the strings are platform user keys with no record of this app behind them, and pm:answers.md "a follower and a deal-team member are held as lists on the request itself" settles that the list is a field of the request | who wanted updates about the request, one platform user key per person, replaced whole on every change. Since LB-90 (PR #120) nothing in the app reads or writes it: following is being on the deal team (legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both), and the Following view reads `dealTeam`. The column is still stored, and since LB-337 (PR #291) `Legal Intake \| Update Field` refuses it, as it refuses any field it does not know, so nothing writes it | be:entities/ENTITY_TYPE/legal_request_29.json "followers" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "default: errors << 'field ' + field + ' cannot be changed here'" |
| legal-request.f.deal-team | deal team | `dealTeam` | json | no | yes | legal-request.l.deal-team-member | the people on the deal besides legal, one entry each, carrying their platform user key, their name, the part they play, which side they are on, who added them and when. pm:answers.md "a follower and a deal-team member are held as lists on the request itself" settles that this array is where they live and that no record of their own holds them | be:entities/ENTITY_TYPE/legal_request_29.json "dealTeam" · be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "Map person = [userId: uid" |
| legal-request.f.linked-to | linked requests | `linkedTo` | list | no | no | n/a: not an id column this book links through: nothing ever puts a value in it | other requests this one is tied to. The create run and the draft run both set it to an empty list and nothing writes it again, so it is empty on every request | be:entities/ENTITY_TYPE/legal_request_29.json "linkedTo" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "linkedTo: []" |
| legal-request.f.detail | the ask | `detail` | text | no | yes | n/a: not an id | the words the person who asked wrote, kept as free text; the create run reads the type and the path out of these words when the caller names neither | be:entities/ENTITY_TYPE/legal_request_29.json "detail" |
| legal-request.f.counterparty | counterparty facts | `counterparty` | json | no | no | n/a: keys are name, legalName, kind, registeredIn, number, address and source, none of them an id | the other side of the deal as register facts embedded on the request, not as a key into a counterparty record: its name, its legal name, what kind of body it is, where it is registered, its company number, its registered address, and where each of those was found | be:entities/ENTITY_TYPE/legal_request_29.json "counterparty" |
| legal-request.f.counterparty-name | counterparty | `counterpartyName` | text | no | no | n/a: not an id | the other side's name on its own, kept in step with the name inside the facts above: setting either one writes both | be:entities/ENTITY_TYPE/legal_request_29.json "counterpartyName" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "case 'counterpartyName'" |
| legal-request.f.governing-law | governing law | `governingLaw` | text | no | no | n/a: not an id | which law the document is to be under, as a line of words; the routing rules read it as one of their facts | be:entities/ENTITY_TYPE/legal_request_29.json "governingLaw" |
| legal-request.f.proposed-in | proposed in | `proposedIn` | choice | no | no | n/a: not an id | what the ask arrived as; one of our_template, our_draft, their_paper and their_redline. It is finer than whose paper it is, which the paper field holds | be:entities/ENTITY_TYPE/legal_request_29.json "proposedIn" |
| legal-request.f.deal | deal facts | `deal` | json | no | yes | legal-request.l.deal-owner · legal-request.l.deal-crm | the sales deal as facts embedded on the request, not as a key into a deal record: its name, its yearly value, its currency, its stage, when it is expected to close, the key of whoever owns it and its key in the CRM. Marked personal for the owner key, which identifies a person | be:entities/ENTITY_TYPE/legal_request_29.json "deal" |
| legal-request.f.deal-name | deal | `dealName` | text | no | no | n/a: not an id | the deal's name on its own, kept in step with the name inside the facts above: setting either one writes both | be:entities/ENTITY_TYPE/legal_request_29.json "dealName" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "case 'dealName'" |
| legal-request.f.paper | paper | `paper` | choice | no | no | n/a: not an id | whose template the document is on; one of ours and theirs, and the change-one-field run refuses any third word, as it does for the waiting side. The create run guesses theirs when a file came in and ours when a template was ticked. The closed list is on [kinds-legal-request-paper.md](../kinds-legal-request-paper.md) | be:entities/ENTITY_TYPE/legal_request_29.json "paper" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "paper: given, else their paper when a file came in, ours when a template did" |
| legal-request.f.template-ids | templates | `templateIds` | json | no | no | legal-request.l.templates | the templates the first draft is to come from, by template key, one per entry; the create run counts them towards the document count and asks for a first draft of each | be:entities/ENTITY_TYPE/legal_request_29.json "templateIds" |
| legal-request.f.playbook-id | playbook | `playbookId` | id | no | no | legal-request.l.playbook | which playbook the review is to be read against. Nothing in the Legal Intake or Legal Document set writes it, so it is empty on every request those runs make | be:entities/ENTITY_TYPE/legal_request_29.json "playbookId" |
| legal-request.f.summary | summary | `summary` | json | no | yes | n/a: keys are intro, text, summary and points, none of them an id | Clavia's own summary of the ask: an opening paragraph under any of three key names, and a list of points under a fourth. The screens no longer read it: the request page's AI Summary box comes whole from the Request Summary automation, written for the reader on every open. It names the people the ask is about | be:entities/ENTITY_TYPE/legal_request_29.json "summary" · fe:data/intakeActions.ts "export function useRequestSummary" |
| legal-request.f.first-pass | first pass | `firstPass` | json | no | yes | q.legal-request-undeclared-json-shapes | unknown: declared as First pass with no keys at all, written by no Legal Intake or Legal Document automation and not carried by the frontend adapter, so what a first pass holds on this record could not be read off any file. q.legal-request-undeclared-json-shapes asks. Marked personal because a review summary is free text that can name anybody | be:entities/ENTITY_TYPE/legal_request_29.json "firstPass" |
| legal-request.f.main-document-id | main document | `mainDocumentId` | id | no | no | legal-request.l.main-document | which of the request's documents is the one being worked on; it is one of the twenty fields the change-one-field action can set | be:entities/ENTITY_TYPE/legal_request_29.json "mainDocumentId" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "case 'mainDocumentId'" |
| legal-request.f.portal-token | portal token | `portalToken` | text | no | no | n/a: not an id | a random token minted when the request or its draft is made, as a UUID with the dashes taken out. It is never written again and nothing in the code reads it | be:entities/ENTITY_TYPE/legal_request_29.json "portalToken" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "portalToken: UUID.randomUUID()" |
| legal-request.f.open-comments | open comments | `openComments` | json | no | no | n/a: keys are open and onMe, neither of them an id | how many comments on the request are still open, and how many of those are on the reader. Both start at zero when the row is made | be:entities/ENTITY_TYPE/legal_request_29.json "openComments" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "openComments: [open: 0, onMe: 0]" |
| legal-request.f.signed-count | signed count | `signedCount` | json | no | no | n/a: keys are signed and of, neither of them an id | how many of the request's documents are signed, out of how many need to be. Both start at zero, the signing run keeps them, and marking a request finished is refused while fewer are signed than are needed unless the caller forces it | be:entities/ENTITY_TYPE/legal_request_29.json "signedCount" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "unsigned documents; pass force=true" |
| legal-request.f.envelopes | signature requests | `envelopes` | json | no | yes | n/a: keys are id, state, sent, ended, by, provider, order, reason, levels, docs and signers; the id is the signing provider's own envelope handle and no key is a record of this app | every signature request sent on this ask, one entry each: the provider's envelope handle, where it stands, when it went and when it ended, who sent it, which provider, in turn or in any order, why it stopped, the approval levels, the documents in it and the signers. The signing run reads the list and writes it back whole. It holds the signers' names and addresses. **Which provider, when no rule names one, is DocuSign:** dec.2026-10-30.docusign-is-the-default-signing-service settled the default on 2026-10-30, and settled with it that nothing may be sent for signature until an admin has connected DocuSign. The deployed run does the reverse — it falls back to Clavia's own e-sign and tests no connection — so `provider` is a column whose default the code and this book now disagree about, which is `f.the-send-defaults-to-clavia-e-sign-and-checks-no-connection`. The three services the store allows are unchanged by that decision and are still three words in a free string with no list declared | be:entities/ENTITY_TYPE/legal_request_29.json "envelopes" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "List envs = asList(r.envelopes)" |
| legal-request.f.fields | contract fields | `fields` | json | no | no | n/a: keys are the Settings › Fields names, each holding that field's value, none of them an id | the workspace's own contract fields and their values on this request, keyed by the name Settings shows. A name given an empty value is taken out rather than blanked, and each change writes its own activity line | be:entities/ENTITY_TYPE/legal_request_29.json "fields" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "the Settings › Fields values, by name" |
| legal-request.f.obligations | obligations | `obligations` | json | no | yes | q.legal-request-undeclared-json-shapes | what the signed document commits each side to. The one action that writes it takes the caller's list and stores it whole without reading an entry, and the array's items declare no keys, so what an obligation holds could not be read off any file. q.legal-request-undeclared-json-shapes asks. Marked personal until that is answered, because the code comment beside it says the entries carry a record of who did what | be:entities/ENTITY_TYPE/legal_request_29.json "obligations" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "their own history says who did what" |
| legal-request.f.document-count | documents | `documentCount` | number | no | no | n/a: not an id | how many documents the request has, kept as a number on the request rather than counted; the create run sets it to the files that came in plus the templates that were ticked | be:entities/ENTITY_TYPE/legal_request_29.json "documentCount" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "documentCount: files.size() + templateIds.size()" |
| legal-request.f.last-activity-at | last activity | `lastActivityAt` | date | no | no | n/a: not an id | when anything last happened on the request. Every accepted field change moves it forward, and a refused one leaves it alone | be:entities/ENTITY_TYPE/legal_request_29.json "lastActivityAt" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "if (!errors) set('lastActivityAt', now)" |
| legal-request.f.draft-case-id | draft chat | `draftCaseId` | id | no | no | legal-request.l.draft-case | which chat the draft was built in, so the assistant finds the same draft again on its next call and the chat can be named after it | be:entities/ENTITY_TYPE/legal_request_29.json "draftCaseId" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "draftCaseId: (str(binding.hasVariable('key') ? binding.getVariable('key') : null) ?: caseId)" |
| legal-request.f.needed-by | needed by | `neededBy` | date | no | no | n/a: not an id | the date the person asked for, as against the due date legal works to. The assistant stores it when the ask names one, taking a plain date and resolving it to 17:00 in the settings timezone; a date on a non-working day or a holiday moves back to the working day before it (dec.2026-11-01.a-needed-by-on-a-day-off-moves-back). A zero is no date and is ignored | be:entities/ENTITY_TYPE/legal_request_29.json "neededBy" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "case 'neededBy'" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "set.neededBy = fromPhrase ? onWorkingDay(e) : e" |
| legal-request.f.purpose | purpose | `purpose` | text | no | no | n/a: not an id | what the document is for, in one line. The create run uses it as the ask itself when no words were written, and it is one of the words the type is read from | be:entities/ENTITY_TYPE/legal_request_29.json "purpose" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "case 'purpose'" |
| legal-request.f.nda-kind | kind | `ndaKind` | choice | no | no | n/a: not an id | which way an NDA runs; one of mutual, one_way_ours and one_way_theirs. It decides which NDA template the first draft comes from, and only a mutual one on our paper can be finished without a lawyer. While it is empty, `Legal Document \| Add` sets it from the NDA template it drafts (mutual-nda: mutual; one-way-nda: one_way_ours) and takes "Mutual or one-way" off the request's missing list, pending q.legal-request-a-template-answers-the-nda-kind | be:entities/ENTITY_TYPE/legal_request_29.json "ndaKind" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "case 'ndaKind'" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json "Map KIND_TEMPLATE" |
| legal-request.f.contact | their contact | `contact` | json | no | yes | legal-request.l.contact-crm | who signs or answers for the other side: their name, their role, their email address and their key in the CRM, embedded on the request. On screen it stays "Contact" on the request card and "Their contact" on the Details tab, not "Signatory": for an Advice or review request the person may answer rather than sign (q.legal-request-the-counterpartys-person-stays-contact, LB-471) | be:entities/ENTITY_TYPE/legal_request_29.json "contact" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "case 'contact'" · pm:answers.md "the person may answer rather than sign" · fe:clavia/intake/RequestPage.tsx "'Their contact'," |
| legal-request.f.sources | where each fact came from | `sources` | json | no | no | n/a: keys are the request's own field names, each holding where that fact came from and when, none of them an id | which of the request's facts came from the person, from the form, from the register or from Clavia reading the words, and when each was learned. Only the assistant's draft run writes it | be:entities/ENTITY_TYPE/legal_request_29.json "sources" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "set.sources = sources" |
| legal-request.f.missing | still missing | `missing` | list | no | no | n/a: not an id | what the draft still wants before it can go to legal, by the workspace's own labels for its type, kept word for word. Submitting it stores the list again, measured over the draft and what the plan built, so only labels that do not block can be left on it | be:entities/ENTITY_TYPE/legal_request_29.json "missing" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "set.missing = needs(st, d + set).missing" |
| legal-request.f.ready | ready to submit | `ready` | bool | no | no | n/a: not an id | true when nothing blocking is still missing from the draft. A new draft starts false, each round of the assistant's run works it out again, and submitting sets it true | be:entities/ENTITY_TYPE/legal_request_29.json "ready" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "set.ready = blockingNow.isEmpty()" |
| legal-request.f.submitted-at | submitted at | `submittedAt` | date | no | no | n/a: not an id | when the draft was sent to legal, which is a different moment from when the ask arrived. Only the submission writes it, so a draft has none | be:entities/ENTITY_TYPE/legal_request_29.json "submittedAt" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "set.submittedAt = nowMs()" |
| legal-request.f.removed | deleted | `removed` | bool | no | no | n/a: not an id | true means the list stops showing the request while the row stays whole, and setting it back to false is the toast's Undo. **What Delete means was settled the other way:** dec.2026-10-28.delete-is-a-hard-delete has a delete take the request, its thread, its documents and their versions away for good, and pm:answers.md "the soft-delete flag is not what Delete means" keeps that decision standing and calls this column a gap for the developers to close rather than a change to it. So the column is here, the code writes it, and no rule in this book treats it as the delete | be:entities/ENTITY_TYPE/legal_request_29.json "removed" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "a soft delete the list stops showing" |
| legal-request.f.contract-id | contract | `contractId` | id | no | no | legal-request.l.contract | the legal work item this request opened, by its key. The column declares a foreign key into the contracts table and declares it unenforced in the same breath | be:entities/ENTITY_TYPE/legal_request_29.json "the legal work item this request opened" · be:entities/ENTITY_TYPE/legal_request_29.json "foreignKeyConstraintEnforced" |
| legal-request.f.triaged | triaged | `triaged` | bool | no | no | n/a: not an id | true once the routing rules have been run over the request, whether or not one of them fitted. The create run decides the routing inline and writes no such mark, and no automation in the Legal Intake or Legal Document set writes this column at all, so it is false on every request they make | be:entities/ENTITY_TYPE/legal_request_29.json "triaged" |
| legal-request.f.due-source | due source | `dueSource` | text | no | no | n/a: not an id | what set the due date. It is a plain searchable string, not a pick list, and its four values live in the column's own description rather than in a declared list; pm:answers.md "leave it a plain string and let each writer choose its own word" settled that it stays free text. The create run writes none. Legal Intake \| Route Request writes `requester`, `rule` or `default`, and leaves it as it was (often empty) when nobody asked a date and no rule days apply; Legal Intake \| Update Field writes `manual` when a person sets the due date by hand | be:entities/ENTITY_TYPE/legal_request_29.json "rule \| type_default \| manual \| agent: what set due" · be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "dueSource = existingSource" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "set('dueSource', 'manual')" |
| legal-request.f.overdue-notified-at | overdue notified at | `overdueNotifiedAt` | date | no | no | n/a: not an id | when the overdue reminder was sent. Nothing in the Legal Intake or Legal Document set sends one or writes this column | be:entities/ENTITY_TYPE/legal_request_29.json "when the overdue reminder was sent" |
| legal-request.f.editor-folder | editor folder | `editorFolder` | json | no | no | n/a: keys are provider, siteId, folderId and createdAt, none an id this book's store enforces — siteId and folderId name a place in SharePoint or Google, not a row in this book | not built yet (`ours: no-code-yet`). Which outside provider holds this request's documents for editing — `sharepoint` or `google` — the site or drive id, the folder id inside it, and when the folder was made. One per request, created the first time any document on it is opened in an editor, and reused by every document after that; nothing writes or reads this column today, because no column exists | pm:request-2026-10-31-sharepoint.md "the documents in SharePoint per request" |
| legal-request.f.no-deal | no deal | `noDeal` | bool | no | no | n/a: not an id | true when the person said there is no deal behind the ask. `Legal Intake \| Update Draft` sets it during a Submit with AI chat, and the request card then leaves out the deal rows. Declared on the record since version 4, under dec.2026-11-05.a-draft-declares-no-deal-and-draft-files; before that the write got through only because the save turned the shape check off, and a later checked edit of the draft was refused | be:entities/ENTITY_TYPE/legal_request_29.json "No deal" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "case 'noDeal': set.noDeal =" · fe:clavia/intake/RequestArtifact.tsx "d.type !== 'Advice' && !d.noDeal" |
| legal-request.f.draft-files | draft files | `draftFiles` | json | no | no | n/a: keys are name, source, sourceType, fileType and mimeType, none an id this book's store enforces | the files noted during a Submit with AI chat, each with a name, where it came from, and its type. `Legal Intake \| Update Draft` adds to the list, made unique by where each file came from, and Create Request reads it when the draft is submitted. Declared on the record since version 4 as a list of objects with those five keys, more keys allowed, under dec.2026-11-05.a-draft-declares-no-deal-and-draft-files | be:entities/ENTITY_TYPE/legal_request_29.json "Draft files" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "if (add) set.draftFiles = (kept + add.collect" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "files: asList(d.draftFiles)" |
| legal-request.f.held-files | held files | `heldFiles` | json | no | no | n/a: keys are name, source, sourceType, fileType and turn (and a time `at`), none an id this book's store enforces | files sent during a Submit with AI chat that wait until the person says whether each is a new version of a file already on the draft or another document. `Legal Intake \| Update Draft` keeps them back here and the draft card lists them as received, not added yet. Declared on the record since version 5 as a list of objects with those five string keys, more keys allowed, under dec.2026-11-05.a-draft-declares-held-files | be:entities/ENTITY_TYPE/legal_request_29.json "Held files" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "heldNow << [name: str(nf.name), source: s, sourceType: str(nf.sourceType), fileType: str(nf.fileType), turn: turnId, at: now" |

## 3. States
The `status` field holds the state. The store declares eight values, where the retired record declared four, and three of the eight are new words rather than renamed ones. legal-activity.legal-intake-update-field moves a request between them; the cells below name the automations in words. `stage` is not a state field here — it is a position in a ladder, which [legal-request.f.stage](#2-fields) covers.

**The run's own label map holds seven of the eight:** `draft` is absent from it, so asking that run for `draft` is refused with its own words about an unknown status, and only the draft-building run ever writes that value (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Map STATUS_LABEL = [new: 'New'"`).

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-request.s.draft | Draft, not sent to legal yet | the assistant is still filling the request in a chat; the old record had no such value | `status = draft` | `Legal Intake \| Update Draft`, which makes the chat's draft request | `Legal Intake \| Create Request`, which sends a draft to legal | no | be:entities/ENTITY_TYPE/legal_request_29.json "draft" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "status: 'draft'" |
| legal-request.s.new | New | sent to legal, and nobody has started on it | `status = new` | `Legal Intake \| Create Request` | `Legal Intake \| Update Field` | no | be:entities/ENTITY_TYPE/legal_request_29.json "new" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "stage: 0, status: 'new'" |
| legal-request.s.drafting | Drafting | a document is being written | `status = drafting` | `Legal Intake \| Update Field` | `Legal Intake \| Update Field` | no | be:entities/ENTITY_TYPE/legal_request_29.json "drafting" |
| legal-request.s.negotiation | Negotiation | the two sides are trading changes | `status = negotiation` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | no | be:entities/ENTITY_TYPE/legal_request_29.json "negotiation" |
| legal-request.s.waiting | Waiting | legal is held up on somebody; who is in `waitingOn` | `status = waiting` | `Legal Intake \| Update Field` | `Legal Intake \| Update Field` | no | be:entities/ENTITY_TYPE/legal_request_29.json "waiting" |
| legal-request.s.signature | Out for signature | the documents are out to be signed | `status = signature` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | no | be:entities/ENTITY_TYPE/legal_request_29.json "signature" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "outN == n ? 'signature'" |
| legal-request.s.done | Signed | legal has finished with it. The store calls it Signed; the label the request page shows depends on the path: Answered for advice, Sent for a notice, Signed otherwise | `status = done` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | n/a: Done is the end under legal-activity.legal-intake-update-field.r.done-is-the-end; `Legal Intake \| Update Field` refuses every move off it | yes, and ruled so: pm:answers.md "Done is the end" | be:entities/ENTITY_TYPE/legal_request_29.json "done" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "String doneLabel = str(pr.pipe) == 'advice' ? 'Answered'" |
| legal-request.s.cancelled | Cancelled | the ask was dropped without being finished. The retired record had no such value, and q.obj-lb-request-cancelled-stored was answered against it; this store has it | `status = cancelled` | `Legal Intake \| Update Field` | n/a: what may follow Cancelled is not settled; legal-activity.legal-intake-update-field.r.cancelled-from-open-only settles only what may lead to it, which the PM set as pm:answers.md "allow it from New, In progress and Waiting but not from Done" | yes | be:entities/ENTITY_TYPE/legal_request_29.json "cancelled" |

## 4. Part-way states
While a legal request waits, `waitingOn` says on whom, and the person named is part way through: the work sits with them. The retired record offered two sides to choose from; this one offers three. Moving the status into Waiting sets the side to the requester on its own, whichever side was named before (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "if (k == 'waiting') { if (curStatus != 'waiting') set('waitingOn', 'requester') }"`).

| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| legal-request.s.waiting-on-requester | Waiting on the person who asked | `waitingOn = requester` | `Legal Intake \| Update Field`, when it is told waitingOn requester | `Legal Intake \| Update Field`, when waitingOn is changed or cleared | be:entities/ENTITY_TYPE/legal_request_29.json "requester" |
| legal-request.s.waiting-on-counterparty | Waiting on the other side | `waitingOn = counterparty` | `Legal Intake \| Update Field`, when it is told waitingOn counterparty | `Legal Intake \| Update Field`, when waitingOn is changed or cleared | be:entities/ENTITY_TYPE/legal_request_29.json "counterparty" |
| legal-request.s.waiting-on-legal | Waiting on legal | `waitingOn = legal` | `Legal Intake \| Update Field`, when it is told waitingOn legal | `Legal Intake \| Update Field`, when waitingOn is changed or cleared | be:entities/ENTITY_TYPE/legal_request_29.json "legal" |

## 5. Part-way things that reach it
None: no link carries a wait from another thing into a request. The three waits above are the request's own, and the one action that writes them names them in its own part-way table.

## 6. Links it stores
Every link here is unenforced: the store declares `foreignKeyConstraintEnforced: false` on the two it declares at all, and the rest are plain strings.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-request.l.submitter | unknown | `submitter.userId` | one | nothing | id only | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "userId" |
| legal-request.l.deal-team-member | unknown | `dealTeam[].userId` | many | nothing | id only | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "userId" |
| legal-request.l.deal-owner | unknown | `deal.ownerUserId` | one | nothing | id only | unknown q.legal-request-deal-owner-target | unknown q.legal-request-deal-owner-target | unknown q.legal-request-deal-owner-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "ownerUserId" |
| legal-request.l.deal-crm | unknown | `deal.crmId` | one | nothing | id only | unknown q.legal-request-crm-id-target | unknown q.legal-request-crm-id-target | unknown q.legal-request-crm-id-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "crmId" |
| legal-request.l.contact-crm | unknown | `contact.crmId` | one | nothing | id only | unknown q.legal-request-crm-id-target | unknown q.legal-request-crm-id-target | unknown q.legal-request-crm-id-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "crmId" |
| legal-request.l.templates | legal-template | `templateIds[]` | many | nothing | id only | keep legal-template.delete.r.a-deleted-template-is-offered-nowhere | keep legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | n/a: templates are never merged | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "templateIds" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "Legal Intake \| List Templates" · pm:request-2026-11-26-templates.md "Archived and deleted templates are no longer offered; a form where one was picked says it is no longer available (Intake's rule)." |
| legal-request.l.assignee | n/a: a platform user of the tenant (`USER`), which is not a record of this app and has no page | `assignee` | one | nothing | id only | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "USER" · be:entities/ENTITY_TYPE/legal_request_29.json "foreignKeyConstraintEnforced" |
| legal-request.l.followers | n/a: a platform user of the tenant (`USER`), which is not a record of this app and has no page | `followers[]` | many | nothing | id only | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "followers" · fe:data/intakeRecords.ts "which nothing on screen writes any more." |
| legal-request.l.main-document | legal-document | `mainDocumentId` | one | nothing | id only | clear legal-document.delete.r.a-delete-takes-the-threads-and-the-row | n/a: documents have no archive | n/a: documents are never merged | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "mainDocumentId" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "case 'mainDocumentId': set('mainDocumentId', str(value))" |
| legal-request.l.playbook | obj-lb-playbook | `playbookId` | one | nothing | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | n/a: playbooks are never merged by Intake | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "playbookId" |
| legal-request.l.contract | n/a: a contract, stored in `OBJ_lb_contract`, whose thing page belongs to part-7-contracts and is not written | `contractId`, written by `LB \| contract.open_from_request` with the new contract's key, which refuses a request whose `contractId` is already set | one | nothing | id only | n/a: no action in the inventory deletes a contract | n/a: contracts have no archive in the store | n/a: contracts are never merged | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "ENTITY_ID:OBJ_lb_contract" · be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json "properties.contractId" |
| legal-request.l.draft-case | n/a: a chat case, stored in `service_hub_case`, which this app does not define; see the Not written table on part-0-front/features.md | `draftCaseId` | one | nothing | id only | n/a: no action in this app deletes a chat case | n/a: chat cases have no archive in this app | n/a: chat cases are never merged in this app | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_29.json "draftCaseId" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "n_req.outputs.properties.draftCaseId" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "service_hub_case" |

**A template that is archived or deleted.** Templates never writes a request: a request keeps the template key it
named, whether the template is later Archived or deleted. The template is then offered nowhere, a form or a
draft's card where it was picked and not yet submitted says it is no longer available
(legal-request.r.a-picked-template-that-is-gone), and a document already drafted from it is not changed. A
restored template comes back as a Draft and is offered again only once it is published.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Answer an edit of the Teams post or Slack message that raised a request with a private note, and change nothing](../../answers/legal-request-answer-an-edited-post.md), [Answer a general ask in the thread, and ask whether it did](../../answers/legal-request-answer-channel-ask.md), [Answer an ask for an update in the joined thread with who has the request and its status](../../answers/legal-request-answer-update-ask.md), [Ask for the details when a mail to legal does not say what is needed](../../answers/legal-request-ask-for-mail-details.md), [Ask in the thread for what a contract request is missing, before the confirm](../../answers/legal-request-ask-for-missing-details.md), [Delete a request for good](../../answers/legal-request-delete.md), [Join a second ask from the same person about the same thing to the first request](../../answers/legal-request-join-channel-ask.md), [Make and fill the assistant's draft request in a chat](../../answers/legal-request-legal-intake-update-draft.md), [Lift a wrongly joined ask out into a request of its own](../../answers/legal-request-lift-out-joined-ask.md), [Hear each new message on Gmail](../../answers/legal-request-listen-to-gmail.md), [Hear each new message on Outlook](../../answers/legal-request-listen-to-outlook.md), [Hear each new message on Slack](../../answers/legal-request-listen-to-slack.md), [Hear each new message on Teams](../../answers/legal-request-listen-to-teams.md), [Match the sender of a channel ask to an app user](../../answers/legal-request-match-channel-sender.md), [Notice a message in Slack, Teams or a mailbox that may be an ask for legal](../../answers/legal-request-notice-channel-ask.md), [Offer two ways in when somebody asks Clavia to create a request without saying what it is for](../../answers/legal-request-offer-two-ways-to-ask.md), [Open the Slack request form, from Slack's create shortcut or from Clavia's option](../../answers/legal-request-open-slack-form.md), [Open the request form inside Teams, from Clavia's option](../../answers/legal-request-open-teams-form.md), [Post the one standard "request created" message, in the thread or in the form's direct message](../../answers/legal-request-post-request-created-message.md), [Raise a request from a channel ask, and reply in the thread with its number and link](../../answers/legal-request-raise-from-channel.md), [Raise a request from a mail to legal's shared address once the sender confirms](../../answers/legal-request-raise-from-mail.md), [Read a channel ask, say what it is, and wait for the person to let it stand](../../answers/legal-request-read-channel-ask.md), [Reply to a mail ask first, by its kind, and raise it once the sender confirms](../../answers/legal-request-reply-to-mail-ask.md), [Send a Teams Reply in a 1:1 chat with Clavia to the request of the message it replies to](../../answers/legal-request-route-teams-chat-reply.md), [Keep the channel thread on the request, so replies reach the asker](../../answers/legal-request-save-channel-thread.md), [Send each person a daily digest of the work assigned to them, every working day at their time, in Slack and Teams](../../answers/legal-request-send-daily-digest.md), [Show Clavia's three prompt starters when a person opens a 1:1 chat with Clavia in Teams](../../answers/legal-request-show-teams-prompt-starters.md), [Start the channel agent, with its tools and its instructions](../../answers/legal-request-start-channel-agent.md), [Submit the Slack or Teams request form and raise the request from it](../../answers/legal-request-submit-slack-form.md), [Turn a mail away with one reply when it is not a legal matter](../../answers/legal-request-turn-away-mail.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-activity.l.request | [legal-activity](../legal-activity/00-about.md) | id only | cascade legal-activity.r.a-request-delete-takes-the-whole-thread | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no automation on disk merges one |
| legal-comment.l.request | [legal-comment](../legal-comment/00-about.md) | id only | cascade legal-comment.r.a-delete-takes-the-comments-with-it | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no automation on disk merges one |
| legal-document.l.request | [legal-document](../legal-document/00-about.md) | id only | cascade legal-document.r.a-request-delete-takes-every-document-and-version | n/a: a request has no archive and no archived state | n/a: requests are never merged |
| legal-email.l.request | [legal-email](../legal-email/00-about.md) | id only | keep legal-email.r.an-email-survives-its-request | n/a: a request has no archived state | n/a: requests are never merged |
| legal-repository-document.l.request | [legal-repository-document](../../part-6-vault/legal-repository-document/00-about.md) | id only | cascade legal-request.delete.r.also-deletes-the-repository-copy | n/a: a request has no archive this link sees; a request delete takes the document with it (dec.2026-11-14.a-request-delete-also-deletes-its-repository-copy) | n/a: requests are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-repository-document). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-document.delete (Delete a document) | legal-request.l.main-document | clear | A delete takes the comment threads and the row with every version, for good | legal-document.delete.r.a-delete-takes-the-threads-and-the-row | [open](../../answers/legal-document-delete.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | legal-request.l.playbook | keep | Archiving changes only the status; clauses and versions stay | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | legal-request.l.playbook | keep | A link to a thing that is gone shows a plain deleted state | conv.deleted-link.r.a-deleted-link-reads-as-deleted | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| legal-template.archive (Archive a template, with Undo) | legal-request.l.templates | keep | An archived template is read only and offered nowhere | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-request.l.templates | keep | A deleted template is offered nowhere | legal-template.delete.r.a-deleted-template-is-offered-nowhere | [open](../../answers/legal-template-delete.md) |
| legal-activity.legal-intake-add-note (Say something on a request: a reply the person who asked will read, or a note that stays inside legal) | legal-activity.l.request | keep | the request keeps every line already on it and gains one more; one field of it is written, its last-active moment, and nothing else about it is touched | legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active | [open](../../answers/legal-activity-legal-intake-add-note.md) |
| legal-activity.legal-intake-change-deal-team (Add a person to a request's deal team, or take them off) | legal-activity.l.request | keep | the request keeps its thread and gains one line | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | [open](../../answers/legal-activity-legal-intake-change-deal-team.md) |
| legal-activity.legal-intake-change-deal-team (Add a person to a request's deal team, or take them off) | legal-request.l.assignee | clear | taking the assignee off the deal team clears the request's assignee, its stored key and its stored name (dec.2026-11-30.removing-the-assignee-clears-the-stored-name) | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | [open](../../answers/legal-activity-legal-intake-change-deal-team.md) |
| legal-activity.legal-intake-change-deal-team (Add a person to a request's deal team, or take them off) | legal-request.l.deal-team-member | keep | the user is not changed; only the request's entry for them is added or taken away | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | [open](../../answers/legal-activity-legal-intake-change-deal-team.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-activity.l.request | keep | each line this run writes is given the id of the request it has just changed, and the request row is not read or written again to attach it | n/a: the request row is not touched by the pointer; the columns it does get are in writes_fields | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.l.assignee | keep | nothing of the person is written: the run stores the handle it was handed and the display name it was handed beside it; before it does, it reads that user's app roles (their own and their teams') and refuses one who holds no Legal access role named in the settings row's `legalAccess`, writing nothing (obj-lb-request.assign.r.only-the-legal-side-may-be-picked, dec.2026-11-19.side-and-level-roles-given-by-six-teams); where it is given a name and no handle it stores the name alone, untested, and a cleared owner is not tested either | n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.l.main-document | keep | the document row is neither read nor written: the run stores whatever handle it is given, so a request can be pointed at a document that does not exist | n/a: the document row itself is not touched, and this book has no document action page yet: the seven are owed under dec.2026-10-30.intake-documents-back-in | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.take-channel-reply (Bring the asker's answer in a joined thread back into the request) | legal-activity.l.request | keep | the new line points at the joined request; the request gains only a newer last activity time | legal-activity.take-channel-reply.r.the-askers-answer-comes-in | [open](../../answers/legal-activity-take-channel-reply.md) |
| legal-activity.take-channel-reply (Bring the asker's answer in a joined thread back into the request) | legal-document.l.request | keep | a file the requester says to add becomes a document, or the next version of one when the person who posted it says so, pointing at the joined request; a no to the version question makes it a document of its own, and a file not added stays on the line only; no other document is touched (dec.2026-11-21.clavia-asks-before-adding-a-thread-file, dec.2026-11-21.a-thread-file-not-added-stays-on-the-line) | legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request | [open](../../answers/legal-activity-take-channel-reply.md) |
| legal-comment.sync-comment (Sync a comment with Word or Google Docs) | legal-comment.l.request | keep | the request is unaffected | legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | [open](../../answers/legal-comment-sync-comment.md) |
| legal-document.add (Add a document to a request, or a new version to a document, and only a Word .docx) | legal-activity.l.request | keep | the request keeps its thread and gains one Version line; a refused file writes no line | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | [open](../../answers/legal-document-add.md) |
| legal-document.add (Add a document to a request, or a new version to a document, and only a Word .docx) | legal-document.l.request | keep | the request is not changed; it gains a document or one of its documents gains a version, and a refused file changes nothing | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | [open](../../answers/legal-document-add.md) |
| legal-document.delete (Delete a document) | legal-request.l.main-document | clear | when the request's `mainDocumentId` named the deleted document it is cleared, so the request never points at a document that has gone | legal-document.delete.r.a-delete-takes-the-threads-and-the-row | [open](../../answers/legal-document-delete.md) |
| legal-document.download (Download a version as a Word file with the comments the person may read) | legal-document.l.request | keep | the request is read for who handles it and is not changed | legal-document.download.r.a-word-copy-made-for-the-person-who-pressed | [open](../../answers/legal-document-download.md) |
| legal-document.edit-in-place (Type into a request's document on the request page) | legal-activity.l.request | keep | the request keeps its thread and gains at most one "edited <title> in place" line per person per document per 10 minutes | legal-document.edit-in-place.r.each-save-records-its-editor | [open](../../answers/legal-document-edit-in-place.md) |
| legal-document.open-in-editor (Open a document in Word or Google Docs) | legal-document.l.request | keep | the request gains an editor folder if it did not have one; the document itself is unchanged apart from its new editor-file | legal-document.open-in-editor.r.a-requests-folder-is-made-once | [open](../../answers/legal-document-open-in-editor.md) |
| legal-document.reclaim-as-version (Close an idle editor session) | legal-document.l.request | keep | the request is unaffected: the close stamps a time on the one document's editor-file and writes nothing else | legal-document.reclaim-as-version.r.a-session-close-makes-no-version | [open](../../answers/legal-document-reclaim-as-version.md) |
| legal-document.reconnect-editor (Catch Word up after the workspace's SharePoint sign-in is renewed) | legal-document.l.request | keep | the request is unaffected; only its documents' paused Word sessions, and whatever queued on them, are caught up | legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued | [open](../../answers/legal-document-reconnect-editor.md) |
| legal-document.save-version (Save a document's live doc as its next version) | legal-activity.l.request | keep | the request keeps its thread and gains one Version line; a refused save writes no line | legal-document.save-version.r.save-as-version-freezes-the-live-doc | [open](../../answers/legal-document-save-version.md) |
| legal-document.save-version (Save a document's live doc as its next version) | legal-document.l.request | keep | the request is not changed; one of its documents gains a version | legal-document.save-version.r.save-as-version-freezes-the-live-doc | [open](../../answers/legal-document-save-version.md) |
| legal-email.create (Draft and hand a document email to Outlook) | legal-email.l.request | keep | the request's own row is never written by this action; only its thread gains an activity line | legal-email.create.r.writes-the-draft-created-line | [open](../../answers/legal-email-create.md) |
| legal-email.log-reply (Log a counterparty's reply on the request's thread) | legal-email.l.request | keep | the request's own row is never written; only its thread gains the reply line | legal-email.log-reply.r.matches-by-conversation-id | [open](../../answers/legal-email-log-reply.md) |
| legal-email.mark-sent (Mark an email sent once Outlook's own Sent Items shows it went) | legal-email.l.request | keep | the request's own row is never written; only its thread gains the "Emailed" line | legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | [open](../../answers/legal-email-mark-sent.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-activity.l.request | keep | the two lines this run opens the thread with are given the id of the request it has just written, and the request row is not read or changed again to attach them | n/a: the request row is not touched by the pointer; what the request itself gets is in writes_fields | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-request.l.submitter | keep | the platform's own user record is never written: the run takes the signed-in person's handle from the run context and copies it onto the request it makes, and reads no row to do it | n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-request.l.templates | keep | a template row is read for its key and whether it is offered, its live flag today and its Published status once Templates is built (legal-template.c.is-offered), and is never written; ticking it on a request changes nothing about the template itself, and the first draft made from it, from its last published version, is a document of its own; the request keeps the template's key in its templates, also when the template came as a paper on the gated path (legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from) | n/a: the template row itself is not touched | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-template-version.publish (Publish a template, putting its latest version in use) | legal-request.l.templates | old-for-started | a request whose document was already drafted from the earlier version keeps that document; a draft made after the publish comes from version N | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | [open](../../answers/legal-template-version-publish.md) |
| legal-template.archive (Archive a template, with Undo) | legal-request.l.templates | keep | a request keeps the template it named; the template is no longer offered, and a form where it was picked says it is no longer available, by Intake's rule | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | [open](../../answers/legal-template-archive.md) |
| legal-template.delete (Delete a template, after a dialog, with Undo) | legal-request.l.templates | keep | a request keeps what it named; the template is offered nowhere, and a form where it was picked says it is no longer available, by Intake's rule | legal-template.delete.r.a-deleted-template-is-offered-nowhere | [open](../../answers/legal-template-delete.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | legal-request.l.playbook | keep | a request keeps the playbook id it holds; no request run writes one today | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | legal-request.l.playbook | keep | a request keeps the playbook id it holds, and a screen that shows it shows the plain deleted state. No request run writes this id today, so every request holds none | conv.deleted-link.r.a-deleted-link-reads-as-deleted | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting from another status, and taken out of it when the status leaves Waiting, with a second line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-repository-document.delete (Delete a document, with Undo while the message shows) | legal-repository-document.s.past-retention | cascade | a document waiting for the retention erase that a Legal user deletes first is gone at once, with its custom fields, import, file and, for a Clavia document, its certificate (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate); the erase finds nothing of it | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | [open](../../answers/legal-repository-document-delete.md) |
| legal-repository-document.erase-after-retention (Erase a document when its 7 years of keeping end) | legal-repository-document.s.past-retention | cascade | a document waiting for the erase is erased at the next run, with its custom fields, import, file and, for a Clavia document, its certificate (dec.2026-11-19.legal-repository-document-delete-erases-the-certificate), unless it is back in force by then | legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | [open](../../answers/legal-repository-document-erase-after-retention.md) |
| legal-repository-document.set-end-date (Change a document's End date) | legal-repository-document.s.past-retention | clear | a document waiting for the retention erase that gets a later End date, back in force, or whose End date is cleared, stops waiting: the next run reads the condition again and keeps it | legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased | [open](../../answers/legal-repository-document-set-end-date.md) |
| legal-repository-document.set-renewal (Change a document's Renewal) | legal-repository-document.s.past-retention | clear | a document waiting for the retention erase that is set to Auto, back in force, stops waiting: the next run reads the condition again and keeps it | legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased | [open](../../answers/legal-repository-document-set-renewal.md) |
| legal-repository-document.set-terminated (Set a document's Status by hand, to Active, Expired or Terminated) | legal-repository-document.s.past-retention | clear | a document waiting for the retention erase whose termination is undone so it reads Active stops waiting: the next run reads the condition again and keeps it; one terminated now keeps its clock and still waits (legal-repository-document.r.the-seven-years-start-at-the-documents-end); one set to Expired by hand keeps waiting, since a hand-set Expired moves no clock (legal-repository-document.r.a-hand-set-expired-starts-no-clock, under dec.2026-11-17.a-hand-set-status-wins) | legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased | [open](../../answers/legal-repository-document-set-terminated.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| Channel (outside) (`actor.channel`) | legal-request.answer-an-edited-post | [open](../../answers/legal-request-answer-an-edited-post.md) |
| the action Hear each new message on Teams (`legal-request.listen-to-teams`) | legal-request.answer-an-edited-post | [open](../../answers/legal-request-answer-an-edited-post.md) |
| the action Hear each new message on Slack (`legal-request.listen-to-slack`) | legal-request.answer-an-edited-post | [open](../../answers/legal-request-answer-an-edited-post.md) |
| the action Read a channel ask, say what it is, and wait for the person to let it stand (`legal-request.read-channel-ask`) | legal-request.answer-channel-ask | [open](../../answers/legal-request-answer-channel-ask.md) |
| the Who has it and its status kind on The mail templates Clavia sends from legal's shared address (`kind.intake-mail-template.update-answer`) | legal-request.answer-update-ask | [open](../../answers/legal-request-answer-update-ask.md) |
| the action Notice a message in Slack, Teams or a mailbox that may be an ask for legal (`legal-request.notice-channel-ask`) | legal-request.answer-update-ask | [open](../../answers/legal-request-answer-update-ask.md) |
| the action Send a Teams Reply in a 1:1 chat with Clavia to the request of the message it replies to (`legal-request.route-teams-chat-reply`) | legal-request.answer-update-ask | [open](../../answers/legal-request-answer-update-ask.md) |
| the Ask for the details kind on The mail templates Clavia sends from legal's shared address (`kind.intake-mail-template.ask-for-details`) | legal-request.ask-for-mail-details | [open](../../answers/legal-request-ask-for-mail-details.md) |
| Channel (outside) (`actor.channel`) | legal-request.ask-for-mail-details | [open](../../answers/legal-request-ask-for-mail-details.md) |
| the action Reply to a mail ask first, by its kind, and raise it once the sender confirms (`legal-request.reply-to-mail-ask`) | legal-request.ask-for-mail-details | [open](../../answers/legal-request-ask-for-mail-details.md) |
| Channel (outside) (`actor.channel`) | legal-request.ask-for-missing-details | [open](../../answers/legal-request-ask-for-missing-details.md) |
| the action Read a channel ask, say what it is, and wait for the person to let it stand (`legal-request.read-channel-ask`) | legal-request.ask-for-missing-details | [open](../../answers/legal-request-ask-for-missing-details.md) |
| the action Raise a request from a channel ask, and reply in the thread with its number and link (`legal-request.raise-from-channel`) | legal-request.join-channel-ask | [open](../../answers/legal-request-join-channel-ask.md) |
| Clavia (agent) (`actor.clavia`) | legal-request.legal-intake-update-draft | [open](../../answers/legal-request-legal-intake-update-draft.md) |
| Channel (outside) (`actor.channel`) | legal-request.listen-to-gmail | [open](../../answers/legal-request-listen-to-gmail.md) |
| Channel (outside) (`actor.channel`) | legal-request.listen-to-outlook | [open](../../answers/legal-request-listen-to-outlook.md) |
| Channel (outside) (`actor.channel`) | legal-request.listen-to-slack | [open](../../answers/legal-request-listen-to-slack.md) |
| Channel (outside) (`actor.channel`) | legal-request.listen-to-teams | [open](../../answers/legal-request-listen-to-teams.md) |
| the action Read a channel ask, say what it is, and wait for the person to let it stand (`legal-request.read-channel-ask`) | legal-request.match-channel-sender | [open](../../answers/legal-request-match-channel-sender.md) |
| the action Hear each new message on Slack (`legal-request.listen-to-slack`) | legal-request.notice-channel-ask | [open](../../answers/legal-request-notice-channel-ask.md) |
| the action Hear each new message on Teams (`legal-request.listen-to-teams`) | legal-request.notice-channel-ask | [open](../../answers/legal-request-notice-channel-ask.md) |
| the action Hear each new message on Outlook (`legal-request.listen-to-outlook`) | legal-request.notice-channel-ask | [open](../../answers/legal-request-notice-channel-ask.md) |
| the action Hear each new message on Gmail (`legal-request.listen-to-gmail`) | legal-request.notice-channel-ask | [open](../../answers/legal-request-notice-channel-ask.md) |
| the action Read a channel ask, say what it is, and wait for the person to let it stand (`legal-request.read-channel-ask`) | legal-request.offer-two-ways-to-ask | [open](../../answers/legal-request-offer-two-ways-to-ask.md) |
| Channel (outside) (`actor.channel`) | legal-request.open-slack-form | [open](../../answers/legal-request-open-slack-form.md) |
| the action Offer two ways in when somebody asks Clavia to create a request without saying what it is for (`legal-request.offer-two-ways-to-ask`) | legal-request.open-slack-form | [open](../../answers/legal-request-open-slack-form.md) |
| Channel (outside) (`actor.channel`) | legal-request.open-teams-form | [open](../../answers/legal-request-open-teams-form.md) |
| the action Offer two ways in when somebody asks Clavia to create a request without saying what it is for (`legal-request.offer-two-ways-to-ask`) | legal-request.open-teams-form | [open](../../answers/legal-request-open-teams-form.md) |
| the Request created kind on The mail templates Clavia sends from legal's shared address (`kind.intake-mail-template.request-created`) | legal-request.post-request-created-message | [open](../../answers/legal-request-post-request-created-message.md) |
| the action Raise a request from a channel ask, and reply in the thread with its number and link (`legal-request.raise-from-channel`) | legal-request.post-request-created-message | [open](../../answers/legal-request-post-request-created-message.md) |
| the action Submit the Slack or Teams request form and raise the request from it (`legal-request.submit-slack-form`) | legal-request.post-request-created-message | [open](../../answers/legal-request-post-request-created-message.md) |
| the action Raise a request from a mail to legal's shared address once the sender confirms (`legal-request.raise-from-mail`) | legal-request.post-request-created-message | [open](../../answers/legal-request-post-request-created-message.md) |
| Channel (outside) (`actor.channel`) | legal-request.raise-from-channel | [open](../../answers/legal-request-raise-from-channel.md) |
| the action Read a channel ask, say what it is, and wait for the person to let it stand (`legal-request.read-channel-ask`) | legal-request.raise-from-channel | [open](../../answers/legal-request-raise-from-channel.md) |
| the action Answer a general ask in the thread, and ask whether it did (`legal-request.answer-channel-ask`) | legal-request.raise-from-channel | [open](../../answers/legal-request-raise-from-channel.md) |
| the action Ask in the thread for what a contract request is missing, before the confirm (`legal-request.ask-for-missing-details`) | legal-request.raise-from-channel | [open](../../answers/legal-request-raise-from-channel.md) |
| Channel (outside) (`actor.channel`) | legal-request.raise-from-mail | [open](../../answers/legal-request-raise-from-mail.md) |
| the action Reply to a mail ask first, by its kind, and raise it once the sender confirms (`legal-request.reply-to-mail-ask`) | legal-request.raise-from-mail | [open](../../answers/legal-request-raise-from-mail.md) |
| the action Notice a message in Slack, Teams or a mailbox that may be an ask for legal (`legal-request.notice-channel-ask`) | legal-request.read-channel-ask | [open](../../answers/legal-request-read-channel-ask.md) |
| the action Notice a message in Slack, Teams or a mailbox that may be an ask for legal (`legal-request.notice-channel-ask`) | legal-request.reply-to-mail-ask | [open](../../answers/legal-request-reply-to-mail-ask.md) |
| Channel (outside) (`actor.channel`) | legal-request.route-teams-chat-reply | [open](../../answers/legal-request-route-teams-chat-reply.md) |
| the action Hear each new message on Teams (`legal-request.listen-to-teams`) | legal-request.route-teams-chat-reply | [open](../../answers/legal-request-route-teams-chat-reply.md) |
| the action Raise a request from a channel ask, and reply in the thread with its number and link (`legal-request.raise-from-channel`) | legal-request.save-channel-thread | [open](../../answers/legal-request-save-channel-thread.md) |
| the action Join a second ask from the same person about the same thing to the first request (`legal-request.join-channel-ask`) | legal-request.save-channel-thread | [open](../../answers/legal-request-save-channel-thread.md) |
| the action Submit the Slack or Teams request form and raise the request from it (`legal-request.submit-slack-form`) | legal-request.save-channel-thread | [open](../../answers/legal-request-save-channel-thread.md) |
| the action Raise a request from a mail to legal's shared address once the sender confirms (`legal-request.raise-from-mail`) | legal-request.save-channel-thread | [open](../../answers/legal-request-save-channel-thread.md) |
| Daily digest (timer) (`actor.daily-digest-timer`) | legal-request.send-daily-digest | [open](../../answers/legal-request-send-daily-digest.md) |
| Channel (outside) (`actor.channel`) | legal-request.show-teams-prompt-starters | [open](../../answers/legal-request-show-teams-prompt-starters.md) |
| the action Notice a message in Slack, Teams or a mailbox that may be an ask for legal (`legal-request.notice-channel-ask`) | legal-request.start-channel-agent | [open](../../answers/legal-request-start-channel-agent.md) |
| Channel (outside) (`actor.channel`) | legal-request.submit-slack-form | [open](../../answers/legal-request-submit-slack-form.md) |
| the action Open the Slack request form, from Slack's create shortcut or from Clavia's option (`legal-request.open-slack-form`) | legal-request.submit-slack-form | [open](../../answers/legal-request-submit-slack-form.md) |
| the action Open the request form inside Teams, from Clavia's option (`legal-request.open-teams-form`) | legal-request.submit-slack-form | [open](../../answers/legal-request-submit-slack-form.md) |
| the Not a legal matter kind on The mail templates Clavia sends from legal's shared address (`kind.intake-mail-template.not-legal`) | legal-request.turn-away-mail | [open](../../answers/legal-request-turn-away-mail.md) |
| the Only for people in the company kind on The mail templates Clavia sends from legal's shared address (`kind.intake-mail-template.outside-sender`) | legal-request.turn-away-mail | [open](../../answers/legal-request-turn-away-mail.md) |
| Channel (outside) (`actor.channel`) | legal-request.turn-away-mail | [open](../../answers/legal-request-turn-away-mail.md) |
| the action Reply to a mail ask first, by its kind, and raise it once the sender confirms (`legal-request.reply-to-mail-ask`) | legal-request.turn-away-mail | [open](../../answers/legal-request-turn-away-mail.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no test is shared by two rules on this record.

## 9. Always-true rules

#### legal-request.r.every-word-is-kept-and-nothing-is-masked · Every personal value the request carries stays on it, unmasked, for as long as the request
**The system shall** keep every personal value this record stores for as long as the request exists, which is for ever, masking none of them at any point and erasing none of them: the submitter's name and email address and team, the owner's name beside their key, every deal-team entry with its person's name, the words the person who asked typed, Clavia's summary of them, the other side's contact and the signers on every signature request. Nothing but the reach rules decides who gets to read any of it.

```rule
id: legal-request.r.every-word-is-kept-and-nothing-is-masked
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.submitter, legal-request.f.detail, legal-request.f.deal-team, legal-request.f.assignee-name]
cases: []
states: []
status: decided
decision: dec.2026-10-29.nothing-is-masked-access-is-the-protection
questions: []
examples: [legal-request.x.a-departed-colleague-is-still-on-the-row]
proofs: []
sources:
  - pm:answers.md "masking is the wrong tool and it is dropped"
  - pm:answers.md "nothing takes a name out: it stays"
  - pm:answers.md "a name and an email sit on every request row and a name on every thread entry"
  - pm:answers.md "The wider exposure is accepted and is to be recorded where a reader will meet it, not softened"
  - pm:answers.md "a request and its activity thread are kept for ever and nothing sweeps them away"
```

**One masking ran for a while, and it no longer does.** `Legal Intake | Mask at completion` replaces
this record's `detail` whole once a request is Done
(`be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json "properties.detail"`). It was built
for a decision the PM reversed and is called by nothing that runs today; see
legal-activity.legal-intake-update-field.r.a-move-into-done-masks-nothing.

**The protection chosen instead does not exist yet**, which is why
legal-request.r.a-read-asks-who-is-reading sits below as a rule with nothing behind it:
`f.requester-view-leaks-every-request` is the open finding.

```example
id: legal-request.x.a-departed-colleague-is-still-on-the-row
rules: [legal-request.r.every-word-is-kept-and-nothing-is-masked]
case: time
states: []
given:
  - RQ-1180 was submitted by Ana, whose name, email address and team were written onto the row as one map
  - Roger held it, so his name sits beside his key, and two colleagues were put on its deal team with their names
when: RQ-1180 is marked finished, Ana and Roger both leave the company, and years pass
then:
  - every one of those values is still on the row, unchanged and unmasked
  - nothing sweeps the request away at any later date, and no operation blanks any field on it
  - erasing their platform users reaches none of it, because none of these values is a reference to anything
  - whether a reader sees any of it turns on whether they may reach the request, which is the one protection left
proof: none
```

#### legal-request.r.a-stored-key-must-resolve-and-may-be-empty · A stored key must point at a row that exists, and every one of them may be empty
**The system shall** refuse a write that stores an assignee, a template, a main document, a playbook, a draft chat or a contract key when no row stands behind that key, and **shall** accept every one of those six left empty, because a request nobody owns yet, a request with no template, a request with no document and a request that has opened no contract are all ordinary requests that must save. The other side of the deal and the sales deal are outside this rule on this record: both are embedded facts with no key at all, so there is nothing for a reader to resolve.

```rule
id: legal-request.r.a-stored-key-must-resolve-and-may-be-empty
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.l.assignee, legal-request.l.templates, legal-request.l.main-document, legal-request.l.playbook, legal-request.l.draft-case, legal-request.l.contract]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-template-key-with-no-template]
proofs: []
sources:
  - pm:answers.md "a key that is stored must point at a row that exists or the write is refused"
  - pm:answers.md "any of the five may be left empty, but a key that is stored must point at a row that exists or the write is refused"
```

```example
id: legal-request.x.a-template-key-with-no-template
rules: [legal-request.r.a-stored-key-must-resolve-and-may-be-empty]
case: outside
states: []
given:
  - no template row exists for the key a caller sends in the list of templates
when: the caller submits the request with that key in the list
then:
  - the write is refused and no request is stored
  - the same submission with an empty list of templates is stored, and so is one with nobody owning it and no contract behind it
  - the counterparty the person typed is kept as the embedded facts whatever happens, because no key of this record points at a counterparty row
proof: none
```

#### legal-request.r.the-thread-handles-are-data-and-not-a-link · The thread and message handles are outside handles kept to answer with, and nothing in this app stands behind them
**The system shall** keep the thread and message handles a request arrived with for one purpose only, which is answering back into the same email thread or the same channel, and **shall not** treat either of them as a key into anything in this app, so no row of this book is ever expected to stand behind one.

```rule
id: legal-request.r.the-thread-handles-are-data-and-not-a-link
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.thread, legal-request.f.source, legal-request.f.where]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-thread-handle-that-answers-nothing-here]
proofs: []
sources:
  - pm:answers.md "outside handles only"
  - pm:answers.md "the pair is data and not a link into this app"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "req.thread = p.thread"
```

**The ruling was given about two columns and now lands on one map.** The PM settled it on 2026-10-29
against the superseded record, which kept the thread handle and the message handle as a pair of
stored keys, and the thing that had to be settled was whether either pointed at a row of this app.
It does not: they are handles of the outside system the ask came in on, kept so legal can reply where
the person asked. On this record the same pair arrives inside legal-request.f.thread, which the create
run copies over whole without reading it, so the pair survives the move and so does the ruling about
it. The id is a new one because the old one named the retired record's columns.

**What is still open about that field is its shape and not its nature.**
q.legal-request-undeclared-json-shapes asks which keys the map holds, because the store declares none
and the run that writes it never looks inside. That question is about what is in there. This rule is
about what it is for, and the two do not overlap: whatever keys the answer names, none of them is a
key into this app.

```example
id: legal-request.x.a-thread-handle-that-answers-nothing-here
rules: [legal-request.r.the-thread-handles-are-data-and-not-a-link]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 came in from a Slack channel, and the caller sent the channel and the message handle with it
when: a lawyer replies on the request, and later somebody tries to open what the handles name
then:
  - the reply goes back to the same channel and the same message, which is the one thing the pair is kept for
  - nothing in this app resolves either handle, and no page of this book has a row behind either
  - a handle that no longer works outside is still stored as it arrived, because it is data on the row and not a reference anything checks
proof: none
```

#### legal-request.r.the-linked-requests-list-asks-nothing-of-its-handles · The linked-requests list is declared, empty on every request, and the product asks nothing of what a handle in it would be
**The system shall** ask nothing of what the linked-requests list holds: no run puts an entry in it, no screen reads it, and what kind of handle a string there would carry is for whoever builds the store to choose rather than something this book settles.

```rule
id: legal-request.r.the-linked-requests-list-asks-nothing-of-its-handles
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.linked-to]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.the-linked-requests-list-is-empty-on-every-request]
proofs: []
sources:
  - pm:answers.md "which handle the strings carry is the developers' call, not a product decision"
  - pm:answers.md "nothing reads or writes the field today and the product asks nothing of it yet"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "linkedTo: []"
```

**The same list under a new name, and the same ruling over it.** The PM settled this on 2026-10-29
about a column on the superseded thread record, declared as a list of strings and titled Linked
requests, which nothing read and nothing wrote. The column of that title on this record is
`linkedTo`, and it is in the same state: the create run and the draft run each set it to an empty
list and nothing ever writes it again. So the PM's answer did not lapse with the old record — it
describes this field exactly, which is why this rule quotes the same row under a new id.

**It is a ruling that holds something open on purpose, and that is worth saying out loud.** It does
not make the list a link, and section 6 therefore has no row for it: a link row would have to name a
target, and the whole of the answer is that no target is promised. If an entry is ever written, what
it names is a developers' choice made at that point, not a change to this rule. The nearby ruling
that one message is one request is a different matter and settles something else: there are no
sibling requests for this list to hold.

```example
id: legal-request.x.the-linked-requests-list-is-empty-on-every-request
rules: [legal-request.r.the-linked-requests-list-asks-nothing-of-its-handles]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 was submitted from the form and RQ-1053 was built as a draft in the chat
when: both are stored, and a reader looks for what either is tied to
then:
  - the list is an empty list on both, because the only two runs that touch it write it empty
  - no screen offers a way to put a request in it, and no screen shows what is in it
  - a reader asking what a string in it would mean is told it is not settled, and that nothing in this book depends on the answer
proof: none
```

#### legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both · Following is not its own concept: putting somebody on the deal team is what following is
**The system shall** hold following and being a stakeholder as one and the same thing: the control that puts somebody on a request's deal team is the control that makes them follow it, no separate Follow item exists on any menu or row, the Following view is the open requests where the person asking is on the deal team and is not the one it is assigned to, and one list of people carries both parts, so nobody follows a request without being on its team and nobody on its team follows it a second time.

```rule
id: legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.deal-team, legal-request.f.followers, legal-request.f.assignee]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.adding-to-the-deal-team-is-the-follow]
proofs: []
sources:
  - pm:answers.md "follower is same as stakeholder"
  - pm:answers.md "Add a stakeholder is the Follow control, and the Following view is the requests where you are on the deal team and are not the owner"
  - fe:data/intakeRecords.ts "property: 'properties.dealTeam.userId'"
  - fe:clavia/intake/RequestPage.tsx "NO FOLLOW BUTTON (LB-90)."
```

**This is a position the PM has held from the first day, and it is worth proving rather than
asserting.** On 2026-10-28 she answered the two one-way doors about where these people live with one
shape between them — `pm:answers.md "which is the same record that stores a follower"` on the
stakeholder door and `pm:answers.md "the same record that stores a stakeholder"` on the follower
one. On 2026-10-29, shown that the code keeps them as lists on the request instead of rows of their
own, she took the code and set aside both of her own earlier decisions:
`pm:answers.md "a follower and a deal-team member are held as lists on the request itself"`. What
changed across those three answers is the shape of the store and never the identity of the two
parts. So this answer restates a position she has held throughout, in plainer words, and reverses
nothing; a reader meeting it as news should read those three rows first.

**The spec has the view and not the verb, and one person has ruled on what fills the gap.** Its
section 7.1 lists a Following view, worded as the open requests somebody follows and does not own,
and its section 8.10 has Add a stakeholder as a Deal Team control whose log line says somebody was
added to the team. Between them the spec never says what makes anybody a follower: there is no
Follow control on any row, menu or screen of it, no action that does the following, and no
notification described as a follower's. Apoorva Ankit's ruling of 2026-10-30 fills that gap without
minting a control, by making the one already specified do the work. Hers is the only word on it —
the senior lead was given none of this — and which of the two readings would rank above the other is
not something this page decides. A later push to make following a concept in its own right would be
an argument nothing here has settled.

**The app does this now, and one stored list is left over.** LB-92 gave `Legal Intake | Change Deal Team`
a caller, so Add a stakeholder writes legal-request.f.deal-team, and LB-90 (PR #120) took every Follow
control out and pointed the Following view at the deal team: the requests where the signed-in person
is on it and is not the one it is assigned to
(`fe:data/intakeRecords.ts "property: 'properties.dealTeam.userId'"`). What is left is
legal-request.f.followers: still stored on every request, but read and written by nothing
(`fe:data/intakeRecords.ts "which nothing on screen writes any more."`). LB-337 (PR #291) took the
last way to write it out of the change-one-field run, which now refuses the field
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "default: errors << 'field ' + field + ' cannot be changed here'"`), so the deal team is the one list. The stored column
itself is not dropped; `f.two-lists-hold-one-set-of-people-and-only-the-wrong-one-is-reachable` in
`prd-work/findings.md` is where this was found.

```example
id: legal-request.x.adding-to-the-deal-team-is-the-follow
rules: [legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 is assigned to Grace, and Tom in Sales wants to keep an eye on it
when: Grace adds Tom as a stakeholder on the Deal Team tab, and Tom then goes looking for a Follow item of his own
then:
  - Tom is on the deal team and follows the request by that one act, and RQ-1052 is in his Following view
  - there is no Follow item for him to find, on the row or anywhere else, because adding him was the following
  - Grace does not see RQ-1052 in her own Following view, since she is the one it is assigned to
  - the store keeps two lists for this today, and only the follower one can be written from a caller, which is the defect named above
proof: none
```

#### legal-request.r.who-may-read-a-request · A Legal Admin reads every request; any other Legal person reads the ones shared with them, on whose Deal Team they are, assigned to them, or that they raised; everyone reads the requests they are on; everyone else reads nothing
**The system shall** let a person read a request when they are on it — the person who asked, the person it is assigned to, or somebody on its deal team or stakeholders — and with it its whole thread and every document on it, at the row level: whether a request shows up for them at all. **The system shall** let a Legal Admin read every request. **The system shall** let a Legal person who is not a Legal Admin read a request that has been shared with them, whose Deal Team they are on (legal-request.r.what-a-requests-business-team-is), that is assigned to them, or that they raised (legal-request.r.a-legal-person-who-raised-a-request), and no other, so being a lawyer is not by itself a reason to see a request. **The system shall** let nobody else read it, and **shall** tell them nothing, not even whether it exists; what a level role adds on top of this, a Senior's reportees' requests and an Admin's every request, is legal-request.r.roles-widen-who-may-read. What sub-parts of a readable request each of those readers sees further in — an internal note, a comment, a document marked for the requester's side — is the separate, already-settled split this rule does not reopen.

```rule
id: legal-request.r.who-may-read-a-request
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.submitter, legal-request.f.deal-team, legal-request.f.assignee]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request
questions: [q.legal-request-who-may-read-a-request-is-narrowed-by-level, q.legal-request-does-a-legal-requester-read-their-own-request, q.legal-request-is-the-business-team-the-deal-team]
examples: [legal-request.x.the-three-groups-who-may-read]
proofs: []
sources:
  - pm:answers.md "only a legal admin can see every request"
  - pm:answers.md "Other legal roles only see the request that have been shared with them or they are part of business team or they are assignee"
  - pm:answers.md "a legal senior sees the requests they are on and their reportees' requests, a legal junior only their own; the legal side no longer reads every request"
  - pm:answers.md "let us be very simple in our approach about accessibility: a person who is a requester, a person who is the attorney, deal team / stakeholders are the only ones who would be able to see the intake / request row in their dashboard per request. There is no complexity here"
  - pm:answers.md "Yes for both"
```

**The blanket legal read was taken away on 2026-11-23, and that resolved a contradiction the book carried.** Until that day this rule let legal — "a lawyer or a legal admin" — read every request, and said in as many words that there was no "assigned lawyer only" narrowing. Above it, legal-request.r.roles-widen-who-may-read said a Senior sees their own requests and their reportees' and a Junior only their own, and this page called both of those widenings that took nothing away. The two could not both hold. A blanket read for the whole legal side, set beside a Junior who sees only their own, is a narrowing dressed as an addition, and the book had carried it that way since 2026-11-01 without noticing. Row R-01 of the role test sheet of 21 November put it in front of the PM, who settled it as dec.2026-11-23.a-level-narrows-which-requests-a-person-reads: the base is the requests a person is on, and the level adds. The 2026-10-31 answer still stands for what it actually said — three groups, no finer split, no exception list — and what is withdrawn is only the reading of "the attorney" as the whole legal side rather than the lawyer on that request.

**On 2026-11-23, before the decision, R-01 was reported to engineering as "not a bug, the app matches the PRD".** That was said on the strength of the blanket read and is withdrawn: the app's narrower behaviour is what is wanted, and the book was what was wrong.

**The Legal side, as Hitansh Chandra answered on Atlas LB-925.** His 2026-11-19 answer is dec.2026-11-19.only-a-legal-admin-reads-every-request, and his "Yes for both" of 2026-11-25 is dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request; together they give the Legal side the same test as everybody, plus "shared with them". The book has no way to share a request yet (q.legal-request-what-sharing-a-request-with-a-lawyer-means), so that path is written and reached by nobody today. A Senior's reportees stay with legal-request.r.roles-widen-who-may-read, and so does the Admin on the Non-Legal side. **No code has the narrowing for the Legal side:** the gated reads still let any caller with the Legal side read every request (dec.2026-11-01.reads-go-through-gated-automations); that is a gap, not a rule.

#### legal-request.r.a-legal-person-who-raised-a-request · A Legal person who raised a request reads it as its requester
**Where** a Legal person who is not a Legal Admin raised a request, **the system shall** let them read it as its requester, with its whole thread and every document on it, even when it is not shared with them, not assigned to them and they are not on its Deal Team.

```rule
id: legal-request.r.a-legal-person-who-raised-a-request
ears: optional
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request
questions: [q.legal-request-does-a-legal-requester-read-their-own-request]
examples: [legal-request.x.omar-raised-rq-1063]
proofs: []
sources:
  - pm:answers.md "A Legal user who is not an admin raised a request themselves. Can they still see it? Recommended: yes."
  - pm:answers.md "Yes for both"
```

```example
id: legal-request.x.omar-raised-rq-1063
rules: [legal-request.r.a-legal-person-who-raised-a-request]
case: who-may
states: []
given:
  - Omar is a Legal Junior and raised RQ-1063
  - RQ-1063 is assigned to Ana; nobody shared it with Omar, and he is not on its Deal Team
when: Omar opens RQ-1063
then:
  - Omar reads RQ-1063, its whole thread and every document on it, because he raised it
proof: none
```

#### legal-request.r.what-a-requests-business-team-is · A request's business team is its Deal Team
**Where** a Legal person who is not a Legal Admin is on a request's Deal Team (its one list of stakeholders, legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both), **the system shall** count them as part of the request's business team and let them read it, even when it is neither shared with them nor assigned to them.

```rule
id: legal-request.r.what-a-requests-business-team-is
ears: optional
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.deal-team]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request
questions: [q.legal-request-is-the-business-team-the-deal-team]
examples: [legal-request.x.dev-on-rq-1064s-deal-team]
proofs: []
sources:
  - pm:answers.md "is that the request's Deal Team tab? Recommended: yes."
  - pm:answers.md "Yes for both"
```

```example
id: legal-request.x.dev-on-rq-1064s-deal-team
rules: [legal-request.r.what-a-requests-business-team-is]
case: who-may
states: []
given:
  - Dev is a Legal Junior; a Legal Admin added him to RQ-1064's Deal Team with Add a stakeholder
  - RQ-1064 was raised by Priya in sales and is assigned to Ana; nobody shared it with Dev
when: Dev opens RQ-1064
then:
  - Dev reads RQ-1064, because being on its Deal Team makes him part of its business team
proof: none
```

#### legal-request.r.roles-widen-who-may-read · A level says how far past the requests you are on you read: an Admin reads every request, a Senior adds their reportees', a Junior adds none
**The system shall** give each person, on either side, the requests their level adds on top of [legal-request.r.who-may-read-a-request](00-about.md): an Admin shall see every request and all the things inside each; a Senior shall see the requests they are on and their reportees' requests, and all the things inside those; a Junior shall see only the requests they are on, and the level adds them nothing; and each of the three levels may raise a request. A Legal Senior and a Legal Junior read no further than this, so neither reads a request they are not on. What a request shows once it is open is the person's side: Legal gets the legal view, Non-Legal gets the requester view and may read and reply on the activity — per the matrix on dec.2026-11-01.teams-and-roles-decide-visibility, which this rule does not restate.

```rule
id: legal-request.r.roles-widen-who-may-read
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.submitter, legal-request.f.deal-team]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-23.a-level-narrows-which-requests-a-person-reads
questions: [q.legal-request-who-may-read-a-request-is-narrowed-by-level]
examples: [legal-request.x.a-senior-sees-a-reportees-request]
proofs: []
sources:
  - pm:request-2026-11-01-teams-roles-visibility.md "Admin > view all requests , raise request , see all the things inside"
  - pm:request-2026-11-01-teams-roles-visibility.md "Senior > View their requests and their junior requests , raise request , see all the things inside of their and their junior / reportee"
  - pm:request-2026-11-01-teams-roles-visibility.md "Junior > view only their requests , raise request"
  - pm:request-2026-11-01-teams-roles-visibility.md "Legal > legal view , no per doc access"
  - pm:request-2026-11-01-teams-roles-visibility.md "Non-legal >> requester view , can access activity reply , take part in convo"
```

**A narrowing for two of the three levels, settled 2026-11-23.** `pm:answers.md:110` said who is on a request, and from 2026-11-01 this rule sat above it as though the level only ever added. It does not: a Senior and a Junior read no further than the requests they are on, which is less than the blanket legal read the base rule carried until 2026-11-23, and only an Admin is widened. dec.2026-11-23.a-level-narrows-which-requests-a-person-reads is where the PM settled that, and the base rule's own note tells the contradiction it resolved. A Legal reader's view stays ungated per document — one who sees a request sees its documents, which legal-request.r.who-may-read-a-request already says in its own sentence ("every document on it"), so no new per-document rule is written here. **How a person's level is held is settled since 2026-11-19:** a Senior, a Junior or an Admin is a level role given by one of six teams, and every gate reads it from the settings row's `legalAccess`, as legal-request.r.a-person-is-one-team-and-one-role says. No store holds a reportee yet. Decided; only the side is in code: since LB-442 the request page sends anyone not on the Legal side to the requester view, and it now reads the Legal access side role as legal-request.r.a-person-is-one-team-and-one-role says (fe:clavia/intake/RequestPage.tsx "THE SIDE PICKS THE VIEW (LB-442"). The level layer has no code, so no Admin sees more requests than their three groups give them yet.

#### legal-request.r.a-person-is-one-team-and-one-role · A person holds a side role and a level role, given by one of six teams; there is no "Legal role" beside the level
**The system shall** know each person by two app roles, both given by the one team, of six, that they are in, which are a side role, Legal access or Non-Legal access, and a level role, Admin, Senior or Junior; and **shall** decide every gate from those two roles and from nothing else, never from a team id or a role name. It **shall** read the role ids from the settings row's `legalAccess` and from no id written into a screen or an automation; **if** that setting is empty or cannot be read, **then** every gate **shall** refuse. No gate asks whether a person "holds a Legal role" as though Legal were a fourth level beside the three.

```rule
id: legal-request.r.a-person-is-one-team-and-one-role
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.legal-request-a-person-is-one-team-and-one-role, q.legal-request-whether-the-role-gated-actions-move-to-the-team]
examples: [legal-request.x.the-same-person-read-two-ways]
proofs: []
sources:
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
  - pm:request-2026-11-19-side-and-level-access.md "inside legal, we will surely have uh, junior, senior, and admin, and also inside non-legal, we would have same"
  - pm:request-2026-11-19-side-and-level-access.md "shouldn't they call me non-legal junior, non-legal senior, non-legal admins"
  - pm:request-2026-11-19-side-and-level-access.md "I am now satisfied with the roles and teams uh, that we have currently"
  - pm:request-2026-11-17-playbook-roles-and-teams.md "there is no legal role some features hsve legal role as well as some have non leal role there legal and non legal teams"
```

**The six teams and what each makes a person.** A person is in exactly one of Legal Admins, Legal
Seniors, Legal Juniors, Non-Legal Admins, Non-Legal Seniors and Non-Legal Juniors, and holds the side
role and the level role that team gives. Nobody is given either role directly. "On the Legal side"
means holding the Legal access role. A legal admin (actor.legal-admin) holds Legal access and the
Admin level. A lawyer (actor.lawyer) holds Legal access and the Senior or the Junior level. A
requester (actor.requester) holds Non-Legal access, at any level. The per-record tests (owner,
assignee, deal team, shared with, reporting line) stay beside these. A share role (Admin,
Contributor or Commenter on one chat, playbook or document) grants neither a side nor a level, so
holding one does not make anybody Legal or an admin. What each kind of person may do is
unchanged; only how the pair is held and read changes
(dec.2026-11-19.side-and-level-roles-given-by-six-teams).

**The screens are built this way; the automations are not yet, and closing that is the work.**
Before this change the app held a person's side three ways at once, which were a Legal **team**
(`6ae6e719bb03e47586493e1c`), a platform app **role** named Legal (`6ae6e7c2bb03e47586493e1f`),
and the Teams by Roles Admin role (`6ae6e7c19bb47a32e2e9219a`), and the gates were split between
the team (the view a request draws, status, completion, due date, assign, email, signature) and the
app role (Open in Word, a document's delete, creating a playbook, the contract Review screen). The
screens now read only the two roles from `legalAccess`, with no id in the code and no fallback (fe:data/access.ts "There is no fallback id: an empty or unreadable setting refuses, so"),
and one test, `isLegalUser`, is the Legal side for every screen gate (fe:data/members.ts "Open in Word (legal-document.open-in-editor.r.who-may), the Repository, New Playbook, the").
The automations that read `legalAccess` still read its old keys and fall back to shipped ids when it
is empty (be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "legalAccess, else Orbit's ids").
Under this rule they move too, every gate reads the two roles from `legalAccess`, and an empty
setting refuses. The old Legal team, the old Non Legal team and the old Legal app role stay until no
screen and no automation reads them, so nobody loses access part way, and are then retired.

#### legal-request.r.which-gates-read-the-team-and-which-the-app-role · Open in Word, a document's Delete, New Playbook and the contract Review screen read the Legal side role like every other gate
**When** a person opens a document in Word, deletes a document, starts a new playbook or uses the contract Review screen's controls, **the system shall** decide who may by the Legal access side role, read as legal-request.r.a-person-is-one-team-and-one-role says, the same as every other gate, and not by the old Legal app role or by membership of the old Legal team.

```rule
id: legal-request.r.which-gates-read-the-team-and-which-the-app-role
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.legal-request-whether-the-role-gated-actions-move-to-the-team]
examples: [legal-request.x.the-same-person-read-two-ways]
proofs: []
sources:
  - pm:answers.md "all four read the Legal side role like every other gate"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
  - fe:data/members.ts "Open in Word (legal-document.open-in-editor.r.who-may), the Repository, New Playbook, the"
```

The rule keeps the id it had while the question was open. Which level each of the four needs is
not changed here: each keeps what its own page says (legal-document.open-in-editor,
legal-document.delete.r.only-legal-may-delete, obj-lb-playbook.c.may-create).

```example
id: legal-request.x.the-same-person-read-two-ways
rules: [legal-request.r.a-person-is-one-team-and-one-role, legal-request.r.which-gates-read-the-team-and-which-the-app-role]
case: who-may
states: []
given:
  - Dev was given the old Legal app role when he joined, and is in none of the six teams
  - Ana is in the Legal Seniors team, so she holds Legal access and the Senior level, and holds no other role
  - the settings row's legalAccess names the Legal access role among its legal side role ids and the Senior role among its senior role ids
when: each of them opens RQ-1052 and its main document
then:
  - under this rule Dev holds no side role, so no gate opens for him, and he gets neither the legal view nor Open in Word, Delete, New Playbook or the Review screen's controls
  - under this rule Ana is legal in every gate, because she holds Legal access, and she gets Open in Word, Delete, New Playbook and the Review screen's controls
  - if legalAccess were empty, neither of them would pass any gate
  - today the app answers the other way round in four places: Dev gets Open in Word, the document's Delete, New Playbook and the Review screen's controls, and Ana gets none of them, because she does not hold the old Legal app role
  - read back: nothing is written by either of them; the difference shows only in which controls each is drawn
proof: none
```

#### legal-request.r.a-junior-reports-to-one-named-senior · Each junior has one named senior, and that line is what "their reportees" means — built later in the flow
**The system shall** hold, for each Junior, one named Senior they report to, and that reporting line shall be the whole meaning of "their reportees" in legal-request.r.roles-widen-who-may-read — not every senior of the team seeing every junior of the team.

```rule
id: legal-request.r.a-junior-reports-to-one-named-senior
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: []
cases: []
states: []
status: unknown
decision: dec.2026-11-01.teams-and-roles-decide-visibility
questions: [q.legal-request-where-a-juniors-senior-is-set]
level: edge
examples: [legal-request.x.the-reporting-line-is-one-named-senior]
proofs: []
sources:
  - pm:answers.md "each junior has a named senior — but will come later in the flow"
```

**The line is the model; the build is deferred.** The PM answered this explicitly on 2026-11-01 and placed the build herself: "but will come later in the flow" (`pm:answers.md:184`). So this rule is what the model means today, and the code owes no store, no picker and no screen for it tomorrow — when the role layer is built, the line comes with whatever stage of the flow the PM puts it in, and nothing is a gap against this rule until then.

#### legal-request.r.a-read-asks-who-is-reading · Reading a request, its thread or its documents asks who is reading, at the server
**When** anybody reads a request, its thread or its documents, **the system shall** decide at the server, from the signed-in person and not from anything the browser sends, whether that person may read it under [legal-request.r.who-may-read-a-request](00-about.md), and return nothing they may not. Who may read what is decided, and so is where it is enforced: in gated `Legal Intake` read automations that test the signed-in person at the server, and then by taking direct access to the legal objects away from every role but legal's (dec.2026-11-01.reads-go-through-gated-automations).

```rule
id: legal-request.r.a-read-asks-who-is-reading
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.submitter, legal-request.f.deal-team]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-01.reads-go-through-gated-automations
questions: []
examples: [legal-request.x.a-crafted-read-gets-nothing]
proofs: []
sources:
  - pm:answers.md "option 1: every read of a request, its thread, its documents and its comments goes through a gated Legal Intake automation"
  - fe:data/bindings.ts "{{object_type}}"
  - fe:data/bindings.ts "overridable: ["
  - fe:data/intakeRecords.ts "property: 'properties.internal', filter: { operator: 'EQUAL' as const, value: false }"
```

```example
id: legal-request.x.the-three-groups-who-may-read
rules: [legal-request.r.who-may-read-a-request]
case: who-may
states: []
given:
  - RQ-1052 was asked by Roger, in sales, has Grace, in finance, on its deal team, and is assigned to Sam, a Legal Senior
  - Lena is a Legal Admin with no part on RQ-1052; Ana is a Legal Junior with no part on it, and nobody shared it with her
  - Priya, in sales, has no part on RQ-1052 and never asked for it
when: each of the six opens the request
then:
  - Lena reads it, because a Legal Admin reads every request
  - Sam reads it, with its whole thread and every document, because it is assigned to him
  - Roger and Grace read it too, because each is the requester or on the deal team
  - Ana reads nothing and is not told whether RQ-1052 exists, though she is on the Legal side
  - Priya reads nothing, and is not told whether RQ-1052 exists
  - what Sam, Roger and Grace see further in — an internal note, a comment not addressed to them — is the separate, already-settled split, not this rule
proof: none
```

```example
id: legal-request.x.a-senior-sees-a-reportees-request
rules: [legal-request.r.roles-widen-who-may-read]
case: who-may
states: []
given:
  - Priya in sales is a Non-Legal Junior and raised RQ-1077; she is on no other request
  - Mei is the Senior Priya reports to, and is neither the requester nor on RQ-1077's deal team
  - Dev is a Non-Legal Admin with no part on any request
when: each of the three opens their dashboard
then:
  - Priya sees RQ-1077 and nothing else, because a Junior views only their own
  - Mei sees her own requests and RQ-1077 with everything inside it, because Priya reports to her
  - Dev sees every request, RQ-1077 among them, because an Admin views all
  - each of them gets the requester view of what they see, being Non-Legal, and may read and reply on the activity
  - today none of it runs: no store holds a role, a team or a reporting line, and every signed-in person reads everything
proof: none
```

```example
id: legal-request.x.the-reporting-line-is-one-named-senior
rules: [legal-request.r.a-junior-reports-to-one-named-senior]
case: n/a: an always-true rule, not a case
states: []
given:
  - Priya, a Non-Legal Junior, reports to Mei; Arjun is another Non-Legal Senior
  - Priya raised RQ-1077
when: Mei and Arjun each open their dashboard
then:
  - Mei sees RQ-1077, because Priya is her reportee by the named line
  - Arjun does not, because being a Senior on the same side puts nobody under him — only the named line does
  - none of it is owed by the code yet: the PM placed the line later in the flow, so until that stage is built nothing is a gap against this rule
proof: none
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

#### legal-request.r.the-intake-list-counts-what-the-server-counts · Every number on the Intake list is a total the server states
**The system shall** show beside each view and each filter choice on the Intake list the total that a one-row read of that view, with the filters ticked now, states; it **shall** count no deleted request and no draft. While a count is read again after a change, the last number stays in its place, and before any number has answered the place says 0, both drawn faint until the answer comes, so the filter bar never shifts as counts come and go and a number that is not yet the answer does not read as one. There is no count line under the table: the list loads as you scroll (feat.intake-list.scope.paging), and the prototype's list has none.

```rule
id: legal-request.r.the-intake-list-counts-what-the-server-counts
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.status, legal-request.f.removed, legal-request.f.assignee, legal-request.f.followers]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.x.the-open-view-says-14]
proofs: []
sources:
  - fe:clavia/intake/IntakeListScreen.tsx "const n = useRequestCount(filters)"
  - fe:clavia/intake/IntakeListScreen.tsx "{n ?? last.current ?? 0}"
  - pm:request-2026-11-02-infinite-scroll-lists.md "I think zero count should be shown"
  - fe:data/intakeRecords.ts "// never a deleted request, never an unsubmitted draft"
  - pm:request-2026-11-02-infinite-scroll-lists.md "why showing this footer now 71"
```

```example
id: legal-request.x.the-open-view-says-14
rules: [legal-request.r.the-intake-list-counts-what-the-server-counts]
case: outside
states: []
given:
  - 14 requests are open, one more open request was deleted, and one draft has not been sent to legal
when: Priya opens the Intake list on the Open view and ticks no filter
then:
  - the view picker says Open 14, and the deleted request and the draft are in no count
  - nothing under the table counts the rows
  - while a view's first count read is still out its place beside the view's name says 0, and after Priya ticks a filter the old number stays until the new one answers
proof: none
```

#### legal-request.r.the-intake-list-loads-in-three-reads · The Intake list draws its rows, its counts and its people from separate reads, and its address holds what is asked for
**The system shall** draw the Intake list's rows, the count of each view and filter choice, and the people its Assigned to and Submitted by menus offer from separate reads, showing the ring with the words Loading the list… beside it in the table until the first batch of rows answers, each count still out showing its last number, or 0 before its first (see legal-request.r.the-intake-list-counts-what-the-server-counts), and Loading people… in a people menu still waiting; it **shall** keep the view, the filters, the search and the sort a column heading picked in the address, so a link, and ← Intake from a request opened from the list, opens the same list in the same order, and never how far the list was scrolled, so a link opens at the top; an old link's page number is dropped. It **shall** start again at the top of the view, with every request in it, when the filters are cleared, still in the sort it had.

```rule
id: legal-request.r.the-intake-list-loads-in-three-reads
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.status, legal-request.f.assignee, legal-request.f.submitter]
cases: []
states: []
status: today
decision: dec.2026-11-16.intake-list-keeps-its-sort-in-the-address
questions: [q.legal-request-intake-list-keeps-sort]
examples: [legal-request.x.a-shared-link-opens-the-same-list]
proofs: [proof.intake-back-keeps-view-filters-search-and-sort, proof.intake-a-copied-link-carries-the-sort]
sources:
  - fe:clavia/shared/ListPage.tsx ") : loading && rows.length === 0 ? ("
  - fe:clavia/intake/IntakeListScreen.tsx "'Loading people…'"
  - fe:clavia/intake/IntakeListScreen.tsx "THE VIEW, FILTERS AND SEARCH LIVE IN THE ADDRESS"
  - fe:clavia/intake/intakeUrl.ts "next.delete('page')"
  - pm:request-2026-11-02-infinite-scroll-lists.md "I think anywhere in infinite scroll based pagination, this does not happen"
  - fe:clavia/intake/IntakeListScreen.tsx "emptyAction={activeFilters > 0 ? { label: 'Clear filters', onClick: () => setPicked(NO_FILTERS) } : undefined}"
  - pm:answers.md "Keep the sort too, in the address like the filters"
  - fe:clavia/intake/intakeUrl.ts "THE SORT A COLUMN'S HEAD PICKED, IN THE ADDRESS TOO (LB-898)"
```

```example
id: legal-request.x.a-shared-link-opens-the-same-list
rules: [legal-request.r.the-intake-list-loads-in-three-reads]
case: outside
states: []
given:
  - Priya is on the Following view, scrolled down past the first 25 requests, with Waiting ticked under Status, and the list sorted by Due date turned round
when: she sends the address to Tom, who opens it, and then presses Clear filters
then:
  - Tom's list opens on Following at the top, with Waiting ticked and sorted by Due date turned round, and shows the ring with Loading the list… beside it until its rows answer
  - each count beside a view says 0 until its own read answers, never blank
  - Clear filters takes the ticks off and starts again at the top of Following, with every request he follows, still sorted by Due date turned round
proof: none
```

#### legal-request.r.the-request-form-counts-the-templates-it-holds · The request form counts the templates it can offer and the ones chosen
**The system shall** say on the new request form how many templates it can offer, until one is chosen, and then how many are chosen, counting every Published template of the one stored library (legal-template.c.is-offered), each offered from its last published version, and never a Draft, an Archived or a deleted one, and, until the form's picker moves to the status in slice.intake-template-readers-read-status, also each of the six templates stored before the library whose live switch is on, offered as stored.

```rule
id: legal-request.r.the-request-form-counts-the-templates-it-holds
ears: ubiquitous
feature: feat.use-template.scope.intake
uses: [legal-request.f.template-ids, legal-template.c.is-offered, legal-template-version.c.is-the-last-published]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-11-30.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty
questions: []
examples: [legal-request.x.three-approved-then-one-chosen]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "is offered in Intake: the New Request form's"
  - pm:request-2026-11-26-templates.md "Intake always uses the published version."
  - fe:clavia/intake/requestFormTemplates.ts "approved, ready to fill"
  - pm:answers.md "the old readers keep offering the ones whose live is on"
```

**What runs today (LB-1580).** The form reads the Published templates of the stored library as it opens, through
Legal Template | Read, op list, view published, every piece until the total is in
(`fe:clavia/intake/requestFormTemplates.ts "view: 'published',"`), and holds each by its key, which is what
Create Request's papers find a template by. The words on the row stay as before. What the form shows before that
read answers is legal-request.r.the-request-form-before-its-templates-are-read.

Not built yet: under dec.2026-11-30.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty the picker
also offers the six templates stored before the library whose live switch is on, until it moves to the status in
slice.intake-template-readers-read-status. LB-1580 moved it to the list's read, which never shows the six, so today it
offers none of them (finding F-2026-11-30-766675).

```example
id: legal-request.x.three-approved-then-one-chosen
rules: [legal-request.r.the-request-form-counts-the-templates-it-holds]
case: outside
states: [legal-template.s.published]
given:
  - the library holds three Published templates (Mutual NDA, Vendor MSA, SaaS MSA), one Draft (DPA) and one Archived (Order Form)
when: Ana opens Fill in a form, and then chooses Vendor MSA
then:
  - before she chooses, the template row says 3 approved, ready to fill, and the picker lists the three Published templates only
  - after she chooses, it says 1 chosen
  - read back: Roger publishes DPA, and when Ana opens the form again the row says 4 approved, ready to fill
proof: none
```

#### legal-request.r.the-request-form-before-its-templates-are-read · The request form draws at once and its templates come when read
**While** the New Request form waits for its read of the Published templates, **the system shall** show the form drawn at once, with "Loading templates…" on the Our templates tile, and open the tile's picker after the read has answered; if that read fails, the tile says "The templates could not be loaded" with Try again, and Their paper still works.

```rule
id: legal-request.r.the-request-form-before-its-templates-are-read
ears: state
feature: feat.use-template.scope.intake
uses: [legal-request.r.the-request-form-counts-the-templates-it-holds, legal-template.c.is-offered]
cases: [before-first-answer, piece-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.the-templates-read-fails]
proofs: []
sources:
  - pm:answers.md "the form draws at once; the Our templates tile reads Loading templates… until the read answers, and its picker opens once it has; a failed read says The templates could not be loaded, with Try again, and Their paper still works"
```

```example
id: legal-request.x.the-templates-read-fails
rules: [legal-request.r.the-request-form-before-its-templates-are-read]
case: piece-fails
states: []
given:
  - Priya opens New Request, and the read of the Published templates fails
when: the form has drawn
then:
  - the Our templates tile says The templates could not be loaded, with Try again, and Priya can still pick Their paper
proof: none
```


#### legal-request.r.a-picked-template-that-is-gone · A template archived or deleted after it was picked on the form is no longer available
**If** a template picked on the New Request form, or put on a draft's card beside a Submit with AI chat, is Archived or deleted by the time the request is submitted, **then the system shall** keep the form or the card open with what was filled in, mark that template as no longer available, raise nothing, and let the person take it off and pick a Published one or their paper, the same way the Slack and Teams forms do (legal-request.submit-slack-form.r.a-template-gone-by-submit).

```rule
id: legal-request.r.a-picked-template-that-is-gone
ears: unwanted
feature: feat.use-template.scope.intake
uses: [legal-request.f.template-ids, legal-template.c.is-offered, legal-request.submit-slack-form.r.a-template-gone-by-submit]
cases: [deleted-link]
states: [legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
level: edge
examples: [legal-request.x.saas-msa-is-archived-before-submit, legal-request.x.another-template-goes-ahead]
proofs: []
sources:
  - pm:request-2026-11-26-templates.md "Archived and deleted templates are no longer offered; a form where one was picked says it is no longer available (Intake's rule)."
  - pm:request-2026-11-26-templates.md "A request form where it was picked says it is no longer available (Intake's rule)."
  - pm:answers.md "the form stays open, says the template is no longer there, and raises nothing"
  - pm:request-2026-11-26-templates.md "changed to the Templates request's"
```

Since LB-1580 the form reads the Published templates from the server, and Submit reads them again before it
sends, so a template archived or deleted while the form is open is marked no longer available.
A request already raised keeps the template it named (legal-request.l.templates), and its drafted document is not
changed.

```example
id: legal-request.x.saas-msa-is-archived-before-submit
rules: [legal-request.r.a-picked-template-that-is-gone]
case: deleted-link
states: [legal-template.s.archived]
given:
  - Ana has the New Request form open, titled NDA for Acme, with the Published template SaaS MSA picked and Acme Ltd as the counterparty
when: Roger archives SaaS MSA, and then Ana presses Submit Request
then:
  - the form stays open with her title and counterparty, and SaaS MSA is marked as no longer available
  - read back: the Intake list shows no new request
proof: none
```

```example
id: legal-request.x.another-template-goes-ahead
rules: [legal-request.r.a-picked-template-that-is-gone]
case: deleted-link
states: [legal-template.s.published]
given:
  - the same form, with SaaS MSA marked as no longer available
when: Ana takes SaaS MSA off, picks the Published Vendor MSA, and presses Submit Request
then:
  - the request is raised with a first draft from Vendor MSA's last published version
  - read back: the new request's Documents tab shows the Vendor MSA draft
proof: none
```

#### legal-request.r.the-request-page-loads-the-request-first · The request page waits for the request, then fills its documents, thread and comments as each read answers
**The system shall** show one circular loader in the middle of the page, labelled Loading this request… for a screen reader, until the request itself is read, Request not found when no request carries the number in the address, and then the page, with Loading the documents… and Loading the activity… in their places until those reads answer and the comments beside a document filled when theirs does; the thread starts at its newest page and Show earlier activity asks for one more. The numbers it shows are, on each document's row, the version on screen for the open document and the latest version for any other, and, on a document, how many of its comment threads are not resolved.

```rule
id: legal-request.r.the-request-page-loads-the-request-first
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.number, legal-activity.f.request-id, legal-document.f.versions, legal-comment.f.status]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.x.a-link-to-rq-1052-opens-it]
proofs: []
sources:
  - pm:request-2026-11-02-request-page-loader.md "It should be an circular loader at the center of the page."
  - fe:clavia/intake/RequestPage.tsx "A circular loader in the middle of the page until the request is read"
  - fe:clavia/intake/RequestPage.tsx "Loading this request…"
  - fe:clavia/intake/RequestPage.tsx "Request not found"
  - fe:clavia/intake/RequestPage.tsx "Loading the documents…"
  - fe:clavia/intake/RequestPage.tsx "Loading the activity…"
  - fe:clavia/intake/RequestPage.tsx "'Show earlier activity'"
  - fe:clavia/intake/RequestPage.tsx "v{shown + 1}"
  - fe:clavia/intake/RequestPage.tsx "const shown = doc?.id === d.id ? at : d.versions.length - 1"
  - proto:src/modules-work.js "const on = i === di, shown = on ? vi : d.versions.length - 1;"
  - fe:clavia/intake/RequestPage.tsx "The badge counts the threads on THIS"
```

```example
id: legal-request.x.a-link-to-rq-1052-opens-it
rules: [legal-request.r.the-request-page-loads-the-request-first]
case: outside
states: []
given:
  - RQ-1052 has two documents, the first with three versions and two comment threads of which one is resolved, and forty lines of thread
when: Priya opens a link to /intake/RQ-1052
then:
  - a circular loader turns in the middle of the page, and then the page draws RQ-1052, with Loading the documents… and Loading the activity… until each answers
  - the first document says v3, and its comments button counts 1
  - the thread shows its newest page, and Show earlier activity brings in the page before it
  - a link to a number no request carries shows Request not found, with Back to Intake
proof: none
```

#### legal-request.r.the-page-reads-again-when-it-comes-back-into-view · The request page reads the request, its thread and its documents again whenever the window comes back into view
**When** the browser window gets focus again, or the browser tab comes back into view, **the system shall** read the request, its thread and its documents again, at most once a second, whether or not an envelope on the request is out, so a note or any other change made in another tab shows as soon as the person looks at this one.

```rule
id: legal-request.r.the-page-reads-again-when-it-comes-back-into-view
ears: event
feature: feat.intake-work.scope.activity
uses: [legal-request.f.envelopes, legal-activity.f.request-id, legal-document.f.versions]
cases: [changed-while-open]
states: [legal-request.s.new, legal-request.s.drafting, legal-request.s.negotiation, legal-request.s.waiting, legal-request.s.signature]
status: decided
decision: dec.2026-11-29.the-request-page-reads-again-when-it-comes-back-into-view
questions: [q.legal-request-what-a-failed-re-read-on-return-shows, q.legal-request-unsaved-words-when-the-page-reads-again]
examples: [legal-request.x.a-note-posted-in-another-tab-shows]
proofs: [proof.the-page-reads-again-on-return]
sources:
  - pm:answers.md "yes: the page re-reads when the window gets focus again, and once a minute"
  - fe:clavia/intake/readOnReturn.ts "window.addEventListener('focus', read)"
  - fe:clavia/intake/RequestPage.tsx "readOnReturn(readEnvelopesAgain)"
  - fe:clavia/intake/RequestPage.tsx "refresh(ENTITY.legalRequest, ENTITY.legalActivity, ENTITY.legalDocument)"
```

```example
id: legal-request.x.a-note-posted-in-another-tab-shows
rules: [legal-request.r.the-page-reads-again-when-it-comes-back-into-view]
case: changed-while-open
states: []
given:
  - Grace has RQ-1973 open on its Activity tab in one tab of her browser, with no envelope on the request out
  - Matt posts a note on RQ-1973 from a second tab
when: Grace brings the first tab back to the front
then:
  - the first tab reads the request, its thread and its documents again and shows Matt's note, with no reload
  - a bring-to-front inside a second of the last read starts no second read
proof: proof.the-page-reads-again-on-return
```

#### legal-request.r.the-requester-view-waits-for-who-is-looking · The requester view waits for the request and for who is looking, and then draws everything at once
**The system shall** show Loading your request… on the requester view until both the request and the signed-in session have answered, and then draw the page with its messages and shared documents filled as their reads answer, showing No messages yet and Nothing shared yet until they do; the only number it shows is the version number of each shared document's newest version.

```rule
id: legal-request.r.the-requester-view-waits-for-who-is-looking
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.number, legal-activity.f.internal, legal-document.f.shared, legal-document.f.versions]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.x.roger-opens-his-link]
proofs: []
sources:
  - fe:clavia/intake/RequesterPortal.tsx "if (loading || me.loading) {"
  - fe:clavia/intake/RequesterPortal.tsx "Loading your request…"
  - fe:clavia/intake/RequesterPortal.tsx "v{latest?.number ?? versions.length}"
  - fe:clavia/intake/RequesterPortal.tsx "No messages yet"
```

```example
id: legal-request.x.roger-opens-his-link
rules: [legal-request.r.the-requester-view-waits-for-who-is-looking]
case: outside
states: []
given:
  - Roger submitted RQ-1052, which has one reply to him and one shared document at its second version
when: Roger opens the link to its requester view
then:
  - the page shows the ring with the words Loading your request… beside it until RQ-1052 and his session have both answered
  - the page then draws, and for a moment, before the thread read answers, says No messages yet where the reply will be
  - the shared document shows v2
proof: none
```

#### legal-request.r.the-requester-view-names-the-company · The requester view names the company stored for its environment, and no other
**Where** the intake settings row holds a company name, **the system shall** show it at the top left of the requester view beside the quill; **if** that row holds no name, or its read has not answered or has failed, **then the system shall** show the quill alone, with no name written into the screen; a name too long for the bar ends in an ellipsis on one line, and Exit requester view stays whole and in view, as does the signed-in person where the bar shows it (wider than 640 pixels). No other screen shows a company name of its own; Settings › General is where a legal admin changes this one, and it has no Workspace name (legal-intake-settings.save-company, dec.2026-11-16.who-may-change-settings-general).

```rule
id: legal-request.r.the-requester-view-names-the-company
ears: complex
feature: feat.intake-requester-view.scope.branding
uses: [legal-intake-settings.f.company]
cases: [empty, call-fails]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.intake-requester-view-company-name]
examples: [legal-request.x.the-requester-view-names-northwind]
proofs: []
sources:
  - pm:answers.md "Pick the company name from the tenant it is hosted on"
  - fe:clavia/intake/RequesterPortal.tsx "{company && <span>{company}</span>}"
  - fe:data/intakeRecords.ts "typeof row?.company === 'string' ? row.company.trim() : ''"
```

```example
id: legal-request.x.the-requester-view-names-northwind
rules: [legal-request.r.the-requester-view-names-the-company]
case: outside
states: []
given:
  - the intake settings row of the environment holds the company Northwind Ltd
  - Roger submitted RQ-1052
when: Roger opens the requester view of RQ-1052
then:
  - the top left of the page shows the quill and Northwind Ltd, and nowhere says Lumen Legal
  - on an environment whose settings row holds no company, the same page shows the quill alone
proof: none
```

#### legal-request.r.a-cancelled-request-shows-one-line · A cancelled request shows one line where the tracker and the who-has-it line were
**While** a request's status is Cancelled, **the system shall** show its requester view one line, "This request was cancelled.", in place of the progress tracker and the line naming who has the request, and **shall** draw neither the tracker nor that line; the request number, its title, its documents and its messages are drawn as they are on any other request.

```rule
id: legal-request.r.a-cancelled-request-shows-one-line
ears: state
feature: feat.intake-requester-view.scope.progress-tracker
uses: [legal-request.f.status]
cases: []
states: [legal-request.s.cancelled]
status: decided
decision: dec.2026-11-29.a-cancelled-request-hides-the-tracker
questions: []
examples: [legal-request.x.a-cancelled-request-shows-the-line]
proofs: [proof.a-cancelled-request-shows-one-line]
sources:
  - pm:engineering-2026-11-29-lb-1348.md "once a request is cancelled, the requester's view hides the five-step tracker"
  - fe:clavia/intake/cancelledRequest.ts "export const CANCELLED_LINE = 'This request was cancelled.'"
  - fe:clavia/intake/RequesterPortal.tsx "{!cancelled && typeof r.stage_index === 'number' && ("
```

```example
id: legal-request.x.a-cancelled-request-shows-the-line
rules: [legal-request.r.a-cancelled-request-shows-one-line]
case: state
states: [legal-request.s.cancelled]
given:
  - RQ-1052 was cancelled while legal had it, and Roger asked for it
when: Roger opens the requester view of RQ-1052
then:
  - one line says This request was cancelled.
  - the five-step tracker is not drawn, and no line says who has the request or that legal has it
proof: none
```

#### legal-request.r.every-wait-shows-the-working-card · Every wait shows one working card where its result will appear, red with Try again when it fails
**While** Clavia does something on a request that takes more than a moment, **the system shall** show the one working card in the space where the result will appear: the quill, what Clavia is doing with real names, the inputs under it, and the wait's steps in order, each pending, then turning, then ticked with its result after a middle dot; **when** one step has run 8 s, **the system shall** add "Still working." and the wait's own line under it; **if** the call fails, **then the system shall** turn the step that was running red with the reason under it, and offer Try again, which runs the same call again from that step with the ticks before it kept, and Close; and **when** the answer comes it **shall** tick every step for a moment and then take the card away. No card outlives its call or the screen it stands on.

```rule
id: legal-request.r.every-wait-shows-the-working-card
ears: complex
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.summary, legal-request.f.envelopes, legal-document.f.versions]
cases: [call-fails, time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.working-card-which-waits, q.working-card-on-a-failure, q.working-card-still-working-line, q.loading-upload-slow-line, q.loading-cards-for-flows-not-built, q.loading-reading-card-close, q.loading-words-while-a-file-opens, q.loading-pages-and-tables, q.loading-counts-before-their-answer, q.loading-download-toast, q.loading-share-title-before-the-name]
examples: [legal-request.x.a-send-fails-and-is-tried-again]
proofs: []
sources:
  - pm:answers.md "1> all"
  - pm:answers.md "2> a red step with Try again"
  - pm:answers.md "4> yes"
  - proto:src/working-card.js "'Still working. ' + opts.slow"
  - fe:clavia/shared/workingSteps.ts "export const SLOW_AFTER_MS = 8000"
  - fe:clavia/shared/workingSteps.ts "return `Still working. ${slow}`"
  - fe:clavia/shared/workingSteps.ts "export const retryRun = (run: WorkRun, now: number): WorkRun => startRun(now, run.from, run.hold)"
  - fe:clavia/shared/workingSteps.ts "export const FINISH_HOLD_MS = 400"
  - fe:clavia/shared/WorkingCard.tsx "export function RunCard({"
```

**Built 2026-11-11 (LB-559, LB-520)** on every wait the app has, one card for all of them
(`clavia/shared/WorkingCard.tsx`, its words per wait in `clavia/shared/waitCards.ts`), each wait's
rule saying where it stands and what its steps say: Compare (screen.request-page.compare-pending),
an upload (legal-document.add.r.an-upload-shows-the-working-card), a send for signature
(legal-request.r.a-send-shows-the-working-card), the AI summary's first read, an email into a
request included (legal-request.r.the-first-read-shows-the-working-card), and Submit with AI's
build and Submit (canvas.open-request.r.building-the-request-shows-the-working-card,
obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card). Where a wait's own rule says so, it has no Close, final hold or red step: the first read has no
Close or hold, and the build has none of the three. A step the app
knows has finished (an upload answered, the request numbered) stays turning until it has, and ticks when it does; the steps of a
call that answers once with no word on how far it got move on one a beat, the prototype's beat for
that wait, and the last one keeps turning until the answer, so nothing is ticked that may not be
done. A failure the card is not on screen for (the pane shut, another tab) is the toast the wait
had before, so no failure goes unseen and no red card waits off screen.

**Three of the prototype's waits are not in the app, so they have no card (ours: no-code-yet).**
The PM's "all" names them, and each gets its card the day its wait is built: asking for an
approval (the app has no Ask for approval; it only restarts one, LB-460, in its own dialog), the
counterparty lookup of Submit with AI (the agent looks the company up inside its own reply, so the
app sees no wait of its own), and Submit with AI's standard NDA that goes straight out for
signature (the agent has no such path). The prototype draws their cards in its request page's
approval card and in Submit with AI's lookup and standard-NDA turns.

```example
id: legal-request.x.a-send-fails-and-is-tried-again
rules: [legal-request.r.every-wait-shows-the-working-card, legal-request.r.a-send-shows-the-working-card]
case: call-fails
states: []
given:
  - Grace holds RQ-1056, with the MSA at v2 ready to go to Jo Park and Sam Lee
when: Grace presses Send for signature, and the send fails on its second step
then:
  - the dialog shows the working card, Sending MSA for signature, with v2 · 2 signers under it
  - Preparing the document ticks with v2 · PDF; Placing signature fields turns red, with the reason under it, and Sending to every signer stays pending
  - Try again runs the same send from Placing signature fields, with Preparing the document still ticked; Close takes Grace back to the dialog with both signers as they were
  - had the send run 8 s on one step, the card would have said Still working. The e-sign provider is taking longer than usual.
proof: none
```

```question
id: q.working-card-which-waits
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: The prototype also draws the working card on these waits — the upload of their paper, a document or a new version; send for signature; ask for an approval; the AI summary's first read; email into a request; and Submit with AI (build, counterparty lookup, standard NDA, submit). Which should the app get? (LB-559)
options: [all of them (recommended); only Compare, as built in #455; a chosen few]
recommended: all of them
default_if_no_answer: all of them
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: all of them — pm:answers.md "1> all". Apoorva Ankit on Atlas LB-559, 2026-11-10 (comment e_6af36f6f2a78505607d4db65). Carried by legal-request.r.every-wait-shows-the-working-card and each wait's own rule; the three waits the app does not have yet are listed there as not built
```

```question
id: q.working-card-on-a-failure
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: What happens on the working card when the call fails: a red step with Try again, as the prototype draws it, or the card goes and a toast says why? (LB-559)
options: [a red step with Try again, which runs the same call again (recommended); the card goes and a toast says why]
recommended: a red step with Try again, which runs the same call again
default_if_no_answer: a red step with Try again, which runs the same call again
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: a red step with Try again — pm:answers.md "2> a red step with Try again". Apoorva Ankit on Atlas LB-559, 2026-11-10 (comment e_6af36f6f2a78505607d4db65)
```

```question
id: q.working-card-still-working-line
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: The prototype adds "Still working. Long contracts can take up to a minute." under a step that has run 8 s. Should the app? (LB-559)
options: [yes, after 8 s on one step (recommended); no line]
recommended: yes, after 8 s on one step
default_if_no_answer: yes, after 8 s on one step
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: yes — pm:answers.md "4> yes". Apoorva Ankit on Atlas LB-559, 2026-11-10 (comment e_6af36f6f2a78505607d4db65). Each wait says its own line after "Still working.", as the prototype has it; Compare's is the one asked about
```

```question
id: q.loading-upload-slow-line
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: A request takes only Word files, so the sample app's upload slow line about scanned files is never true. What does the upload card say after 8 s on one step? (LB-571)
options: ["Long contracts can take up to a minute." (recommended); the sample app's words about scanned files; no slow line on upload]
recommended: "Long contracts can take up to a minute."
default_if_no_answer: "Long contracts can take up to a minute."
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: A, Long contracts can take up to a minute. — pm:answers.md "true for a Word file, not the sample app's line about scanned files". Apoorva Ankit on Atlas LB-571, 2026-11-17
```

```question
id: q.loading-cards-for-flows-not-built
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: Four waits with a working card in the sample app are on flows the app does not have (ask for an approval, look up the other side, send the standard NDA to sign, an email into a request), and so are Read the summary again and Export requests. When do they get their card? (LB-571)
options: [add each card when its flow is built, on that flow's ticket (recommended); build these flows now, inside LB-571; drop these cards]
recommended: add each card when its flow is built, on that flow's ticket
default_if_no_answer: add each card when its flow is built, on that flow's ticket
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: A, each card comes with its flow's own ticket — pm:answers.md "is added when that flow is built, on that flow's ticket". Apoorva Ankit on Atlas LB-571, 2026-11-17
```

```question
id: q.loading-reading-card-close
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: A failed "Reading the request" card shows a red step with Try again. The sample app also shows Close but never says what it does. What does the app offer? (LB-571)
options: [Close fades the card and the box says it could not read the request, with Read again (recommended); Close fades the card and leaves the box empty; no Close, only Try again]
recommended: Close fades the card and the box says it could not read the request, with Read again
default_if_no_answer: Close fades the card and the box says it could not read the request, with Read again
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: C, no Close, only Try again — pm:answers.md "a failed "Reading the request" card has no Close, only Try again". Apoorva Ankit on Atlas LB-571, 2026-11-17
```

```question
id: q.loading-words-while-a-file-opens
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: The sample app's file screen says "Opening the PDF…" while a file opens, but its motion notes say a loader is a plain ring with no words. Which does the app show on the Request, saved contracts and file screens? (LB-571)
options: [words, as the file screen shows them (recommended); the plain ring with no words]
recommended: words, as the file screen shows them
default_if_no_answer: words, as the file screen shows them
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: A, words: Opening the PDF… for a PDF and Opening the document… for a Word file — pm:answers.md "while a file opens it says so in words". Apoorva Ankit on Atlas LB-571, 2026-11-17
```

```question
id: q.loading-pages-and-tables
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: The sample app's pages and tables hold made-up data and never wait, so they show no loading state to copy. Every list page, Settings and the menus read real data and do wait. What do they show meanwhile? (LB-571)
options: [the plain ring alone (recommended); pale empty rows in the shape of the table; the ring with words beside it, like "Loading the list…"]
recommended: the plain ring alone
default_if_no_answer: the plain ring alone
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: C, the ring with words beside it, like Loading the list…; carried by word.ring — pm:answers.md "shows the ring with words beside it, like "Loading the list…"". Apoorva Ankit on Atlas LB-571, 2026-11-17
```

```question
id: q.loading-counts-before-their-answer
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: A number beside a tab or in a table (the Playbooks list's All, Yours and Shared with you, the Repository's All, the Skills count, a playbook's clause count) is read after the page opens. Before its first answer, what does its place show? The Intake list keeps its faint 0 (legal-request.r.the-intake-list-counts-what-the-server-counts). (LB-571)
options: [the ring alone in the number's place, no words, as built; a faint 0, as the Intake list shows; the ring on the Intake list too, which changes its rule]
recommended: the ring alone in the number's place, no words, as built
default_if_no_answer: the ring alone in the number's place, no words, as built
door: two-way
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.loading-download-toast
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: Download on a playbook's row reads its clauses (or its published version) before the Word file is saved. On a slow line that takes seconds and nothing on screen changes. What shows meanwhile? (LB-571)
options: [a toast "Preparing the download…" until the file is saved or the read fails, as built; nothing, as before; the ring on the row's menu button]
recommended: a toast "Preparing the download…" until the file is saved or the read fails, as built
default_if_no_answer: a toast "Preparing the download…" until the file is saved or the read fails, as built
door: two-way
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.loading-share-title-before-the-name
blocks: [legal-request.r.every-wait-shows-the-working-card]
ask: The playbook Share dialog's title names the playbook. While the playbook is still being read the name is not known yet, and the title said "Share “Untitled playbook”". What does it say until the name comes? (LB-571)
options: [Share alone, then Share “<name>”, as built; Share “Untitled playbook”, as before; the ring in the name's place]
recommended: Share alone, then Share “<name>”, as built
default_if_no_answer: Share alone, then Share “<name>”, as built
door: two-way
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.working-card-compare-counts
blocks: [screen.request-page.compare-pending]
ask: The Compare card's Lining up the clauses and Marking every change should tick with the clause and change counts, but `Legal Document | Compare` sends none back. Show dummy counts, as the prototype shows counts, or no counts? (LB-559)
options: [dummy counts, as the prototype shows, with no backend change; no counts until Compare sends them; Compare sends real counts (a backend change)]
recommended: no counts until Compare sends them
default_if_no_answer: no counts until Compare sends them
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: dummy counts — pm:answers.md "3> dummy for all". Apoorva Ankit on Atlas LB-559, 2026-11-10 (comment e_6af36f6f2a78505607d4db65). Not the recommended option. Carried by screen.request-page.compare-pending; the counts the card shows are not real
```

#### legal-request.r.the-first-read-shows-the-working-card · Clavia's first read of a request, an email into it included, shows the working card in the AI summary's place
**While** `Legal Intake | Request Summary` gives its first answer for a request, **the system shall** show the working card in the AI Summary block on the Overview tab: Reading the request, with the request's number and who asked under it, or, for a request that came in by a channel, Reading <first name>’s email (Gmail) or Reading <first name>’s <channel> message, with the channel and how many attachments under it; then Reading what was asked (Reading the message, for a channel) ticked with the request type, Reading <first document> ticked with its version, or Checking documents and signatures ticked with none yet when there is no document, and Writing the summary. **If** the read fails, **then the system shall** turn the running step red with the reason and offer Try again, which reads the summary again; a refusal shows no card and no box, as before.

```rule
id: legal-request.r.the-first-read-shows-the-working-card
ears: complex
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.summary, legal-request.f.source, legal-document.f.versions]
cases: [call-fails]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.working-card-which-waits, q.working-card-on-a-failure]
examples: [legal-request.x.an-email-request-is-read-for-the-first-time]
proofs: []
sources:
  - pm:answers.md "1> all"
  - pm:answers.md "2> a red step with Try again"
  - proto:src/modules-work.js "title: ch ? `Reading ${first}’s ${/mail/i.test(ch) ? 'email' : ch + ' message'}` : 'Reading the request',"
  - proto:src/modules-work.js "['Writing the summary', '']],"
  - proto:src/modules-work.js "slow: 'Attachments take longer to read.',"
  - fe:clavia/shared/waitCards.ts "{ label: 'Writing the summary' },"
  - fe:clavia/intake/RequestPage.tsx "{!summary && !summaryRefused && (summaryFetching || summaryFailed) && ("
  - fe:clavia/intake/ReadingCard.tsx "export function ReadingCard({"
```

**Built 2026-11-11 (LB-559).** The read answers once, so its three steps move on one every 0.9 s
and Writing the summary keeps turning until the answer; Still working. Attachments take longer to
read. shows after 8 s. The card shows while no answer is on hand, which is each fresh open of the
page; an answer the page already holds shows the box at once, and a person refused the summary sees
the card only until the refusal answers, and a stale line being rewritten still has no card, as before. An
email into a request is this same first read, in the email's words: the app has no wait of its own
when a request arrives by email, so the card is the one it shows. Gmail reads email and Outlook
reads Outlook message, as the prototype words it.

```example
id: legal-request.x.an-email-request-is-read-for-the-first-time
rules: [legal-request.r.the-first-read-shows-the-working-card]
case: call-fails
states: []
given:
  - RQ-1041 came in by Gmail from Sofia, an NDA, with two attachments, the first Vantage SLA at v1, and no summary read yet
when: Priya opens RQ-1041 and the summary read fails once
then:
  - the AI Summary block shows the working card, Reading Sofia’s email, with Gmail · 2 attachments under it
  - Reading the message ticks with NDA, Reading Vantage SLA ticks with v1, and Writing the summary turns
  - the failure turns Writing the summary red with the reason; Try again reads the summary again, and when it answers the box shows the summary in the card's place
proof: none
```

#### legal-request.r.the-app-carries-the-prototypes-signing-surface · The app owes the whole signing surface: the artifact's send flow, and the envelope management only her prototype holds
**The system shall** give legal, in the app, the whole signing surface of section 10 of the 2026-10-30 Intake spec (`prd-work/spec/requests-prd-2026-10-30.md`, §10.1 to §10.7), which this rule points at rather than restates — and where the two prototypes differ, **the senior lead's artifact is the reference for the signing flow** (the PM's word of 2026-11-02): its Send dialog shows the document at a chosen version, the counterparty as signer level one with an editable signer, and our side as the next level named by the default with no rule matching in Part 1, sending with DocuSign. The envelope management of §10.4–10.5 — the card with a row per signer and the one next thing to do (Approve, Remind or Sign now) on each row, reminders that can be undone, a recorded decline with its reason, the void — exists today only in the PM's prototype, from `proto:src/modules-work.js "(Approve, Remind, Sign) sits on the row"` onward, and stays owed with the rest.

```rule
id: legal-request.r.the-app-carries-the-prototypes-signing-surface
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.signed-count]
cases: []
states: []
status: unknown
decision: none
questions: [q.legal-request-what-is-left-of-the-prototypes-signing-surface]
level: main
examples: [legal-request.x.the-envelope-card-the-prototype-shows]
proofs: []
sources:
  - pm:answers.md "yes it has to reach and repo too"
  - pm:answers.md "all the signing features currently present"
  - pm:answers.md "the artifact for signing flow"
  - proto:src/modules-work.js "(Approve, Remind, Sign) sits on the row"
```

**None of it exists in the app.** Its entire signing surface today is one comment on a label helper — `fe:clavia/intake/requestDocuments.ts "Out for signature or signed, Word gets"` — and no Send dialog, no envelope card and no Remind, Void or Sign-now control exists anywhere under the app's source. What makes that a gap rather than a cut is the PM's ruling of 2026-11-01 (q.legal-request-signing-surface-is-the-prototypes), whose "and repo too" names both builds, the platform-built app and this repo's app. `f.the-app-has-no-signing-surface` in `prd-work/findings.md` is the gap row. The send's own defect — the deployed run falling back to Clavia e-sign with no connection test — stays on legal-request.f.envelopes and `f.the-send-defaults-to-clavia-e-sign-and-checks-no-connection`, and the deployed signing run's own page is still a not-written row on the document's page, so neither is restated here.

**Where it is in the app since LB-540.** There is no Signatures tab: the PM asked for it to go (pm:request-2026-11-10-lb-540-remove-signatures-tab.md "Remove signatures tab from the tab groups") and chose where its parts went (dec.2026-11-10.signing-moves-to-the-document-row-and-menu). Each document's row carries its newest envelope's chip, the signers on hover and the warnings (screen.request-page.doc-signing-chip, screen.request-page.doc-signing-warning), and its ⋯ menu carries Remind signers, Change signer…, Send again, and Download certificate (screen.request-page.doc-menu-remind-signers and the rows after it). Void signature request was there too until LB-890; since then Void and Edit is the menu's one void (dec.2026-11-16.void-and-edit-is-the-one-void). The envelope card of the example below is the prototype's, not the app's.

```example
id: legal-request.x.the-envelope-card-the-prototype-shows
rules: [legal-request.r.the-app-carries-the-prototypes-signing-surface]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 is Out for signature, with one envelope out to two signer levels and nobody signed yet
when: Grace, who holds it, opens RQ-1052 in the app
then:
  - the envelope card is on the page with a row per signer, the one next thing to do on each row and the rest in its row menu
  - Remind on a waiting signer stamps the reminder and offers Undo, and the undo takes the stamp and its activity line back
  - recording a decline and voiding the envelope are both reachable from the card, the way the prototype offers them
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: a request is made by legal-intake-settings.legal-intake-create-request, whose page sits under the settings row because it takes the row's counter; a chat draft is made by legal-request.legal-intake-update-draft | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Legal Intake \| Create Request" |
| update | n/a: a request's fields are changed by legal-activity.legal-intake-update-field, whose page sits under the thread because every change writes a line there | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Legal Intake \| Update Field" |
| delete | legal-request.delete | pm:answers.md "away for good at once" |
| archive | n/a: the store declares no archived state; a hidden request is the deleted flag, not an archive | be:entities/ENTITY_TYPE/legal_request_29.json "status" |
| restore | n/a: a deleted request is gone for good under dec.2026-10-28.delete-is-a-hard-delete; the Undo the deleted flag offers is the gap the PM named | pm:answers.md "so the Undo goes" |
| move | n/a: a request has no field naming a folder or a workspace, so there is nowhere to move it | be:entities/ENTITY_TYPE/legal_request_29.json "One request the business made to legal" |
| copy | n/a: no automation writes a request from another one; a second ask is a second request | be:entities/ENTITY_TYPE/legal_request_29.json "One request the business made to legal" |
| merge | n/a: two requests are linked through `linkedTo`, never merged into one row. A second channel ask that joins a first one never becomes a request at all (legal-request.join-channel-ask), so no two rows are merged | be:entities/ENTITY_TYPE/legal_request_29.json "linkedTo" |
| update a chat draft | legal-request.legal-intake-update-draft | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json "Legal Intake \| Update Draft" |
| notice a message in a channel that may be an ask | legal-request.notice-channel-ask | pm:answers.md "a message becomes an ask when legal is mentioned in it or the app is tagged" |
| read a channel ask and say what it is | legal-request.read-channel-ask | pm:answers.md "being tagged starts a reading and not a request" |
| answer a general channel ask in the thread | legal-request.answer-channel-ask | pm:answers.md "A general ask is answered in the thread and the person is asked whether that did" |
| ask for what a contract request is missing before the confirm | legal-request.ask-for-missing-details | pm:request-2026-11-25-ask-for-missing-details.md "Before the confirm, Clavia asks in the thread for what a contract request needs (counterparty, our template or their paper, due date if any), then shows the confirm with everything filled in" |
| raise a request from a channel ask | legal-request.raise-from-channel | pm:answers.md "a reply in the thread with the request number and a link, and the thread stays joined" |
| reply to a mail ask first | legal-request.reply-to-mail-ask | pm:answers.md "Email is the same shape, replying first basis the request type and confirmation" |
| raise a request from a confirmed mail ask | legal-request.raise-from-mail | pm:request-2026-11-24-intake-by-email.md "which of two kinds of request" |
| ask for the details of a mail that does not say what it needs | legal-request.ask-for-mail-details | pm:request-2026-11-24-intake-by-email.md "Clavia replies asking for the details." |
| turn away a mail that is not a legal matter | legal-request.turn-away-mail | pm:request-2026-11-24-intake-by-email.md "Clavia replies saying who to ask instead." |
| join a second ask to the first request | legal-request.join-channel-ask | pm:answers.md "a second ask from the same person about the same thing within a short window joins the first" |
| lift a joined ask out into its own request | legal-request.lift-out-joined-ask | pm:answers.md "the joined line can be lifted out into a request of its own" |
| offer two ways in to an ask with no subject | legal-request.offer-two-ways-to-ask | pm:request-2026-11-21-slack-form-and-updates.md "When someone asks Clavia to create a request without saying what it's for, Clavia replies with two options:" |
| open the Slack request form | legal-request.open-slack-form | pm:request-2026-11-21-slack-form-and-updates.md "The form opens from Slack's create shortcut, or from the option Clavia gives in section 1." |
| submit the Slack or Teams request form | legal-request.submit-slack-form | pm:request-2026-11-21-slack-form-and-updates.md "Submitting raises the request." |
| post the request-created message | legal-request.post-request-created-message | pm:request-2026-11-21-slack-form-and-updates.md "The message shows the request number and its key details." |
| read | legal-request.answer-update-ask | pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status. Nothing is added to the request." |
| hear each new Slack message | legal-request.listen-to-slack | pm:answers.md "a direct mention anywhere the app can see" |
| hear each new Teams message | legal-request.listen-to-teams | pm:answers.md "anywhere, in any channel or thread or mail" |
| hear each new mail in legal's Outlook mailbox | legal-request.listen-to-outlook | pm:answers.md "Email is the same shape" |
| hear each new mail in legal's Gmail mailbox | legal-request.listen-to-gmail | pm:answers.md "Email is the same shape" |
| match a channel sender to an app user | legal-request.match-channel-sender | pm:answers.md "match on the email address the channel gives" |
| start the channel agent with its tools | legal-request.start-channel-agent | pm:answers.md "the playbooks and the standard clauses, and the executed contracts" |
| save the channel thread on the request | legal-request.save-channel-thread | pm:answers.md "the thread stays joined" |
| show the prompt starters of a Teams 1:1 chat | legal-request.show-teams-prompt-starters | pm:request-2026-11-25-teams-intake.md "Teams shows Clavia's prompt starters instead of a welcome message" |
| open the request form inside Teams | legal-request.open-teams-form | pm:request-2026-11-25-teams-intake.md "The form opens inside Teams." |
| answer an edit of the Teams post or Slack message that raised a request | legal-request.answer-an-edited-post | pm:request-2026-11-25-teams-intake.md "If the person edits their original post, the request doesn't change." |
| send a Teams Reply in a 1:1 chat to its request | legal-request.route-teams-chat-reply | pm:request-2026-11-25-teams-intake.md "The reply goes to that message's request." |
| send each person a daily digest of their requests | legal-request.send-daily-digest | pm:request-2026-11-27-assignment-and-daily-digest.md "tasks assigned to that person is comes as daily digest" |

## 11. History rule
Almost every write to a request puts a row on its activity thread, which is its own record and its own page. One row covers those that do, because they all write the same record the same way: the run works out the line, writes the change, and writes the line. The exception is the draft-building run, legal-request.legal-intake-update-draft, which writes a request over and over while it is still a draft and leaves no line at any point — see legal-request.legal-intake-update-draft.r.a-draft-leaves-no-trail.

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-request.history.activity | legal-intake-settings.legal-intake-create-request, legal-activity.legal-intake-update-field, legal-activity.legal-intake-add-note | one `legal_activity` row per write, of a kind from [kinds-legal-activity-ev.md](../kinds-legal-activity-ev.md), carrying who acted and the change in words | legal-request.f.submitter · legal-request.f.assignee-name · legal-request.f.title | yes, for ever: the submitted row carries the submitter map it copied, and an assign line carries the owner's name inside its words, so the thread reads the same after any platform user has gone. dec.2026-10-29.nothing-is-masked-access-is-the-protection keeps both there with nothing to mask them and nothing to take them out | for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "Map submitter = [userId: channelAsk ? str(p.submitterUserId) : userId" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "act('unassigned this', 'assign')" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-request.keep.for-ever | A request and its activity thread are kept for ever, and nothing sweeps either away on a timer: dec.2026-10-29.kept-for-ever-and-only-free-text-masked settled that there is no keeping period and so no end of one, and settled that a member's name stays on the record because a member is staff acting in their job. That decision also had the free text masked when a request was done; **that half of it was replaced the same day** by dec.2026-10-29.nothing-is-masked-access-is-the-protection, so nothing is masked at all now, at completion or ever, and who may reach a request is the protection instead. Nothing is erased either: no operation takes a person's name or an email address or a typed word out of a row that holds one, and none is to be built for now, so a request to be forgotten cannot be met today. The one erasure that exists is a legal admin deleting the request outright under dec.2026-10-28.delete-is-a-hard-delete, which takes the request, its thread, its documents and their versions at once; the Deleted flag this record carries is not that erasure, and pm:answers.md "the soft-delete flag is not what Delete means" says so. This record makes the exposure wider than it was when any of that was weighed, and pm:answers.md "The wider exposure is accepted and is to be recorded where a reader will meet it, not softened" is why it is written here plainly: people are copied onto the row rather than pointed at, so a name and an email address sit on every request and a name sits on every deal-team entry and in every assign line, with no reference left for an erasure to follow. | duty.intake-keep-request | pm:answers.md "a request and its activity thread are kept for ever and nothing sweeps them away" · pm:answers.md "the name of a member stays, because a member is staff acting in their job" · pm:answers.md "masking is the wrong tool and it is dropped" · pm:answers.md "nothing takes a name out: it stays" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-request.conflict.soft-delete | the PM decided a delete takes the request away for good (dec.2026-10-28.delete-is-a-hard-delete), and on 2026-10-29 confirmed it stands and that the code is the gap | the code that runs today deletes nothing: `Legal Intake \| Update Field` sets `removed` to true, the list stops showing the request, and false is the toast's Undo. No screen sends it: since 2026-11-04 both Delete controls call the hard delete of legal-request.delete | q.obj-lb-request-delete-code-soft-deletes | pm:answers.md "the decision stands and the code is wrong" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "a soft delete the list stops showing" |
| legal-request.conflict.same-names-different-shapes | seven column names on this record are the same words another page of this book already uses for a stored column, and the shapes do not agree. `counterparty`, `deal` and `submitter` are embedded objects here and were keys on the retired record, so the same name is a lookup on one page and a shape of its own on another. `stage` is a position counted from zero here and was a named rung there. `source` is a closed list here and plain words on a document. `assignee` is marked personal here and not on a comment. `contractId` points at a record the Contracts part will page, and three live pages each describe that target in their own words | STRUCTURE.md's rule is that one JSON shape stored on two things is a thing of its own, and that one stored name carries one type, one personal mark and one target wherever it appears. Neither holds across these seven. Which of them is a real shared shape to be split out, which is two columns that merely share a word, and which is only a page needing to be brought into line, is not readable from any file: the store declares the columns apart and no code treats them as one | q.legal-request-same-names-different-shapes | be:entities/ENTITY_TYPE/legal_request_29.json "counterparty" · be:entities/ENTITY_TYPE/legal_request_29.json "deal" · be:entities/ENTITY_TYPE/legal_request_29.json "submitter" |
| legal-request.conflict.due-source-values | the column describes itself as holding one of four values — a rule, a type's default, a person by hand, or the agent — and declares no list, so nothing stops a fifth | pm:answers.md "the source records the requester" settled that when a requester asked for a date and the matched rule's floor overrode it, the source is to record the requester, so that the missing-details check stops asking for a date they have already given. There is no requester among the four the column describes. Settled by pm:answers.md "leave it a plain string and let each writer choose its own word": `requester` is written as a word of its own, and the four stay a description, not a list | q.legal-request-due-source-values | be:entities/ENTITY_TYPE/legal_request_29.json "rule \| type_default \| manual \| agent: what set due" |

## 14. Open questions


```question
id: q.legal-request-a-person-is-one-team-and-one-role
blocks: [legal-request.r.a-person-is-one-team-and-one-role]
ask: Is "Legal" a role a person holds, or the team they are on? The book has said both: a Teams × Roles matrix in one place, and "holds a Legal role" in others, as though Legal were a fourth role beside Admin, Senior and Junior.
options: [a team: two teams, Legal and Non-Legal, with Admin, Senior and Junior inside each, and every gate decided from that pair; a role: Legal is a role a person holds, as several pages have it; both, because the platform really does carry a Legal app role beside the Legal team]
recommended: a team: two teams, Legal and Non-Legal, with Admin, Senior and Junior inside each, and every gate decided from that pair
default_if_no_answer: a team: two teams, Legal and Non-Legal, with Admin, Senior and Junior inside each, and every gate decided from that pair
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option — pm:answers.md "Legal and Non-Legal are teams, not roles". She said it twice, on 2026-11-17: first of Playbooks, pm:request-2026-11-17-playbook-roles-and-teams.md "there is no legal role some features hsve legal role as well as some have non leal role there legal and non legal teams", and again when the Intake permissions were read back to her. So the grid is six kinds of person and nothing else, and the actors in [actors.md](../../part-0-front/actors.md) are shorthands for cells of it
```

```question
id: q.legal-request-whether-the-role-gated-actions-move-to-the-team
blocks: [legal-request.r.a-person-is-one-team-and-one-role]
ask: Four gates read the app's Legal role rather than the Legal team: Open in Word, a document's Delete, New Playbook, and the contract Review screen's controls. A person can hold that role without being on the team, and somebody on the team can lack it. Should all four move to the team, so a person's team and role decide everything?
options: [all four move to the team, in any role, so the team is the only test anywhere; all four move to the team, but each keeps a role floor to be named per action; they stay on the app role, and the app role is kept as a second membership the Settings page manages]
recommended: all four move to the team, in any role, so the team is the only test anywhere
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: none of the three options as written — pm:answers.md "all four read the Legal side role like every other gate". Harshal Kotti chose it on 2026-11-19, when a person's side and level became two app roles given by one of six teams, so there is no Legal team and no Legal app role left for a gate to choose between. Decided by dec.2026-11-19.side-and-level-roles-given-by-six-teams; carried by legal-request.r.a-person-is-one-team-and-one-role and legal-request.r.which-gates-read-the-team-and-which-the-app-role
```
```question
id: q.legal-request-the-counterpartys-person-stays-contact
blocks: [legal-request.f.contact]
ask: Clavia asks for the person signing for the other side and its summary calls them the counterparty signatory, but the request card shows them as Contact and Details as Their contact (LB-471). What should the counterparty's person on a request be called?
options: [Signs for them on the card and Their signatory on Details; keep Contact and Their contact, as the book and the prototype have it, since for an Advice or review request the person may answer rather than sign; Signs for them on an NDA or a signature request and Contact on the rest]
recommended: Signs for them on the card and Their signatory on Details
default_if_no_answer: keep Contact and Their contact
door: two-way
who: Aashima Chopra
status: answered
answer: keep Contact and Their contact — pm:answers.md "keep B option"
```

```question
id: q.legal-request-follower-is-the-stakeholder
blocks: [legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both, legal-request.f.followers, legal-request.f.deal-team]
ask: The 2026-10-30 Intake spec offers a Following view and an Add a stakeholder control, and says nothing anywhere about what makes somebody a follower — there is no Follow control, no action that follows, and no notification described as a follower's. The record meanwhile keeps two lists of people. Is following a thing of its own, or is it what being on the deal team already means?
options: [a follower is a stakeholder: Add a stakeholder is the Follow control, the Following view is the open requests where you are on the deal team and are not the owner, and one list of people carries both parts; following is its own thing: a Follow control is built on the row and the request page, the follower list stays as the record of it, and somebody may follow a request without being on its deal team; the deal team is the record and a Follow control is built that writes into it, so the control is new and the store is not]
recommended: a follower is a stakeholder: Add a stakeholder is the Follow control, the Following view is the open requests where you are on the deal team and are not the owner, and one list of people carries both parts
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option, and the recommended one — pm:answers.md "follower is same as stakeholder", with pm:answers.md "Add a stakeholder is the Follow control, and the Following view is the requests where you are on the deal team and are not the owner". It is a restatement and not a reversal: pm:answers.md:9 and pm:answers.md:10 put a follower and a stakeholder in one record on 2026-10-28, and pm:answers.md:28 moved that one record to lists on the request on 2026-10-29 without ever splitting the two parts, so what moved across those answers was the store and never the identity. The consequence is a code defect rather than a further question — pm:answers.md "the two the store keeps side by side are a duplication for the developers to close" — and f.two-lists-hold-one-set-of-people-and-only-the-wrong-one-is-reachable in prd-work/findings.md has it with both halves verified. The spec's section 7.1 and section 8.10 are what this departs from, and the senior lead was not asked about either, so nothing of this rests on him and no claim is made here about whose word would carry; a later push to make following its own concept is unsettled
```

```question
id: q.legal-request-signing-service-default
blocks: [legal-request.f.envelopes]
ask: A signature request records which of three services carried it — Clavia's own e-sign, DocuSign or Adobe Acrobat Sign — as a free string with no list declared. The deployed signing run uses Clavia e-sign whenever the caller names nothing, and never tests that a service is connected before it sends. Which service is the default when no signing rule names one, and may a send go out at all while that service is not connected?
options: [DocuSign is the default, and nothing can be sent for signature until an admin has connected it; Clavia e-sign is the default, as the deployed run already does, with DocuSign offered only where a signing rule names it; no default at all: every send names its service, and the dialog refuses until somebody picks one]
recommended: DocuSign is the default, and nothing can be sent for signature until an admin has connected it
default_if_no_answer: Clavia e-sign is the default, as the deployed run already does, with DocuSign offered only where a signing rule names it
door: two-way
who: the senior lead, Abhishek Singh
status: answered
answer: the first option, and the recommended one — pm:answers.md "DocuSign is the default signing service", with pm:answers.md "nobody can send for signature until DocuSign is connected". He answered it twice in his ruling of 2026-10-30, as his 13 and again as his 15 (pm:ruling-2026-10-30-abhishek.md "Use Docusign as default"), and a third time when he narrowed everything else in that ruling back to the PM's own answers and carved this one out: pm:ruling-2026-10-30-abhishek.md "accept apoorva's stance in all except for docusign one". Apoorva has no answer on the signing service, so nothing of hers is overridden. dec.2026-10-30.docusign-is-the-default-signing-service carries it, legal-request.f.envelopes is the row that says it, and the deployed fallback to Clavia e-sign with no connection check is now a defect rather than the product's behaviour: pm:answers.md "the deployed send defaulting to Clavia e-sign with no connection check is the gap, not the target". What a connected DocuSign actually does — the grant, the envelope, the webhook events, the signed copy and the five disconnect cases — is a chapter nobody has written, and this answer settles only the default it will be written against
```

```question
id: q.legal-request-platform-user-target
blocks: [legal-request.l.submitter, legal-request.l.deal-team-member, legal-request.l.assignee, legal-request.l.followers]
ask: Three keys on a request name a person by their platform user id: the submitter inside the submitter map, each deal-team entry, and the owner. The owner's column declares a foreign key to the platform's own USER reference and declares it unenforced; the other two declare nothing at all. What is on the other end of these keys, as far as this book is concerned?
options: [the platform's own user record, which this app does not store and this book does not page, so each row is data with an outside handle and not a link into this app; the legal team's member record, which Settings keeps, so each row is a link into this app and a member going should be answered for; both, with the platform key kept beside a member row the adapter matches it to]
recommended: the platform's own user record, which this app does not store and this book does not page, so each row is data with an outside handle and not a link into this app
default_if_no_answer: the platform's own user record, which this app does not store and this book does not page, so each row is data with an outside handle and not a link into this app
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen; this book asserts no target
```

```question
id: q.legal-request-deal-owner-target
blocks: [legal-request.l.deal-owner]
ask: The deal facts embedded on a request carry an owner's user key beside the deal's CRM key. Whose system is that owner key from — the platform's users, like the three keys on the request itself, or the CRM the deal came from, like the key next to it?
options: [the CRM's own user, so the pair of keys belongs together and neither is a link into this app; the platform's user, so it is the same kind of key as the submitter and the owner of the request; nothing stored yet: no code writes it, and the column is to come out rather than be answered for]
recommended: the CRM's own user, so the pair of keys belongs together and neither is a link into this app
default_if_no_answer: the CRM's own user, so the pair of keys belongs together and neither is a link into this app
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen; this book asserts no target
```

```question
id: q.legal-request-crm-id-target
blocks: [legal-request.l.deal-crm, legal-request.l.contact-crm]
ask: The deal facts and the other side's contact each carry a CRM key. Does this app keep a record either of them could point at, or are they outside handles kept so a reader can open the row in the CRM?
options: [outside handles only, so each is data and not a link into this app; a stored record of the deal and of the contact, which the older layer kept, so each is a link into this app; outside handles for now, with a question for the Contracts part when a deal record is written]
recommended: outside handles only, so each is data and not a link into this app
default_if_no_answer: outside handles only, so each is data and not a link into this app
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen; this book asserts no target
```

```question
id: q.legal-request-draft-undeclared-fields
blocks: [legal-request.f.no-deal, legal-request.f.draft-files]
ask: Update Draft writes noDeal and draftFiles onto a request with the shape check turned off, and neither is declared on legal_request. So a later edit that checks the shape is refused: a title edit of a Submit with AI draft failed with HTTP 500 (LB-338). Should both fields be declared, or should the run stop writing them?
options: [add both fields to the legal_request record: noDeal and draftFiles are declared (recommended); stop writing both fields from Update Draft]
recommended: add both fields to the legal_request record: noDeal and draftFiles are declared
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "Add both fields to the legal_request record", decided as dec.2026-11-05.a-draft-declares-no-deal-and-draft-files. Done on orbit UAT on 2026-11-05 as legal_request version 4
```

```question
id: q.legal-request-undeclared-json-shapes
blocks: [legal-request.f.thread, legal-request.f.first-pass, legal-request.f.obligations]
ask: Three columns on a request hold free JSON with no keys declared and nothing in the code that reads an entry: the thread the ask arrived in, which the create run copies through whole; the first pass, which nothing writes at all; and the obligations, which the change-one-field run stores whole without looking inside. Because the shapes are unreadable, each is marked personal on the cautious side and none of them can be said to hold an id or not. What is each one's shape?
options: [declare each shape on the object, so a reader and a check can both see what is in it and whether a key points at a record; leave them as free JSON and say in the book that the shape is the callers' to agree, which means no personal mark and no link row on any of them can ever be verified; take out the two nothing writes — the first pass and the obligations — and declare only the thread]
recommended: declare each shape on the object, so a reader and a check can both see what is in it and whether a key points at a record
default_if_no_answer: leave them as free JSON and say in the book that the shape is the callers' to agree, which means no personal mark and no link row on any of them can ever be verified
door: two-way
who: the PM, Apoorva Ankit, with the developers who own the object
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen; this book asserts no target
```

```question
id: q.legal-request-resolved-by-meaning
blocks: [legal-request.f.resolved-by]
ask: A request has a Resolved by column. It is declared with a title and nothing else, no automation writes or reads it, and the frontend does not carry it, so what it is for could not be read off any file. What does it hold?
options: [who finished the ask, as a person, which makes it personal and a second copy of a name on the row; how the ask was finished, as a word like Clavia or a lawyer, which the handling column already holds in another form; nothing: it is left over, and it comes out]
recommended: nothing: it is left over, and it comes out
default_if_no_answer: nothing: it is left over, and it comes out
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option, not the recommended one — pm:answers.md "who finished the ask, as a person, which makes it personal and a second copy of a name on the row". Not the developers' call this time; the PM named the first option directly
```

```question
id: q.legal-request-same-names-different-shapes
blocks: [legal-request.conflict.same-names-different-shapes, legal-request.f.counterparty, legal-request.f.deal, legal-request.f.submitter, legal-request.f.stage, legal-request.f.assignee, legal-request.f.contract-id, legal-request.f.source]
ask: Seven stored names on a request are also stored names on another page of this book, with a different shape on each: the counterparty, the deal and the submitter are embedded objects here and were keys on the retired record; the stage is a position counted from zero here and was a named rung there; the source is a closed list here and plain words on a document; the owner is marked personal here and not on a comment; and the contract key is described three different ways on three live pages. What does the book do with them?
options: [treat each one as two different columns that happen to share a word, because the retired record and this one are two stores and the sibling pages describe their own columns, and bring only the three live legal pages into line with each other; split the three embedded shapes — the person, the counterparty facts and the deal facts — into things of their own, which is what the structure rule asks for, and leave the rest as columns that share a word; declare the shared shapes on the object so the store itself says they are the same, and page each one, which is the same answer as the one above with the store changed to match]
recommended: treat each one as two different columns that happen to share a word, because the retired record and this one are two stores and the sibling pages describe their own columns, and bring only the three live legal pages into line with each other
default_if_no_answer: treat each one as two different columns that happen to share a word, because the retired record and this one are two stores and the sibling pages describe their own columns, and bring only the three live legal pages into line with each other
door: two-way
who: the PM, Apoorva Ankit, with the developers who own the objects
status: answered
answer: the recommended option, by default — pm:answers.md "no idea — take the default: treat each one as two different columns that happen to share a word"
```

```question
id: q.legal-request-due-source-values
blocks: [legal-request.conflict.due-source-values, legal-request.f.due-source]
ask: The due source column describes four values in its own description — a rule, a type's default, a person by hand, and the agent — and declares no list, so nothing checks what is written. The answered intent is that the source records the requester whenever they asked for a date, even when the matched rule's floor overrode it, and there is no requester among the four. Nothing writes the column today. Which values does it hold, and are they a declared list?
options: [the four in the description plus a requester, declared as a pick list so nothing else can be written; the four in the description only, with the requester's own date kept in a column of its own instead, which is where the answered intent already puts it; leave it a plain string and let each writer choose its own word, which means no screen can ever rely on the value]
recommended: the four in the description plus a requester, declared as a pick list so nothing else can be written
default_if_no_answer: the four in the description only, with the requester's own date kept in a column of its own instead, which is where the answered intent already puts it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the third option, not the recommended one — pm:answers.md "leave it a plain string and let each writer choose its own word, which means no screen can ever rely on the value". No declared list; the column stays free text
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
status: answered
answer: the recommended option, in the PM's own simpler words — pm:answers.md "let us be very simple in our approach about accessibility: a person who is a requester, a person who is the attorney, deal team / stakeholders are the only ones who would be able to see the intake / request row in their dashboard per request. There is no complexity here". Legal (the attorney role, not only the one request is assigned to) reads every request; the requester and the deal team/stakeholders read only the requests they are on, at the row level — what sub-parts of a request's own rows and documents each of those readers sees further in is the separate, already-settled split (pm:answers.md:21, pm:answers.md:71), not reopened here. Anybody else reads nothing and is told nothing. Carried by legal-request.r.who-may-read-a-request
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
status: answered
answer: not a PM decision — pm:answers.md "this is a platform level thing let it be". The PM declines to pick among the three options: object permissions, gated automations alone, or leaving the general data source as it is. None of the three is chosen here; whoever owns the tenant's roles decides the mechanism when this is actually built. The open remainder moves to q.legal-request-read-boundary-mechanism-is-the-platforms-call, which this question no longer blocks. See `f.read-boundary-mechanism-is-the-platforms-call` in `prd-work/findings.md`
```

```question
id: q.legal-request-read-boundary-mechanism-is-the-platforms-call
blocks: [legal-request.r.a-read-asks-who-is-reading]
ask: Whatever the answer on who may read, the app cannot enforce it today. Every screen reads through one data source that takes the object's name and the whole filter from the browser, so any signed-in person can send it by hand and read any object, and the same is true of the general create, update and delete data sources. Moving the screens onto reads that go through a gated automation does not close this by itself, because the general data source would still answer. Closing it needs the platform to refuse a direct read of `legal_request`, `legal_activity` and `legal_document` to people outside legal, which is a change to the tenant's roles (object permissions), and then the screens read through gated automations that run on legal's behalf. Which should it be?
options: [take direct read and write of the legal objects away from every role but legal's through object permissions, and move the Intake list, the request page and the requester view onto gated read automations that apply legal-request.r.who-may-read-a-request (recommended); keep the general data source open and move the screens onto gated automations only, accepting that a hand-made call still reads everything; keep things as they are and treat the browser's filters as enough]
recommended: take direct read and write of the legal objects away from every role but legal's through object permissions, and move the Intake list, the request page and the requester view onto gated read automations that apply legal-request.r.who-may-read-a-request
default_if_no_answer: wait
door: one-way
who: whoever owns the tenant's roles — a platform decision, not the PM's, under pm:answers.md:111
status: answered
answer: option 1, the recommended one — pm:answers.md "option 1: every read of a request, its thread, its documents and its comments goes through a gated Legal Intake automation". Decided by dec.2026-11-01.reads-go-through-gated-automations
```

```question
id: q.legal-request-role-visibility
blocks: [legal-request.r.roles-widen-who-may-read]
ask: The 2026-10-31 answer says who is on a request — legal, the requester, the deal team. It gives nobody sight beyond the requests they are on, and it says nothing about roles. Does a role add requests on top of those groups — does a manager see their people's requests, does anybody see all of them — and what does a team membership change about what a shown request looks like?
options: [a Teams by Roles matrix: an Admin sees every request, a Senior their own and their reportees', a Junior only their own, all three may raise one; Legal gets the legal view with no per-document gate and Non-Legal gets the requester view with the activity open to read and reply (recommended); no role layer — the 2026-10-31 groups are the whole answer; roles wait until the developers have mapped them onto the platform's stored roles]
recommended: a Teams by Roles matrix: an Admin sees every request, a Senior their own and their reportees', a Junior only their own, all three may raise one; Legal gets the legal view with no per-document gate and Non-Legal gets the requester view with the activity open to read and reply
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, in the PM's own words — pm:answers.md "Admin views all requests, raises requests and sees all the things inside; Senior views their requests and their junior / reportee requests, raises requests and sees all the things inside of their own and their reportees'; Junior views only their requests and raises requests". Decided by dec.2026-11-01.teams-and-roles-decide-visibility, where the whole matrix is stated once; carried by legal-request.r.roles-widen-who-may-read. It widens pm:answers.md:110 in two directions (Admin sees all; Senior adds reportees) and reverses none of it
```

```question
id: q.legal-request-reporting-line
blocks: [legal-request.r.a-junior-reports-to-one-named-senior]
ask: The role layer gives a Senior their reportees' requests, and the 2026-11-01 request did not say what a reporting line IS — whether a junior reports to one named senior, or every senior in a team sees every junior in that team. Which is it, and when is the line built?
options: [each junior has one named senior, and only that senior sees their requests (recommended); every senior in a team sees every junior in that team, with no named line; the line is left to the developers with the role mapping]
recommended: each junior has one named senior, and only that senior sees their requests
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, answered explicitly — pm:answers.md "each junior has a named senior — but will come later in the flow". The line is part of the model now and its build is deferred to later in the flow, so the code owes nothing for it yet. Decided by dec.2026-11-01.teams-and-roles-decide-visibility; carried by legal-request.r.a-junior-reports-to-one-named-senior
```

```question
id: q.legal-request-signing-surface-is-the-prototypes
blocks: [legal-request.r.the-app-carries-the-prototypes-signing-surface]
ask: The prototype has the full signing machinery — the Send dialog, an envelope card with a row per signer, Approve, Remind and Sign now on each row, undoable reminders, a decline with its reason, a void — and the app has none of it; its whole signing surface is one comment line on a label helper. Section 10 of the 2026-10-30 Intake spec describes the prototype's behaviour in full. Must the app reach the prototype's signing surface, all of it, or is some or all of it a sketch?
options: [the prototype's full signing surface is the target, everything presently in it, for both builds; only the stored side is owed — the deployed signing run and the envelope list — and the screens are a later redesign; the signing surface waits for the Settings chapter to settle signing rules before any of it is a target]
recommended: the prototype's full signing surface is the target, everything presently in it, for both builds
default_if_no_answer: the prototype's full signing surface is the target, everything presently in it, for both builds
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, in her own words — pm:answers.md "yes it has to reach and repo too with all the signing features currently present". Asked in chat on 2026-11-01 against the fact that the repo app's signing surface is effectively nothing while the prototype has the full machinery; "and repo too" names both builds, the platform-built app and this repo's app, and this book documents the repo app, so the rule is written for it with the ruling noted as covering both. legal-request.r.the-app-carries-the-prototypes-signing-surface carries it, pointing at section 10 of the Intake spec rather than restating its tables, and the gap — none of it exists in the app — is f.the-app-has-no-signing-surface in prd-work/findings.md
```

```question
id: q.legal-request-which-prototype-is-the-signing-reference
blocks: [legal-request.r.the-app-carries-the-prototypes-signing-surface]
ask: Two prototypes now exist and they differ on signing. The PM's own prototype holds the envelope management — the per-signer card with Approve, Remind and Sign now on each row, undoable reminders, a recorded decline, the void — and no spec-shaped Send dialog. The senior lead's artifact holds the spec-shaped Send dialog — the document at a version, the counterparty as level one, our side locked by a signing rule with a pointer to Settings — and no envelope management at all. Where they differ, which is the signing-flow reference?
options: [the artifact is the reference for the signing flow, with the envelope management of spec §10.4–10.5 still owed from her prototype; her prototype is the reference throughout, and the artifact's Send dialog is advisory; each build follows its own prototype until the Settings chapter settles signing]
recommended: the artifact is the reference for the signing flow, with the envelope management of spec §10.4–10.5 still owed from her prototype
default_if_no_answer: the artifact is the reference for the signing flow, with the envelope management of spec §10.4–10.5 still owed from her prototype
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, in her own words — pm:answers.md "the artifact for signing flow". Given on 2026-11-02 after the artifact was walked end to end (prd-work/notes/artifact-walkthrough-2026-11-02.md); the same day she settled the two corrections that ride on it, "for now there is no rule to be followed docusign is default", so the Part-1 send shows the default signer with no rule matching and sends with DocuSign, not the artifact's Clavia e-sign footer. The envelope management of spec §10.4–10.5 is not dropped by this: it exists today only in her prototype and stays owed under pm:answers.md:189
```

```question
id: q.legal-request-counterparty-signer-is-remembered
blocks: [legal-request.r.the-counterparty-signer-is-remembered-per-counterparty]
ask: The Send dialog's counterparty signer is a name and an email behind an Edit button. The spec remembers only "the signer from the last envelope" on the same request, so every new request for the same counterparty starts the signer from nothing. Should the signer be remembered across requests, and keyed by what?
options: [per counterparty — first entry stores the name and email against the counterparty, the next send for the same counterparty opens with that signer selected, and a counterparty with none stored gets the empty free form; per request only, as the spec has it; no memory — the free form every time]
recommended: per counterparty — first entry stores the name and email against the counterparty, the next send for the same counterparty opens with that signer selected, and a counterparty with none stored gets the empty free form
default_if_no_answer: per counterparty — first entry stores the name and email against the counterparty, the next send for the same counterparty opens with that signer selected, and a counterparty with none stored gets the empty free form
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, in her own words — pm:answers.md "per counterparty store that name and email, and then fetch it against the counterparty next time and show that selected state; if not present show a free form for the user to enter". Given 2026-11-03 with the UAT signing answers; the same message reaffirms that Settings and routing behaviour stay in the later phase. Where the stored signer lives is the developers' call — the request's counterparty is embedded with no key, and the register's record (OBJ_lb_counterparty, a not-written row) is the natural home — and matching two spellings of one counterparty is the register's problem, not this rule's. Carried by legal-request.r.the-counterparty-signer-is-remembered-per-counterparty
```

#### legal-request.r.the-counterparty-signer-is-remembered-per-counterparty · The counterparty's signer is remembered, per counterparty, across requests
**When** the Send dialog opens for a request whose counterparty has a stored signer, **the system shall** show that signer's name and email already selected on the counterparty's level; **when** the counterparty has none, **the system shall** show the empty free form the Edit button opens; and **when** a person enters or edits a signer there, **the system shall** store that name and email against the counterparty, so the next request for the same counterparty opens with it. A signer is a person's name and email and nothing else here — who signs for our own side is the admin-set Settings value and is not this rule's subject.

```rule
id: legal-request.r.the-counterparty-signer-is-remembered-per-counterparty
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [legal-request.x.the-remembered-signer-comes-back]
proofs: []
sources:
  - pm:answers.md "per counterparty store that name and email"
  - pm:answers.md "fetch it against the counterparty next time and show that selected state"
  - pm:answers.md "if not present show a free form for the user to enter"
```

**Withdrawn with the DocuSign handoff.** There is no signer field in the Send dialog any more, so there is nothing to remember: the person names the counterparty's signer on DocuSign's own prepare page each time. The PM withdrew this, her own ruling of 2026-11-03, on 2026-11-11. What holds now is legal-request.r.the-send-hands-the-documents-to-docusign; this rule is kept as the record of what stood before it.

**None of it exists in either build.** The artifact's Edit opens the free form and remembers nothing
across requests; the repo app has no Send dialog at all (`f.the-app-has-no-signing-surface`). This
refines spec §10.1, which remembers only the signer from the last envelope on the same request —
the PM's memory is across requests, keyed by the counterparty. Where it is stored is deliberately
not said: the request's embedded counterparty has no key to hang it on, so the natural home is the
register's own record, which this book holds only as a not-written row.

```example
id: legal-request.x.the-remembered-signer-comes-back
rules: [legal-request.r.the-counterparty-signer-is-remembered-per-counterparty]
case: n/a: the rule's own three whens, walked in order
states: []
given:
  - RQ-1056 is Acme Corp's first request, and nobody has ever named a signer for Acme Corp
when: Grace opens the Send dialog, finds the counterparty level empty, and enters Laura Chen, laura.chen@acmecorp.com through the free form
then:
  - the envelope goes to Laura Chen, and her name and email are stored against Acme Corp
  - a week later, the Send dialog on RQ-1071 — a different request, same counterparty — opens with Laura Chen already selected on Acme Corp's level
  - read back: a send for a counterparty nobody has signed for before, say Northwind Ltd, still opens on the empty free form
```

**The rest of the signing chapter landed on 2026-11-03.** The PM answered the 46 questions of LB-286 in one sitting, taking the artifact's recommended option everywhere she did not say otherwise (`prd-work/pm/request-2026-11-03-signing-46-answers.md` holds the sheet and her verbatim modifications). Each answer below is one question block and one decided rule under the floor decision. One of the 46 was settled days earlier and is not re-ruled here: which service ships (S-07) is dec.2026-10-30.docusign-is-the-default-signing-service, carried by q.legal-request-signing-service-default above, and nothing below contradicts it.

#### legal-request.r.our-signers-are-workspace-defaults-picked-from-members · Who signs for us: one or a few workspace defaults, members all, set by an admin — and our side signs in Part 1
**The system shall** hold who signs for our side as one default signer, or a few, for the whole workspace, set by an admin and picked from the workspace's Members — never a free-typed outsider — with per-type signing rules left for a later phase; and it **shall not** offer a Part-1 send in which only the counterparty signs, because our side signs on every Part-1 envelope. The counterparty's signer is a different matter with its own rule: legal-request.r.the-counterparty-signer-is-remembered-per-counterparty already holds the per-counterparty memory, and the 2026-11-03 answer restates it rather than re-ruling it.

```rule
id: legal-request.r.our-signers-are-workspace-defaults-picked-from-members
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [legal-request.x.the-default-signer-rides-on-every-send]
proofs: []
sources:
  - pm:answers.md "one default signer, or a few, for the whole workspace, set by an admin"
  - pm:answers.md "picked by admins from Members"
  - pm:answers.md "only the counterparty signs is not in Part 1"
```

**Withdrawn with the DocuSign handoff.** Our side is named on DocuSign's prepare page with everyone else, so the app holds no default signer to pick from. Withdrawn by the PM on 2026-11-11. What holds now is legal-request.r.the-send-hands-the-documents-to-docusign; this rule is kept as the record of what stood before it.

```example
id: legal-request.x.the-default-signer-rides-on-every-send
rules: [legal-request.r.our-signers-are-workspace-defaults-picked-from-members]
case: n/a: an always-true rule, not a case
states: []
given:
  - an admin has set Mei, a workspace member, as the default signer for our side
when: Grace sends RQ-1056's document for signature, and later asks for an envelope with nobody on our side at all
then:
  - the envelope carries Mei on our side without Grace picking anybody
  - the counterparty-only envelope is not offered, because our side signs on every Part-1 send
  - an admin trying to set a signer who is not a member is not offered them, because signers come from Members
proof: none
```

```question
id: q.legal-request-signing-who-signs-for-us
blocks: [legal-request.r.our-signers-are-workspace-defaults-picked-from-members]
ask: Who signs for our own side of an envelope — one workspace default, per-type rules, or a free pick at send time? Must those people be Legal Brain members, and does Part 1 allow an envelope in which only the counterparty signs? (S-01, S-06 and S-38 of LB-286.)
options: [one default signer, or a few, for the whole workspace, set by an admin, members all, with rules later, and no counterparty-only envelope in Part 1; per-type signing rules from day one, with whoever a rule names; a free pick of any name and email at send time, member or not]
recommended: one default signer, or a few, for the whole workspace, set by an admin, members all, with rules later, and no counterparty-only envelope in Part 1
default_if_no_answer: one default signer, or a few, for the whole workspace, set by an admin, members all, with rules later, and no counterparty-only envelope in Part 1
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "one default signer, or a few, for the whole workspace, set by an admin", pm:answers.md "picked by admins from Members", and pm:answers.md "only the counterparty signs is not in Part 1". On the counterparty half of S-38 her words restate the memory already ruled, pm:request-2026-11-03-signing-46-answers.md "the signer is autoftched with an ability to edit through the button given" — that half stays with legal-request.r.the-counterparty-signer-is-remembered-per-counterparty and is not re-ruled here
```

#### legal-request.r.settings-signing-is-admin-only-in-part-1 · Settings › Signing is legal admins' alone, holds the Part-1 set, and the devs seed dummy signers until it exists
**The system shall** let legal admins alone change Settings › Signing, which in Part 1 holds the service, reminders and link expiry — the §17 rule editor comes later. The default signers and the signing order it used to hold went with the DocuSign handoff of 2026-11-11, and so did the seeded dummy signers: nobody is named in the app any more (legal-request.r.the-send-dialog-picks-documents-alone).

```rule
id: legal-request.r.settings-signing-is-admin-only-in-part-1
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.legal-request-where-signing-settings-live]
level: edge
examples: [legal-request.x.a-lawyer-cannot-change-signing-settings]
proofs: []
sources:
  - pm:answers.md "legal admins only may change Settings › Signing"
  - pm:answers.md "the default signers, the signing order, the service, reminders and link expiry"
  - pm:request-2026-11-03-signing-46-answers.md "direct the user / dev to create some dummy users and show them for this flow for now"
```

**The screen does not exist, and the flow must not wait for it.** Her instruction for the interim is the quote above: the devs create dummy signers and show them for this flow, so sending can be built and tested before any Settings › Signing screen is. The dummies are scaffolding, not a product surface, and they go when the screen lands.

```example
id: legal-request.x.a-lawyer-cannot-change-signing-settings
rules: [legal-request.r.settings-signing-is-admin-only-in-part-1]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana is a legal admin and Grace is a lawyer who is not one
when: each opens Settings › Signing, before the screen is built and after
then:
  - before the screen exists, the devs' seeded dummy signers are what the Send dialog shows, and the flow runs on them
  - once built, Ana may change the default signers, the order, the service, reminders and link expiry, and Grace may not
  - the §17 rule editor is not on the Part-1 screen at all
proof: none
```

```question
id: q.legal-request-signing-settings-who-and-what
blocks: [legal-request.r.settings-signing-is-admin-only-in-part-1]
ask: Who may change Settings › Signing, what does the screen hold in Part 1, and what carries the flow while the screen does not exist yet? (S-02 and S-37 of LB-286, S-02 and S-37 both blockers.)
options: [legal admins only, holding the default signers, signing order, service, reminders and link expiry, with the rule editor later and dev-seeded dummy signers in the interim; any lawyer may change it, with the same contents; the whole of §17 including the rule editor ships in Part 1 and nothing runs before it]
recommended: legal admins only, holding the default signers, signing order, service, reminders and link expiry, with the rule editor later and dev-seeded dummy signers in the interim
default_if_no_answer: legal admins only, holding the default signers, signing order, service, reminders and link expiry, with the rule editor later and dev-seeded dummy signers in the interim
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "legal admins only may change Settings › Signing" and pm:answers.md "the default signers, the signing order, the service, reminders and link expiry", with her interim instruction verbatim: pm:request-2026-11-03-signing-46-answers.md "direct the user / dev to create some dummy users and show them for this flow for now"
```

#### legal-request.r.send-is-blocked-while-nobody-signs-for-us · Nobody set to sign for us blocks the send, with the reason and a pointer to Settings
**If** a send for signature is attempted while no default signer is set for our side, **the system shall** block the send and say why, with a pointer to Settings › Signing, rather than sending a one-sided envelope or picking somebody itself.

```rule
id: legal-request.r.send-is-blocked-while-nobody-signs-for-us
ears: unwanted
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [legal-request.x.a-send-with-no-default-signer]
proofs: []
sources:
  - pm:answers.md "block Send and say why, with a pointer to Settings"
```

**Withdrawn with the DocuSign handoff.** Nothing in the app knows who signs, so nothing blocks the send on it; DocuSign's own page refuses an envelope with no signer. Withdrawn by the PM on 2026-11-11. What holds now is legal-request.r.the-send-hands-the-documents-to-docusign; this rule is kept as the record of what stood before it.

```example
id: legal-request.x.a-send-with-no-default-signer
rules: [legal-request.r.send-is-blocked-while-nobody-signs-for-us]
case: outside
states: []
given:
  - no default signer is set for our side in Settings › Signing
when: Grace presses Send for Signature on RQ-1056's document
then:
  - the send is blocked, no envelope goes out, and the message says nobody is set to sign for us
  - the message points at Settings › Signing, where a legal admin can set somebody
  - after an admin sets a signer, the same press sends
proof: none
```

```question
id: q.legal-request-signing-nobody-set-to-sign
blocks: [legal-request.r.send-is-blocked-while-nobody-signs-for-us]
ask: What happens when legal presses Send and no default signer is set for our side? (S-03 of LB-286, a blocker.)
options: [block Send and say why, with a pointer to Settings; send the envelope to the counterparty only and add our side later; let the sender pick any member ad hoc in the dialog]
recommended: block Send and say why, with a pointer to Settings
default_if_no_answer: block Send and say why, with a pointer to Settings
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "block Send and say why, with a pointer to Settings"
```

#### legal-request.r.the-send-dialog-locks-our-side-except-for-the-assignee · Our side is locked in the Send dialog for everyone but the request's assignee
**While** the Send dialog is open, **the system shall** show our side's signers locked for everyone except the request's assignee, who may change them there for that envelope; anyone else changes who signs for us in Settings › Signing, never in the dialog.

```rule
id: legal-request.r.the-send-dialog-locks-our-side-except-for-the-assignee
ears: state
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.assignee, legal-request.f.envelopes]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [legal-request.x.only-the-assignee-edits-our-side]
proofs: []
sources:
  - pm:answers.md "our side stays locked in the Send dialog for everyone except the request's assignee"
  - pm:request-2026-11-03-signing-46-answers.md "A but only assignee"
```

**Withdrawn with the DocuSign handoff.** The dialog shows no side at all now, so there is nothing in it to lock or unlock. Withdrawn by the PM on 2026-11-11. What holds now is legal-request.r.the-send-hands-the-documents-to-docusign; this rule is kept as the record of what stood before it.

**What she did not say, kept visible.** Her whole answer was the four words quoted above, and they name no second actor. The plain reading — locked for everyone but the assignee — is what this rule carries. If she meant the artifact's option A unchanged, with S-15's circle, the difference shows only for a legal admin who is not the assignee; a developer who hits that corner asks rather than guessing.

```example
id: legal-request.x.only-the-assignee-edits-our-side
rules: [legal-request.r.the-send-dialog-locks-our-side-except-for-the-assignee]
case: who-may
states: []
given:
  - RQ-1056 is assigned to Grace, and Ana is a legal admin who does not hold it
when: Grace and then Ana open its Send dialog and try to change who signs for us
then:
  - Grace may change our signer there, for this envelope
  - Ana finds our side locked in the dialog, and changes the workspace default in Settings › Signing instead
  - the counterparty's signer stays editable for both, behind its own Edit button
proof: none
```

```question
id: q.legal-request-signing-send-dialog-locks-our-side
blocks: [legal-request.r.the-send-dialog-locks-our-side-except-for-the-assignee]
ask: Can legal change who signs for us inside the Send dialog, or is our side locked there? (S-04 of LB-286.)
options: [locked in the dialog for everyone, changed only in Settings; locked for everyone except the request's assignee, who may change it in the dialog; freely editable in the dialog for anyone who may send]
recommended: locked in the dialog for everyone, changed only in Settings
default_if_no_answer: locked in the dialog for everyone, changed only in Settings
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: not quite the recommended option — her words were pm:request-2026-11-03-signing-46-answers.md "A but only assignee", carried as pm:answers.md "our side stays locked in the Send dialog for everyone except the request's assignee". She named no second actor, so the plain reading stands and the caveat is written on the rule: if she meant A unchanged with S-15's circle, the difference shows only for a legal admin who is not the assignee
```

#### legal-request.r.the-company-name-comes-from-settings-general · The company name on envelopes comes from Settings › General, admin-edited — and v1 does not wait for the editor
**The system shall** take the company name that envelopes and signer emails carry from Settings › General, editable by legal admins; and because the PM placed that editor after the first release, v1 ships without it and nothing in the signing flow waits on it — the devs use the tenant's configured name until the editor lands.

```rule
id: legal-request.r.the-company-name-comes-from-settings-general
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: []
cases: []
states: []
status: removed
decision: none
questions: []
examples: [legal-request.x.the-company-name-on-an-envelope]
proofs: []
sources:
  - pm:answers.md "Settings › General, editable by legal admins"
  - pm:request-2026-11-03-signing-46-answers.md "should not block the v1 rollout"
```

**Withdrawn with the DocuSign handoff.** The envelope is sent from DocuSign by the person, under the company account's own name, so no name travels from the app. Withdrawn by the PM on 2026-11-11. What holds now is legal-request.r.the-send-hands-the-documents-to-docusign; this rule is kept as the record of what stood before it.

```example
id: legal-request.x.the-company-name-on-an-envelope
rules: [legal-request.r.the-company-name-comes-from-settings-general]
case: n/a: an always-true rule, not a case
states: []
given:
  - the workspace's company name is Northwind Ltd, and no Settings › General editor is built yet
when: Grace sends RQ-1056's document for signature in v1
then:
  - the signer's email says it comes from Northwind Ltd, taken from the tenant's configured name
  - the send does not wait on the missing editor, because the PM placed it after v1
  - once the editor lands, a legal admin changes the name there and later envelopes carry the new one
proof: none
```

```question
id: q.legal-request-signing-company-name
blocks: [legal-request.r.the-company-name-comes-from-settings-general]
ask: Where does the company name on envelopes and signer emails come from, and who edits it? (S-05 of LB-286.)
options: [Settings › General, editable by legal admins; a hard-coded tenant value nobody edits; typed per envelope in the Send dialog]
recommended: Settings › General, editable by legal admins
default_if_no_answer: Settings › General, editable by legal admins
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option with a timing rider — pm:answers.md "Settings › General, editable by legal admins", and her words pm:request-2026-11-03-signing-46-answers.md "should not block the v1 rollout": v1 ships without the editor and nothing in signing waits on it
```

#### legal-request.r.envelopes-out-keep-their-signers · An envelope already out keeps its signers, whatever Settings does behind it
**The system shall** leave every envelope already out untouched when the signing settings change or one of our signers is removed from the workspace: the envelope keeps its signers and carries on in DocuSign, with Change signer offered on it; and **while** a removed signer is still among the defaults, **the system shall** flag them in Settings and block new sends until an admin replaces them.

```rule
id: legal-request.r.envelopes-out-keep-their-signers
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [legal-request.x.a-removed-signer-and-the-envelope-out]
proofs: []
sources:
  - pm:answers.md "envelopes already out keep their signers"
  - pm:answers.md "Settings flags them and Send is blocked until they are replaced"
```

**Withdrawn with the DocuSign handoff.** Clavia never holds a signer, so a change behind an envelope cannot reach one: an envelope out carries on in DocuSign under the rules that survive. Withdrawn by the PM on 2026-11-11. What holds now is legal-request.r.the-send-hands-the-documents-to-docusign; this rule is kept as the record of what stood before it.

```example
id: legal-request.x.a-removed-signer-and-the-envelope-out
rules: [legal-request.r.envelopes-out-keep-their-signers]
case: time
states: []
given:
  - Mei is our default signer, RQ-1056's envelope is out with her on it, and an admin then removes Mei from the workspace
when: the removal lands, and Ana later changes the signing settings too
then:
  - RQ-1056's envelope keeps Mei and carries on in DocuSign, with Change signer offered if legal wants her off it
  - Settings flags Mei among the defaults, and a new send on any request is blocked until an admin replaces her
  - Ana's settings change reaches no envelope already out, only sends after it
proof: none
```

```question
id: q.legal-request-signing-envelopes-keep-their-signers
blocks: [legal-request.r.envelopes-out-keep-their-signers]
ask: What happens to envelopes already out when the signing settings change, or when one of our signers is removed from the workspace? (S-28 and S-39 of LB-286.)
options: [nothing reaches an envelope already out, it keeps its signers, Settings flags a removed one and blocks new sends until replaced, and Change signer is offered; settings changes re-draw every live envelope; a removed signer voids every envelope they are on]
recommended: nothing reaches an envelope already out, it keeps its signers, Settings flags a removed one and blocks new sends until replaced, and Change signer is offered
default_if_no_answer: nothing reaches an envelope already out, it keeps its signers, Settings flags a removed one and blocks new sends until replaced, and Change signer is offered
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "envelopes already out keep their signers" and pm:answers.md "Settings flags them and Send is blocked until they are replaced"
```

#### legal-request.r.one-company-docusign-account-connected-by-admins · One company DocuSign account carries every envelope, and legal admins alone touch the connection
**The system shall** send every envelope from one company DocuSign account, connected once by an admin — never a per-lawyer account — and **shall** let legal admins alone connect, reconnect and disconnect it. For dev and UAT the account is a developer sandbox, already set up with Naman on the backend team, whom the devs confirm the credentials with; in production each customer connects their own paid account.

```rule
id: legal-request.r.one-company-docusign-account-connected-by-admins
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.every-envelope-rides-one-account]
proofs: []
sources:
  - pm:answers.md "one company DocuSign account, connected once by an admin"
  - pm:answers.md "legal admins only may connect, reconnect and disconnect"
  - pm:request-2026-11-03-signing-46-answers.md "this is there with naman from be ask them"
```

```example
id: legal-request.x.every-envelope-rides-one-account
rules: [legal-request.r.one-company-docusign-account-connected-by-admins]
case: who-may
states: []
given:
  - Ana, a legal admin, connected the company DocuSign account; Grace is a lawyer who is not an admin
when: Grace sends two documents on two different requests, and later looks for a disconnect control
then:
  - both envelopes go out from the one company account, not from anything of Grace's
  - connect, reconnect and disconnect are Ana's controls, and Grace has none of them
  - on the dev and UAT tenants the account is the sandbox already set up with Naman, and the devs confirm its credentials with him
proof: none
```

```question
id: q.legal-request-signing-docusign-account
blocks: [legal-request.r.one-company-docusign-account-connected-by-admins]
ask: Whose DocuSign account do envelopes go out from, who may touch the connection, and which account serves dev and UAT? (S-08, S-09 and S-46 of LB-286, S-08 and S-46 blockers.)
options: [one company account connected once by an admin, admin-only connect, reconnect and disconnect, a developer sandbox for dev and UAT and each customer's own paid account in production; each lawyer connects their own DocuSign; one shared account that any lawyer may reconnect]
recommended: one company account connected once by an admin, admin-only connect, reconnect and disconnect, a developer sandbox for dev and UAT and each customer's own paid account in production
default_if_no_answer: one company account connected once by an admin, admin-only connect, reconnect and disconnect, a developer sandbox for dev and UAT and each customer's own paid account in production
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "one company DocuSign account, connected once by an admin" and pm:answers.md "legal admins only may connect, reconnect and disconnect"; on S-46 her words are pm:request-2026-11-03-signing-46-answers.md "this is there with naman from be ask them" — the dev and UAT sandbox is already set up with Naman on the backend team and the devs confirm with him
```

#### legal-request.r.the-workflow-is-the-no-connection-guard · The backend workflow is the guard when DocuSign is not connected: it runs, refuses, and returns the error the screen shows
**When** a send for signature starts and DocuSign is not connected, **the system shall** have the backend workflow itself find that out and return the error the screen shows — the workflow runs, finds no DocuSign connection, and answers with the refusal — and the UI **shall not** pre-read the connection state to decide whether to call it.

```rule
id: legal-request.r.the-workflow-is-the-no-connection-guard
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-send-with-docusign-disconnected]
proofs: []
sources:
  - pm:answers.md "the workflow runs, finds no DocuSign connection, and returns the error the screen shows"
  - pm:request-2026-11-03-signing-46-answers.md "let the workflow run and send error"
```

**Where the guard lives was her own instruction, not a developer default.** Her words: the check "has to be configured in the be", the UI must not "start reading on the ui itself" — so the one place that knows whether a connection exists is the workflow that needs it, and the screen only relays what the workflow answered. This closes half of `f.the-send-defaults-to-clavia-e-sign-and-checks-no-connection`: the deployed run tests no connection today, and this rule says where that test goes.

```example
id: legal-request.x.a-send-with-docusign-disconnected
rules: [legal-request.r.the-workflow-is-the-no-connection-guard]
case: outside
states: []
given:
  - no DocuSign connection exists on the tenant
when: Grace presses Send for Signature, and the Send dialog calls the signing workflow
then:
  - the dialog opens and calls the workflow without first reading any connection state
  - the workflow runs, finds no connection, sends no envelope, and returns the error
  - the screen shows the workflow's error, and a send after an admin connects goes through the same path and succeeds
proof: none
```

```question
id: q.legal-request-signing-no-connection-guard
blocks: [legal-request.r.the-workflow-is-the-no-connection-guard]
ask: When DocuSign is not connected, where does the refusal live — does the UI pre-read the connection and disable Send, or does the workflow run and return the error? (S-10 of LB-286.)
options: [the workflow is the guard: it runs, finds no connection and returns the error the screen shows, and the UI never pre-reads the connection; the UI reads the connection state on open and disables Send with an inline notice; both, a UI pre-read for the notice and the workflow check as the backstop]
recommended: the workflow is the guard: it runs, finds no connection and returns the error the screen shows, and the UI never pre-reads the connection
default_if_no_answer: the workflow is the guard: it runs, finds no connection and returns the error the screen shows, and the UI never pre-reads the connection
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: in scope, and the guard is the backend's — her words pm:request-2026-11-03-signing-46-answers.md "let the workflow run and send error", carried as pm:answers.md "the workflow runs, finds no DocuSign connection, and returns the error the screen shows"; the UI does not pre-read the connection state
```

#### legal-request.r.disconnecting-docusign-asks-first · Disconnecting DocuSign with envelopes out asks first, and the envelopes carry on there
**When** an admin disconnects DocuSign while envelopes are out, **the system shall** ask first, saying how many envelopes are out with DocuSign, that they carry on there, and that Clavia stops seeing updates until the account is reconnected — and only then disconnect.

```rule
id: legal-request.r.disconnecting-docusign-asks-first
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: unknown
decision: none
questions: [q.legal-request-where-docusign-is-disconnected]
level: edge
examples: [legal-request.x.a-disconnect-with-three-envelopes-out]
proofs: []
sources:
  - pm:answers.md "Clavia stops seeing updates until you reconnect"
```

```example
id: legal-request.x.a-disconnect-with-three-envelopes-out
rules: [legal-request.r.disconnecting-docusign-asks-first]
case: time
states: []
given:
  - three envelopes are out with DocuSign across two requests
when: Ana presses Disconnect on the DocuSign connection
then:
  - a confirm says 3 envelopes are out with DocuSign, that they carry on there, and that Clavia stops seeing updates until she reconnects
  - cancelling leaves the connection and the envelopes untouched
  - confirming disconnects, the three envelopes keep running inside DocuSign, and their updates land once somebody reconnects
proof: none
```

```question
id: q.legal-request-signing-disconnect-with-envelopes-out
blocks: [legal-request.r.disconnecting-docusign-asks-first]
ask: What happens when an admin disconnects DocuSign while envelopes are out? (S-11 of LB-286.)
options: [ask first, with the count of envelopes out, that they carry on in DocuSign and that Clavia stops seeing updates until reconnect; refuse the disconnect while any envelope is out; disconnect silently and void every live envelope]
recommended: ask first, with the count of envelopes out, that they carry on in DocuSign and that Clavia stops seeing updates until reconnect
default_if_no_answer: ask first, with the count of envelopes out, that they carry on in DocuSign and that Clavia stops seeing updates until reconnect
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — the confirm's words end pm:answers.md "Clavia stops seeing updates until you reconnect"
```

#### legal-request.r.the-send-dialog-picks-documents-alone · The Send dialog picks documents and versions, and names nobody
**While** the Send for signature dialog is open, **the system shall** offer the request's documents and, on each, its versions (legal-request.r.a-send-offers-every-version), and **shall not** ask for a signer of any kind: not the counterparty's, not our own, and none seeded for the flow to run on. Who signs is settled on DocuSign's own page after the handoff.

```rule
id: legal-request.r.the-send-dialog-picks-documents-alone
ears: state
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-docusign-prepares-and-sends]
examples: [legal-request.x.the-dialog-asks-for-no-signer]
proofs: []
sources:
  - pm:request-2026-11-11-docusign-handoff.md "we do not have to give option to input signers or dummy signers inside the app"
  - pm:answers.md "the Send for signature dialog picks documents and versions and nothing else"
```

Eight rules went with this, every one of them the PM's own answer of 2026-11-03 or later; each is
kept at `status: removed` as the record of what stood before, with the day it was withdrawn. The
built dialog still collects signers and our-side levels, which is the gap and not the rule
(f.2026-11-11-the-send-dialog-still-collects-signers in `prd-work/findings.md`).

```example
id: legal-request.x.the-dialog-asks-for-no-signer
rules: [legal-request.r.the-send-dialog-picks-documents-alone]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1056 has two documents, one of them at v3
when: Grace opens Send for signature
then:
  - she picks the documents and the version of each, and the dialog asks her for nobody
  - no field names a counterparty signer, none names our side, and nothing is filled in for her
  - today the dialog shows a signer block with our side and the counterparty, which is the gap and not the rule
proof: none
```

#### legal-request.r.the-send-hands-the-documents-to-docusign · The send hands the documents to DocuSign and sends the person there to prepare them
**When** a person sends the picked documents from the dialog, **the system shall** hand those documents to DocuSign, which makes a draft envelope for them, and **shall** take the person to DocuSign's own prepare-and-send page for that envelope — a page addressed like `https://apps.docusign.com/send/prepare/<envelopeId>?isNew=true` — where they name the signers, place the fields and press send; **and** the app **shall** keep the envelope's id, so it can follow what happens to it afterwards.

```rule
id: legal-request.r.the-send-hands-the-documents-to-docusign
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-docusign-prepares-and-sends]
examples: [legal-request.x.the-handoff-opens-docusigns-page]
proofs: []
sources:
  - pm:request-2026-11-11-docusign-handoff.md "we just have to handoff the doc selected by the user in the modal to docusign and redirect the user to https://apps.docusign.com/send/prepare/9d19711f-56e5-8af7-8134-d140eead0efa?isNew=true a page like this where user would want to input their details and send for signature"
```

Nothing is out until the person presses send on that page, so the plain reading is that the status
moves when DocuSign reports the envelope sent and not at the handoff — the PM did not say it in
those words. Whether the page opens in the same tab or a new one is the developers'. The deployed
run builds the envelope with its signer levels and sends it itself
(f.2026-11-11-the-signing-run-sends-the-envelope-itself).

```example
id: legal-request.x.the-handoff-opens-docusigns-page
rules: [legal-request.r.the-send-hands-the-documents-to-docusign]
case: outside
states: []
given:
  - Grace has picked the Order Form at v3 and the MSA at v4 in the dialog
when: Grace presses the dialog's send
then:
  - the two documents reach DocuSign, which makes one draft envelope of them
  - Grace lands on DocuSign's prepare page for that envelope, where she names the signers and places the fields herself
  - Clavia holds that envelope's id, and follows it once Grace sends from there
  - read back: nothing on the request says the documents are out until DocuSign reports them sent
proof: none
```

#### legal-request.r.after-docusign-sends-nothing-changes · Once the person sends from DocuSign, every signing rule stands as it did
**While** an envelope the person sent from DocuSign is out, **the system shall** behave exactly as the book already has it: the status moves (legal-request.r.the-status-moves-when-all-documents-are-out), a decline ends it (legal-request.r.a-decline-unlocks-and-goes-back-to-negotiation), a bounce tells the assignee (legal-request.r.a-bounce-tells-the-assignee-and-offers-change-signer), Remind, Change signer and Void stay with the assignee and legal admins (legal-request.r.the-assignee-and-legal-admins-send-and-manage, legal-request.r.void-needs-a-reason-signers-see), only DocuSign marks anyone signed (legal-request.r.only-docusign-marks-anyone-signed), the certificate sits beside the signed copy (legal-request.r.the-certificate-stays-beside-the-signed-copy), and legal closes the request by hand (legal-request.r.legal-closes-a-signed-request-by-hand).

```rule
id: legal-request.r.after-docusign-sends-nothing-changes
ears: state
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: [legal-request.s.signature]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-docusign-prepares-and-sends]
examples: [legal-request.x.a-declined-envelope-behaves-as-before]
proofs: []
sources:
  - pm:request-2026-11-11-docusign-handoff.md "rest all the flows remain same"
```

Asked directly whether the app still follows and manages the envelope after the handoff, the PM
answered in those four words on 2026-11-11. This rule carries that answer by naming the rules it
leaves standing rather than saying any of them again.

```example
id: legal-request.x.a-declined-envelope-behaves-as-before
rules: [legal-request.r.after-docusign-sends-nothing-changes]
case: n/a: an always-true rule, not a case
states: [legal-request.s.signature]
given:
  - Grace sent the Order Form from DocuSign's prepare page, and RQ-1056 reads Out for signature
when: the counterparty declines in DocuSign, with a reason
then:
  - the envelope ends with that reason and the documents unlock, as legal-request.r.a-decline-unlocks-and-goes-back-to-negotiation has it
  - the request goes back to Negotiation, and the assignee and the requester are told in the bell and by email
  - read back: nothing about the handoff changed any of this
proof: none
```

#### legal-request.r.a-handoff-not-yet-sent · What the request shows while a handed-off envelope has not been sent
**While** documents have been handed to DocuSign but the person has not pressed send on DocuSign's page, **the system shall** leave the document's status as it was and show no sign of the handoff on the request, since nothing is out and nothing locks (LB-706). Whether a draft nobody sends is ever cleared at DocuSign is not settled: q.legal-request-an-unsent-docusign-draft-is-cleared asks.

```rule
id: legal-request.r.a-handoff-not-yet-sent
ears: state
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-11-19.an-unsent-handoff-changes-nothing
questions: [q.legal-request-a-handoff-that-is-never-sent]
examples: [legal-request.x.a-handoff-nobody-sent]
proofs: []
sources:
  - pm:request-2026-11-11-docusign-handoff.md "redirect the user to https://apps.docusign.com/send/prepare/9d19711f-56e5-8af7-8134-d140eead0efa?isNew=true"
  - pm:answers.md "do not change the status of the doc"
```

```example
id: legal-request.x.a-handoff-nobody-sent
rules: [legal-request.r.a-handoff-not-yet-sent]
case: n/a: nothing is sent, so no other case applies
states: []
given:
  - Grace handed the Order Form to DocuSign and landed on its prepare page
when: Grace closes the tab without pressing send there
then:
  - the Order Form keeps the status it had, and RQ-1056 shows no sign of the handoff
  - nothing locks
proof: none
```

```question
id: q.legal-request-an-unsent-docusign-draft-is-cleared
blocks: [legal-request.f.envelopes]
ask: When someone hands documents to DocuSign and never presses send, a draft envelope is left at DocuSign. On LB-706 you said the document's status does not change, but not what happens to that draft. Should the app ever clear it?
options: [no: the draft is left at DocuSign, and anyone can delete it there (recommended); yes: the app deletes a draft nobody sent after some days]
recommended: no: the draft is left at DocuSign, and anyone can delete it there
default_if_no_answer: no: the draft is left at DocuSign, and anyone can delete it there
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-request-docusign-prepares-and-sends
blocks: [legal-request.r.the-send-dialog-picks-documents-alone]
ask: Does the Send dialog still ask for signers in the app, or does it hand the documents to DocuSign and send the person to DocuSign's own page to name the signers and send?
options: [the app collects the signers and sends the envelope itself, as the book had it until now; the dialog picks documents alone, hands them to DocuSign, and the person names the signers and sends on DocuSign's prepare page]
recommended: the app collects the signers and sends the envelope itself, as the book had it until now
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the handoff — pm:request-2026-11-11-docusign-handoff.md "we do not have to give option to input signers or dummy signers inside the app" and pm:answers.md "the Send for signature dialog picks documents and versions and nothing else". Apoorva Ankit, in chat, 2026-11-11. Asked what survives it, she answered pm:request-2026-11-11-docusign-handoff.md "rest all the flows remain same", so every rule after the send stands. Eight of her own earlier answers went with it, each kept at status: removed as the record
```

```question
id: q.legal-request-a-handoff-that-is-never-sent
blocks: [legal-request.r.a-handoff-not-yet-sent]
ask: The handoff makes a draft envelope at DocuSign and the app keeps its id, but the person may close that page without ever sending. Should the request show anything meanwhile, and should anything ever clear a draft nobody sent?
options: [nothing: the request shows no sign of it, and an abandoned draft is left at DocuSign; the request shows the documents as waiting to be sent, with a way back to the DocuSign page; the request shows nothing, and a draft nobody sent is cleared after some time]
recommended: nothing: the request shows no sign of it, and an abandoned draft is left at DocuSign
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option - pm:answers.md "the document's status is not changed when a handoff is started and never sent, which is the first option, that the request shows no sign of it". Her words on Atlas LB-706 were about the document rather than the request, and whether an abandoned DocuSign draft is ever cleared she did not say. Recorded as dec.2026-11-19.an-unsent-handoff-changes-nothing.
```

#### legal-request.r.signature-fields-go-at-anchor-text · Signature fields land at anchor text, else on a signature page at the end
**When** an envelope is prepared, **the system shall** place each signer's signature fields at the document's anchor text — "Signed by", "Signature" — and, when a document has no anchors, **shall** append a signature page at the end and place them there, so no envelope ever goes out with nowhere to sign.

```rule
id: legal-request.r.signature-fields-go-at-anchor-text
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.document-count]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [legal-request.x.a-document-with-no-anchors]
proofs: []
sources:
  - pm:answers.md "at anchor text (Signed by, Signature), else a signature page at the end"
  - pm:request-2026-11-03-signing-46-answers.md "identify where the signature blocks are and then configure it accordingly"
```

**Withdrawn with the DocuSign handoff.** The person places every field on DocuSign's prepare page before they send, so the app places none. Withdrawn by the PM on 2026-11-11. What holds now is legal-request.r.the-send-hands-the-documents-to-docusign; this rule is kept as the record of what stood before it.

```example
id: legal-request.x.a-document-with-no-anchors
rules: [legal-request.r.signature-fields-go-at-anchor-text]
case: outside
states: []
given:
  - RQ-1056's NDA ends with a Signed by block for each party, and RQ-1071's letter has no anchor text at all
when: each document is sent for signature
then:
  - the NDA's fields sit at its Signed by anchors, one per signer
  - the letter gains a signature page at the end, and its fields sit there
  - neither envelope goes out with a signer who has nowhere to sign
proof: none
```

```question
id: q.legal-request-signing-field-placement
blocks: [legal-request.r.signature-fields-go-at-anchor-text]
ask: Where do the signature fields go in the PDF DocuSign shows the signers? (S-12 of LB-286.)
options: [at anchor text like Signed by and Signature, else a signature page appended at the end; always a signature page at the end, ignoring anchors; legal places fields by hand in DocuSign before each send]
recommended: at anchor text like Signed by and Signature, else a signature page appended at the end
default_if_no_answer: at anchor text like Signed by and Signature, else a signature page appended at the end
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, in her words — pm:request-2026-11-03-signing-46-answers.md "identify where the signature blocks are and then configure it accordingly", carried as pm:answers.md "at anchor text (Signed by, Signature), else a signature page at the end"
```

#### legal-request.r.a-send-starts-two-places-on-any-open-request · A send starts from the header or a document's menu, on any open request
**When** legal starts a send, **the system shall** offer it in two places — Send for Signature in each document's ⋯ menu, on any open request, and the request header's Select docs for signature, only while the request is Out for signature (LB-487) — moving the status on as the documents go out. Which versions the dialog then offers is legal-request.r.a-send-offers-every-version: the latest-non-comparison half of this rule was overruled by the PM on 2026-11-09. A version is sent as it stands now, with its edits (legal-document.download.r.an-edited-older-version-leaves-as-it-stands, dec.2026-11-11.an-edited-version-leaves-as-it-stands), and a send is refused while the picked version is open in Word (legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send).

```rule
id: legal-request.r.a-send-starts-two-places-on-any-open-request
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.status, legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-send-from-the-documents-menu]
proofs: []
sources:
  - pm:answers.md "both the header button and Send for Signature in each document's ⋯ menu"
  - pm:answers.md "any open request, and sending moves the status on"
  - pm:answers.md "the header's Select docs for signature shows only while the request is Out for signature"
```

```example
id: legal-request.x.a-send-from-the-documents-menu
rules: [legal-request.r.a-send-starts-two-places-on-any-open-request]
case: outside
states: []
given:
  - RQ-1056 is in Drafting with one document at v3, stored before every version was editable, whose v2 is a comparison
  - RQ-1056 also has the Northwind NDA at v1 to v4, all added once every version is editable, whose v3 is a comparison, and v1 has been typed into since it was made
when: Grace opens each document's ⋯ menu and picks Send for Signature
then:
  - the Send dialog opens on that document, with every version offered on its version pill (legal-request.r.a-send-offers-every-version)
  - the request header has no Select docs for signature while it is in Drafting; that button shows only once the request is Out for signature (LB-487)
  - once the envelope goes out the status moves on, rather than the send being refused for not being in some one status
proof: none
```

#### legal-request.r.a-send-offers-every-version · The Send dialog offers every version of a document, comparisons included
**When** the Send dialog opens on a document, **the system shall** offer every version of it on the version pill, the older ones and the comparisons as well as the latest, and **shall** send the version the sender picked, so each version may go out for signature on its own. Sending one version locks that version alone (legal-document.r.the-signing-lock-covers-the-version-sent), and any version may be emailed the same way (legal-email.create.r.any-version-may-be-attached).

```rule
id: legal-request.r.a-send-offers-every-version
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-send-for-signature-offers-every-version]
examples: [legal-request.x.every-version-is-on-the-send-pill]
proofs: []
sources:
  - pm:request-2026-11-09-versioning-five-rulings.md "email and send for signature also should be applicable to all the versions independetly"
  - pm:answers.md "the Send dialog's version pill offers every version, comparisons included"
```

This overrules her own S-40 of 2026-11-03, which offered only the latest non-comparison version; she
ruled the other way on 2026-11-09 with the four versioning changes, and a comparison is a document
that takes versions like any other since her ruling of 2026-11-04. The dialog offered the latest
non-comparison alone until LB-595 (f.2026-11-09-the-send-dialog-offers-only-the-latest in
`prd-work/findings.md`, now fixed). The dialog starts at the version on screen when it opens on the
document shown, else at the latest, as Email does (legal-email.create.r.any-version-may-be-attached).
While one version of a document is out, the whole document is still locked in code, so a second
version waits until the first is voided or done: that is the lock's own gap
(f.2026-11-09-the-signing-lock-locks-every-version-in-code), not this rule's.

```example
id: legal-request.x.every-version-is-on-the-send-pill
rules: [legal-request.r.a-send-offers-every-version]
case: outside
states: []
given:
  - RQ-1056 has one document at v3, whose v2 is a comparison of v1 with the counterparty's draft
when: Grace opens Send for Signature and opens the version pill
then:
  - v1, v2 and v3 are all offered, and Grace picks v1
  - the envelope carries v1, and v1 alone is locked while it is out; v2 and v3 stay editable
proof: none
```

```question
id: q.legal-request-send-for-signature-offers-every-version
blocks: [legal-request.r.a-send-offers-every-version]
ask: Which versions may be sent for signature — only each document's latest non-comparison version (S-40, her answer of 2026-11-03), or every version independently?
options: [only the latest version that is not a comparison; every version, comparisons included, each sent independently]
recommended: only the latest version that is not a comparison
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: every version — pm:request-2026-11-09-versioning-five-rulings.md "email and send for signature also should be applicable to all the versions independetly" and pm:answers.md "the Send dialog's version pill offers every version, comparisons included". Apoorva Ankit, in chat, 2026-11-09, carried in on 2026-11-11, overriding her own S-40 of 2026-11-03
```

```question
id: q.legal-request-signing-where-and-what-may-be-sent
blocks: [legal-request.r.a-send-starts-two-places-on-any-open-request]
ask: Where can legal start a send, at which request statuses, and which version of a document may go out? (S-13, S-14 and S-40 of LB-286.)
options: [the header button and each document's ⋯ menu, on any open request with the status moving on, offering only the latest non-comparison version; the header button only, and only from Negotiation; any version the sender picks, from anywhere]
recommended: the header button and each document's ⋯ menu, on any open request with the status moving on, offering only the latest non-comparison version
default_if_no_answer: the header button and each document's ⋯ menu, on any open request with the status moving on, offering only the latest non-comparison version
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "both the header button and Send for Signature in each document's ⋯ menu" and pm:answers.md "any open request, and sending moves the status on". Its third half, S-40's "only the latest version that isn't a comparison", the PM overruled on 2026-11-09: see q.legal-request-send-for-signature-offers-every-version
```

```question
id: q.legal-request-signing-header-button-statuses
blocks: [legal-request.r.a-send-starts-two-places-on-any-open-request]
ask: At which request statuses does the header's Select docs for signature show? (LB-487)
options: [only while the request is Out for signature, with each document's ⋯ menu still sending on any open request; on any open request, as the 3 Nov answer had it]
recommended: only while the request is Out for signature, with each document's ⋯ menu still sending on any open request
default_if_no_answer: only while the request is Out for signature, with each document's ⋯ menu still sending on any open request
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "the header's Select docs for signature shows only while the request is Out for signature"
```

#### legal-request.r.a-send-shows-the-working-card · A send for signature shows the working card in the dialog until it answers
**While** a send for signature runs, **the system shall** show the working card in the Send for signature dialog in place of its form: Sending <document> for signature (Sending <a> and <b> for two documents, Sending <n> documents for three or more), with the version and how many signers under it; then Preparing the document ticked with v<n> · PDF, Placing signature fields ticked with two fields a signer, and Sending to every signer ticked with their names. **If** the send fails, **then the system shall** turn the running step red with the service's own reason and offer Try again, the same send again, and Close, which brings back the dialog with every document and signer as they were; **when** it answers, every step ticks a moment and the dialog closes, with the toast it gave before.

```rule
id: legal-request.r.a-send-shows-the-working-card
ears: complex
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-document.f.versions]
cases: [call-fails, input-while-busy]
states: []
status: unknown
decision: none
questions: [q.working-card-which-waits, q.working-card-on-a-failure, q.legal-request-the-working-card-for-a-docusign-handoff]
level: main
examples: [legal-request.x.a-send-fails-and-is-tried-again]
proofs: []
sources:
  - pm:answers.md "1> all"
  - pm:answers.md "2> a red step with Try again"
  - proto:src/modules-work.js "['Placing signature fields', mxPlural(sg.signers.length * 2, 'field')],"
  - proto:src/modules-work.js "slow: 'The e-sign provider is taking longer than usual.',"
  - fe:clavia/shared/waitCards.ts "title: `Sending ${title} for signature`,"
  - fe:clavia/shared/waitCards.ts "{ label: 'Sending to every signer', meta: signers.join(', ') || undefined },"
  - fe:clavia/intake/SendForSignatureDialog.tsx "onRetry={alreadyOut ? undefined : () => tryAgain(close, run)}"
```

**Built 2026-11-11 (LB-559).** The send answers once, so the steps move on one a second and the
last keeps turning until the answer; Still working. The e-sign provider is taking longer than
usual. shows after 8 s. The prototype's third step says Sending to <first signer> first for a send
in order; no signing order is set here (legal-request.r.no-signing-order-and-all-signers-must-sign),
so it always says Sending to every signer. The dialog cannot be closed while the send runs, and a
second press sends nothing; on a failure the × closes it. The card's words are fixed as the send
begins, so a document read again as out for signature still names what went.

Try again is the send the card names. If the documents have moved on since it failed (a new
version, one sent or removed), it sends nothing and the form comes back to show them. When DocuSign
has sent the envelope and Signing then refuses it, real people already have it, so the card shows
the red step with the reason and no Try again, and Close closes the dialog
(f.working-card-send-already-with-the-provider).

#### legal-request.r.the-assignee-and-legal-admins-send-and-manage · One circle presses Send, Remind, Change signer and Void: the assignee and legal admins
**The system shall** let the request's assignee and the legal admins — and nobody else — press Send, and the same circle Remind a signer, Change a signer and Void an envelope, so the people who may put an envelope out are exactly the people who may manage it while it is out.

```rule
id: legal-request.r.the-assignee-and-legal-admins-send-and-manage
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.assignee, legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.who-may-send-and-who-may-not]
proofs: []
sources:
  - pm:answers.md "the assignee and legal admins may press Send, and the same circle may Remind, Change signer and Void"
```

```example
id: legal-request.x.who-may-send-and-who-may-not
rules: [legal-request.r.the-assignee-and-legal-admins-send-and-manage]
case: who-may
states: []
given:
  - RQ-1056 is assigned to Grace; Ana is a legal admin; Tom, a lawyer, is neither
when: each of the three tries Send, and later Remind, Change signer and Void on the envelope out
then:
  - Grace and Ana may do all four
  - Tom may do none of them, on this request, though he can read it as legal
  - Priya in sales, on no part of the request, is not even shown the controls
proof: none
```

```question
id: q.legal-request-signing-who-may-act
blocks: [legal-request.r.the-assignee-and-legal-admins-send-and-manage]
ask: Who may press Send, and who may Remind, Change signer and Void while an envelope is out? (S-15 and S-21 of LB-286.)
options: [the assignee and legal admins, one circle for sending and managing alike; any lawyer; the assignee alone]
recommended: the assignee and legal admins, one circle for sending and managing alike
default_if_no_answer: the assignee and legal admins, one circle for sending and managing alike
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, for both questions at once — pm:answers.md "the assignee and legal admins may press Send, and the same circle may Remind, Change signer and Void"
```

```question
id: q.legal-request-signing-moves-to-the-document-row-and-menu
blocks: [screen.request-page.doc-menu-change-signer, screen.request-page.doc-menu-send-again, screen.request-page.doc-menu-download-certificate, screen.request-page.doc-menu-void-signature, screen.request-page.doc-signing-chip, screen.request-page.doc-signing-warning]
ask: LB-540 removes the request page's Signatures tab. It was the only place to void a signature request without a new version, change a signer (also after a bounced email), send an expired request again, download DocuSign's certificate of completion, and see each signer's status; Remind is already in each document's ⋯ menu (LB-521). Where do these go?
options: [each document's ⋯ menu, next to Remind signers, with Void signature request, Change signer…, Send again (expired only) and Download certificate (signed only), plus a signing chip on the document row that lists each signer on hover and a warning on the row for a bounced email (recommended); a Signatures card on the Overview tab, shown once something was sent; drop them for now and do them in DocuSign; keep the tab hidden behind a flag and decide later]
recommended: each document's ⋯ menu, next to Remind signers, with Void signature request, Change signer…, Send again (expired only) and Download certificate (signed only), plus a signing chip on the document row that lists each signer on hover and a warning on the row for a bounced email
default_if_no_answer: keep the tab until this is answered
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "Each document's ⋯ menu, next to Remind signers:" and pm:answers.md "a warning on the row for a bounced email". Carried by the screen rows it blocks under dec.2026-11-10.signing-moves-to-the-document-row-and-menu
```

```question
id: q.legal-request-doc-menu-one-void
blocks: [screen.request-page.doc-menu-void-signature, screen.request-page.doc-menu-void-and-edit]
ask: While a document's envelope is out, its ⋯ menu offers two voids: Void and Edit (void, then upload the new version) and Void signature request (void only, for the assignee or a legal admin). Should both stay? (Atlas LB-890)
options: [only Void and Edit stays; Void signature request leaves the menu (recommended) | keep both]
recommended: only Void and Edit stays; Void signature request leaves the menu
default_if_no_answer: keep both
door: two-way
who: [product]
status: answered
answer: only Void and Edit stays — pm:answers.md "We only want - 'Void and Edit'". Hitansh Chandra on Atlas LB-890, 2026-11-16. Carried by screen.request-page.doc-menu-void-signature and screen.request-page.doc-menu-void-and-edit under dec.2026-11-16.void-and-edit-is-the-one-void
```

#### legal-request.r.no-signing-order-and-all-signers-must-sign · Part 1 promises no signing order, and every signer on the envelope must sign
**The system shall** promise no signing order in Part 1 — her words were that there is no restriction or rule for this, so the backend's level-1 and level-2 is an implementation default and not a product rule, and nothing on screen says who signs first — and **shall** allow several counterparty signers on one envelope, all of whom must sign before anything counts as signed; an "any one of them" mode waits for a later phase.

```rule
id: legal-request.r.no-signing-order-and-all-signers-must-sign
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.signed-count]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [legal-request.x.two-signers-and-no-promised-order]
proofs: []
sources:
  - pm:answers.md "no ordering rule in Part 1"
  - pm:answers.md "all of them must sign"
  - pm:request-2026-11-03-signing-46-answers.md "there is no restriction or rule for this"
```

**Withdrawn with the DocuSign handoff.** Who signs, in what order, and whether all must sign are settled on DocuSign's prepare page, and the app promises nothing about them. Withdrawn by the PM on 2026-11-11. What holds now is legal-request.r.the-send-hands-the-documents-to-docusign; this rule is kept as the record of what stood before it.

```example
id: legal-request.x.two-signers-and-no-promised-order
rules: [legal-request.r.no-signing-order-and-all-signers-must-sign]
case: outside
states: []
given:
  - RQ-1056's envelope carries two counterparty signers, Laura and Sam, and Mei for our side
when: Sam signs before Laura, and Laura asks why she was not first
then:
  - nothing on screen promised any order, so nothing is wrong and nothing apologises
  - the envelope is not signed until Laura, Sam and Mei have all signed
  - an envelope that only needs any one of the counterparty signers is not offered in Part 1
proof: none
```

```question
id: q.legal-request-signing-order-and-plurality
blocks: [legal-request.r.no-signing-order-and-all-signers-must-sign]
ask: In what order do the people on an envelope sign, and when there is more than one counterparty signer, must all of them sign? (S-16 and S-17 of LB-286.)
options: [no order rule in Part 1 and all signers must sign, with any-one-of-them later; counterparty first then our side, enforced; the sender picks an order per envelope]
recommended: no order rule in Part 1 and all signers must sign, with any-one-of-them later
default_if_no_answer: no order rule in Part 1 and all signers must sign, with any-one-of-them later
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: on order, her words — pm:request-2026-11-03-signing-46-answers.md "there is no restriction or rule for this", carried as pm:answers.md "no ordering rule in Part 1": the backend's level-1 and level-2 stays an implementation default nothing on screen promises. On plurality, several signers are allowed and pm:answers.md "all of them must sign"; any-one-of-them waits
```

#### legal-request.r.open-comments-warn-and-do-not-block · Open comments warn the sender and never block the send
**When** legal sends documents that still have open comments, **the system shall** warn them that comments are open and let them send anyway, so an unresolved thread slows a send down by one look and never stops it.

```rule
id: legal-request.r.open-comments-warn-and-do-not-block
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.open-comments, legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-send-over-an-open-comment]
proofs: []
sources:
  - pm:answers.md "warn and let them send anyway"
```

```example
id: legal-request.x.a-send-over-an-open-comment
rules: [legal-request.r.open-comments-warn-and-do-not-block]
case: outside
states: []
given:
  - RQ-1056's document has one open comment thread
when: Grace sends it for signature
then:
  - a warning says the document still has open comments
  - Grace sends anyway and the envelope goes out
  - cancelling at the warning sends nothing and loses nothing
proof: none
```

```question
id: q.legal-request-signing-open-comments
blocks: [legal-request.r.open-comments-warn-and-do-not-block]
ask: Documents still have open comments when legal sends for signature — block, warn, or say nothing? (S-18 of LB-286.)
options: [warn and let them send anyway; block until every comment is resolved; say nothing]
recommended: warn and let them send anyway
default_if_no_answer: warn and let them send anyway
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "warn and let them send anyway"
```

#### legal-request.r.the-status-moves-when-all-documents-are-out · The request stays in Negotiation until every document is out, then reads Out for signature
**While** only some of a request's documents are out for signature, **the system shall** keep the request's status at Negotiation, and move it to Out for signature only when all of them are out — so the status names where the whole request stands, not its furthest document.

```rule
id: legal-request.r.the-status-moves-when-all-documents-are-out
ears: state
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.status, legal-request.f.envelopes]
cases: []
states: [legal-request.s.negotiation, legal-request.s.signature]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.one-of-two-documents-is-out]
proofs: []
sources:
  - pm:answers.md "Negotiation until all are out, then Out for signature"
  - be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "outN == n ? 'signature'"
```

```example
id: legal-request.x.one-of-two-documents-is-out
rules: [legal-request.r.the-status-moves-when-all-documents-are-out]
case: time
states: []
given:
  - RQ-1056 has two documents and only the first has been sent for signature
when: Roger checks the request's status, and the second document is sent an hour later
then:
  - while one of the two is still unsent the status reads Negotiation
  - once both are out it reads Out for signature
  - the deployed signing run already counts this way, which is why this answer makes it a rule rather than a change
proof: none
```

```question
id: q.legal-request-signing-status-while-some-are-out
blocks: [legal-request.r.the-status-moves-when-all-documents-are-out]
ask: Only some of a request's documents are out for signature — what does the request's status say? (S-19 of LB-286.)
options: [Negotiation until all are out, then Out for signature; Out for signature as soon as any document is out; a mixed badge naming both]
recommended: Negotiation until all are out, then Out for signature
default_if_no_answer: Negotiation until all are out, then Out for signature
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "Negotiation until all are out, then Out for signature", which is also how the deployed run counts
```

#### legal-request.r.documents-picked-together-share-one-envelope · Documents picked together go out as one envelope in Part 1
**When** several documents are picked for one send, **the system shall** put them in one envelope, so the signers sign once for the lot; splitting a send into envelopes by rule comes with the signing rules, after Part 1.

```rule
id: legal-request.r.documents-picked-together-share-one-envelope
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.document-count]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.two-documents-one-envelope]
proofs: []
sources:
  - pm:answers.md "one envelope in Part 1"
```

```example
id: legal-request.x.two-documents-one-envelope
rules: [legal-request.r.documents-picked-together-share-one-envelope]
case: outside
states: []
given:
  - Grace picks RQ-1056's NDA and its order form together in the Send dialog
when: she sends them for signature
then:
  - one envelope goes out carrying both documents
  - each signer gets one email and signs the lot in one sitting
  - no rule splits the pair into two envelopes, because rules are off in Part 1
proof: none
```

```question
id: q.legal-request-signing-one-envelope
blocks: [legal-request.r.documents-picked-together-share-one-envelope]
ask: Several documents picked together — one envelope or several? (S-20 of LB-286.)
options: [one envelope in Part 1, split by rule once rules are on; one envelope per document always; the sender chooses per send]
recommended: one envelope in Part 1, split by rule once rules are on
default_if_no_answer: one envelope in Part 1, split by rule once rules are on
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "one envelope in Part 1"
```

#### legal-request.r.everyone-signs-in-docusign-from-its-email · The signers get DocuSign's standard email and everyone signs there, our side included
**The system shall** have DocuSign send each signer its standard email, from our company name, with the subject Please sign: {document} and no note from legal; and **shall** offer no in-app signing to anybody — our own signer included — so everyone signs in DocuSign from the email. The Send for signature dialog has no Note to signers box, and no line under the signers naming the service or Settings › Signing (LB-500).

```rule
id: legal-request.r.everyone-signs-in-docusign-from-its-email
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-signing-the-signers-email, q.legal-request-signing-no-note-to-signers]
examples: [legal-request.x.our-signer-gets-the-same-email]
proofs: []
sources:
  - pm:answers.md "DocuSign's standard email from our company name"
  - pm:answers.md "everyone signs in DocuSign from the email"
  - pm:answers.md "We don't need the note to signers section in the Send for Signature modal, remove it"
```

```example
id: legal-request.x.our-signer-gets-the-same-email
rules: [legal-request.r.everyone-signs-in-docusign-from-its-email]
case: outside
states: []
given:
  - RQ-1056's envelope is out to Laura for the counterparty and Mei for us; Grace's Send dialog had no box for a note
when: each of them goes to sign
then:
  - both got DocuSign's standard email from our company name, subject Please sign: NDA, with no note from legal in it
  - Mei signs in DocuSign from her email like Laura does, and finds no Sign control inside Legal Brain
  - the request page shows the envelope's progress, not a signing surface
proof: none
```

```question
id: q.legal-request-signing-the-signers-email
blocks: [legal-request.r.everyone-signs-in-docusign-from-its-email]
ask: What email do the signers get, and can our own signer sign inside Legal Brain instead? (S-41 and S-42 of LB-286.)
options: [DocuSign's standard email from our company name with subject Please sign and an optional note, and everyone signs in DocuSign; a Legal Brain email with a deep link, and our side signs in-app; both an email and an in-app Sign now]
recommended: DocuSign's standard email from our company name with subject Please sign and an optional note, and everyone signs in DocuSign
default_if_no_answer: DocuSign's standard email from our company name with subject Please sign and an optional note, and everyone signs in DocuSign
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "DocuSign's standard email from our company name" with the subject Please sign: {document} and an optional note from legal, and pm:answers.md "everyone signs in DocuSign from the email": no in-app signing for anybody
```

```question
id: q.legal-request-signing-no-note-to-signers
blocks: [legal-request.r.everyone-signs-in-docusign-from-its-email]
ask: The Send for signature dialog had a Note to signers box, carried in DocuSign's email, and a line under the signers ("Sent with DocuSign. Everyone signs in DocuSign from its email. Changes here are for this send only; Settings › Signing keeps who signs for …"). Should both go (LB-500)?
options: [both go: no note to signers and no line under the signers (recommended); keep the note and drop the line; keep both]
recommended: both go: no note to signers and no line under the signers
default_if_no_answer: both go: no note to signers and no line under the signers
door: two-way
who: QA for the PM, Hitansh Chandra
status: answered
answer: the recommended option — pm:answers.md "We don't need the note to signers section in the Send for Signature modal, remove it"; this replaces the optional note from legal in q.legal-request-signing-the-signers-email
```

#### legal-request.r.void-needs-a-reason-signers-see · Voiding an envelope needs a reason, and the signers are sent it
**When** somebody voids an envelope, **the system shall** require a reason before the void runs and send that reason to the signers, so nobody who was asked to sign is left wondering why the ask disappeared.

```rule
id: legal-request.r.void-needs-a-reason-signers-see
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-void-carries-its-reason]
proofs: []
sources:
  - pm:answers.md "a Void reason is required and sent to signers"
```

```example
id: legal-request.x.a-void-carries-its-reason
rules: [legal-request.r.void-needs-a-reason-signers-see]
case: outside
states: []
given:
  - RQ-1056's envelope is out to Laura and Mei
when: Grace presses Void and tries to confirm with the reason empty
then:
  - the void does not run until she writes a reason
  - with "terms changed, a new version is coming" written, the envelope is voided and Laura and Mei are each sent the reason
  - the void and its reason land on the request's activity
proof: none
```

```question
id: q.legal-request-signing-void-needs-a-reason
blocks: [legal-request.r.void-needs-a-reason-signers-see]
ask: Does Void need a reason, and do the signers see it? (S-22 of LB-286.)
options: [yes, a reason is required and sent to signers; a reason is optional and internal; no reason at all]
recommended: yes, a reason is required and sent to signers
default_if_no_answer: yes, a reason is required and sent to signers
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "a Void reason is required and sent to signers"
```

#### legal-request.r.reminders-are-off-by-default-and-links-follow-the-account · Automatic reminders start off, an admin may set every N days, and links expire by DocuSign's account default
**The system shall** send no automatic reminder until an admin turns them on with an every-N-days setting — off is the default — and **shall** let a signing link stay valid for DocuSign's account default, showing that period in Settings rather than inventing one of its own.

```rule
id: legal-request.r.reminders-are-off-by-default-and-links-follow-the-account
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: unknown
decision: none
questions: [q.legal-request-where-reminders-and-link-validity-are-set]
level: main
examples: [legal-request.x.no-reminder-goes-out-on-its-own]
proofs: []
sources:
  - pm:answers.md "off by default and an admin can set every N days"
  - pm:answers.md "DocuSign's account default, shown in Settings"
```

```example
id: legal-request.x.no-reminder-goes-out-on-its-own
rules: [legal-request.r.reminders-are-off-by-default-and-links-follow-the-account]
case: time
states: []
given:
  - RQ-1056's envelope has sat unsigned for a week, and nobody changed the reminder setting
when: the week passes, and Ana then sets reminders to every 3 days
then:
  - in that week no reminder went out on its own, because off is the default
  - after Ana's setting, DocuSign reminds the waiting signers every 3 days
  - Settings shows the signing link validity as DocuSign's account default, which is where a reader learns how long links live
proof: none
```

```question
id: q.legal-request-signing-reminders-and-expiry
blocks: [legal-request.r.reminders-are-off-by-default-and-links-follow-the-account]
ask: Should reminders go out on their own, and how long does a signing link stay valid? (S-23 and S-24 of LB-286.)
options: [reminders off by default with an admin every-N-days setting, and links valid for DocuSign's account default shown in Settings; reminders on by default; a link validity of our own choosing per envelope]
recommended: reminders off by default with an admin every-N-days setting, and links valid for DocuSign's account default shown in Settings
default_if_no_answer: reminders off by default with an admin every-N-days setting, and links valid for DocuSign's account default shown in Settings
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "off by default and an admin can set every N days", and the link validity is pm:answers.md "DocuSign's account default, shown in Settings"
```

#### legal-request.r.a-decline-unlocks-and-goes-back-to-negotiation · A signer's decline ends the envelope with the reason, unlocks the documents, and the request returns to Negotiation
**When** a signer declines, **the system shall** mark the envelope Declined with the signer's reason, unlock the documents it carried, and move the request back to Negotiation, so legal can rework the paper and send again.

```rule
id: legal-request.r.a-decline-unlocks-and-goes-back-to-negotiation
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.status]
cases: []
states: [legal-request.s.negotiation]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.laura-declines]
proofs: []
sources:
  - pm:answers.md "the envelope is Declined with the reason, the documents unlock, and the request goes back to Negotiation"
```

```example
id: legal-request.x.laura-declines
rules: [legal-request.r.a-decline-unlocks-and-goes-back-to-negotiation]
case: outside
states: []
given:
  - RQ-1056 is Out for signature with its envelope out to Laura and Mei
when: Laura declines with "liability cap too low"
then:
  - the envelope reads Declined, carrying her reason
  - the documents unlock, so a new version can be made
  - the request's status goes back to Negotiation, and the decline with its reason is on the activity
proof: none
```

```question
id: q.legal-request-signing-a-decline
blocks: [legal-request.r.a-decline-unlocks-and-goes-back-to-negotiation]
ask: A signer declines — what happens to the envelope, the documents and the request? (S-25 of LB-286.)
options: [the envelope is Declined with the reason, the documents unlock, and the request goes back to Negotiation; the envelope stays out for the remaining signers; the request is cancelled]
recommended: the envelope is Declined with the reason, the documents unlock, and the request goes back to Negotiation
default_if_no_answer: the envelope is Declined with the reason, the documents unlock, and the request goes back to Negotiation
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "the envelope is Declined with the reason, the documents unlock, and the request goes back to Negotiation"
```

#### legal-request.r.a-bounce-tells-the-assignee-and-offers-change-signer · A bounced signer email tells the assignee and offers Change signer
**When** a signer's email bounces, **the system shall** tell the assignee which address bounced and offer Change signer, so a typo in an address costs one correction and not a silent week of waiting.

```rule
id: legal-request.r.a-bounce-tells-the-assignee-and-offers-change-signer
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.assignee]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-bounced-address]
proofs: []
sources:
  - pm:answers.md "tell the assignee {email} bounced and offer Change signer"
```

```example
id: legal-request.x.a-bounced-address
rules: [legal-request.r.a-bounce-tells-the-assignee-and-offers-change-signer]
case: outside
states: []
given:
  - RQ-1056's envelope went to laura.chen@acemcorp.com, a misspelling that bounces
when: DocuSign reports the bounce
then:
  - Grace, the assignee, is told laura.chen@acemcorp.com bounced
  - Change signer is offered beside the message, and fixing the address re-sends to the right one
  - the envelope's other signers are untouched
proof: none
```

```question
id: q.legal-request-signing-a-bounce
blocks: [legal-request.r.a-bounce-tells-the-assignee-and-offers-change-signer]
ask: A signer's email bounces — who is told, and what can they do? (S-26 of LB-286.)
options: [tell the assignee which address bounced and offer Change signer; silently retry; void the envelope]
recommended: tell the assignee which address bounced and offer Change signer
default_if_no_answer: tell the assignee which address bounced and offer Change signer
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "tell the assignee {email} bounced and offer Change signer"
```

#### legal-request.r.an-edit-inside-docusign-voids-the-envelope · An envelope edited inside DocuSign is voided, and the editor is alerted where the app can reach them
**If** someone edits an envelope inside DocuSign while it is out, **the system shall** void that envelope, and wherever the app owns the surface the person making the change is on, it **shall** alert them first that the document is already out for signature — but the void itself never waits on the alert.

```rule
id: legal-request.r.an-edit-inside-docusign-voids-the-envelope
ears: unwanted
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.an-envelope-edited-in-docusign]
proofs: []
sources:
  - pm:answers.md "the envelope is voided, and wherever the app can reach the person making the change they are alerted"
  - pm:request-2026-11-03-signing-46-answers.md "void it but the person making changes should see an alert"
```

**What she did not say, kept visible.** Who exactly "the person making changes" is when the edit happens inside DocuSign — a surface the app cannot put an alert in front of — is the developers' call. The app alerts wherever it owns the surface, and the envelope is voided either way.

```example
id: legal-request.x.an-envelope-edited-in-docusign
rules: [legal-request.r.an-edit-inside-docusign-voids-the-envelope]
case: outside
states: []
given:
  - RQ-1056's envelope is out, and somebody with DocuSign access edits its recipients inside DocuSign
when: the app learns of the edit
then:
  - the envelope is voided, so nothing signed against the tampered copy counts
  - where the app owns a surface the editor is on, they were alerted first that this is already out for signature
  - where the edit happened wholly inside DocuSign, the void still runs, and who could have been alerted there is the developers' call
proof: none
```

```question
id: q.legal-request-signing-an-edit-inside-docusign
blocks: [legal-request.r.an-edit-inside-docusign-voids-the-envelope]
ask: Someone edits the envelope inside DocuSign while it is out — what does the app do? (S-27 of LB-286.)
options: [accept the edit and carry on; void the envelope, alerting the person making the change wherever the app can reach them; lock DocuSign-side editing off entirely]
recommended: void the envelope, alerting the person making the change wherever the app can reach them
default_if_no_answer: void the envelope, alerting the person making the change wherever the app can reach them
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: her words — pm:request-2026-11-03-signing-46-answers.md "void it but the person making changes should see an alert", carried as pm:answers.md "the envelope is voided, and wherever the app can reach the person making the change they are alerted". She did not say who that person is when the edit is wholly inside DocuSign; the rule leaves that corner to the developers and the void never waits on the alert
```

#### legal-request.r.an-envelope-out-blocks-delete-and-new-versions · While an envelope is out, nothing under it may be deleted and no new version may land
**While** a request has an envelope out for signature, **the system shall** refuse deleting the request or any document the envelope carries until the envelope is voided, and **shall** refuse a new version of a carried document with the message that signers sign exactly the version that went out — "Signers sign exactly v{n}. To change it, void the signature request first" — offering Void and edit as the one way through.

```rule
id: legal-request.r.an-envelope-out-blocks-delete-and-new-versions
ears: state
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: [locked]
states: [legal-request.s.signature]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-delete-and-an-upload-while-out]
proofs: []
sources:
  - pm:answers.md "blocked until the envelope is voided"
  - pm:answers.md "void the signature request first"
```

```example
id: legal-request.x.a-delete-and-an-upload-while-out
rules: [legal-request.r.an-envelope-out-blocks-delete-and-new-versions]
case: locked
states: [legal-request.s.signature]
given:
  - RQ-1056 is Out for signature, its envelope carrying the NDA at v3
when: Grace presses Delete on the request (legal-request.delete), then tries to upload a v4 of the NDA
then:
  - the delete is refused until the envelope is voided
  - the upload is refused with "Signers sign exactly v3. To change it, void the signature request first", and Void and edit is offered
  - taking Void and edit voids the envelope with a reason, and then the upload goes through
proof: none
```

```question
id: q.legal-request-signing-the-envelope-locks-the-documents
blocks: [legal-request.r.an-envelope-out-blocks-delete-and-new-versions]
ask: While an envelope is out, may the request or its documents be deleted, and may a new version be uploaded? (S-29 and S-44 of LB-286.)
options: [both are blocked until the envelope is voided, the upload refusal naming the exact version and offering Void and edit; deletes are blocked but uploads quietly re-send; both are allowed and the envelope keeps the old copy]
recommended: both are blocked until the envelope is voided, the upload refusal naming the exact version and offering Void and edit
default_if_no_answer: both are blocked until the envelope is voided, the upload refusal naming the exact version and offering Void and edit
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — deletes are pm:answers.md "blocked until the envelope is voided", and a new version is refused with the message that signers sign exactly the sent version: pm:answers.md "void the signature request first", with Void and edit offered
```

#### legal-request.r.only-docusign-marks-anyone-signed · No hand-recorded signatures: only DocuSign marks anyone as signed
**The system shall** offer no way to record a signature or a decline by hand — a paper signature, a scanned page, a phone call — so the only thing that marks any signer as signed is DocuSign's own completion; her words were to let DocuSign handle this.

```rule
id: legal-request.r.only-docusign-marks-anyone-signed
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.signed-count]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-paper-signature-has-no-home]
proofs: []
sources:
  - pm:answers.md "only DocuSign marks anyone as signed"
  - pm:request-2026-11-03-signing-46-answers.md "let docusing handle this"
```

```example
id: legal-request.x.a-paper-signature-has-no-home
rules: [legal-request.r.only-docusign-marks-anyone-signed]
case: outside
states: []
given:
  - Laura signed a printed copy of RQ-1056's NDA and posted it back
when: Grace looks for a way to mark Laura as signed by hand
then:
  - there is none: no Record signature control exists anywhere
  - the envelope still shows Laura as waiting until she signs in DocuSign
  - legal's way through is the usual one — remind Laura, or void and re-send — never a hand-entered mark
proof: none
```

```question
id: q.legal-request-signing-no-paper-signatures
blocks: [legal-request.r.only-docusign-marks-anyone-signed]
ask: Can legal record a signature or a decline by hand, for a counterparty that signed on paper? (S-43 of LB-286.)
options: [yes, a Record by hand control with the scan attached; no, only DocuSign marks anyone as signed; only an admin may record by hand]
recommended: no, only DocuSign marks anyone as signed
default_if_no_answer: no, only DocuSign marks anyone as signed
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: her words — pm:request-2026-11-03-signing-46-answers.md "let docusing handle this", carried as pm:answers.md "only DocuSign marks anyone as signed": no hand-recorded signatures or declines
```

#### legal-request.r.cancelling-asks-first-then-voids-every-live-envelope · Cancelling a request with envelopes out asks first, then voids them all with the reason Request cancelled
**When** a request is cancelled or withdrawn while an envelope is out, **the system shall** ask first, and on yes void every live envelope on the request with the reason Request cancelled, which the signers are sent like any other void reason.

```rule
id: legal-request.r.cancelling-asks-first-then-voids-every-live-envelope
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.status]
cases: []
states: [legal-request.s.cancelled]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-cancel-with-an-envelope-out]
proofs: []
sources:
  - pm:answers.md "voids every live envelope with the reason Request cancelled"
```

```example
id: legal-request.x.a-cancel-with-an-envelope-out
rules: [legal-request.r.cancelling-asks-first-then-voids-every-live-envelope]
case: time
states: []
given:
  - RQ-1056 has one envelope out to Laura and Mei, and the deal has fallen through
when: Grace cancels the request
then:
  - a confirm says the live envelope will be voided, and nothing happens until she says yes
  - on yes, the envelope is voided with the reason Request cancelled, and Laura and Mei are sent it
  - the request moves to Cancelled under its ordinary status rules, with the void on its activity
proof: none
```

```question
id: q.legal-request-signing-cancel-voids
blocks: [legal-request.r.cancelling-asks-first-then-voids-every-live-envelope]
ask: A request is cancelled or withdrawn while an envelope is out — what happens to the envelope? (S-45 of LB-286.)
options: [ask first, then void every live envelope with the reason Request cancelled; leave the envelopes running; refuse the cancel while anything is out]
recommended: ask first, then void every live envelope with the reason Request cancelled
default_if_no_answer: ask first, then void every live envelope with the reason Request cancelled
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — ask first, then pm:answers.md "voids every live envelope with the reason Request cancelled"
```

#### legal-request.r.a-fully-signed-request-moves-itself · When every document is signed, the request moves itself to Signed and leaves the dashboard
**When** the last document on a request that needs signing is signed, **the system shall** move the request to Signed itself, with nobody pressing anything, and **shall** take it off the dashboard's default view and leave it in the list under the Signed filter, where legal finds it and finishes whatever is still open on it — so what is listed by default is the work in hand, and nothing is lost by moving. Which documents are out, and the Negotiation it waits at until they all are, do not change (legal-request.r.the-status-moves-when-all-documents-are-out): a request with some signed and some still out stays Out for signature until the last one lands.

```rule
id: legal-request.r.a-fully-signed-request-moves-itself
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.status, legal-request.f.signed-count]
cases: []
states: [legal-request.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-a-signed-request-moves-itself]
examples: [legal-request.x.the-last-signature-closes-it]
proofs: []
sources:
  - pm:request-2026-11-14-signed-moves-itself.md "once all the documents inside the request is signed move the status to signed automtically and hid ethe intake from dashboard"
  - pm:answers.md "once every document on a request is signed the request moves itself to Signed, with nobody pressing anything, and a signed request is hidden from the dashboard"
```

**This overrules her own answer of 2026-11-03, and turns the code over twice.** S-30 was a one-way
door answered "legal closes it by hand", and the automatic move the signing run used to make was
taken out for it; the live run writes an Activity line instead. Putting the move back is the
developers' (f.2026-11-14-the-signing-run-no-longer-moves-the-status), and so is taking a signed
request off the dashboard, which nothing does today
(f.2026-11-14-a-signed-request-still-sits-on-the-dashboard).

Signed is the end — nothing reopens it — so this makes the one move nobody can undo an automatic
one. That was her stated reason for ruling the other way in November; she has not said what happens
to a request that signs itself and should not have, and it is asked rather than assumed
(q.legal-request-a-request-that-signs-itself-by-mistake).

```example
id: legal-request.x.the-last-signature-closes-it
rules: [legal-request.r.a-fully-signed-request-moves-itself]
case: time
states: [legal-request.s.done]
given:
  - RQ-1613 has two documents out for signature, and one of them came back signed yesterday
when: the second one is signed in DocuSign
then:
  - the request reads Signed, without anybody opening it or pressing anything
  - it is no longer on the dashboard's default view, and the Signed filter still lists it
  - read back: while only the first was signed it still read Out for signature, not Negotiation
  - today the run writes an Activity line and leaves the status alone, which is the gap and not the rule
proof: none
```

```question
id: q.legal-request-a-signed-request-moves-itself
blocks: [legal-request.r.a-fully-signed-request-moves-itself]
ask: When every document on a request is signed, does the request move itself to Signed, or does the assignee close it by hand as S-30 had it?
options: [it moves itself to Signed and leaves the dashboard; the assignee is prompted and presses Mark as completed, as S-30 of 2026-11-03 had it]
recommended: the assignee is prompted and presses Mark as completed, as S-30 of 2026-11-03 had it
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: it moves itself — pm:request-2026-11-14-signed-moves-itself.md "once all the documents inside the request is signed move the status to signed automtically and hid ethe intake from dashboard". Apoorva Ankit, 2026-11-14, with the status menu in front of her and no Mark as completed on it, overruling her own S-30 of 2026-11-03
```

#### legal-request.r.a-request-that-signs-itself-by-mistake · What becomes of a request that signed itself and should not have
**When** a request moves itself to Signed and should not have, **the system shall** — it is not settled what, and the question is with the PM: Signed is the end, nothing reopens it, and the move is nobody's press to withhold.

```rule
id: legal-request.r.a-request-that-signs-itself-by-mistake
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.status]
cases: []
states: [legal-request.s.done]
status: unknown
decision: none
questions: [q.legal-request-a-request-that-signs-itself-by-mistake]
examples: [legal-request.x.a-request-signs-itself-too-soon]
proofs: []
sources:
  - pm:request-2026-11-14-signed-moves-itself.md "move the status to signed automtically"
```

```example
id: legal-request.x.a-request-signs-itself-too-soon
rules: [legal-request.r.a-request-that-signs-itself-by-mistake]
case: n/a: not settled yet, so nothing is promised
states: []
given:
  - RQ-1613's documents are all signed, but legal still has work to do on it
when: the request moves itself to Signed
then:
  - not settled: whether anything can take it back, whether a new request must be raised, or whether it simply stands
proof: none
```

```question
id: q.legal-request-a-request-that-signs-itself-by-mistake
blocks: [legal-request.r.a-request-that-signs-itself-by-mistake]
ask: Signed is the end and nothing reopens it, and from 2026-11-14 a request moves itself there once its documents are signed. You keep it under the Signed filter so legal can finish work still open on it — but the signed papers themselves are locked for ever, so that work cannot touch them. What should a request that signed itself too soon allow: another document, a note, a comment and an email, with the status standing at Signed? Or should the status be able to move back, which would mean Signed is no longer the end?
options: [nothing: it stands as Signed, and anything further is a new request; the assignee may move it back, which would mean Signed is no longer the end; it waits a short while before moving, so somebody who is watching can stop it]
recommended: nothing: it stands as Signed, and anything further is a new request
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-request-where-a-signed-request-can-still-be-found
blocks: [legal-request.r.a-fully-signed-request-moves-itself]
ask: A signed request leaves the dashboard. Is it gone from every list, or only from the default view — still found through the Status filter, which already offers Signed?
options: [only from the default view: the Status filter still finds it; from every list: a signed request is reached from the contract or the Repository, not from Intake]
recommended: only from the default view: the Status filter still finds it
default_if_no_answer: only from the default view: the Status filter still finds it
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: only from the default view — pm:answers.md "a signed request leaves the default view of the dashboard but stays in the list under the Signed filter". Apoorva Ankit, 2026-11-14, and she gave the reason: "keep the request under signed filter so that legal can do their incomplete work there". So Signed is where a request is found and worked on, not where it goes to be forgotten
```

#### legal-request.r.legal-closes-a-signed-request-by-hand · Nothing moves a request to Done on its own: when everything is signed, the assignee is prompted and closes it by hand
**When** every document that needs signing on a request is signed, **the system shall** prompt the assignee that it is ready to be marked completed, and **shall not** move the status to Done itself: legal closes it by hand, because Done is final — legal-activity.legal-intake-update-field.r.done-is-the-end refuses every move off it and Reopen is gone — so the one move nobody can take back is a move only a person makes.

```rule
id: legal-request.r.legal-closes-a-signed-request-by-hand
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.status, legal-request.f.signed-count]
cases: []
states: [legal-request.s.done]
status: removed
decision: none
questions: []
examples: [legal-request.x.everything-signed-and-nobody-moved-it]
proofs: []
sources:
  - pm:answers.md "legal closes it by hand"
  - pm:answers.md "the backend's auto-move to Done is switched off"
```

**Overruled on 2026-11-14.** The PM ruled the other way with the status menu in front of her and no Mark as completed on it: a fully signed request moves itself. This is kept as the record of the press that was to have closed it, and what holds now is legal-request.r.a-fully-signed-request-moves-itself.

**Chosen knowingly against the code that runs today.** The signing run that was deployed then (Signing v9) moved the status itself the moment the last signature landed, and the PM was shown that and answered B anyway, as a one-way door: Done is final and LB-324's refusal wording assumes a person closes it. The auto-move is now off: the live run (Signing v12) writes an Activity line instead and leaves the status alone (`be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "everything on this request is signed: mark it completed when you are ready"`), and the request page shows Mark as completed (LB-286). `f.the-signing-run-auto-moves-a-request-to-done` in `prd-work/findings.md` carried it.

```example
id: legal-request.x.everything-signed-and-nobody-moved-it
rules: [legal-request.r.legal-closes-a-signed-request-by-hand]
case: time
states: [legal-request.s.done]
given:
  - RQ-1056 needs two documents signed, and the second signature has just landed in DocuSign
when: the signing run records the last signature, and Grace opens the request the next morning
then:
  - the status has not moved: the request still reads Out for signature, with everything signed
  - Grace is prompted that it is ready, and marking it completed is her press, not the run's
  - once she marks it Done it is final, which is exactly why no automation made the move for her
proof: none
```

```question
id: q.legal-request-signing-done-by-hand
blocks: [legal-request.r.legal-closes-a-signed-request-by-hand]
ask: Does the request move to Done by itself when everything is signed? The deployed run moves it, Done is final with Reopen removed, and LB-324's wording assumes a person closes it. (S-30 of LB-286, asked as a direct one-way door.)
options: [A, yes: the run moves it to Done on the last signature, as the code does today; B, no: the assignee is prompted that it is ready and legal closes it by hand, with the auto-move switched off]
recommended: B, no: the assignee is prompted that it is ready and legal closes it by hand, with the auto-move switched off
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: B — pm:answers.md "legal closes it by hand", and pm:answers.md "the backend's auto-move to Done is switched off". Answered knowingly against the run deployed then (Signing v9 moved it to Done itself; v12 no longer does, be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "everything on this request is signed: mark it completed when you are ready"), because Done is final with no Reopen; the code change is the developers' and f.the-signing-run-auto-moves-a-request-to-done carries it
```

#### legal-request.r.the-certificate-stays-beside-the-signed-copy · DocuSign's certificate of completion is kept next to the signed copy, and anyone who can see the request may download it
**When** an envelope completes, **the system shall** keep DocuSign's certificate of completion next to the signed copy on the request, and let anyone who can see the request download either — the certificate is part of the record of the signing, not a restricted extra.

```rule
id: legal-request.r.the-certificate-stays-beside-the-signed-copy
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.roger-downloads-the-certificate]
proofs: []
sources:
  - pm:answers.md "anyone who can see the request may download it"
```

```example
id: legal-request.x.roger-downloads-the-certificate
rules: [legal-request.r.the-certificate-stays-beside-the-signed-copy]
case: who-may
states: []
given:
  - RQ-1056's envelope is complete, and Roger is its requester
when: Roger opens the request and looks at the signed document
then:
  - the certificate of completion sits next to the signed copy
  - Roger downloads both, because he can see the request and that is the whole test
  - Priya in sales, who cannot see the request, reaches neither
proof: none
```

```question
id: q.legal-request-signing-the-certificate
blocks: [legal-request.r.the-certificate-stays-beside-the-signed-copy]
ask: Is DocuSign's certificate of completion kept, where, and who may download it? (S-31 of LB-286.)
options: [kept next to the signed copy, downloadable by anyone who can see the request; kept but admin-only; not kept, fetched from DocuSign on demand]
recommended: kept next to the signed copy, downloadable by anyone who can see the request
default_if_no_answer: kept next to the signed copy, downloadable by anyone who can see the request
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — kept next to the signed copy, and pm:answers.md "anyone who can see the request may download it"
```

#### legal-request.r.a-signed-document-stays-locked-for-good · A signed document is locked for good; a change is a new document
**The system shall** keep a signed document locked for ever — no new version, no edit, no unlock — so a change after signing means adding a new document to the request, and what was signed stays exactly what was signed.

```rule
id: legal-request.r.a-signed-document-stays-locked-for-good
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.signed-count]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.an-amendment-is-a-new-document]
proofs: []
sources:
  - pm:answers.md "stays locked for good; changes mean adding a new document"
```

```example
id: legal-request.x.an-amendment-is-a-new-document
rules: [legal-request.r.a-signed-document-stays-locked-for-good]
case: time
states: []
given:
  - RQ-1056's NDA is signed, and a month later the parties agree to change the term
when: Grace goes to make the change
then:
  - the signed NDA offers no new version and no edit, now or ever
  - she adds the amendment as a new document on the request, which signs through its own envelope
  - the signed NDA and its certificate read exactly as they did the day the envelope completed
proof: none
```

```question
id: q.legal-request-signing-a-signed-document-is-locked
blocks: [legal-request.r.a-signed-document-stays-locked-for-good]
ask: A signed document needs a change — does it ever unlock? (S-32 of LB-286.)
options: [it stays locked for good and changes mean adding a new document; an admin may unlock it; a new version may be added on top with the signed one kept below]
recommended: it stays locked for good and changes mean adding a new document
default_if_no_answer: it stays locked for good and changes mean adding a new document
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "stays locked for good; changes mean adding a new document"
```

#### legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email · Signing events reach the assignee and the requester, in the bell and by email
**When** an envelope is sent, a signer signs, a signer declines, or everyone has signed, **the system shall** tell the assignee and the requester, both in the bell and by email — her answer took the artifact's wider option and added the email channel in her own words, the samee + email.

```rule
id: legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.assignee, legal-request.f.submitter, legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.a-signature-lands-and-two-people-hear]
proofs: []
sources:
  - pm:answers.md "in the bell and by email, for sent, each signature, declined and everyone signed"
  - pm:request-2026-11-03-signing-46-answers.md "the samee + email"
```

```example
id: legal-request.x.a-signature-lands-and-two-people-hear
rules: [legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email]
case: outside
states: []
given:
  - RQ-1056 was asked by Roger and is assigned to Grace, with its envelope out
when: Laura signs, and later the last signer finishes
then:
  - Grace and Roger each get a bell notification and an email for Laura's signature
  - the same pair hear again, both ways, when everyone has signed
  - nobody else is notified, though anyone who can see the request can read the activity lines
proof: none
```

```question
id: q.legal-request-signing-who-is-told
blocks: [legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email]
ask: Who is told about signing events — sent, each signature, declined, everyone signed — and on which channels? (S-33 of LB-286.)
options: [the assignee only, in the bell; the assignee and the requester, in the bell and by email; everyone on the deal team, in the bell]
recommended: the assignee and the requester, in the bell and by email
default_if_no_answer: the assignee and the requester, in the bell and by email
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the artifact's B plus email, in her words — pm:request-2026-11-03-signing-46-answers.md "the samee + email", carried as pm:answers.md "in the bell and by email, for sent, each signature, declined and everyone signed", to the assignee and the requester
```

#### legal-request.r.the-requester-sees-chips-and-a-signing-line · The requester sees Out for signature and Signed as chips, with a line saying who it waits on
**While** a request is out for signature or signed, **the system shall** show its requester chips for Out for signature and Signed, plus a signing line saying who it is waiting on — and no more of the envelope's insides, which stay legal's view.

```rule
id: legal-request.r.the-requester-sees-chips-and-a-signing-line
ears: state
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.status]
cases: []
states: [legal-request.s.signature]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.what-roger-sees-while-it-is-out]
proofs: []
sources:
  - pm:answers.md "chips for Out for signature and Signed, plus a signing line saying who it is waiting on"
```

```example
id: legal-request.x.what-roger-sees-while-it-is-out
rules: [legal-request.r.the-requester-sees-chips-and-a-signing-line]
case: outside
states: [legal-request.s.signature]
given:
  - RQ-1056 is Out for signature, waiting on Laura, and Roger asked for it
when: Roger opens his requester view
then:
  - he sees the Out for signature chip and a signing line saying it is waiting on Laura
  - when everyone has signed, the chip reads Signed
  - the envelope card with its per-signer rows is not his view; that stays legal's
proof: none
```

```question
id: q.legal-request-signing-what-the-requester-sees
blocks: [legal-request.r.the-requester-sees-chips-and-a-signing-line]
ask: What does the requester see of the signing? (S-34 of LB-286.)
options: [chips for Out for signature and Signed, plus a signing line saying who it is waiting on; the full envelope card legal sees; nothing until it is signed]
recommended: chips for Out for signature and Signed, plus a signing line saying who it is waiting on
default_if_no_answer: chips for Out for signature and Signed, plus a signing line saying who it is waiting on
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "chips for Out for signature and Signed, plus a signing line saying who it is waiting on"
```

#### legal-request.r.signer-details-are-kept-as-long-as-the-request · Signer details live as long as the request and its contract
**The system shall** keep the signer details an envelope gathers — names, email addresses, and the IPs in the certificate of completion — for as long as the request and its contract are kept, which under legal-request.keep.for-ever is for ever; no shorter sweep takes them out.

```rule
id: legal-request.r.signer-details-are-kept-as-long-as-the-request
ears: ubiquitous
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.lauras-details-years-on]
proofs: []
sources:
  - pm:answers.md "kept as long as the request and its contract are kept"
```

**It extends the keep row rather than contradicting it.** Section 12 already keeps the request and its thread for ever and erases nothing; this answer says the signers on legal-request.f.envelopes and the certificate's IPs ride that same period, answered knowingly as a one-way door. The wider exposure note on legal-request.r.every-word-is-kept-and-nothing-is-masked covers these values too, since the envelope list holds the signers' names and addresses.

```example
id: legal-request.x.lauras-details-years-on
rules: [legal-request.r.signer-details-are-kept-as-long-as-the-request]
case: time
states: []
given:
  - RQ-1056 was signed years ago, with Laura's name, email and the certificate's IPs on its envelope entry
when: anyone asks how long those values are kept
then:
  - as long as the request and its contract, which nothing sweeps away, so they are still there
  - no operation erases or masks any of them in the meantime
  - who may read them turns on who may read the request, which is the one protection, as everywhere on this record
proof: none
```

```question
id: q.legal-request-signing-signer-details-retention
blocks: [legal-request.r.signer-details-are-kept-as-long-as-the-request]
ask: How long do we keep signer details — names, emails, the IPs in the certificate of completion? (S-35 of LB-286.)
options: [as long as the request and its contract are kept; a fixed period of their own, then erased; erased when the envelope completes]
recommended: as long as the request and its contract are kept
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, answered knowingly as a one-way door — pm:answers.md "kept as long as the request and its contract are kept", which under the keep row is for ever
```

#### legal-request.r.signing-writes-every-activity-line · Every signing event writes an Activity line, readable by everyone who can see the request
**When** anything happens to an envelope, **the system shall** write it on the request's activity — sent, each signature, reminded, signer changed, declined with its reason, voided, resent, signed copy saved — each line visible to everyone who can see the request, with no signing line held back as internal.

```rule
id: legal-request.r.signing-writes-every-activity-line
ears: event
feature: feat.intake-work.scope.prototype-controls
uses: [legal-request.f.envelopes, legal-request.f.last-activity-at]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.the-thread-tells-the-signing-story]
proofs: []
sources:
  - pm:answers.md "sent, each signature, reminded, signer changed, declined with reason, voided, resent, signed copy saved"
```

```example
id: legal-request.x.the-thread-tells-the-signing-story
rules: [legal-request.r.signing-writes-every-activity-line]
case: outside
states: []
given:
  - RQ-1056's envelope went out, Laura was reminded once, Sam was swapped in for a bounced signer, and everyone then signed
when: Roger, who asked for it, reads the request's activity
then:
  - he finds a line for the send, the reminder, the signer change, each signature, and the signed copy being saved
  - a decline or a void, had either happened, would be there too with its reason
  - every one of those lines is readable by anyone who can see the request, Roger included
proof: none
```

```question
id: q.legal-request-signing-activity-lines
blocks: [legal-request.r.signing-writes-every-activity-line]
ask: Which Activity lines does signing write, and who sees them? (S-36 of LB-286.)
options: [all of them — sent, each signature, reminded, signer changed, declined with reason, voided, resent, signed copy saved — visible to everyone who can see the request; a single sent and signed pair; all of them, but internal to legal]
recommended: all of them — sent, each signature, reminded, signer changed, declined with reason, voided, resent, signed copy saved — visible to everyone who can see the request
default_if_no_answer: all of them — sent, each signature, reminded, signer changed, declined with reason, voided, resent, signed copy saved — visible to everyone who can see the request
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — all of them, pm:answers.md "sent, each signature, reminded, signer changed, declined with reason, voided, resent, signed copy saved", visible to everyone who can see the request
```

```question
id: q.legal-request-a-template-answers-the-nda-kind
blocks: [legal-request.f.nda-kind]
ask: On the New request form a person picks our Mutual NDA or One-way NDA template and is never asked whether the NDA is mutual or one-way, so the request kept listing "Mutual or one-way" as still needed (LB-474). Does picking an NDA template answer the kind, and which way does the one-way template run?
options: [the template answers it: the Mutual NDA template means mutual, and the One-way NDA template means only we share, the same as a bare "one-way" in the chat (recommended); the template answers mutual only: the One-way NDA template still asks whether only we share or only they share; the template answers nothing: the request asks the kind even when a template was picked]
recommended: the template answers it: the Mutual NDA template means mutual, and the One-way NDA template means only we share, the same as a bare "one-way" in the chat
default_if_no_answer: the template answers it: the Mutual NDA template means mutual, and the One-way NDA template means only we share, the same as a bare "one-way" in the chat
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: option A as this page writes them - pm:answers.md "the template answers it: a Mutual NDA means mutual, and a One-way NDA means only we share". She answered it on Atlas LB-707 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position
```

```question
id: q.legal-request-intake-list-keeps-sort
blocks: [legal-request.r.the-intake-list-loads-in-three-reads]
ask: Should the Intake list keep its sort when you come back from a request? Atlas LB-898 (QA) found that ← Intake lost the filters and the sort. The rule kept the view, the filters and the search in the address, and did not name the sort, so a sort picked by a column heading went back to newest first.
options: [Keep the sort too, in the address like the filters; Keep it only while you stay in the app, not in the link; Leave as is: sort goes back to newest first]
recommended: Keep the sort too, in the address like the filters
default_if_no_answer: Keep the sort too, in the address like the filters
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: Keep the sort too, in the address like the filters — pm:answers.md "Keep the sort too, in the address like the filters". Apoorva Ankit, Atlas LB-898, 16 Nov 2026, replying "1". dec.2026-11-16.intake-list-keeps-its-sort-in-the-address carries it
```

```question
id: q.legal-request-who-may-read-a-request-is-narrowed-by-level
blocks: [legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read]
ask: Does a Legal Senior or a Legal Junior see every request, or only the ones they are on? This rule has let the whole legal side read every request since 2026-10-31, while legal-request.r.roles-widen-who-may-read has said a Senior sees their own and their reportees' and a Junior only their own — a narrowing the page called a widening. Row R-01 of the role test sheet of 21 November expects the narrower behaviour.
options: [every request, as this rule has said since 2026-10-31; only the requests they are the assignee of or on the deal team of, with an Admin seeing all; the requests they are on, plus their reportees', with an Admin seeing all]
recommended: only the requests they are the assignee of or on the deal team of, with an Admin seeing all
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the third option — pm:answers.md "a legal senior sees the requests they are on and their reportees' requests, a legal junior only their own; the legal side no longer reads every request". Apoorva Ankit on 2026-11-23, reading the role test sheet back against the book. Not the recommended option: she kept the reportee layer, which no store can read today. Carried by legal-request.r.who-may-read-a-request and legal-request.r.roles-widen-who-may-read under dec.2026-11-23.a-level-narrows-which-requests-a-person-reads; the reportee half is written and not built, f.2026-11-23-no-reporting-line-for-a-seniors-reportees
```

```question
id: q.legal-request-what-language-generated-text-is-written-in
blocks: [legal-request.f.summary]
ask: What language is text Clavia writes for a reader in? On the role test of 21 November the AI Summary of RQ-1786 came out in French (R-27). Nothing in this book names a language, so the automation picks one from whatever it read — the request's own words, a document, or the model's own leaning — and a reader who asked in English can be handed a summary they cannot read. This is every piece of generated text, not the summary alone: a channel reply, a playbook's findings, a chat answer.
options: [English always, whatever the request was written in; the language the requester wrote in, so the summary matches the ask; the reader's own language, set per person in Settings; the language of the request, with a Translate control on the box]
recommended: English always, whatever the request was written in
default_if_no_answer: English always, whatever the request was written in
door: two-way
level: main
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-request-does-a-legal-requester-read-their-own-request
blocks: [legal-request.r.a-legal-person-who-raised-a-request]
ask: A Legal user who is not an admin raised a request themselves. Can they still see it? (On 2026-11-19 the PM said other Legal roles see the requests shared with them, that they are part of the business team of, or assigned to them, and did not name the requester.)
options: [yes, a Legal person who raised a request reads it as its requester | no, they read only the requests shared with them, on whose business team they are, or assigned to them, even one they raised]
recommended: yes, a Legal person who raised a request reads it as its requester
default_if_no_answer: wait
door: one-way
who: Hitansh Chandra
status: answered
answer: yes, the recommended option — pm:answers.md "Yes for both". Hitansh Chandra on Atlas LB-925, reply e_6b06a043a9c6f5154801acc7 to comment e_6b0668db98a13c0e2ada638f, 2026-11-25. dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request carries it
```

```question
id: q.legal-request-is-the-business-team-the-deal-team
blocks: [legal-request.r.what-a-requests-business-team-is]
ask: "Business team": is that the request's Deal Team tab? (The 2026-11-19 answer lets other Legal roles read a request when "they are part of business team"; a request holds no list by that name, only its Deal Team of stakeholders.)
options: [yes, the business team is the request's Deal Team, so a Legal person on it reads the request | no, the business team is something else, which the PM names]
recommended: yes, the business team is the request's Deal Team, so a Legal person on it reads the request
default_if_no_answer: wait
door: one-way
who: Hitansh Chandra
status: answered
answer: yes, the recommended option — pm:answers.md "Yes for both". Hitansh Chandra on Atlas LB-925, reply e_6b06a043a9c6f5154801acc7 to comment e_6b0668db98a13c0e2ada638f, 2026-11-25. dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request carries it
```

```question
id: q.legal-request-what-sharing-a-request-with-a-lawyer-means
blocks: [feat.intake-work.scope.share]
ask: Since 2026-11-19 a Legal person who is not a Legal Admin reads a request "shared with them" (legal-request.r.who-may-read-a-request). The book has no way to share a request: the request menu's Share item is out of scope (feat.intake-work.scope.share), and sharing a Repository document gives no access to its request (legal-repository-document.r.access-by-source-and-share). What shares a request with a lawyer, and who may do it?
options: [nothing yet: until a Share is designed, nothing shares a request with a Legal Senior or Junior, who reads one as its requester, its assignee or on its Deal Team | bring the request menu's Share item in scope, open to the assignee and a Legal Admin, naming Legal people only | sharing a Repository document also shares its request]
recommended: nothing yet: until a Share is designed, nothing shares a request with a Legal Senior or Junior, who reads one as its requester, its assignee or on its Deal Team
default_if_no_answer: wait
door: one-way
who: product
status: open
answer: none
```

```question
id: q.legal-request-the-form-before-its-templates-are-read
blocks: [screen.request-form.k.before-first-answer]
ask: Once the New Request form reads the Published templates from the stored library (legal-request.r.the-request-form-counts-the-templates-it-holds), the read takes a moment, where today the browser's own list draws at once. What does the form show before that read answers, and if it fails?
options: [the form draws at once; the Our templates tile reads Loading templates… until the read answers, and its picker opens once it has; a failed read says The templates could not be loaded, with Try again, and Their paper still works (recommended) | the whole form waits behind one loader until the templates are read | the form draws at once with no count until the read answers]
recommended: the form draws at once; the Our templates tile reads Loading templates… until the read answers, and its picker opens once it has; a failed read says The templates could not be loaded, with Try again, and Their paper still works
default_if_no_answer: the form draws at once; the Our templates tile reads Loading templates… until the read answers, and its picker opens once it has; a failed read says The templates could not be loaded, with Try again, and Their paper still works
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, written as legal-request.r.the-request-form-before-its-templates-are-read, Hitansh Chandra on 2026-11-27 - pm:answers.md "the form draws at once; the Our templates tile reads Loading templates… until the read answers, and its picker opens once it has; a failed read says The templates could not be loaded, with Try again, and Their paper still works"
```

```question
id: q.legal-request-the-working-card-for-a-docusign-handoff
blocks: [legal-request.r.a-send-shows-the-working-card]
ask: The rule's working card shows <n> signers, Placing signature fields (two a signer) and Sending to every signer with their names. Since the DocuSign handoff (legal-request.r.the-send-dialog-picks-documents-alone, legal-request.r.the-send-hands-the-documents-to-docusign) the Send dialog names no signer and places no field: the person does both on DocuSign's own page. So no test can see the card the rule describes. What does the working card show for a handoff, and which steps does it tick?
options: [the card the app shows today for the handoff (LB-616): Making <document> a DocuSign draft, with the version under it, then Preparing the document (v<n> · PDF), Making the draft envelope (DocuSign) and Opening DocuSign (in a new tab); Try again and Close on a failure stay as the rule says | the rule's card as written, once the dialog names signers again | no working card: the dialog closes and DocuSign opens]
recommended: the card the app shows today for the handoff (LB-616): Making <document> a DocuSign draft, with the version under it, then Preparing the document (v<n> · PDF), Making the draft envelope (DocuSign) and Opening DocuSign (in a new tab); Try again and Close on a failure stay as the rule says
default_if_no_answer: the card the app shows today for the handoff (LB-616): Making <document> a DocuSign draft, with the version under it, then Preparing the document (v<n> · PDF), Making the draft envelope (DocuSign) and Opening DocuSign (in a new tab); Try again and Close on a failure stay as the rule says
door: two-way
level: main
who: product
status: open
answer: none
```

```question
id: q.legal-request-what-is-left-of-the-prototypes-signing-surface
blocks: [legal-request.r.the-app-carries-the-prototypes-signing-surface]
ask: The rule asks for the prototype's envelope card with a row per signer, Approve, Remind and Sign now on each row, reminders that can be undone, a recorded decline, and a Send dialog with signer levels. Since then dec.2026-11-10.signing-moves-to-the-document-row-and-menu took the Signatures tab and its card away (screen.request-page.tab-signatures), legal-request.r.only-docusign-marks-anyone-signed forbids a decline or a signature recorded by hand, and the Send dialog asks for no signer. So no test can see what the rule asks for. Is this rule removed, or which of its parts still stand?
options: [removed: each part that still stands has its own rule now (the document row's chip and warnings, the ⋯ menu's Remind signers, Change signer…, Send again, Void and Edit, and the DocuSign handoff), and the envelope card, per-row Approve and Sign now, undoable reminders and a recorded decline are not built | kept in part: the PM names the parts of the prototype's envelope management that still stand, and each gets its own rule and screen control]
recommended: removed: each part that still stands has its own rule now (the document row's chip and warnings, the ⋯ menu's Remind signers, Change signer…, Send again, Void and Edit, and the DocuSign handoff), and the envelope card, per-row Approve and Sign now, undoable reminders and a recorded decline are not built
default_if_no_answer: wait
door: one-way
level: main
who: product
status: open
answer: none
```

```question
id: q.legal-request-where-a-juniors-senior-is-set
blocks: [legal-request.r.a-junior-reports-to-one-named-senior]
ask: The rule says each Junior has one named Senior, and that line is what "their reportees" means. No screen or store sets a reporting line yet (the PM placed it "later in the flow"), so no test can make one person another's reportee, and nothing a test sees shows the rule. What must the book say so a test can see it?
options: [the rule moves out of feat.intake-work to the later feature that builds the reporting line, and gets its proof row there | the PM names now where a legal admin sets a Junior's Senior (a screen and a control), and who may set it, so a row can set the line and read a reportee's request as that Senior]
recommended: the rule moves out of feat.intake-work to the later feature that builds the reporting line, and gets its proof row there
default_if_no_answer: wait
door: one-way
level: edge
who: product
status: open
answer: none
```

```question
id: q.legal-request-what-a-failed-re-read-on-return-shows
blocks: [legal-request.r.the-page-reads-again-when-it-comes-back-into-view]
ask: When the page reads the request, its thread and its documents again on returning to the tab, and that read fails while the page already shows the request, what does the page show? Nothing in the book says. The request read is the one piece that swaps the whole page instead of saying why beside what it already has, so a failure there can throw away a page the person is reading. Raised as a book gap in the PR that built the re-read (PR #1009 on Atlas LB-1349); the rule has no words for it and the build shows the request's own error state.
options: [the page stays as it is and says the update could not be read, with Try again (recommended); the whole page is swapped for This request could not be loaded, with Back to Intake]
recommended: the page stays as it is and says the update could not be read, with Try again
default_if_no_answer: the page stays as it is and says the update could not be read, with Try again
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-where-signing-settings-live
blocks: [legal-request.r.settings-signing-is-admin-only-in-part-1]
ask: The rule says only legal admins change Settings › Signing, which holds the service, reminders and link expiry in Part 1. The book has no Settings › Signing screen: screen.settings has General, Connectors, Skills and Get App & Extension, and the rule's example still names default signers, a signing order and seeded dummy signers, which the 2026-11-11 DocuSign handoff removed. So no test can open the screen the rule speaks of. Which screen holds the service, reminders and link expiry, and who sees it?
options: [none in Part 1: the app has no Signing settings; DocuSign's own account holds reminders and link expiry, and the rule moves to the later feature that builds Settings › Signing, with its example rewritten without signers | a Signing tab is added to Settings in Part 1, seen and changed by legal admins only, holding the service, reminders every N days and the link validity DocuSign's account gives; others do not see the tab]
recommended: none in Part 1: the app has no Signing settings; DocuSign's own account holds reminders and link expiry, and the rule moves to the later feature that builds Settings › Signing, with its example rewritten without signers
default_if_no_answer: wait
door: one-way
level: edge
who: product
status: open
answer: none
```

```question
id: q.legal-request-where-reminders-and-link-validity-are-set
blocks: [legal-request.r.reminders-are-off-by-default-and-links-follow-the-account]
ask: The rule says no automatic reminder goes out until an admin turns them on with an every-N-days setting, and that the link validity is DocuSign's account default, shown in Settings. The book has no screen with the turn-on control or the place that shows the validity; only the "no reminder is set on a new envelope" half can be read, from DocuSign. Where does an admin set reminders, and where is the validity shown?
options: [in DocuSign's own account settings, not in the app: the app sets no reminder on a new envelope and shows no link validity, and the rule is cut to that half, read from the envelope in DocuSign | in a Settings › Signing tab of the app (see q.legal-request-where-signing-settings-live), with an every-N-days control off by default and the validity shown as DocuSign's account gives it]
recommended: in DocuSign's own account settings, not in the app: the app sets no reminder on a new envelope and shows no link validity, and the rule is cut to that half, read from the envelope in DocuSign
default_if_no_answer: wait
door: one-way
level: main
who: product
status: open
answer: none
```

```question
id: q.legal-request-where-docusign-is-disconnected
blocks: [legal-request.r.disconnecting-docusign-asks-first]
ask: The rule says disconnecting DocuSign while envelopes are out asks first. No control in the app disconnects DocuSign: screen.settings.connectors-connected and screen.settings.connectors-not-connected say nobody connects or disconnects it from the app. So there is no place for the confirm to show, and no test can see it. Where is Disconnect, and whose confirm is it?
options: [nowhere in the app: the organization's DocuSign connection is changed only on the platform, so the app owes no confirm, and the rule is removed until a Disconnect control is designed | a Disconnect button on the DocuSign row of Settings › Connectors, for legal admins only, with this confirm before it disconnects]
recommended: nowhere in the app: the organization's DocuSign connection is changed only on the platform, so the app owes no confirm, and the rule is removed until a Disconnect control is designed
default_if_no_answer: wait
door: one-way
level: edge
who: product
status: open
answer: none
```

```question
id: q.legal-request-unsaved-words-when-the-page-reads-again
blocks: [legal-request.r.the-page-reads-again-when-it-comes-back-into-view]
ask: When the page reads its documents again on returning to the tab while a person has unsaved words in the open document, whose words stay? The re-read brings the stored document back, and the book says nothing about a read landing under typing that has not been saved yet. Raised as a book gap in the PR that built the re-read (PR #1009 on Atlas LB-1349).
options: [the typed words stay and their save goes ahead as usual (recommended); the read waits until nothing typed is unsaved]
recommended: the typed words stay and their save goes ahead as usual
default_if_no_answer: the typed words stay and their save goes ahead as usual
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
