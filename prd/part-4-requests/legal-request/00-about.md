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
A single piece of work the business has handed to legal, held as one row: what was asked, who holds it, which ladder it walks and how far along it has got, when it is owed, and where it stands. This is the record the Intake screens read and write today: the frontend reads it and calls the `Legal Intake | …` automations against it. The object carries 58 columns, which is what the store itself counts: `be:entities/ENTITY_TYPE/legal_request_3.json "columnCounts"`. Its activity thread, its documents and its comments are separate records that point back at it.

A request begins life twice over. The assistant makes a **draft** row in the chat before anybody in legal sees it, and submitting that draft is what gives it a number and sends it to legal. Everything else about it — who has it, where it stands, what is still missing — is one field changed at a time by one automation that writes an activity line for each change.

LB-72 moved the Intake screens off the retired request record onto this one, and chg.2026-10-29.intake-moves-to-legal-objects sets that out.

The older `OBJ_lb_request` record and its six `LB | intake.*` automations are all still in the repo and still run; what changed is that the Intake frontend no longer calls them. Their pages stay in this book as the historical record.

## 2. Fields
The store declares 58 fields, every one of them optional (`"required": []`). The type of each is the store's own; "personal" is this book's mark.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-request.f.number | request number | `number` | text | no | no | n/a: it is this record's own handle, not a pointer | the handle people say out loud, shaped RQ-nnnn; the create run takes the next one from the settings counter, and a draft has none at all until it is submitted | be:entities/ENTITY_TYPE/legal_request_3.json "number" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String number = 'RQ-' + next" |
| legal-request.f.title | title | `title` | text | no | no | n/a: not an id | what the ask is called on the list and in the header; a draft starts as New request, the assistant renames it once it knows the type or the counterparty, and the create run falls back to Untitled request | be:entities/ENTITY_TYPE/legal_request_3.json "title" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "title ?: 'Untitled request'" |
| legal-request.f.type | type | `type` | choice | no | no | n/a: not an id | which kind of work it is, stored as the label itself and not a code; the closed list is on [kinds-legal-request-type.md](../kinds-legal-request-type.md) | be:entities/ENTITY_TYPE/legal_request_3.json "type" |
| legal-request.f.pipe | path | `pipe` | choice | no | no | n/a: not an id | which stage ladder the work walks. The create run works it out once, from the type and whose paper it is on, and it is not one of the twenty fields the change-one-field run can set, while the type and the paper both are — so a request whose type is changed afterwards stays on the ladder its first type chose. The closed list is on [kinds-legal-request-pipe.md](../kinds-legal-request-pipe.md) | be:entities/ENTITY_TYPE/legal_request_3.json "pipe" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String pipe = type == 'Advice' ? 'advice'" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "title \| status \| stage \| assignee \| urgent \| due \| followers \| waitingOn \| paper \| proposedIn" |
| legal-request.f.stage | stage | `stage` | number | no | no | n/a: not an id | how far along its own ladder the work has got, as a position counted from zero and not as a named rung; which names those positions stand for depends on the path | be:entities/ENTITY_TYPE/legal_request_3.json "stage" · fe:data/intakeRecords.ts "an index into the pipe's stages" |
| legal-request.f.status | status | `status` | choice | no | no | n/a: not an id | where the ask stands for legal; one of the eight values in section 3, which is twice what the retired record declared | be:entities/ENTITY_TYPE/legal_request_3.json "status" |
| legal-request.f.urgent | urgent | `urgent` | bool | no | no | n/a: not an id | true shows the ask as urgent on the list and in the header | be:entities/ENTITY_TYPE/legal_request_3.json "urgent" |
| legal-request.f.due | due | `due` | date | no | no | n/a: not an id | when legal must be finished, as epoch milliseconds. The create run stamps it as so many working days after the ask arrived, landing at 17:00 in the settings timezone; Legal Intake \| Route Request then rewrites it as the later of the needed-by date and the floor, which is the matched rule's days or, when no rule days apply, the due already stamped on the row; Legal Intake \| Update Field sets it when a person changes it by hand | be:entities/ENTITY_TYPE/legal_request_3.json "due" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "long due = dueAfter(received, dueIn, st)" · be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json "due = Math.max(neededBy, floorMs)" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "set('due', d)" |
| legal-request.f.received | received | `received` | date | no | no | n/a: not an id | when the ask itself arrived, which may be earlier than the row was made; the due date is counted from this moment and not from the write | be:entities/ENTITY_TYPE/legal_request_3.json "received" |
| legal-request.f.source | source | `source` | choice | no | no | n/a: not an id | which channel the ask arrived on. The column declares a closed list of ten, and the create run does not check against it: it stores whatever word the caller sent and falls back to manual when none came, so a value outside the ten can be written. The change-one-field run cannot set it at all. The closed list is on [kinds-legal-request-source.md](../kinds-legal-request-source.md). The request page's header says it after the person who asked, as the prototype's does, set off with its own dot like the header's other parts: From <name> · via <the channel's logo and name>, or via the quill and Manual for one made in the app, as the list's Source column says it | be:entities/ENTITY_TYPE/legal_request_3.json "source" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String source = str(p.source) ?: 'manual'" · proto:src/modules-work.js "...(r.source ? [' via '" · fe:clavia/intake/RequestPage.tsx "isManualSource(r.source) && <ManualMark className=" · pm:request-2026-11-02-request-page-via.md "we also need to show via where" |
| legal-request.f.where | channel or mailbox | `where` | text | no | no | n/a: not an id | the one channel, mailbox or deal inside that source, kept as the words the caller sent | be:entities/ENTITY_TYPE/legal_request_3.json "where" |
| legal-request.f.thread | thread | `thread` | json | no | yes | q.legal-request-undeclared-json-shapes | where to answer the person who asked: the create run copies the caller's whole thread map onto the row without reading it, so the store declares no keys for it. Marked personal because an unread map of channel handles cannot be shown to be free of the address the ask came from, and q.legal-request-undeclared-json-shapes asks what the keys are | be:entities/ENTITY_TYPE/legal_request_3.json "thread" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "req.thread = p.thread" |
| legal-request.f.submitter | submitted by | `submitter` | json | no | yes | legal-request.l.submitter | the person who asked, embedded rather than pointed at: their platform user key, their name, their email address and the part of the business they are in, all written when the row is made. On a channel ask the caller may name somebody else as the submitter | be:entities/ENTITY_TYPE/legal_request_3.json "submitter" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "Map submitter = [userId: userId" |
| legal-request.f.assignee | assigned to | `assignee` | id | no | yes | legal-request.l.assignee | the platform user key of the lawyer it sits with; empty means nobody has it, and the one action that sets it unsets this and the name together when it is given no key | be:entities/ENTITY_TYPE/legal_request_3.json "assignee" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "act('unassigned this', 'assign')" |
| legal-request.f.assignee-name | assignee name | `assigneeName` | text | no | yes | n/a: not an id | the owner's name as the picker showed it, kept beside the key so somebody on the legal team the tenant has no platform user for can still hold a request by name alone | be:entities/ENTITY_TYPE/legal_request_3.json "assigneeName" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "someone on the legal team known by name only" |
| legal-request.f.handling | handling | `handling` | choice | no | no | n/a: not an id | how much Clavia does alone; the three-way split pm:answers.md "routing leaves the status alone and Clavia moves it itself when it starts work" speaks of, as one of ai, ai_then_lawyer and lawyer. The matched routing rule sets it. As with the channel, the column declares the three and the create run does not check against them: it takes the rule's word and falls back to lawyer when there is none. The change-one-field run cannot set it at all | be:entities/ENTITY_TYPE/legal_request_3.json "handling" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String handling = str(rt.handling) ?: 'lawyer'" |
| legal-request.f.rule-name | routing rule | `ruleName` | text | no | no | n/a: a rule's name and not its key, so no row stands behind it | which routing rule placed the request, kept as the rule's own name; the create run writes it on every request, including the fallback name when no rule fitted | be:entities/ENTITY_TYPE/legal_request_3.json "The Settings › Routing rules rule that placed it" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "req.ruleName = str(rt.rule)" |
| legal-request.f.delegated-to | delegated to | `delegatedTo` | choice | no | no | n/a: not an id | that Clavia has the work and how far: clavia means end to end, clavia_first_pass means a first pass before a lawyer. Giving the request to a person clears the end-to-end value and leaves a first pass alone | be:entities/ENTITY_TYPE/legal_request_3.json "delegatedTo" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "a person has it now: Clavia stops working it alone" |
| legal-request.f.waiting-on | waiting on | `waitingOn` | choice | no | no | n/a: not an id | which side the work is sitting with; one of requester, counterparty and legal, and unlike the channel and the handling this one is checked: the change-one-field run refuses a fourth word outright. Moving the status to waiting sets it to requester on its own, and leaving waiting clears it. The closed list is on [kinds-legal-request-waiting-on.md](../kinds-legal-request-waiting-on.md) | be:entities/ENTITY_TYPE/legal_request_3.json "waitingOn" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "set('waitingOn', 'requester')" |
| legal-request.f.resolved-by | resolved by | `resolvedBy` | text | no | yes | n/a: not an id | unknown: the column is declared with a title and nothing else, no Legal Intake or Legal Document automation writes or reads it, and the frontend adapter does not carry it, so what it is meant to hold could not be read off any file. q.legal-request-resolved-by-meaning asks. Marked personal because a Resolved by column of this shape most likely holds a person, and the cautious mark is the honest one until that is answered | be:entities/ENTITY_TYPE/legal_request_3.json "resolvedBy" |
| legal-request.f.followers | followers | `followers` | list | no | yes | n/a: not an id column this book links through: the strings are platform user keys with no record of this app behind them, and pm:answers.md "a follower and a deal-team member are held as lists on the request itself" settles that the list is a field of the request | who wanted updates about the request, one platform user key per person, replaced whole on every change. Since LB-90 (PR #120) nothing in the app reads or writes it: following is being on the deal team (legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both), and the Following view reads `dealTeam`. The column is still stored, and `Legal Intake \| Update Field` still accepts it from a caller that reaches the automation directly | be:entities/ENTITY_TYPE/legal_request_3.json "followers" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "case 'followers'" |
| legal-request.f.deal-team | deal team | `dealTeam` | json | no | yes | legal-request.l.deal-team-member | the people on the deal besides legal, one entry each, carrying their platform user key, their name, the part they play, which side they are on, who added them and when. pm:answers.md "a follower and a deal-team member are held as lists on the request itself" settles that this array is where they live and that no record of their own holds them | be:entities/ENTITY_TYPE/legal_request_3.json "dealTeam" · be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json "Map person = [userId: uid" |
| legal-request.f.linked-to | linked requests | `linkedTo` | list | no | no | n/a: not an id column this book links through: nothing ever puts a value in it | other requests this one is tied to. The create run and the draft run both set it to an empty list and nothing writes it again, so it is empty on every request | be:entities/ENTITY_TYPE/legal_request_3.json "linkedTo" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "linkedTo: []" |
| legal-request.f.detail | the ask | `detail` | text | no | yes | n/a: not an id | the words the person who asked wrote, kept as free text; the create run reads the type and the path out of these words when the caller names neither | be:entities/ENTITY_TYPE/legal_request_3.json "detail" |
| legal-request.f.counterparty | counterparty facts | `counterparty` | json | no | no | n/a: keys are name, legalName, kind, registeredIn, number, address and source, none of them an id | the other side of the deal as register facts embedded on the request, not as a key into a counterparty record: its name, its legal name, what kind of body it is, where it is registered, its company number, its registered address, and where each of those was found | be:entities/ENTITY_TYPE/legal_request_3.json "counterparty" |
| legal-request.f.counterparty-name | counterparty | `counterpartyName` | text | no | no | n/a: not an id | the other side's name on its own, kept in step with the name inside the facts above: setting either one writes both | be:entities/ENTITY_TYPE/legal_request_3.json "counterpartyName" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "case 'counterpartyName'" |
| legal-request.f.governing-law | governing law | `governingLaw` | text | no | no | n/a: not an id | which law the document is to be under, as a line of words; the routing rules read it as one of their facts | be:entities/ENTITY_TYPE/legal_request_3.json "governingLaw" |
| legal-request.f.proposed-in | proposed in | `proposedIn` | choice | no | no | n/a: not an id | what the ask arrived as; one of our_template, our_draft, their_paper and their_redline. It is finer than whose paper it is, which the paper field holds | be:entities/ENTITY_TYPE/legal_request_3.json "proposedIn" |
| legal-request.f.deal | deal facts | `deal` | json | no | yes | legal-request.l.deal-owner · legal-request.l.deal-crm | the sales deal as facts embedded on the request, not as a key into a deal record: its name, its yearly value, its currency, its stage, when it is expected to close, the key of whoever owns it and its key in the CRM. Marked personal for the owner key, which identifies a person | be:entities/ENTITY_TYPE/legal_request_3.json "deal" |
| legal-request.f.deal-name | deal | `dealName` | text | no | no | n/a: not an id | the deal's name on its own, kept in step with the name inside the facts above: setting either one writes both | be:entities/ENTITY_TYPE/legal_request_3.json "dealName" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "case 'dealName'" |
| legal-request.f.paper | paper | `paper` | choice | no | no | n/a: not an id | whose template the document is on; one of ours and theirs, and the change-one-field run refuses any third word, as it does for the waiting side. The create run guesses theirs when a file came in and ours when a template was ticked. The closed list is on [kinds-legal-request-paper.md](../kinds-legal-request-paper.md) | be:entities/ENTITY_TYPE/legal_request_3.json "paper" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "paper: given, else their paper when a file came in, ours when a template did" |
| legal-request.f.template-ids | templates | `templateIds` | json | no | no | legal-request.l.templates | the templates the first draft is to come from, by template key, one per entry; the create run counts them towards the document count and asks for a first draft of each | be:entities/ENTITY_TYPE/legal_request_3.json "templateIds" |
| legal-request.f.playbook-id | playbook | `playbookId` | id | no | no | legal-request.l.playbook | which playbook the review is to be read against. Nothing in the Legal Intake or Legal Document set writes it, so it is empty on every request those runs make | be:entities/ENTITY_TYPE/legal_request_3.json "playbookId" |
| legal-request.f.summary | summary | `summary` | json | no | yes | n/a: keys are intro, text, summary and points, none of them an id | Clavia's own summary of the ask: an opening paragraph under any of three key names, and a list of points under a fourth. The screens no longer read it: the request page's AI Summary box comes whole from the Request Summary automation, written for the reader on every open. It names the people the ask is about | be:entities/ENTITY_TYPE/legal_request_3.json "summary" · fe:data/intakeActions.ts "export function useRequestSummary" |
| legal-request.f.first-pass | first pass | `firstPass` | json | no | yes | q.legal-request-undeclared-json-shapes | unknown: declared as First pass with no keys at all, written by no Legal Intake or Legal Document automation and not carried by the frontend adapter, so what a first pass holds on this record could not be read off any file. q.legal-request-undeclared-json-shapes asks. Marked personal because a review summary is free text that can name anybody | be:entities/ENTITY_TYPE/legal_request_3.json "firstPass" |
| legal-request.f.main-document-id | main document | `mainDocumentId` | id | no | no | legal-request.l.main-document | which of the request's documents is the one being worked on; it is one of the twenty fields the change-one-field action can set | be:entities/ENTITY_TYPE/legal_request_3.json "mainDocumentId" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "case 'mainDocumentId'" |
| legal-request.f.portal-token | portal token | `portalToken` | text | no | no | n/a: not an id | a random token minted when the request or its draft is made, as a UUID with the dashes taken out. It is never written again and nothing in the code reads it | be:entities/ENTITY_TYPE/legal_request_3.json "portalToken" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "portalToken: UUID.randomUUID()" |
| legal-request.f.open-comments | open comments | `openComments` | json | no | no | n/a: keys are open and onMe, neither of them an id | how many comments on the request are still open, and how many of those are on the reader. Both start at zero when the row is made | be:entities/ENTITY_TYPE/legal_request_3.json "openComments" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "openComments: [open: 0, onMe: 0]" |
| legal-request.f.signed-count | signed count | `signedCount` | json | no | no | n/a: keys are signed and of, neither of them an id | how many of the request's documents are signed, out of how many need to be. Both start at zero, the signing run keeps them, and marking a request finished is refused while fewer are signed than are needed unless the caller forces it | be:entities/ENTITY_TYPE/legal_request_3.json "signedCount" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "unsigned documents; pass force=true" |
| legal-request.f.envelopes | signature requests | `envelopes` | json | no | yes | n/a: keys are id, state, sent, ended, by, provider, order, reason, levels, docs and signers; the id is the signing provider's own envelope handle and no key is a record of this app | every signature request sent on this ask, one entry each: the provider's envelope handle, where it stands, when it went and when it ended, who sent it, which provider, in turn or in any order, why it stopped, the approval levels, the documents in it and the signers. The signing run reads the list and writes it back whole. It holds the signers' names and addresses. **Which provider, when no rule names one, is DocuSign:** dec.2026-10-30.docusign-is-the-default-signing-service settled the default on 2026-10-30, and settled with it that nothing may be sent for signature until an admin has connected DocuSign. The deployed run does the reverse — it falls back to Clavia's own e-sign and tests no connection — so `provider` is a column whose default the code and this book now disagree about, which is `f.the-send-defaults-to-clavia-e-sign-and-checks-no-connection`. The three services the store allows are unchanged by that decision and are still three words in a free string with no list declared | be:entities/ENTITY_TYPE/legal_request_3.json "envelopes" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_9.json "List envs = asList(r.envelopes)" |
| legal-request.f.fields | contract fields | `fields` | json | no | no | n/a: keys are the Settings › Fields names, each holding that field's value, none of them an id | the workspace's own contract fields and their values on this request, keyed by the name Settings shows. A name given an empty value is taken out rather than blanked, and each change writes its own activity line | be:entities/ENTITY_TYPE/legal_request_3.json "fields" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "the Settings › Fields values, by name" |
| legal-request.f.obligations | obligations | `obligations` | json | no | yes | q.legal-request-undeclared-json-shapes | what the signed document commits each side to. The one action that writes it takes the caller's list and stores it whole without reading an entry, and the array's items declare no keys, so what an obligation holds could not be read off any file. q.legal-request-undeclared-json-shapes asks. Marked personal until that is answered, because the code comment beside it says the entries carry a record of who did what | be:entities/ENTITY_TYPE/legal_request_3.json "obligations" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "their own history says who did what" |
| legal-request.f.document-count | documents | `documentCount` | number | no | no | n/a: not an id | how many documents the request has, kept as a number on the request rather than counted; the create run sets it to the files that came in plus the templates that were ticked | be:entities/ENTITY_TYPE/legal_request_3.json "documentCount" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "documentCount: files.size() + templateIds.size()" |
| legal-request.f.last-activity-at | last activity | `lastActivityAt` | date | no | no | n/a: not an id | when anything last happened on the request. Every accepted field change moves it forward, and a refused one leaves it alone | be:entities/ENTITY_TYPE/legal_request_3.json "lastActivityAt" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "if (!errors) set('lastActivityAt', now)" |
| legal-request.f.draft-case-id | draft chat | `draftCaseId` | id | no | no | legal-request.l.draft-case | which chat the draft was built in, so the assistant finds the same draft again on its next call and the chat can be named after it | be:entities/ENTITY_TYPE/legal_request_3.json "draftCaseId" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "draftCaseId: caseId" |
| legal-request.f.needed-by | needed by | `neededBy` | date | no | no | n/a: not an id | the date the person asked for, as against the due date legal works to. The assistant stores it when the ask names one, taking a plain date and resolving it to 17:00 in the settings timezone; a date on a non-working day or a holiday moves back to the working day before it (dec.2026-11-01.a-needed-by-on-a-day-off-moves-back). A zero is no date and is ignored | be:entities/ENTITY_TYPE/legal_request_3.json "neededBy" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "case 'neededBy'" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "set.neededBy = onWorkingDay(e)" |
| legal-request.f.purpose | purpose | `purpose` | text | no | no | n/a: not an id | what the document is for, in one line. The create run uses it as the ask itself when no words were written, and it is one of the words the type is read from | be:entities/ENTITY_TYPE/legal_request_3.json "purpose" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "case 'purpose'" |
| legal-request.f.nda-kind | kind | `ndaKind` | choice | no | no | n/a: not an id | which way an NDA runs; one of mutual, one_way_ours and one_way_theirs. It decides which NDA template the first draft comes from, and only a mutual one on our paper can be finished without a lawyer | be:entities/ENTITY_TYPE/legal_request_3.json "ndaKind" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "case 'ndaKind'" |
| legal-request.f.contact | their contact | `contact` | json | no | yes | legal-request.l.contact-crm | who signs or answers for the other side: their name, their role, their email address and their key in the CRM, embedded on the request | be:entities/ENTITY_TYPE/legal_request_3.json "contact" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "case 'contact'" |
| legal-request.f.sources | where each fact came from | `sources` | json | no | no | n/a: keys are the request's own field names, each holding where that fact came from and when, none of them an id | which of the request's facts came from the person, from the form, from the register or from Clavia reading the words, and when each was learned. Only the assistant's draft run writes it | be:entities/ENTITY_TYPE/legal_request_3.json "sources" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "set.sources = sources" |
| legal-request.f.missing | still missing | `missing` | list | no | no | n/a: not an id | what the draft still wants before it can go to legal, by the workspace's own labels for its type, kept word for word. Submitting it stores the list again, measured over the draft and what the plan built, so only labels that do not block can be left on it | be:entities/ENTITY_TYPE/legal_request_3.json "missing" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "set.missing = needs(st, d + set).missing" |
| legal-request.f.ready | ready to submit | `ready` | bool | no | no | n/a: not an id | true when nothing blocking is still missing from the draft. A new draft starts false, each round of the assistant's run works it out again, and submitting sets it true | be:entities/ENTITY_TYPE/legal_request_3.json "ready" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "set.ready = n.blocking.isEmpty()" |
| legal-request.f.submitted-at | submitted at | `submittedAt` | date | no | no | n/a: not an id | when the draft was sent to legal, which is a different moment from when the ask arrived. Only the submission writes it, so a draft has none | be:entities/ENTITY_TYPE/legal_request_3.json "submittedAt" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "set.submittedAt = nowMs()" |
| legal-request.f.removed | deleted | `removed` | bool | no | no | n/a: not an id | true means the list stops showing the request while the row stays whole, and setting it back to false is the toast's Undo. **What Delete means was settled the other way:** dec.2026-10-28.delete-is-a-hard-delete has a delete take the request, its thread, its documents and their versions away for good, and pm:answers.md "the soft-delete flag is not what Delete means" keeps that decision standing and calls this column a gap for the developers to close rather than a change to it. So the column is here, the code writes it, and no rule in this book treats it as the delete | be:entities/ENTITY_TYPE/legal_request_3.json "removed" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "a soft delete the list stops showing" |
| legal-request.f.contract-id | contract | `contractId` | id | no | no | legal-request.l.contract | the legal work item this request opened, by its key. The column declares a foreign key into the contracts table and declares it unenforced in the same breath | be:entities/ENTITY_TYPE/legal_request_3.json "the legal work item this request opened" · be:entities/ENTITY_TYPE/legal_request_3.json "foreignKeyConstraintEnforced" |
| legal-request.f.triaged | triaged | `triaged` | bool | no | no | n/a: not an id | true once the routing rules have been run over the request, whether or not one of them fitted. The create run decides the routing inline and writes no such mark, and no automation in the Legal Intake or Legal Document set writes this column at all, so it is false on every request they make | be:entities/ENTITY_TYPE/legal_request_3.json "triaged" |
| legal-request.f.due-source | due source | `dueSource` | text | no | no | n/a: not an id | what set the due date. It is a plain searchable string, not a pick list, and its four values live in the column's own description rather than in a declared list; pm:answers.md "leave it a plain string and let each writer choose its own word" settled that it stays free text. The create run writes none. Legal Intake \| Route Request writes `requester`, `rule` or `default`, and leaves it as it was (often empty) when nobody asked a date and no rule days apply; Legal Intake \| Update Field writes `manual` when a person sets the due date by hand | be:entities/ENTITY_TYPE/legal_request_3.json "rule \| type_default \| manual \| agent: what set due" · be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json "dueSource = existingSource" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "set('dueSource', 'manual')" |
| legal-request.f.overdue-notified-at | overdue notified at | `overdueNotifiedAt` | date | no | no | n/a: not an id | when the overdue reminder was sent. Nothing in the Legal Intake or Legal Document set sends one or writes this column | be:entities/ENTITY_TYPE/legal_request_3.json "when the overdue reminder was sent" |
| legal-request.f.editor-folder | editor folder | `editorFolder` | json | no | no | n/a: keys are provider, siteId, folderId and createdAt, none an id this book's store enforces — siteId and folderId name a place in SharePoint or Google, not a row in this book | not built yet (`ours: no-code-yet`). Which outside provider holds this request's documents for editing — `sharepoint` or `google` — the site or drive id, the folder id inside it, and when the folder was made. One per request, created the first time any document on it is opened in an editor, and reused by every document after that; nothing writes or reads this column today, because no column exists | pm:request-2026-10-31-sharepoint.md "the documents in SharePoint per request" |

## 3. States
The `status` field holds the state. The store declares eight values, where the retired record declared four, and three of the eight are new words rather than renamed ones. legal-activity.legal-intake-update-field moves a request between them; the cells below name the automations in words. `stage` is not a state field here — it is a position in a ladder, which [legal-request.f.stage](#2-fields) covers.

**The run's own label map holds seven of the eight:** `draft` is absent from it, so asking that run for `draft` is refused with its own words about an unknown status, and only the draft-building run ever writes that value (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "Map STATUS_LABEL = [new: 'New'"`).

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-request.s.draft | Draft, not sent to legal yet | the assistant is still filling the request in a chat; the old record had no such value | `status = draft` | `Legal Intake \| Update Draft`, which makes the chat's draft request | `Legal Intake \| Create Request`, which sends a draft to legal | no | be:entities/ENTITY_TYPE/legal_request_3.json "draft" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "status: 'draft'" |
| legal-request.s.new | New | sent to legal, and nobody has started on it | `status = new` | `Legal Intake \| Create Request` | `Legal Intake \| Update Field` | no | be:entities/ENTITY_TYPE/legal_request_3.json "new" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "stage: 0, status: 'new'" |
| legal-request.s.drafting | Drafting | a document is being written | `status = drafting` | `Legal Intake \| Update Field` | `Legal Intake \| Update Field` | no | be:entities/ENTITY_TYPE/legal_request_3.json "drafting" |
| legal-request.s.negotiation | Negotiation | the two sides are trading changes | `status = negotiation` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | no | be:entities/ENTITY_TYPE/legal_request_3.json "negotiation" |
| legal-request.s.waiting | Waiting | legal is held up on somebody; who is in `waitingOn` | `status = waiting` | `Legal Intake \| Update Field` | `Legal Intake \| Update Field` | no | be:entities/ENTITY_TYPE/legal_request_3.json "waiting" |
| legal-request.s.signature | Out for signature | the documents are out to be signed | `status = signature` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | no | be:entities/ENTITY_TYPE/legal_request_3.json "signature" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_9.json "outN == n ? 'signature'" |
| legal-request.s.done | Signed | legal has finished with it. The store calls it Signed; the label the request page shows depends on the path: Answered for advice, Sent for a notice, Signed otherwise | `status = done` | `Legal Intake \| Update Field`, `Legal Intake \| Signing` | n/a: Done is the end under legal-activity.legal-intake-update-field.r.done-is-the-end; `Legal Intake \| Update Field` refuses every move off it | yes, and ruled so: pm:answers.md "Done is the end" | be:entities/ENTITY_TYPE/legal_request_3.json "done" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "String doneLabel = str(pr.pipe) == 'advice' ? 'Answered'" |
| legal-request.s.cancelled | Cancelled | the ask was dropped without being finished. The retired record had no such value, and q.obj-lb-request-cancelled-stored was answered against it; this store has it | `status = cancelled` | `Legal Intake \| Update Field` | n/a: what may follow Cancelled is not settled; legal-activity.legal-intake-update-field.r.cancelled-from-open-only settles only what may lead to it, which the PM set as pm:answers.md "allow it from New, In progress and Waiting but not from Done" | yes | be:entities/ENTITY_TYPE/legal_request_3.json "cancelled" |

## 4. Part-way states
While a legal request waits, `waitingOn` says on whom, and the person named is part way through: the work sits with them. The retired record offered two sides to choose from; this one offers three. Moving the status into Waiting sets the side to the requester on its own, whichever side was named before (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "if (k == 'waiting') { if (curStatus != 'waiting') set('waitingOn', 'requester') }"`).

| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| legal-request.s.waiting-on-requester | Waiting on the person who asked | `waitingOn = requester` | `Legal Intake \| Update Field`, when it is told waitingOn requester | `Legal Intake \| Update Field`, when waitingOn is changed or cleared | be:entities/ENTITY_TYPE/legal_request_3.json "requester" |
| legal-request.s.waiting-on-counterparty | Waiting on the other side | `waitingOn = counterparty` | `Legal Intake \| Update Field`, when it is told waitingOn counterparty | `Legal Intake \| Update Field`, when waitingOn is changed or cleared | be:entities/ENTITY_TYPE/legal_request_3.json "counterparty" |
| legal-request.s.waiting-on-legal | Waiting on legal | `waitingOn = legal` | `Legal Intake \| Update Field`, when it is told waitingOn legal | `Legal Intake \| Update Field`, when waitingOn is changed or cleared | be:entities/ENTITY_TYPE/legal_request_3.json "legal" |

## 5. Part-way things that reach it
None: no link carries a wait from another thing into a request. The three waits above are the request's own, and the one action that writes them names them in its own part-way table.

## 6. Links it stores
Every link here is unenforced: the store declares `foreignKeyConstraintEnforced: false` on the two it declares at all, and the rest are plain strings.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-request.l.submitter | unknown | `submitter.userId` | one | nothing | id only | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "userId" |
| legal-request.l.deal-team-member | unknown | `dealTeam[].userId` | many | nothing | id only | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "userId" |
| legal-request.l.deal-owner | unknown | `deal.ownerUserId` | one | nothing | id only | unknown q.legal-request-deal-owner-target | unknown q.legal-request-deal-owner-target | unknown q.legal-request-deal-owner-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "ownerUserId" |
| legal-request.l.deal-crm | unknown | `deal.crmId` | one | nothing | id only | unknown q.legal-request-crm-id-target | unknown q.legal-request-crm-id-target | unknown q.legal-request-crm-id-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "crmId" |
| legal-request.l.contact-crm | unknown | `contact.crmId` | one | nothing | id only | unknown q.legal-request-crm-id-target | unknown q.legal-request-crm-id-target | unknown q.legal-request-crm-id-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "crmId" |
| legal-request.l.templates | legal-template | `templateIds[]` | many | nothing | id only | n/a: no automation deletes a template; the one that touches the table only lists it | n/a: a template has no archived state; `live` false is the nearest, and nothing sets it | n/a: templates are never merged | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "templateIds" · be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_0.json "Legal Intake \| List Templates" |
| legal-request.l.assignee | n/a: a platform user of the tenant (`USER`), which is not a record of this app and has no page | `assignee` | one | nothing | id only | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "USER" · be:entities/ENTITY_TYPE/legal_request_3.json "foreignKeyConstraintEnforced" |
| legal-request.l.followers | n/a: a platform user of the tenant (`USER`), which is not a record of this app and has no page | `followers[]` | many | nothing | id only | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | unknown q.legal-request-platform-user-target | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "followers" · fe:data/intakeRecords.ts "which nothing on screen writes any more." |
| legal-request.l.main-document | legal-document | `mainDocumentId` | one | nothing | id only | keep legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo | n/a: documents have no archive | n/a: documents are never merged | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "mainDocumentId" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "case 'mainDocumentId': set('mainDocumentId', str(value))" |
| legal-request.l.playbook | obj-lb-playbook | `playbookId` | one | nothing | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | n/a: playbooks are never merged by Intake | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "playbookId" |
| legal-request.l.contract | n/a: a contract, stored in `OBJ_lb_contract`, whose thing page belongs to part-7-contracts and is not written | `contractId`, written by `LB \| contract.open_from_request` with the new contract's key, which refuses a request whose `contractId` is already set | one | nothing | id only | n/a: no action in the inventory deletes a contract | n/a: contracts have no archive in the store | n/a: contracts are never merged | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "ENTITY_ID:OBJ_lb_contract" · be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json "properties.contractId" |
| legal-request.l.draft-case | n/a: a chat case, stored in `service_hub_case`, which this app does not define; see the Not written table on part-0-front/features.md | `draftCaseId` | one | nothing | id only | n/a: no action in this app deletes a chat case | n/a: chat cases have no archive in this app | n/a: chat cases are never merged in this app | n/a: no automation writes a second request from an existing one | be:entities/ENTITY_TYPE/legal_request_3.json "draftCaseId" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "n_req.outputs.properties.draftCaseId" · be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "service_hub_case" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Delete a request for good](../../answers/legal-request-delete.md), [Make and fill the assistant's draft request in a chat](../../answers/legal-request-legal-intake-update-draft.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-activity.l.request | [legal-activity](../legal-activity/00-about.md) | id only | cascade legal-activity.r.a-request-delete-takes-the-whole-thread | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no automation on disk merges one |
| legal-comment.l.request | [legal-comment](../legal-comment/00-about.md) | id only | cascade legal-comment.r.a-delete-takes-the-comments-with-it | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no automation on disk merges one |
| legal-document.l.request | [legal-document](../legal-document/00-about.md) | id only | cascade legal-document.r.a-request-delete-takes-every-document-and-version | n/a: a request has no archive and no archived state | n/a: requests are never merged |
| legal-email.l.request | [legal-email](../legal-email/00-about.md) | id only | keep legal-email.r.an-email-survives-its-request | n/a: a request has no archived state | n/a: requests are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-document.delete (Delete a document) | legal-request.l.main-document | keep | Today's delete sets the removed flag; the delete's own toast offers Undo rather than asking first | legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo | [open](../../answers/legal-document-delete.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | legal-request.l.playbook | keep | Archiving changes only the status; clauses and versions stay | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, or archive it when it was published or a contract uses it) | legal-request.l.playbook | keep | A link to a thing that is gone shows a plain deleted state | conv.deleted-link.r.a-deleted-link-reads-as-deleted | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| legal-activity.legal-intake-add-note (Say something on a request: a reply the person who asked will read, or a note that stays inside legal) | legal-activity.l.request | keep | the request keeps every line already on it and gains one more; one field of it is written, its last-active moment, and nothing else about it is touched | legal-activity.legal-intake-add-note.r.writes-one-line-and-marks-the-request-active | [open](../../answers/legal-activity-legal-intake-add-note.md) |
| legal-activity.legal-intake-change-deal-team (Add a person to a request's deal team, or take them off) | legal-activity.l.request | keep | the request keeps its thread and gains one line | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | [open](../../answers/legal-activity-legal-intake-change-deal-team.md) |
| legal-activity.legal-intake-change-deal-team (Add a person to a request's deal team, or take them off) | legal-request.l.assignee | clear | taking the assignee off the deal team clears the request's assignee | legal-activity.legal-intake-change-deal-team.r.removing-the-assignee-unassigns | [open](../../answers/legal-activity-legal-intake-change-deal-team.md) |
| legal-activity.legal-intake-change-deal-team (Add a person to a request's deal team, or take them off) | legal-request.l.deal-team-member | keep | the user is not changed; only the request's entry for them is added or taken away | legal-activity.legal-intake-change-deal-team.r.add-a-known-user-once | [open](../../answers/legal-activity-legal-intake-change-deal-team.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-activity.l.request | keep | each line this run writes is given the id of the request it has just changed, and the request row is not read or written again to attach it | n/a: the request row is not touched by the pointer; the columns it does get are in writes_fields | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.l.assignee | keep | nothing of the person is written: the run stores the handle it was handed and the display name it was handed beside it, and reads no record to check either; where it is given a name and no handle it stores the name alone | n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.l.followers | keep | the users on the list are not changed; only the list is, and a list sent with the list the caller saw is refused when the stored one changed. No screen sends the field since LB-90 | legal-activity.legal-intake-update-field.r.followers-is-the-whole-list | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.l.main-document | keep | the document row is neither read nor written: the run stores whatever handle it is given, so a request can be pointed at a document that does not exist | n/a: the document row itself is not touched, and this book has no document action page yet: the seven are owed under dec.2026-10-30.intake-documents-back-in | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-comment.sync-comment (Sync a comment with Word or Google Docs) | legal-comment.l.request | keep | the request is unaffected | legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | [open](../../answers/legal-comment-sync-comment.md) |
| legal-document.add (Add a document to a request, or a new version to a document, and only a Word .docx) | legal-activity.l.request | keep | the request keeps its thread and gains one Version line; a refused file writes no line | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | [open](../../answers/legal-document-add.md) |
| legal-document.add (Add a document to a request, or a new version to a document, and only a Word .docx) | legal-document.l.request | keep | the request is not changed; it gains a document or one of its documents gains a version, and a refused file changes nothing | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | [open](../../answers/legal-document-add.md) |
| legal-document.delete (Delete a document) | legal-request.l.main-document | keep | the request keeps pointing at the deleted document's id on `mainDocumentId`; `Legal Document \| Change` never touches `legal_request` | legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo | [open](../../answers/legal-document-delete.md) |
| legal-document.download (Download a version as a Word file with the comments the person may read) | legal-document.l.request | keep | the request is read for who handles it and is not changed | legal-document.download.r.a-word-copy-made-for-the-person-who-pressed | [open](../../answers/legal-document-download.md) |
| legal-document.open-in-editor (Open a document in Word or Google Docs) | legal-document.l.request | keep | the request gains an editor folder if it did not have one; the document itself is unchanged apart from its new editor-file | legal-document.open-in-editor.r.a-requests-folder-is-made-once | [open](../../answers/legal-document-open-in-editor.md) |
| legal-document.reclaim-as-version (Reclaim an editor session as a new version) | legal-document.l.request | keep | the request is unaffected; only the one document gains a version, or only its session closes | legal-document.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version | [open](../../answers/legal-document-reclaim-as-version.md) |
| legal-document.reconnect-editor (Reconnect the editor connector after a token expires) | legal-document.l.request | keep | the request is unaffected; only the one document's connector state and whatever queued on it are caught up | legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued | [open](../../answers/legal-document-reconnect-editor.md) |
| legal-email.create (Draft and hand a document email to Outlook) | legal-email.l.request | keep | the request's own row is never written by this action; only its thread gains an activity line | legal-email.create.r.writes-the-draft-created-line | [open](../../answers/legal-email-create.md) |
| legal-email.log-reply (Log a counterparty's reply on the request's thread) | legal-email.l.request | keep | the request's own row is never written; only its thread gains the reply line | legal-email.log-reply.r.matches-by-conversation-id | [open](../../answers/legal-email-log-reply.md) |
| legal-email.mark-sent (Mark an email sent once Outlook's own Sent Items shows it went) | legal-email.l.request | keep | the request's own row is never written; only its thread gains the "Emailed" line | legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | [open](../../answers/legal-email-mark-sent.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-activity.l.request | keep | the two lines this run opens the thread with are given the id of the request it has just written, and the request row is not read or changed again to attach them | n/a: the request row is not touched by the pointer; what the request itself gets is in writes_fields | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-request.l.submitter | keep | the platform's own user record is never written: the run takes the signed-in person's handle from the run context and copies it onto the request it makes, and reads no row to do it | n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-request.l.templates | keep | a template row is read for its key and its live flag and is never written; ticking it on a request changes nothing about the template itself, and the first draft made from it is a document of its own | n/a: the template row itself is not touched | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | legal-request.l.playbook | keep | a request keeps the playbook id it holds; no request run writes one today | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, or archive it when it was published or a contract uses it) | legal-request.l.playbook | keep | a request keeps the playbook id it holds, and a screen that shows it shows the plain deleted state. No request run writes this id today, so every request holds none | conv.deleted-link.r.a-deleted-link-reads-as-deleted | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting from another status, and taken out of it when the status leaves Waiting, with a second line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| Clavia (agent) (`actor.clavia`) | legal-request.legal-intake-update-draft | [open](../../answers/legal-request-legal-intake-update-draft.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no test is shared by two rules on this record.

## 9. Always-true rules

#### legal-request.r.every-word-is-kept-and-nothing-is-masked · Every personal value the request carries stays on it, unmasked, for as long as the request
**The system shall** keep every personal value this record stores for as long as the request exists, which is for ever, masking none of them at any point and erasing none of them: the submitter's name and email address and team, the owner's name beside their key, every deal-team entry with its person's name, the words the person who asked typed, Clavia's summary of them, the other side's contact and the signers on every signature request. Nothing but the reach rules decides who gets to read any of it.

```rule
id: legal-request.r.every-word-is-kept-and-nothing-is-masked
ears: ubiquitous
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
(`be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json "properties.detail"`). It was built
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
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "req.thread = p.thread"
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
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "linkedTo: []"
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
legal-request.f.followers: still stored on every request and still accepted by one case of the
change-one-field run, but read and written by nothing in the app
(`fe:data/intakeRecords.ts "which nothing on screen writes any more."`). Taking the
column and that case out is the developers' last step;
`f.two-lists-hold-one-set-of-people-and-only-the-wrong-one-is-reachable` in `prd-work/findings.md`
carries it.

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

#### legal-request.r.who-may-read-a-request · Legal reads every request; the requester and the deal team read only the ones they are on; everyone else reads nothing
**The system shall** let legal — a lawyer or a legal admin — read every request, its whole thread and every document on it, and **shall** let the person who asked and the deal team or stakeholders read only the requests they are the requester or a team member on, at the row level: whether a request shows up for them at all. **The system shall** let nobody else read it, and **shall** tell them nothing, not even whether it exists. What sub-parts of a readable request each of those readers sees further in — an internal note, a comment, a document marked for the requester's side — is the separate, already-settled split this rule does not reopen.

```rule
id: legal-request.r.who-may-read-a-request
ears: ubiquitous
uses: [legal-request.f.submitter, legal-request.f.deal-team, legal-request.f.assignee]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.simple-request-accessibility
questions: []
examples: [legal-request.x.the-three-groups-who-may-read]
proofs: []
sources:
  - pm:answers.md "let us be very simple in our approach about accessibility: a person who is a requester, a person who is the attorney, deal team / stakeholders are the only ones who would be able to see the intake / request row in their dashboard per request. There is no complexity here"
  - pm:request-2026-11-01-teams-roles-visibility.md "Admin > view all requests , raise request , see all the things inside"
  - pm:request-2026-11-01-teams-roles-visibility.md "see all the things inside of their and their junior / reportee"
```

**Settled simply, on purpose.** The PM asked for exactly three groups and no finer split at the row level: the requester, the attorney (legal, not only whoever one request happens to be assigned to), and the deal team or stakeholders on that request. There is no fourth group, no "assigned lawyer only" narrowing, and no exception list — the simplicity was asked for in as many words. Since 2026-11-01 the Teams × Roles layer widens this in exactly two directions and takes nothing away: an Admin sees every request whatever request they are on, and a Senior adds their reportees' requests. Both widenings are legal-request.r.roles-widen-who-may-read, under dec.2026-11-01.teams-and-roles-decide-visibility; this rule's three groups stand beneath them unchanged.

#### legal-request.r.roles-widen-who-may-read · A role adds requests on top of the three groups: an Admin sees all of them, a Senior adds their reportees', a Junior adds none
**The system shall** give each person, on either team, the requests their role adds on top of [legal-request.r.who-may-read-a-request](00-about.md): an Admin shall see every request and all the things inside each; a Senior shall see their own requests and their reportees' requests, and all the things inside those; a Junior shall see only their own; and each of the three roles may raise a request. What a request shows once it is open is the team's side: Legal gets the legal view, Non-Legal gets the requester view and may read and reply on the activity — per the matrix on dec.2026-11-01.teams-and-roles-decide-visibility, which this rule does not restate.

```rule
id: legal-request.r.roles-widen-who-may-read
ears: ubiquitous
uses: [legal-request.f.submitter, legal-request.f.deal-team]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-01.teams-and-roles-decide-visibility
questions: []
examples: [legal-request.x.a-senior-sees-a-reportees-request]
proofs: []
sources:
  - pm:request-2026-11-01-teams-roles-visibility.md "Admin > view all requests , raise request , see all the things inside"
  - pm:request-2026-11-01-teams-roles-visibility.md "Senior > View their requests and their junior requests , raise request , see all the things inside of their and their junior / reportee"
  - pm:request-2026-11-01-teams-roles-visibility.md "Junior > view only their requests , raise request"
  - pm:request-2026-11-01-teams-roles-visibility.md "Legal > legal view , no per doc access"
  - pm:request-2026-11-01-teams-roles-visibility.md "Non-legal >> requester view , can access activity reply , take part in convo"
```

**An extension of the 2026-10-31 answer, not a reversal.** `pm:answers.md:110` said who is on a request; this adds the role layer above it and widens it in the two directions the PM named today, nothing more. A Legal reader's view stays ungated per document — one who sees a request sees its documents, which legal-request.r.who-may-read-a-request already says in its own sentence ("every document on it"), so no new per-document rule is written here. **Nothing in the code has any of this:** the platform's stored roles are `admin` and `lawyer`, no store holds a Senior, a Junior or a reportee, and mapping these roles onto the stored ones (or onto the spec's §14.4 teams) is the developers' once the model is settled — the PM deliberately did not say it, so this book does not either. Decided, no code.

#### legal-request.r.a-junior-reports-to-one-named-senior · Each junior has one named senior, and that line is what "their reportees" means — built later in the flow
**The system shall** hold, for each Junior, one named Senior they report to, and that reporting line shall be the whole meaning of "their reportees" in legal-request.r.roles-widen-who-may-read — not every senior of the team seeing every junior of the team.

```rule
id: legal-request.r.a-junior-reports-to-one-named-senior
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-01.teams-and-roles-decide-visibility
questions: []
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
  - RQ-1052 was asked by Roger, is on Grace's own deal team, and is read by Ana, a lawyer with no part on it at all
  - Priya, in sales, has no part on RQ-1052 and never asked for it
when: each of the four opens the request
then:
  - Ana reads it, because she is legal, whether or not RQ-1052 is the one assigned to her
  - Roger and Grace read it too, because each is the requester or on the deal team
  - Priya reads nothing, and is not told whether RQ-1052 exists
  - what each of the first three sees further in — an internal note, a comment not addressed to them — is the separate, already-settled split, not this rule
proof: none
```

```example
id: legal-request.x.a-senior-sees-a-reportees-request
rules: [legal-request.r.roles-widen-who-may-read]
case: who-may
states: []
given:
  - Priya in sales is a Junior on the Non-Legal team and raised RQ-1077; she is on no other request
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
  - Priya, a Junior, reports to Mei; Arjun is another Senior on the same Non-Legal team
  - Priya raised RQ-1077
when: Mei and Arjun each open their dashboard
then:
  - Mei sees RQ-1077, because Priya is her reportee by the named line
  - Arjun does not, because being a Senior of the same team puts nobody under him — only the named line does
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
**The system shall** draw the Intake list's rows, the count of each view and filter choice, and the people its Assigned to and Submitted by menus offer from separate reads, showing Loading… in the table until the first batch of rows answers, each count still out showing its last number, or 0 before its first (see legal-request.r.the-intake-list-counts-what-the-server-counts), and Loading people… in a people menu still waiting; it **shall** keep the view, the filters and the search in the address, so a link opens the same list, and never how far the list was scrolled, so a link opens at the top; an old link's page number is dropped. It **shall** start again at the top of the view, with every request in it, when the filters are cleared.

```rule
id: legal-request.r.the-intake-list-loads-in-three-reads
ears: ubiquitous
uses: [legal-request.f.status, legal-request.f.assignee, legal-request.f.submitter]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.x.a-shared-link-opens-the-same-list]
proofs: []
sources:
  - fe:clavia/shared/ListPage.tsx ") : loading && rows.length === 0 ? ("
  - fe:clavia/intake/IntakeListScreen.tsx "'Loading people…'"
  - fe:clavia/intake/IntakeListScreen.tsx "THE VIEW, FILTERS AND SEARCH LIVE IN THE ADDRESS"
  - fe:clavia/intake/intakeUrl.ts "next.delete('page')"
  - pm:request-2026-11-02-infinite-scroll-lists.md "I think anywhere in infinite scroll based pagination, this does not happen"
  - fe:clavia/intake/IntakeListScreen.tsx "emptyAction={activeFilters > 0 ? { label: 'Clear filters', onClick: () => setPicked(NO_FILTERS) } : undefined}"
```

```example
id: legal-request.x.a-shared-link-opens-the-same-list
rules: [legal-request.r.the-intake-list-loads-in-three-reads]
case: outside
states: []
given:
  - Priya is on the Following view, scrolled down past the first 25 requests, with Waiting ticked under Status
when: she sends the address to Tom, who opens it, and then presses Clear filters
then:
  - Tom's list opens on Following at the top, with Waiting ticked, and says Loading… until its rows answer
  - each count beside a view says 0 until its own read answers, never blank
  - Clear filters takes the ticks off and starts again at the top of Following, with every request he follows
proof: none
```

#### legal-request.r.the-request-form-counts-the-templates-it-holds · The request form counts the templates it can offer and the ones chosen
**The system shall** say on the new request form how many approved templates it can offer, until one is chosen, and then how many are chosen, counting only the templates whose status is live in the app's own template list, which the browser holds and which no server read fills.

```rule
id: legal-request.r.the-request-form-counts-the-templates-it-holds
ears: ubiquitous
uses: [legal-request.f.template-ids]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-request.x.three-approved-then-one-chosen]
proofs: []
sources:
  - fe:clavia/intake/RequestForm.tsx "const templates = useMemo(() => all.filter((t) => t.status === 'live'), [all])"
  - fe:clavia/intake/RequestForm.tsx "approved, ready to fill"
  - fe:clavia/data/templateStore.ts "templates: SEED_TEMPLATES,"
```

```example
id: legal-request.x.three-approved-then-one-chosen
rules: [legal-request.r.the-request-form-counts-the-templates-it-holds]
case: outside
states: []
given:
  - the app's template list holds three live templates and one draft template
when: Ana opens Fill in a form, and then chooses one template
then:
  - before she chooses, the template row says 3 approved, ready to fill, and the draft template is not counted
  - after she chooses, it says 1 chosen
  - the form draws at once, because nothing it shows waits on a read
proof: none
```

#### legal-request.r.the-request-page-loads-the-request-first · The request page waits for the request, then fills its documents, thread and comments as each read answers
**The system shall** show one circular loader in the middle of the page, labelled Loading this request… for a screen reader, until the request itself is read, Request not found when no request carries the number in the address, and then the page, with Loading the documents… and Loading the activity… in their places until those reads answer and the comments beside a document filled when theirs does; the thread starts at its newest page and Show earlier activity asks for one more. The numbers it shows are, on each document's row, the version on screen for the open document and the latest version for any other, and, on a document, how many of its comment threads are not resolved.

```rule
id: legal-request.r.the-request-page-loads-the-request-first
ears: ubiquitous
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
  - fe:clavia/intake/RequestPage.tsx "shown={doc?.id === d.id ? at : d.versions.length - 1}"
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

#### legal-request.r.the-requester-view-waits-for-who-is-looking · The requester view waits for the request and for who is looking, and then draws everything at once
**The system shall** show Loading your request… on the requester view until both the request and the signed-in session have answered, and then draw the page with its messages and shared documents filled as their reads answer, showing No messages yet and Nothing shared yet until they do; the only number it shows is the version number of each shared document's newest version.

```rule
id: legal-request.r.the-requester-view-waits-for-who-is-looking
ears: ubiquitous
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
  - the page says Loading your request… until RQ-1052 and his session have both answered
  - the page then draws, and for a moment, before the thread read answers, says No messages yet where the reply will be
  - the shared document shows v2
proof: none
```

#### legal-request.r.the-app-carries-the-prototypes-signing-surface · The app owes the whole signing surface: the artifact's send flow, and the envelope management only her prototype holds
**The system shall** give legal, in the app, the whole signing surface of section 10 of the 2026-10-30 Intake spec (`prd-work/spec/requests-prd-2026-10-30.md`, §10.1 to §10.7), which this rule points at rather than restates — and where the two prototypes differ, **the senior lead's artifact is the reference for the signing flow** (the PM's word of 2026-11-02): its Send dialog shows the document at a chosen version, the counterparty as signer level one with an editable signer, and our side as the next level named by the default with no rule matching in Part 1, sending with DocuSign. The envelope management of §10.4–10.5 — the card with a row per signer and the one next thing to do (Approve, Remind or Sign now) on each row, reminders that can be undone, a recorded decline with its reason, the void — exists today only in the PM's prototype, from `proto:src/modules-work.js "(Approve, Remind, Sign) sits on the row"` onward, and stays owed with the rest.

```rule
id: legal-request.r.the-app-carries-the-prototypes-signing-surface
ears: ubiquitous
uses: [legal-request.f.envelopes, legal-request.f.signed-count]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.the-envelope-card-the-prototype-shows]
proofs: []
sources:
  - pm:answers.md "yes it has to reach and repo too"
  - pm:answers.md "all the signing features currently present"
  - pm:answers.md "the artifact for signing flow"
  - proto:src/modules-work.js "(Approve, Remind, Sign) sits on the row"
```

**None of it exists in the app.** Its entire signing surface today is one comment on a label helper — `fe:clavia/intake/RequestPage.tsx "Out for signature or signed, Word gets"` — and no Send dialog, no envelope card and no Remind, Void or Sign-now control exists anywhere under the app's source. What makes that a gap rather than a cut is the PM's ruling of 2026-11-01 (q.legal-request-signing-surface-is-the-prototypes), whose "and repo too" names both builds, the platform-built app and this repo's app. `f.the-app-has-no-signing-surface` in `prd-work/findings.md` is the gap row. The send's own defect — the deployed run falling back to Clavia e-sign with no connection test — stays on legal-request.f.envelopes and `f.the-send-defaults-to-clavia-e-sign-and-checks-no-connection`, and the deployed signing run's own page is still a not-written row on the document's page, so neither is restated here.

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
| create | n/a: a request is made by legal-intake-settings.legal-intake-create-request, whose page sits under the settings row because it takes the row's counter; a chat draft is made by legal-request.legal-intake-update-draft | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "Legal Intake \| Create Request" |
| update | n/a: a request's fields are changed by legal-activity.legal-intake-update-field, whose page sits under the thread because every change writes a line there | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "Legal Intake \| Update Field" |
| delete | legal-request.delete | pm:answers.md "away for good at once" |
| archive | n/a: the store declares no archived state; a hidden request is the deleted flag, not an archive | be:entities/ENTITY_TYPE/legal_request_3.json "status" |
| restore | n/a: a deleted request is gone for good under dec.2026-10-28.delete-is-a-hard-delete; the Undo the deleted flag offers is the gap the PM named | pm:answers.md "so the Undo goes" |
| move | n/a: a request has no field naming a folder or a workspace, so there is nowhere to move it | be:entities/ENTITY_TYPE/legal_request_3.json "One request the business made to legal" |
| copy | n/a: no automation writes a request from another one; a second ask is a second request | be:entities/ENTITY_TYPE/legal_request_3.json "One request the business made to legal" |
| merge | n/a: two requests are linked through `linkedTo`, never merged into one row | be:entities/ENTITY_TYPE/legal_request_3.json "linkedTo" |
| update a chat draft | legal-request.legal-intake-update-draft | be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_16.json "Legal Intake \| Update Draft" |

## 11. History rule
Almost every write to a request puts a row on its activity thread, which is its own record and its own page. One row covers those that do, because they all write the same record the same way: the run works out the line, writes the change, and writes the line. The exception is the draft-building run, legal-request.legal-intake-update-draft, which writes a request over and over while it is still a draft and leaves no line at any point — see legal-request.legal-intake-update-draft.r.a-draft-leaves-no-trail.

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-request.history.activity | legal-intake-settings.legal-intake-create-request, legal-activity.legal-intake-update-field, legal-activity.legal-intake-add-note | one `legal_activity` row per write, of a kind from [kinds-legal-activity-ev.md](../kinds-legal-activity-ev.md), carrying who acted and the change in words | legal-request.f.submitter · legal-request.f.assignee-name · legal-request.f.title | yes, for ever: the submitted row carries the submitter map it copied, and an assign line carries the owner's name inside its words, so the thread reads the same after any platform user has gone. dec.2026-10-29.nothing-is-masked-access-is-the-protection keeps both there with nothing to mask them and nothing to take them out | for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "Map submitter = [userId: userId" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "act('unassigned this', 'assign')" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-request.keep.for-ever | A request and its activity thread are kept for ever, and nothing sweeps either away on a timer: dec.2026-10-29.kept-for-ever-and-only-free-text-masked settled that there is no keeping period and so no end of one, and settled that a member's name stays on the record because a member is staff acting in their job. That decision also had the free text masked when a request was done; **that half of it was replaced the same day** by dec.2026-10-29.nothing-is-masked-access-is-the-protection, so nothing is masked at all now, at completion or ever, and who may reach a request is the protection instead. Nothing is erased either: no operation takes a person's name or an email address or a typed word out of a row that holds one, and none is to be built for now, so a request to be forgotten cannot be met today. The one erasure that exists is a legal admin deleting the request outright under dec.2026-10-28.delete-is-a-hard-delete, which takes the request, its thread, its documents and their versions at once; the Deleted flag this record carries is not that erasure, and pm:answers.md "the soft-delete flag is not what Delete means" says so. This record makes the exposure wider than it was when any of that was weighed, and pm:answers.md "The wider exposure is accepted and is to be recorded where a reader will meet it, not softened" is why it is written here plainly: people are copied onto the row rather than pointed at, so a name and an email address sit on every request and a name sits on every deal-team entry and in every assign line, with no reference left for an erasure to follow. | duty.intake-keep-request | pm:answers.md "a request and its activity thread are kept for ever and nothing sweeps them away" · pm:answers.md "the name of a member stays, because a member is staff acting in their job" · pm:answers.md "masking is the wrong tool and it is dropped" · pm:answers.md "nothing takes a name out: it stays" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-request.conflict.soft-delete | the PM decided a delete takes the request away for good (dec.2026-10-28.delete-is-a-hard-delete), and on 2026-10-29 confirmed it stands and that the code is the gap | the code that runs today deletes nothing: `Legal Intake \| Update Field` sets `removed` to true, the list stops showing the request, and false is the toast's Undo. No screen sends it yet. legal-request.delete is the target | q.obj-lb-request-delete-code-soft-deletes | pm:answers.md "the decision stands and the code is wrong" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_11.json "a soft delete the list stops showing" |
| legal-request.conflict.same-names-different-shapes | seven column names on this record are the same words another page of this book already uses for a stored column, and the shapes do not agree. `counterparty`, `deal` and `submitter` are embedded objects here and were keys on the retired record, so the same name is a lookup on one page and a shape of its own on another. `stage` is a position counted from zero here and was a named rung there. `source` is a closed list here and plain words on a document. `assignee` is marked personal here and not on a comment. `contractId` points at a record the Contracts part will page, and three live pages each describe that target in their own words | STRUCTURE.md's rule is that one JSON shape stored on two things is a thing of its own, and that one stored name carries one type, one personal mark and one target wherever it appears. Neither holds across these seven. Which of them is a real shared shape to be split out, which is two columns that merely share a word, and which is only a page needing to be brought into line, is not readable from any file: the store declares the columns apart and no code treats them as one | q.legal-request-same-names-different-shapes | be:entities/ENTITY_TYPE/legal_request_3.json "counterparty" · be:entities/ENTITY_TYPE/legal_request_3.json "deal" · be:entities/ENTITY_TYPE/legal_request_3.json "submitter" |
| legal-request.conflict.due-source-values | the column describes itself as holding one of four values — a rule, a type's default, a person by hand, or the agent — and declares no list, so nothing stops a fifth | pm:answers.md "the source records the requester" settled that when a requester asked for a date and the matched rule's floor overrode it, the source is to record the requester, so that the missing-details check stops asking for a date they have already given. There is no requester among the four the column describes. Settled by pm:answers.md "leave it a plain string and let each writer choose its own word": `requester` is written as a word of its own, and the four stay a description, not a list | q.legal-request-due-source-values | be:entities/ENTITY_TYPE/legal_request_3.json "rule \| type_default \| manual \| agent: what set due" |

## 14. Open questions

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
uses: [legal-request.f.envelopes]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.x.the-remembered-signer-comes-back]
proofs: []
sources:
  - pm:answers.md "per counterparty store that name and email"
  - pm:answers.md "fetch it against the counterparty next time and show that selected state"
  - pm:answers.md "if not present show a free form for the user to enter"
```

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
