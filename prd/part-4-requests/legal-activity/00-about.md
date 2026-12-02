---
id: legal-activity
kind: thing
title: Legal activity
part: part-4-requests
features: [feat.intake-work, feat.intake-requester-view, feat.intake-triage]
stored_as: legal_activity
parent: none
held_by: []
runs: no
status: draft
old_ids: [legal-activity.r.names-stay-and-free-text-is-masked, legal-activity.keep.for-ever]
---

# Legal activity

## 1. What it is
One line of a request's history: who did or said what, and when
(`be:entities/ENTITY_TYPE/legal_activity_16.json "One line of a request's history: who did or said what, when."`).
This is the thread the Intake screens read and write today, and a request's whole history is these
rows and nothing else. A row is written once and never changed: of the eighteen saved automations
that name this object, every write node creates a row and none updates or deletes one, so the thread
only grows and the thing carries no state of its own.

It replaces the retired activity record, obj-lb-request-activity, which the app no longer reads (chg.2026-10-29.intake-moves-to-legal-objects).

The same table also holds the thread of a contract review, through `contractId`. Those rows are
written by the three Contracts review runs, which set the contract **and** the request on the same
row — so unlike the superseded `OBJ_lb_request_activity`, a row here may name both owners at once
(`be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "contractId"`).

**Nothing on the stored object is required.** Its schema, at version 5, lists no required field, so
every one of the fourteen fields below may be absent on a stored row, and the screen that draws the
thread fills each gap with a default of its own
(`be:entities/ENTITY_TYPE/legal_activity_16.json "properties"` and
`fe:data/intakeRecords.ts "const ev = row.ev ?? 'event'"`). That is why the "required" column
reads `no` on every row.

Two of the fourteen fields are called out where they sit: `msg` (read by the screen, written by no
automation) and `via` (declared with no list of allowed channels and passed straight through).
`mentions` was the third, written in a shape the object did not declare; since version 5
(2026-11-05, LB-325) the object declares the shape the automations write, and only its personal mark
on the store is still missing (legal-activity.conflict.mentions-is-a-list-of-people).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.f.request-id | request | `requestId` | id | no | no | legal-activity.l.request | the request the row sits on. The store declares the foreign key and then switches the constraint off, so a row may name a request that does not exist. Every read of a thread filters on this field alone | be:entities/ENTITY_TYPE/legal_activity_16.json "ENTITY_ID:legal_request" · be:entities/ENTITY_TYPE/legal_activity_16.json "foreignKeyConstraintEnforced" · fe:data/intakeRecords.ts "property: 'properties.requestId'" |
| legal-activity.f.who | person | `who` | json | no | yes | legal-activity.l.who | who the row is recorded as, copied into the row as an object of `userId`, `name`, `email` and `team`. It is a copy and not a pointer: deleting or renaming a member row reaches none of it. It is marked personal because two of those four keys are a person's own full name and their own email address, both held in clear. A run the agent made writes `name: 'Clavia'` with the signed-in person kept underneath in `onBehalfOf`, an object of that person's `userId` and `name`; since version 5 (2026-11-05, LB-325) the store declares `who.onBehalfOf` with those two keys and lets a read filter on `who.onBehalfOf.userId`, so a requester can be shown a Clavia note written on their behalf. The Contracts review runs write a name and an email with no `userId` at all | be:entities/ENTITY_TYPE/legal_activity_16.json "who" · be:entities/ENTITY_TYPE/legal_activity_16.json "who.onBehalfOf.userId" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "Map me = [userId: meId, name: meName, email: meEmail]" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "[name: 'Clavia', agent: true, onBehalfOf: me]" · be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "contractId" |
| legal-activity.f.ev | event | `ev` | choice | no | no | n/a: not an id | which kind of line the row is. The closed list, and which automation writes each value, is kind.legal-activity-ev; the list is not repeated here. The store declares it as a single-select with its values in a `oneOf`, and the screen maps each one onto the kind it draws | be:entities/ENTITY_TYPE/legal_activity_16.json "ev" · be:entities/ENTITY_TYPE/legal_activity_16.json "oneOf" · fe:data/intakeRecords.ts "legal_activity.ev → the kind our Activity list draws." |
| legal-activity.f.what | what | `what` | text | no | yes | n/a: not an id | the one line the thread shows — **and, on a reply or an internal note, the typed words themselves.** `Legal Intake \| Add Note` puts the message straight into this field rather than into `msg`, and the screen reads it back as the message body for exactly those two kinds. So this field holds free text a person typed, which is why it is marked personal. On every other kind it is a sentence the automation composed, and those sentences name people too: a new title, an assignee's name, a counterparty's name, or the first 140 characters of a comment with the name of whoever was mentioned in front of it.; on legal-email.create no person types it (legal-email.create.r.the-draft-wording): the "Draft created" line, naming the attached documents, is written by the automation | be:entities/ENTITY_TYPE/legal_activity_16.json "textarea" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "ev: open ? 'reply' : 'note', what: text" · fe:data/intakeRecords.ts "message_body: said ? row.what : row.msg?.body," · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "'assigned this to ' + aname" |
| legal-activity.f.internal | internal | `internal` | bool | no | no | n/a: not an id | whether the line stays inside legal. It is the whole of the line between what legal says to itself and what the person who asked may read: the screen shows a row to the requester only when this field is exactly `false`, so a row that leaves it unset is kept inside legal by default. Only `Legal Intake \| Add Note` writes it, as the opposite of "is this a reply", so today a reply is the only kind that ever reaches the requester. See legal-activity.r.a-status-row-reaches-the-requester-and-a-note-does-not for what it should be, and legal-activity.c.requester-may-see for the test | be:entities/ENTITY_TYPE/legal_activity_16.json "internal" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "internal: !open" · fe:data/intakeRecords.ts "portal: row.internal === false," |
| legal-activity.f.via | channel | `via` | text | no | no | n/a: not an id | the channel a reply went out on. The store declares it as a plain searchable string with **no list of allowed values** — the seven-channel check the superseded composer enforced did not come across — and the one automation that writes it passes through whatever the caller sent, only requiring that the row be a reply | be:entities/ENTITY_TYPE/legal_activity_16.json "via" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "if (!replyTo && reply && str(p.via)) a.via = str(p.via)" |
| legal-activity.f.to | to | `to` | text | no | yes | n/a: not an id | who a reply is addressed to, as the caller passed it. It is a person's handle held as text, which is why it is marked personal; nothing checks it against anything, and it is written only on a reply. It is never masked and never erased — see legal-activity.r.a-thread-row-is-kept-whole-and-for-ever | be:entities/ENTITY_TYPE/legal_activity_16.json "to" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "if (!replyTo && reply && str(p.to) && legalT) a.to = str(p.to)" |
| legal-activity.f.ref | reference | `ref` | json | no | no | legal-activity.l.document | the document and version the line is about, as an object of `docId` and `v`. `Legal Intake \| Change Comment` fills it from the document row it just read, and `Legal Intake \| Add Note` fills it from whatever the caller passes. What `docId` names is not settled on the record itself — see legal-activity.l.document and q.legal-activity-ref-docid-target | be:entities/ENTITY_TYPE/legal_activity_16.json "ref" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "ref: [docId: doc.id, v: v]" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "a.ref = [docId: str(ref.docId)" |
| legal-activity.f.msg | message | `msg` | json | no | yes | n/a: keys are subject and body, neither an id | a subject line and a message body, as an object of `subject` and `body`. It is marked personal because `body` is free text a person wrote. **No saved automation writes it.** The field is declared on the object and the screen reads both keys back, but not one of the eighteen automations that name this object sets either — the words of a reply or a note go into legal-activity.f.what instead. So the field is a declared, read, unwritten shape; see legal-activity.conflict.msg-is-read-but-nothing-writes-it. The screen also reads `channel`, `joinedFrom`, `liftedTo` and `liftedNumber` from it, to mark a second ask Clavia joined to the request and say where it went once lifted out (legal-request.join-channel-ask, legal-request.lift-out-joined-ask); the automations that write those keys are not in this repo's exports yet | be:entities/ENTITY_TYPE/legal_activity_16.json "msg" · fe:data/intakeRecords.ts "message_subject: row.msg?.subject," · fe:data/intakeRecords.ts "msg?: { subject?: string; body?: string; channel?: string; joinedFrom?: string" · fe:data/intakeRecords.ts "joined: row.msg?.joinedFrom" |
| legal-activity.f.rule | rule | `rule` | text | no | yes | n/a: not an id | the routing sentence that explains the assignment the line records, built by joining words. When the matched rule names an owner the sentence ends with that person's own full name, which is why it is marked personal. It is the hardest place a name sits, because it is words and not a field: an erase that blanked a column would walk straight past it. Only `Legal Intake \| Create Request` writes it | be:entities/ENTITY_TYPE/legal_activity_16.json "rule" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "ev: 'clavia', rule: ruleLine" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "assigned this to ' + assigneeName + ' using the" |
| legal-activity.f.attachments | attachments | `attachments` | json | no | no | n/a: keys are name, source, sourceType, fileType, mimeType, size and url, none an id | the files the line carries, each with a name, a source, a type, a size and a URL. `Legal Intake \| Add Note` keeps only the entries that have a name, and the screen shows the names alone and drops everything else about each file | be:entities/ENTITY_TYPE/legal_activity_16.json "attachments" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "List att = asList(p.attachments).collect { asMap(it) }.findAll { str(it.name) }" · fe:data/intakeRecords.ts "links: (row.attachments ?? []).flatMap((a) => (a?.name ? [a.name] : []))," |
| legal-activity.f.mentions | mentions | `mentions` | list | no | yes | n/a: no foreign key is declared and no link row is drawn; the id a mention carries is a platform user's, because the picker offers the app's platform users under dec.2026-10-31.intake-people-are-platform-users. Which table it names is not settled for this object — see dec.2026-10-31.a-mention-is-an-id-and-a-name | the people a line names, each an object of a person's `userId` and their own `name`, kept only when one of the two is filled. That shape is settled by dec.2026-10-31.a-mention-is-an-id-and-a-name, and it is what `Legal Intake \| Add Note` and `Legal Intake \| Change Comment` have always written. **Since version 5 (2026-11-05, LB-325) the store declares it**, under dec.2026-11-05.mentions-is-stored-as-a-list-of-people: a list of objects with `userId` and `name`, more keys allowed, and a read may filter on `mentions.userId`. The 34 old rows that held a mention as JSON text were converted under dec.2026-11-05.old-mention-rows-are-converted, so no mention is text any more. It is marked personal in this book because a person's own name is stored there. The PM asked for the store to mark it too, but the object's `piiFields` is still empty: no builder tool can set it, and nothing says what the mark does to reads. On LB-657 the PM chose to leave it unset (dec.2026-11-19.the-mentions-list-gets-no-personal-mark), so the marking stays this book's only. Since LB-96 the note composer offers the app's platform users, sends what it picked, and the thread draws a named person apart from the words; nobody is told they were named, which the PM settled (`pm:answers.md "the name is stored, and the person named is told"`) and which is owed with LB-42 | be:entities/ENTITY_TYPE/legal_activity_16.json "mentions.userId" · be:entities/ENTITY_TYPE/legal_activity_16.json "piiFields" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "asList(p.mentions).collect { asMap(it) }.findAll { str(it.userId) \|\| str(it.name) }" · fe:data/intakeRecords.ts "export function readMentions" · pm:answers.md "is added to `piiFields`" |
| legal-activity.f.at | when | `at` | date | no | no | n/a: not an id | the moment the line was written, in epoch milliseconds from the server's own clock. It is the first key the thread is ordered by, and with the row's own id it is the whole of the order — there is no order number on this object. See legal-activity.r.ordered-by-time-then-row-id | be:entities/ENTITY_TYPE/legal_activity_16.json "at" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "def nowMs = { System.currentTimeMillis() }" · fe:data/intakeRecords.ts "{ field: 'properties.at', order: 'DESC' }," |
| legal-activity.f.contract-id | contract | `contractId` | id | no | no | legal-activity.l.contract | the contract review the line belongs to. The store's own help text says it is set when the activity belongs to a contract review, and the three Contracts review runs set it — on the same row as the request, so a review line has two owners rather than one. The Intake screens never read it: the row shape they are handed ends without it | be:entities/ENTITY_TYPE/legal_activity_16.json "contractId" · be:entities/ENTITY_TYPE/legal_activity_16.json "ENTITY_ID:OBJ_lb_contract" · be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_25.json "contractId" · fe:data/intakeRecords.ts "attachments?: LegalFileRef[]" |

## 3. States
None: an activity line has no state. Across the eighteen saved automations that name this object,
every write node is a create and not one is an update or a delete
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "storage_by_unifyapps_create_record"`),
and the object keeps no versions
(`be:entities/ENTITY_TYPE/legal_activity_16.json "versioningEnabled"`). `internal` is written once
with the line and is a field above, not a state.

## 4. Part-way states
None: a line is one finished entry and keeps nobody inside anything. Where a request is held, and
on whom, is stored on the request and not here — this object declares fourteen fields and not one of
them is a place somebody sits
(`be:entities/ENTITY_TYPE/legal_activity_16.json "columnCounts"`).

## 5. Part-way things that reach it
None: this thing has no part-way state, so nothing reaches one through it.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-activity.l.request | legal-request | `requestId` | one | nothing | id only | cascade legal-activity.r.a-request-delete-takes-the-whole-thread | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no automation on disk merges one | n/a: an activity line is never copied; every write to this object builds a fresh row from fresh values | be:entities/ENTITY_TYPE/legal_activity_16.json "ENTITY_ID:legal_request" · be:entities/ENTITY_TYPE/legal_activity_16.json "foreignKeyConstraintEnforced" · be:entities/ENTITY_TYPE/legal_activity_16.json "request_at" |
| legal-activity.l.who | unknown | `who.userId` | one | nothing | id only | unknown q.legal-activity-who-userid-target | unknown q.legal-activity-who-userid-target | unknown q.legal-activity-who-userid-target | n/a: an activity line is never copied | be:entities/ENTITY_TYPE/legal_activity_16.json "userId" · be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "who: [userId: userId, name: userName]" |
| legal-activity.l.document | unknown | `ref.docId` | one | nothing | id only | unknown q.legal-activity-ref-docid-target | unknown q.legal-activity-ref-docid-target | unknown q.legal-activity-ref-docid-target | n/a: an activity line is never copied | be:entities/ENTITY_TYPE/legal_activity_16.json "docId" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "ref: [docId: doc.id, v: v]" |
| legal-activity.l.contract | n/a: a contract, stored in `OBJ_lb_contract`, whose thing page is not written this run | `contractId` | one | nothing | id only | n/a: contracts belong to part-7-contracts and no action in this run deletes one | n/a: contracts have no archive in the store | n/a: contracts are never merged | n/a: an activity line is never copied | be:entities/ENTITY_TYPE/legal_activity_16.json "ENTITY_ID:OBJ_lb_contract" · be:entities/ENTITY_TYPE/legal_activity_16.json "foreignKeyConstraintEnforced" · be:entities/ENTITY_TYPE/legal_activity_16.json "contract_at" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Say something on a request: a reply the person who asked will read, or a note that stays inside legal](../../answers/legal-activity-legal-intake-add-note.md), [Add a person to a request's deal team, or take them off](../../answers/legal-activity-legal-intake-change-deal-team.md), [Change one field of a request](../../answers/legal-activity-legal-intake-update-field.md), [Show what Clavia sends a person directly, and an @-mention of them, in their Teams Activity feed with a badge](../../answers/legal-activity-notify-teams-activity-feed.md), [Post each update the requester view shows into the request's joined Slack thread or Teams conversation, or email it in the request's mail thread](../../answers/legal-activity-post-update-to-channel.md), [Send legal's reply to the asker out to the joined channel thread or mail](../../answers/legal-activity-send-reply-to-channel.md), [Bring the asker's answer in a joined thread back into the request](../../answers/legal-activity-take-channel-reply.md), [Tell a person in Slack, Teams and by email that a request has been assigned to them](../../answers/legal-activity-tell-the-assignee.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-request.delete (Delete a request for good) | legal-activity.l.request | cascade | Deleting a request takes its whole thread with it | legal-activity.r.a-request-delete-takes-the-whole-thread | [open](../../answers/legal-request-delete.md) |
| legal-document.add (Add a document to a request, or a new version to a document, and only a Word .docx) | legal-activity.l.request | keep | the request keeps its thread and gains one Version line; a refused file writes no line | legal-document.add.r.a-file-becomes-a-document-or-the-next-version | [open](../../answers/legal-document-add.md) |
| legal-document.edit-in-place (Type into a request's document on the request page) | legal-activity.l.request | keep | the request keeps its thread and gains at most one "edited <title> in place" line per person per document per 10 minutes | legal-document.edit-in-place.r.each-save-records-its-editor | [open](../../answers/legal-document-edit-in-place.md) |
| legal-document.save-version (Save a document's live doc as its next version) | legal-activity.l.request | keep | the request keeps its thread and gains one Version line; a refused save writes no line | legal-document.save-version.r.save-as-version-freezes-the-live-doc | [open](../../answers/legal-document-save-version.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-activity.l.request | keep | the two lines this run opens the thread with are given the id of the request it has just written, and the request row is not read or changed again to attach them | n/a: the request row is not touched by the pointer; what the request itself gets is in writes_fields | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-activity.l.who | copy | whoever the run is acting as is copied into each of the two lines rather than pointed at, so the lines read the same for ever afterwards however the platform user behind them changes; the Clavia line carries no handle at all | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-request.delete (Delete a request for good) | legal-activity.l.request | cascade | every line of the thread is deleted in the same run | legal-request.delete.r.takes-the-thread | [open](../../answers/legal-request-delete.md) |
| legal-request.join-channel-ask (Join a second ask from the same person about the same thing to the first request) | legal-activity.l.request | keep | the joined lines point at the first request; the request row gains only a newer last activity time | legal-request.join-channel-ask.r.the-same-ask-joins-the-first | [open](../../answers/legal-request-join-channel-ask.md) |
| legal-request.lift-out-joined-ask (Lift a wrongly joined ask out into a request of its own) | legal-activity.l.request | keep | the joined line stays on the first request, so its history reads right; the new request gets its own opening lines from the create run | legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request | [open](../../answers/legal-request-lift-out-joined-ask.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Clavia, end to end kind on Who handles a legal request (`kind.legal-request-handling.ai`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Clavia first, then a lawyer kind on Who handles a legal request (`kind.legal-request-handling.ai-then-lawyer`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the A lawyer kind on Who handles a legal request (`kind.legal-request-handling.lawyer`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Ours kind on Whose paper a legal request is on (`kind.legal-request-paper.ours`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Theirs kind on Whose paper a legal request is on (`kind.legal-request-paper.theirs`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Advice kind on Legal request paths (`kind.legal-request-pipe.advice`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Draft kind on Legal request paths (`kind.legal-request-pipe.draft`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Notice kind on Legal request paths (`kind.legal-request-pipe.notice`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Review kind on Legal request paths (`kind.legal-request-pipe.review`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Sign kind on Legal request paths (`kind.legal-request-pipe.sign`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Manual kind on Where a legal request arrived from (`kind.legal-request-source.chat`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Manual kind on Where a legal request arrived from (`kind.legal-request-source.form`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Gmail kind on Where a legal request arrived from (`kind.legal-request-source.gmail`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Jira kind on Where a legal request arrived from (`kind.legal-request-source.jira`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Manual kind on Where a legal request arrived from (`kind.legal-request-source.manual`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Outlook kind on Where a legal request arrived from (`kind.legal-request-source.outlook`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Salesforce kind on Where a legal request arrived from (`kind.legal-request-source.salesforce`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the ServiceNow kind on Where a legal request arrived from (`kind.legal-request-source.servicenow`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Slack kind on Where a legal request arrived from (`kind.legal-request-source.slack`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Teams kind on Where a legal request arrived from (`kind.legal-request-source.teams`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Advice kind on Legal request types (`kind.legal-request-type.advice`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Contract review kind on Legal request types (`kind.legal-request-type.contract-review`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Drafting kind on Legal request types (`kind.legal-request-type.drafting`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the NDA kind on Legal request types (`kind.legal-request-type.nda`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Privacy kind on Legal request types (`kind.legal-request-type.privacy`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Signature kind on Legal request types (`kind.legal-request-type.signature`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Termination kind on Legal request types (`kind.legal-request-type.termination`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Counterparty kind on Who a legal request waits on (`kind.legal-request-waiting-on.counterparty`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Legal kind on Who a legal request waits on (`kind.legal-request-waiting-on.legal`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Requester kind on Who a legal request waits on (`kind.legal-request-waiting-on.requester`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| Channel (outside) (`actor.channel`) | legal-activity.notify-teams-activity-feed | [open](../../answers/legal-activity-notify-teams-activity-feed.md) |
| the action Post the one standard "request created" message, in the thread or in the form's direct message (`legal-request.post-request-created-message`) | legal-activity.notify-teams-activity-feed | [open](../../answers/legal-activity-notify-teams-activity-feed.md) |
| the action Post each update the requester view shows into the request's joined Slack thread or Teams conversation, or email it in the request's mail thread (`legal-activity.post-update-to-channel`) | legal-activity.notify-teams-activity-feed | [open](../../answers/legal-activity-notify-teams-activity-feed.md) |
| the action Send legal's reply to the asker out to the joined channel thread or mail (`legal-activity.send-reply-to-channel`) | legal-activity.notify-teams-activity-feed | [open](../../answers/legal-activity-notify-teams-activity-feed.md) |
| the action Answer an edit of the Teams post or Slack message that raised a request with a private note, and change nothing (`legal-request.answer-an-edited-post`) | legal-activity.notify-teams-activity-feed | [open](../../answers/legal-activity-notify-teams-activity-feed.md) |
| the action Tell a person in Slack, Teams and by email that a request has been assigned to them (`legal-activity.tell-the-assignee`) | legal-activity.notify-teams-activity-feed | [open](../../answers/legal-activity-notify-teams-activity-feed.md) |
| the action Send each person a daily digest of the work assigned to them, every working day at their time, in Slack, Teams and by email (`legal-request.send-daily-digest`) | legal-activity.notify-teams-activity-feed | [open](../../answers/legal-activity-notify-teams-activity-feed.md) |
| the Update to the requester kind on The situations Clavia writes an email for from legal's shared address (`kind.intake-mail-template.update`) | legal-activity.post-update-to-channel | [open](../../answers/legal-activity-post-update-to-channel.md) |
| Channel (outside) (`actor.channel`) | legal-activity.post-update-to-channel | [open](../../answers/legal-activity-post-update-to-channel.md) |
| the Message from legal kind on The situations Clavia writes an email for from legal's shared address (`kind.intake-mail-template.message-from-legal`) | legal-activity.send-reply-to-channel | [open](../../answers/legal-activity-send-reply-to-channel.md) |
| the action Say something on a request: a reply the person who asked will read, or a note that stays inside legal (`legal-activity.legal-intake-add-note`) | legal-activity.send-reply-to-channel | [open](../../answers/legal-activity-send-reply-to-channel.md) |
| the Add this file? kind on The situations Clavia writes an email for from legal's shared address (`kind.intake-mail-template.file-ask`) | legal-activity.take-channel-reply | [open](../../answers/legal-activity-take-channel-reply.md) |
| the Your reply was passed on kind on The situations Clavia writes an email for from legal's shared address (`kind.intake-mail-template.passed-on`) | legal-activity.take-channel-reply | [open](../../answers/legal-activity-take-channel-reply.md) |
| Channel (outside) (`actor.channel`) | legal-activity.take-channel-reply | [open](../../answers/legal-activity-take-channel-reply.md) |
| the action Send a Teams Reply in a 1:1 chat with Clavia to the request of the message it replies to (`legal-request.route-teams-chat-reply`) | legal-activity.take-channel-reply | [open](../../answers/legal-activity-take-channel-reply.md) |
| Channel (outside) (`actor.channel`) | legal-activity.tell-the-assignee | [open](../../answers/legal-activity-tell-the-assignee.md) |
| the action Change one field of a request (`legal-activity.legal-intake-update-field`) | legal-activity.tell-the-assignee | [open](../../answers/legal-activity-tell-the-assignee.md) |
| the action Submit a request (`legal-intake-settings.legal-intake-create-request`) | legal-activity.tell-the-assignee | [open](../../answers/legal-activity-tell-the-assignee.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-activity.c.requester-may-see | the person who asked may see the line | the line's `internal` is exactly `false`. There is no second test: a line that leaves the field unset is not shown, and no code asks who is reading | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "internal: !open" · fe:data/intakeRecords.ts "portal: row.internal === false," |

## 9. Always-true rules

#### legal-activity.r.written-once · The thread only grows
**The system shall** create each activity line and then leave it alone, never updating a field of one and never taking one away, so what a thread showed yesterday is what it shows today.

```rule
id: legal-activity.r.written-once
ears: ubiquitous
uses: [legal-activity.f.at, legal-activity.f.what]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.x.written-once]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "storage_by_unifyapps_create_record"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "storage_by_unifyapps_create_record"
  - be:entities/ENTITY_TYPE/legal_activity_16.json "versioningEnabled"
```

Eighteen saved automations name this object. Every one of them either creates a row or fetches rows;
not one updates a row and not one deletes a row. The two quoted above are the write nodes of
`Legal Intake | Add Note` and `Legal Intake | Change Comment`.

#### legal-activity.r.the-routing-line-is-kept-and-not-shown · The routing step's line is kept on the record and left off the timeline
**While** Part 1 ships with the routing rules switched off, **the system shall** keep the line the routing step writes at submit (routed this request, or could not route this request) on the request's record and **shall not** show it on the request page's Activity tab; a line a person's own Assign writes is still shown. **The system shall not** send that line, which is marked internal, to any reader outside legal — the person who asked included, though the line is saved with them as its writer or as the person Clavia wrote it for — so it never leaves the server for them.

```rule
id: legal-activity.r.the-routing-line-is-kept-and-not-shown
ears: state
uses: [legal-activity.f.ev, legal-activity.f.what, legal-activity.f.internal, legal-activity.f.who]
cases: [not-allowed]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-the-routing-line-and-the-settings-button-go]
examples: [legal-activity.x.the-routing-line-is-kept-and-not-shown, legal-activity.x.the-routing-line-never-reaches-the-person-who-asked]
proofs: []
sources:
  - pm:answers.md "In the activity we still see routing rules running, remove that"
  - pm:answers.md "the read for the requester view asks the server for marked rows only"
  - be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "what: matched ? 'routed this request' : 'could not route this request'"
  - be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json "never leaves the server (legal-activity.r.the-routing-line-is-kept-and-not-shown)"
  - be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_43.json "so the routing line never leaves the server for a reader outside legal"
  - fe:data/intakeRecords.ts "const ROUTING_TRACE = new Set(['routed this request', 'could not route this request'])"
```

The line is hidden by the app, not left unwritten: `Legal Intake | Route Request` still writes it,
because the thread only grows (legal-activity.r.written-once) and the record keeps why a request is
unassigned. When routing is switched on in a later part, whether the line comes back is that
part's question.

**Outside legal it is held back on the server, not only on the screen (LB-1324).** The PM decided
that the requester view's read asks the server for the rows marked for the requester only, so an
unmarked row never leaves the server
(`pm:answers.md "the read for the requester view asks the server for marked rows only"`, on
q.obj-lb-request-activity-portal-is-the-only-boundary). The routing line is marked internal and
is marked for nobody outside legal, yet `Legal Intake | List Activity (gated)` sent it to the
person who asked: for a reader outside legal it also returned every line that reader wrote, and
the routing line is saved with the person who asked as its writer (before LB-1325) or as the
person Clavia wrote it for (since). Version 35, deployed on QA on 2026-12-01, keeps the lines a
reader outside legal wrote only when they are not marked internal or are that reader's reply
under a line (legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names keeps a
reply for its writer), so the routing line stays on the server for that read. Legal's own read is
unchanged and still gets every line. `Legal Intake | Get Request`, the read Clavia's get_request tool
makes, copied the old test into its activity list; version 43, deployed on QA on 2026-12-01, applies
the same writer test, so a reader outside legal no longer gets the routing line from it either, and a legal
reader still gets every line. **One read still sends it and does not meet this rule yet:**
`Legal Intake | Before Turn` puts the latest lines a reader may see into Clavia's hidden brief, so
Clavia may repeat the routing line to the person who asked. The same change is written, but QA's
automation compiler refuses to save Before Turn as it stands today (several of its other steps fail the
compiler's checks), so it waits on the backend owner. It stays a gap row of
slice.lb-1324-routing-line-brothers.

```example
id: legal-activity.x.the-routing-line-is-kept-and-not-shown
rules: [legal-activity.r.the-routing-line-is-kept-and-not-shown]
case: n/a: the rule's own state, routing switched off
states: []
given:
  - RQ-1949 was submitted with no routing rule switched on, and its record holds "could not route this request" under Submitted the request
when: Grace opens RQ-1949 and its Activity tab
then:
  - the tab lists Submitted the request and nothing about routing
  - an Assign Grace makes afterwards shows on the tab as it always has
proof: none
```

```example
id: legal-activity.x.the-routing-line-never-reaches-the-person-who-asked
rules: [legal-activity.r.the-routing-line-is-kept-and-not-shown]
case: not-allowed
states: []
given:
  - Priya, who holds no Legal access role, submitted RQ-1950 with no routing rule switched on, and its record holds the routing line "could not route this request", marked internal, written by Clavia for Priya
  - Grace, a lawyer, wrote an internal note on RQ-1950 that names Priya, and Priya replied under it
when: Priya opens RQ-1950 in the requester view, and Grace opens it on the request page
then:
  - the read Priya's page makes returns her submitted line, her reply and Grace's note that names her, and no routing line
  - read back: the stored thread of RQ-1950 still holds the routing line
  - the read Grace's page makes returns every line of RQ-1950, the routing line included, and her Activity tab still does not show it
proof: none
```

#### legal-activity.r.ordered-by-time-then-row-id · The order is the clock, then the row id, and one millisecond may read the wrong way round
**When** a thread is read, **the system shall** sort on `at` first and on the row's own id second, and **shall** store nothing that says which of two writes landed first — so the same thread always comes back in the same sequence, while two lines sharing a millisecond may be shown the wrong way about.

```rule
id: legal-activity.r.ordered-by-time-then-row-id
ears: event
uses: [legal-activity.f.at]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-29.thread-order-is-time-then-row-id
questions: []
examples: [legal-activity.x.ordered-by-time-then-row-id]
proofs: []
sources:
  - pm:answers.md "ordering a thread by time and then by row id is enough"
  - pm:answers.md "two entries landing in the same millisecond may read in the wrong order"
  - fe:data/intakeRecords.ts "{ field: 'properties.at', order: 'DESC' },"
  - fe:data/intakeRecords.ts "{ field: 'id', order: 'DESC' },"
```

**This object is where the ordering fact now lives.** There is no order number on `legal_activity`
to sort on first, so the clock is the first key and the row's own id is the tiebreak — the two the
read actually asks for. The store keeps an index on the request and the clock together for exactly
this read (`be:entities/ENTITY_TYPE/legal_activity_16.json "request_at"`).

**The clause about one millisecond is the decision speaking, not a hedge on it.** Two promises have
to be told apart. The weaker one holds: because the row id settles every tie and settles it the same
way each time, no line ever swaps places between one load and the next. The stronger one does not:
inside a single millisecond the sequence shown owes nothing to which write arrived, since a row id
is a handle the store hands out and carries no account of when it did. The PM asked for that said
out loud (`pm:answers.md "the book says so rather than pretending otherwise"`), and because this
object is where a request's whole past is kept (legal-activity.r.written-once), the flaw is in the
kept record and not only in the drawing of it. It cannot be put right afterwards either: lines are
landing now with nothing of the kind stored, so adding a counter later would start from the day it
was added.

#### legal-activity.r.the-thread-must-page-to-its-end · A thread is read a page at a time until it runs out, and the newest page comes first
**When** a request's thread is read, **the system shall** hand back one page after another until the thread is exhausted, the newest page first, so that no line of it is beyond reach however many lines a request gathers.

```rule
id: legal-activity.r.the-thread-must-page-to-its-end
ears: event
uses: [legal-activity.f.request-id, legal-activity.f.at]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.x.the-thread-must-page-to-its-end]
proofs: []
sources:
  - pm:answers.md "page through the whole timeline, newest page first"
  - pm:answers.md "so nothing is ever out of reach"
```

**This ruling was unmet when the re-point was written and is met now.** The PM settled it on
2026-10-29 against the old table, and the question it answers, q.obj-lb-request-activity-read-cap,
was asked about a read that stopped at two hundred lines in their oldest order. The read of this
object did the same thing when this page was first drafted. It no longer does: the thread is asked
for newest-first (`fe:data/intakeRecords.ts "{ field: 'properties.at', order: 'DESC' },"`), a
page is fifty lines (`fe:data/intakeRecords.ts "export const ACTIVITY_PAGE_SIZE = 50"`), and
pressing for more grows the one read's ceiling rather than walking an offset
(`fe:data/intakeRecords.ts "const want = ACTIVITY_PAGE_SIZE * Math.max(1, pages)"`), so no line is
out of reach and the newest is always on the first page.

**Why the growing limit and not an offset pager, in the code's own words:** `fe:data/intakeRecords.ts "an entry posted between two presses cannot be skipped or shown twice, which a"`.
The read also reports whether anything older exists, so a screen can offer the control and stay
silent when it is hiding nothing (`fe:data/intakeRecords.ts "control — and, just as importantly, can stay silent when nothing is being hidden."`).
The rows are reversed after adapting so the oldest of the fetched page draws first
(`fe:data/intakeRecords.ts "So the server is asked for the most recent `ACTIVITY_PAGE_SIZE * pages` rows (DESC), and"`).

The rule stays `decided` on the PM's answer rather than becoming `today`, because what the product
promises here is the ruling and not the page size the code happens to use.

#### legal-activity.r.a-thread-row-is-kept-whole-and-for-ever · A thread line is kept whole and for ever: nothing is masked, swept or erased
**The system shall** keep every activity line, and every word in it, for as long as its request, which is for ever: no line is swept away at any date, nothing in one is masked at any point, and no name is ever taken out — so every typed message, every addressed handle, every person's full name and email address, and every routing sentence reads back exactly as it was written.

```rule
id: legal-activity.r.a-thread-row-is-kept-whole-and-for-ever
ears: ubiquitous
uses: [legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.msg, legal-activity.f.rule, legal-activity.f.mentions]
cases: []
states: []
status: decided
decision: dec.2026-10-29.nothing-is-masked-access-is-the-protection
questions: []
examples: [legal-activity.x.a-thread-row-is-kept-whole-and-for-ever]
proofs: []
sources:
  - pm:answers.md "kept for ever and nothing sweeps them away"
  - pm:answers.md "nothing takes a name out: it stays"
  - pm:answers.md "nothing is masked at all: masking is the wrong tool"
```

Two decisions carry this between them and both are the same person's, hours apart.
dec.2026-10-29.kept-for-ever-and-only-free-text-masked settled the keeping half — for ever, with
nothing sweeping a line away — and that half stands.
dec.2026-10-29.nothing-is-masked-access-is-the-protection then took the masking half away: there is
no masking anywhere now, the PM having judged it the wrong instrument and put the weight on reach
instead. Of the six personal fields on this object — a person's name and email inside `who`, the
typed words in `what`, the handle in `to`, the body inside `msg` and the names inside `mentions` —
not one has an operation that could take it out, and the PM said plainly that none is to be built
(`pm:answers.md "nothing takes a name out: it stays"`).

**The code did the opposite for a while, and that gap is closed.** `Legal Intake | Mask at completion`
replaces the words of a note or a reply line, and the body of every message line, with a fixed
sentence once a request is Done
(`be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json "in ['note', 'reply']"`,
`be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_2.json "nm.body = MASK"`). It was built
for a decision the PM reversed, was called at the move into Done for a while, and is called by
nothing that runs today; the history and what the backend folder on main still holds are on
legal-activity.legal-intake-update-field.r.a-move-into-done-masks-nothing. Nothing sweeps a line at a date and nothing blanks a name, so the rest
of the permanence here is the default as well as the choice.

**And the protection chosen instead does not exist on this object.** The PM made access the whole of
it (`pm:answers.md "Who may reach a request is the protection"`), and neither side of this thread
has a boundary: the read filters on the request id alone and resolves nobody
(`fe:data/intakeRecords.ts "property: 'properties.requestId'"`), and the writing automation
writes without ever reading the request it writes on, leaving it nothing to measure a caller against
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "an empty note"` is its only
check before the write). What the protection must be is settled —
dec.2026-10-29.only-people-on-the-request-may-post chose that only the people on a request may post
to it — and what exists is nothing. Those two gaps are `f.requester-view-leaks-every-request` and
`f.add-note-is-not-gated` in `prd-work/findings.md`, open findings for the developers rather than
rules.

#### legal-activity.r.a-request-delete-takes-the-whole-thread · Deleting a request takes its whole thread with it
**When** a request is deleted, **the system shall** take every activity line on it away for good in the same run, so no line is left naming a request that has gone.

```rule
id: legal-activity.r.a-request-delete-takes-the-whole-thread
ears: event
uses: [legal-activity.f.request-id]
cases: []
states: []
status: decided
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [legal-activity.x.a-request-delete-takes-the-whole-thread]
proofs: []
sources:
  - pm:answers.md "take the request, its thread, its documents and their versions away for good at once"
  - pm:answers.md "the decision stands and the code is wrong"
```

**This is a target, and the code on the new layer does the opposite.** `Legal Intake | Update Field`
has a `removed` case whose own comment calls it a soft delete the list stops showing, with `false`
as the toast's Undo
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "set('removed', rm); act(rm ? 'deleted this request' : 'restored this request', 'event')"`),
and no automation on disk deletes an activity line at all. The PM was shown that gap and settled it
on 2026-10-29 the other way: the decision stands, the code is wrong, and closing it is the
developers' work and not a change to the decision
(`pm:answers.md "This is a gap for the developers to close, not a change to dec.2026-10-28.delete-is-a-hard-delete"`).
So this rule is what the app must do; it is not what runs today, which is why its sources are the
PM's rows and not code.

#### legal-activity.r.a-status-row-reaches-the-requester-and-a-note-does-not · A status line reaches the person who asked; the note typed with it does not
**When** a line is written on a request, **the system shall** mark a status move so the person who asked can see it, and **shall** keep an internal note off their page — so the requester follows what happened to their request without reading what legal said to itself.

```rule
id: legal-activity.r.a-status-row-reaches-the-requester-and-a-note-does-not
ears: event
uses: [legal-activity.f.internal, legal-activity.f.ev]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.x.a-status-row-reaches-the-requester-and-a-note-does-not]
proofs: []
sources:
  - pm:answers.md "yes for the move, no for the note"
  - pm:answers.md "a status row stays marked for the requester and the note the lawyer typed with it is kept off it"
```

**The code marks neither half the way this says.** `internal` is written by exactly one automation,
`Legal Intake | Add Note`, as the opposite of "is this a reply"
(`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "internal: !open"`). Every
other writer — the status moves and assignments of `Legal Intake | Update Field`, the submit and
routing lines of `Legal Intake | Create Request`, the deal-team lines, the document and review lines
— leaves the field unset, and the screen shows a line only when it is exactly `false`
(`fe:data/intakeRecords.ts "portal: row.internal === false,"`). So the note half is honoured by
accident and the status half is not honoured at all: **a reply is the only kind of line that ever
reaches the person who asked.** That is a developer gap against this rule, not a reason to reword it.

#### legal-activity.r.two-writes-never-lose-one-anothers-row · Two runs writing at once never lose one another's line, and what shape the handle takes is the store's own business
**The system shall** give every activity line a handle of its own that no other line can take, so that two runs writing in the same moment never lose one another's row, and **shall** leave how that handle is made to whoever builds the store.

```rule
id: legal-activity.r.two-writes-never-lose-one-anothers-row
ears: ubiquitous
uses: [legal-activity.f.request-id, legal-activity.f.at]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.x.two-writes-never-lose-one-anothers-row]
proofs: []
sources:
  - pm:answers.md "what the product needs is that two runs can never lose one another's row"
  - pm:answers.md "the shape of the key is the developers' call"
  - be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "storage_by_unifyapps_create_record"
```

**The record moved; the requirement did not.** The PM settled this on 2026-10-29 against the
superseded thread, whose key was a string three different runs composed three different ways, and
they split the answer in two: the shape was handed to the developers, and the one thing the product
asked for was kept: a line written at the same moment as another must still be there afterwards. This object has no composed key
and no key column of any kind, so there is no shape left to choose; every write is a create and the
store hands the row its own handle. The requirement is therefore met, and met by the store rather
than by anything this book asks a run to do. The id is a new one because the old one named the
retired record's key, and the ruling only travels with a row that quotes it.

**What this rule does not cover is the order number**, which the same answer deliberately left out
and which the PM then settled separately the same day: no counter at all, the clock first and the
row's own id second. That is legal-activity.r.ordered-by-time-then-row-id, and the retired ruling
about a store-issued order number is recorded as history on the superseded post page.

#### legal-activity.r.a-name-in-the-words-is-findable-by-nothing · A name in the line's own words is marked by nothing and reachable by nothing
**The system shall** keep every name an activity line carries, masking none of it and erasing none of it, and **shall not** promise that a name composed into the line's own words can be found: a mark on a field reaches the field and not a name inside its text.

```rule
id: legal-activity.r.a-name-in-the-words-is-findable-by-nothing
ears: ubiquitous
uses: [legal-activity.f.what, legal-activity.f.who, legal-activity.f.to, legal-activity.f.rule]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.x.a-name-in-the-words-is-findable-by-nothing]
proofs: []
sources:
  - pm:answers.md "a name written into the description line sits in free text that no operation can find"
  - pm:answers.md "the separate name fields are at least marked personal and locatable"
```

**This is the PM's ruling of 2026-10-29, carried onto the record Intake writes now.** It was given
about the superseded thread's description line, where what was at issue was whether a person's name
could land in words that nothing marks. The line in question here is legal-activity.f.what, and the
answer holds with one change in the book's favour: `what` is marked personal on this record, because
`Legal Intake | Add Note` puts a typed reply or note straight into it, which the retired column never
held. That mark sits on the field and not on the name, so what the PM put on the record is unchanged
— a name composed into a sentence is free text, and no operation can pick it out of one.

**Which runs put a name in those words is not a corner.** An assignment line ends with the owner's
name, a counterparty change carries the other side's name, and a comment line carries the name of
whoever was mentioned in front of the first 140 characters. Nothing masks and nothing erases
anything on this object at all (legal-activity.r.a-thread-row-is-kept-whole-and-for-ever), so a name
in those words is permanent as well as unreachable. The rule says so rather than leaving a reader to
infer it from the field marks, which is the one thing the PM asked for when they handed the shape over.

#### legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags · A Non-Legal reader's messages column is what they are tagged in, junior their own only, senior all their tags, and they may reply to it
**Where** the reader is on the Non-Legal side (holds the Non-Legal access role, at any level, dec.2026-11-19.side-and-level-roles-given-by-six-teams), **the system shall** show them, as the requester view's messages column, the lines of the request they are tagged in together with the document comments they are tagged in — a Junior Non-Legal only their own, a Senior Non-Legal everything they are tagged in — and **shall** let them reply to what it shows, per item and in both places alike; what that reply does to the request — nothing beyond landing — is legal-activity.r.a-tagged-reply-moves-nothing. **Where** the reader is on the Legal side (holds the Legal access role), the whole thread stays theirs, as [legal-request.r.who-may-read-a-request](../legal-request/00-about.md) already gives it; which requests a reader has at all is their role's, per the matrix on dec.2026-11-01.teams-and-roles-decide-visibility, which this rule does not restate.

```rule
id: legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags
ears: optional
uses: [legal-activity.f.mentions, legal-activity.f.internal, legal-activity.f.who]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-01.teams-and-roles-decide-visibility
questions: []
examples: [legal-activity.x.a-senior-non-legal-reads-the-messages-they-are-tagged-in]
proofs: []
sources:
  - pm:request-2026-11-01-teams-roles-visibility.md "view which has messages column in them in that they can see all the tagged items of them in request"
  - pm:request-2026-11-01-teams-roles-visibility.md "as well as comments in the doc , now a junior non legal can see only their messages of request and"
  - pm:request-2026-11-01-teams-roles-visibility.md "a senior non legal can see all the messages of them tasgged"
  - pm:request-2026-11-01-teams-roles-visibility.md "all can post their replied respectively"
  - pm:answers.md "will be able to reply to that thus"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

**The reply half was asked again and confirmed whole on 2026-11-01**: asked whether a tagged person
can reply in both conditions — tagged in a doc comment, and tagged in an activity message — the PM
answered in as many words
(`pm:answers.md "the tagged person would be able to see their messages and comments and will be able to reply to that thus"`),
answering q.legal-activity-a-tag-grants-sight-and-reply. Doc comments already behave this way — the
per-comment reply gated by mention is
legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned's half — and the activity-message
half is this rule's, with no code behind it.

**What it adds to the rules already on this page, and what it leaves alone.** The requester still
sees a status move and never an internal note
(legal-activity.r.a-status-row-reaches-the-requester-and-a-note-does-not) — that is what their own
request tells them. The messages column is the tagged layer on top: every Non-Legal reader, the
requester included, also gets the lines and document comments somebody named them in, and nothing
else of what legal said to itself. The comment half of the same split lives on
legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags, where the Senior Legal
inference is marked. **The tag half of the activity messages runs since LB-318:** List Activity
(gated) v5 sends a requester or a stakeholder the lines that name them, and the requester view shows
them under Messages with a Reply
(legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names). **The rest does not
run:** no store holds a team or a role, so there is no Junior or Senior Non-Legal split, and every
Non-Legal reader gets every line that names them.

#### legal-activity.r.a-tagged-reply-moves-nothing · A tagged person's reply is just a reply, and the waiting board stays the requester's
**When** a tagged Non-Legal reader replies to an item their messages column shows them, **the system shall** land the reply on that item's thread and move nothing of the request — not its status and not whose side the wait is on; the "Legal needs something from you" board stays the requester's own answer, the one reply that speaks to who is waited on, and is never the tagged person's reply path.

```rule
id: legal-activity.r.a-tagged-reply-moves-nothing
ears: event
uses: [legal-activity.f.mentions, legal-request.f.waiting-on, legal-request.f.status]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-01.teams-and-roles-decide-visibility
questions: []
examples: [legal-activity.x.a-tagged-reply-moves-nothing]
proofs: []
sources:
  - pm:answers.md "will be able to reply to that thus"
  - pm:answers.md "lands on the thread and moves nothing"
  - fe:clavia/intake/RequesterPortal.tsx "r.waiting_on === 'requester' && r.status !== 'done'"
```

**Half of this is a marked reading of the PM's answer, not her words, and the decision page carries
the mark.** Sight and reply are her words
(`pm:answers.md "the tagged person would be able to see their messages and comments and will be able to reply to that thus"`);
that the reply moves nothing is read from what the answer does not say, the question's subject having
been exactly that, and the reading is overturnable in one line on
dec.2026-11-01.teams-and-roles-decide-visibility.

**What the board does today, for the avoidance of doubt about what this rule protects.** The
requester view draws the "Legal needs something from you" board only while the request waits on the
requester (`fe:clavia/intake/RequesterPortal.tsx "r.waiting_on === 'requester' && r.status !== 'done'"`),
and its Send is wired as the requester's answer — it posts a reply through Add Note
(`fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, kind: 'reply', text: body })"`).
Moving the wait itself belongs to `Legal Intake | Update Field` alone, per
[kinds-legal-request-waiting-on.md](../kinds-legal-request-waiting-on.md). The tagged person's
per-item reply path is a Reply under the line that names them in the Messages section, apart from the
board (LB-318, on the backend of LB-326): it calls `Legal Intake | Add Note` with `replyTo`, the
reply keeps the line's visibility, and the run changes nothing else on the request
(`fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, text: body, replyTo: lineId })"`;
legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names). The finding that said no
such path existed, `f.no-reply-path-for-a-tagged-activity-message` in `prd-work/findings.md`, is
marked fixed.

```example
id: legal-activity.x.a-tagged-reply-moves-nothing
rules: [legal-activity.r.a-tagged-reply-moves-nothing]
case: who-may
states: []
given:
  - RQ-1052 is in Waiting and waits on the requester, so the requester's own view draws the "Legal needs something from you" board
  - the thread has a reply tagging Mei, a Senior Non-Legal on the deal team who did not submit the request
when: Mei replies to the reply that tags her, from her messages column
then:
  - her reply lands on that thread, and nothing else of the request changes — the status stays Waiting and it still waits on the requester
  - the waiting board is not hers to answer through — it is the requester's, and only the requester's answer through it speaks to who is waited on
  - today her reply goes through the Reply under the line that tags her, never through the board (LB-318)
proof: none
```

```example
id: legal-activity.x.a-senior-non-legal-reads-the-messages-they-are-tagged-in
rules: [legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags]
case: who-may
states: []
given:
  - RQ-1052's thread has a reply tagging Mei, a Senior Non-Legal on the deal team, an internal note tagging nobody, and a second reply tagging Priya, a Junior Non-Legal
  - a comment on the request's document also tags Mei
when: Mei and Priya each open their messages column
then:
  - Mei sees the reply that tags her and the document comment that tags her, and may reply to both
  - Priya sees only her own — the reply that tags her — and may reply to it
  - neither sees the internal note, and neither is told it exists
  - today both see the line that tags them under Messages with a Reply under it (LB-318, LB-326), but nothing stores a Junior or Senior role, so Priya gets every line that tags her, as Mei does
proof: none
```

```example
id: legal-activity.x.written-once
rules: [legal-activity.r.written-once]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has one line that says Ana added an internal note
when: Ana adds a second note, and a lawyer then moves the request to Negotiation
then:
  - the first line is unchanged, word for word
  - two more lines are added after it
  - nothing anywhere rewrites or removes the first line
proof: none
```

```example
id: legal-activity.x.ordered-by-time-then-row-id
rules: [legal-activity.r.ordered-by-time-then-row-id]
case: same-time
states: []
given:
  - RQ-1052's thread has an internal note from Ana and a reply from Roger, both written in the same millisecond
  - Roger's reply answers Ana's note, so Ana's was written first
when: a lawyer opens the Activity tab, closes it and opens it again
then:
  - both reads put the two lines in the same order as each other, because the row id breaks the tie the same way every time
  - that order may be Roger's reply above Ana's note, which is the wrong way round, and nothing on the page says so
  - no field anywhere records that Ana's was written first, so the true order cannot be recovered from the thread
proof: none
```

```example
id: legal-activity.x.the-thread-must-page-to-its-end
rules: [legal-activity.r.the-thread-must-page-to-its-end]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1140 has run for eight months and its thread has two hundred and forty lines
  - the two most recent are the counterparty's answer and the lawyer's note about it
when: a lawyer opens the request to find out where it stands
then:
  - the two most recent lines are on the first page, and pressing for more arrives in the end at the oldest line of the two hundred and forty
  - the read asks newest-first and a page is fifty, so the first fifty come back and each press widens the same read rather than walking an offset
  - the read says whether anything older exists, so the control is offered while there is more and is silent when there is not
proof: none
```

```example
id: legal-activity.x.a-thread-row-is-kept-whole-and-for-ever
rules: [legal-activity.r.a-thread-row-is-kept-whole-and-for-ever]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has a note recorded as Ana Flores with her work email on the row, whose words read "chasing Northwind for the signatory"
  - it has a routing line whose sentence ends "assigned to Ana Flores", and a reply addressed to Roger
  - Ana leaves the company a year later and asks to be erased
when: RQ-1052 is marked done, and then a year passes
then:
  - every word of the note still reads back, because nothing is masked at any point
  - Ana's name and email still read back on the note, her name still reads back inside the routing sentence, and Roger's handle still reads back on the reply
  - no line is swept away at any date, and Ana's request cannot be met by any operation that exists
  - anybody who can reach the request id can read all of it, because no code asks who is reading
proof: none
```

```example
id: legal-activity.x.a-request-delete-takes-the-whole-thread
rules: [legal-activity.r.a-request-delete-takes-the-whole-thread]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has 40 activity lines
when: a legal admin deletes RQ-1052
then:
  - all 40 lines go with it in the same run, and none is left naming RQ-1052
  - today's code instead sets a flag on the request and leaves all 40 lines stored and readable
proof: none
```

```example
id: legal-activity.x.a-status-row-reaches-the-requester-and-a-note-does-not
rules: [legal-activity.r.a-status-row-reaches-the-requester-and-a-note-does-not]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 is in Waiting
when: a lawyer moves it to Negotiation and types an internal note with the move
then:
  - the person who asked sees that the request moved to Negotiation
  - the person who asked does not see the note
  - today neither happens: the note is correctly withheld, and the status line is withheld too, because nothing marks it
proof: none
```

```example
id: legal-activity.x.two-writes-never-lose-one-anothers-row
rules: [legal-activity.r.two-writes-never-lose-one-anothers-row]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has a lawyer posting an internal note and Clavia writing a routing line
when: both writes land in the same moment
then:
  - two lines are stored, each under its own handle, and neither takes the other's place
  - no run had to work a key out, because the store handed each line its handle as it created it
  - which of the two reads first is settled by legal-activity.r.ordered-by-time-then-row-id, and no key is involved in it
proof: none
```

```example
id: legal-activity.x.a-name-in-the-words-is-findable-by-nothing
rules: [legal-activity.r.a-name-in-the-words-is-findable-by-nothing]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has an assignment line whose words read "assigned this to Ana Flores"
  - the same thread has a reply addressed to Roger, whose handle is in the line's `to` field
when: Ana leaves and asks to be erased, and somebody goes looking for every place her name is kept
then:
  - the handle on the reply and the name inside the person object are both found, because each is a field the record marks personal
  - the name inside the assignment line's words is found by nothing, because it is part of a sentence and not a value
  - nothing masks either and nothing takes either out, so both stay for as long as the request does
proof: none
```

## 10. Actions
Three of the automations that write a line change nothing else but the request, so their pages are here. Two more, for Intake part 2 (feat.intake-channels), are not built yet: they bring an asker's answer in from a joined channel thread and send legal's reply out to it.

| verb | action | source |
|---|---|---|
| create | n/a: a line is written by whichever action made the change it records; legal-activity.legal-intake-add-note is the one whose whole job is a line | be:entities/ENTITY_TYPE/legal_activity_16.json "One line of a request's history" |
| update | n/a: no automation in the export updates a line; every one only creates it | be:entities/ENTITY_TYPE/legal_activity_16.json "One line of a request's history" |
| delete | n/a: no automation in the export deletes a line | be:entities/ENTITY_TYPE/legal_activity_16.json "One line of a request's history" |
| archive | n/a: a line has no archived state | be:entities/ENTITY_TYPE/legal_activity_16.json "One line of a request's history" |
| restore | n/a: nothing takes a line away, so nothing puts one back | be:entities/ENTITY_TYPE/legal_activity_16.json "One line of a request's history" |
| move | n/a: a line is written with its request and never moved to another | be:entities/ENTITY_TYPE/legal_activity_16.json "requestId" |
| copy | n/a: no automation writes a line from another line | be:entities/ENTITY_TYPE/legal_activity_16.json "One line of a request's history" |
| merge | n/a: lines are never merged | be:entities/ENTITY_TYPE/legal_activity_16.json "One line of a request's history" |
| change a field | legal-activity.legal-intake-update-field | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Legal Intake \| Update Field" |
| add a note or a reply | legal-activity.legal-intake-add-note | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "Legal Intake \| Add Note" |
| change the deal team | legal-activity.legal-intake-change-deal-team | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_44.json "Legal Intake \| Change Deal Team" |
| bring the asker's answer in from a joined channel thread | legal-activity.take-channel-reply | pm:answers.md "what the asker says back comes into the request" |
| send a reply to the asker out to the joined channel thread | legal-activity.send-reply-to-channel | pm:answers.md "only a reply somebody addresses to the asker travels out to the channel" |
| post each requester-view update to the joined thread | legal-activity.post-update-to-channel | pm:request-2026-11-21-slack-form-and-updates.md "Every update that appears on the request's requester view in Intake is posted in the thread." |
| show what Clavia sends a person in their Teams Activity feed | legal-activity.notify-teams-activity-feed | pm:request-2026-11-25-teams-intake.md "Anything Clavia sends a person directly also appears in their Teams Activity feed, with a badge." |
| tell a person in Slack and Teams that a request was assigned to them | legal-activity.tell-the-assignee | pm:request-2026-11-27-assignment-and-daily-digest.md "When a request is assigned to a person, that person gets a direct message" |

**Why no core verb names an action.** Read from this object's own side nothing updates a line at
all: of the saved automations that name it, every write node is a create and every other node only
fetches. Each of the three actions below alters a field of a request or its deal team and leaves a
line here as the account of having done so, so its verb belongs to the record it changes; the
account is what legal-activity.history.thread records.

More saved automations create lines here than this part owns: the document set, the three contract
review runs and the assistant's turn handlers. None of them is an Intake action. The document ones
are the seven whose pages are owed under dec.2026-10-30.intake-documents-back-in, the review ones
sit in part-7-contracts, and each is accounted for on part-0-front/features.md.

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-activity.history.thread | legal-intake-settings.legal-intake-create-request, legal-activity.legal-intake-update-field, legal-activity.legal-intake-add-note, legal-activity.legal-intake-change-deal-team | the activity line itself: this thing **is** the request's history, of a kind from kind.legal-activity-ev | legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions | yes: a line keeps the copy of the person it was written for — their own name and email address — and keeps a name inside the routing sentence, so all of them read back after the member row behind them is gone. People are copied into the line, not pointed at, so no change to a member row reaches them | for ever: nothing sweeps a line away, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked, and nothing masks or erases anything in one, under dec.2026-10-29.nothing-is-masked-access-is-the-protection. See legal-activity.r.a-thread-row-is-kept-whole-and-for-ever | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "who: [userId: userId, name: userName]" · be:entities/ENTITY_TYPE/legal_activity_16.json "piiFields" · pm:answers.md "kept for ever and nothing sweeps them away" · pm:answers.md "nothing is masked at all: masking is the wrong tool" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-activity.keep.with-request | An activity line lives as long as the request it sits on, which under dec.2026-10-29.kept-for-ever-and-only-free-text-masked is for ever: no date falls and nothing sweeps a line away. Nothing in one is masked, at completion or ever, because masking was dropped whole under dec.2026-10-29.nothing-is-masked-access-is-the-protection (pm:answers.md "nothing is masked at all: masking is the wrong tool"), and no name is taken out of one, with no erasure path and none to be built (pm:answers.md "nothing takes a name out: it stays"). So the record is complete and permanent: every typed message, every addressed handle, a person's full name and email address copied into the line, and every routing sentence reads back for as long as the line exists. The store marks none of it: `piiFields` and `encryptedFields` are both empty. That is not a gap in itself, because the PM chose it knowingly; the gap is what was chosen instead. The protection is meant to be who may reach a request (pm:answers.md "Who may reach a request is the protection") and it does not exist on either side of this thread — the read resolves nobody (f.requester-view-leaks-every-request) and the writing automation never loads the request it posts on (f.add-note-is-not-gated). The only erasure the book has is a request delete, under dec.2026-10-28.delete-is-a-hard-delete and carried here by legal-activity.r.a-request-delete-takes-the-whole-thread, which reaches a name by destroying the whole request — and no code performs even that yet. | duty.intake-keep-request | be:entities/ENTITY_TYPE/legal_activity_16.json "piiFields" · be:entities/ENTITY_TYPE/legal_activity_16.json "encryptedFields" · pm:answers.md "kept for ever and nothing sweeps them away" · pm:answers.md "nothing is masked at all: masking is the wrong tool" · pm:answers.md "nothing takes a name out: it stays" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-activity.conflict.mentions-is-a-list-of-people | dec.2026-10-31.a-mention-is-an-id-and-a-name and dec.2026-11-05.mentions-is-stored-as-a-list-of-people say a mention is a person's `userId` and `name`, declared that way on the store **and marked personal on it**, so an erase could find the one structured copy of the name | **The shape half is resolved; the personal half is open.** Since version 5 (2026-11-05, LB-325) the store declares `mentions` as a list of objects with `userId` and `name`, more keys allowed, and a read may filter on `mentions.userId`. The in-place type change was refused (`errorCode 5008`), so the field was removed and added again with a person's confirm (Vinay Khatri); the stored values survived, and the 34 rows that held a mention as JSON text were converted under dec.2026-11-05.old-mention-rows-are-converted, so none is text any more. What is still apart: the object's `piiFields` is still empty, so the store does not mark the field personal. No builder tool can write `piiFields`, and nothing we can read says what the mark does to a read; if it masks the field, the gated read could no longer see who a line names (f.2026-11-04-pii-fields-cannot-be-written). Still true as well: legal-activity.history.thread keeps the field for ever and legal-activity.keep.with-request says nothing in it is masked or erased | q.legal-activity-mentions-pii-marker, open. The shape was answered by q.legal-activity-mentions-shape, q.legal-activity-mentions-move-the-store and q.legal-activity-mentions-old-rows | be:entities/ENTITY_TYPE/legal_activity_16.json "mentions.userId" · be:entities/ENTITY_TYPE/legal_activity_16.json "piiFields" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "asList(p.mentions).collect { asMap(it) }.findAll { str(it.userId) \|\| str(it.name) }" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "List mentions = asList(p.mentions).collect { asMap(it) }" · pm:answers.md "is added to `piiFields`" · pm:answers.md "Convert them (recommended)" |
| legal-activity.conflict.stored-names-reused-with-new-shapes | the superseded `OBJ_lb_request_activity` gave four of these stored names a settled shape: `who` was a single id pointing at a member row, `via` was a closed choice of seven channels the composer refused to go outside, `rule` on the old request was a key pointing at a routing-rule row, and `contractId` was `contract`, an id with a page behind it | this object keeps the four names and changes what each one is. `who` is an embedded object holding a person's id, name, email and team, so the same stored name is a pointer on one object and a copy of a person on the other; `via` is a plain string with no list at all; `rule` is a sentence built by joining words, with a person's name composed into it; and `contractId` points at a thing this book has no page for. A stored name that means two things is read wrong by anybody joining the two layers, and a shape is hard to change once rows exist | q.legal-activity-stored-names-reused, which the PM handed to the developers on 2026-10-30 as pm:answers.md "a naming and migration question rather than a product one". This book names neither outcome; what it does instead is what the answer asked of it, pm:answers.md "the book records what each field holds today, which it does on legal-activity" — the four meanings in the Fields table above | be:entities/ENTITY_TYPE/legal_activity_16.json "who" · be:entities/ENTITY_TYPE/legal_activity_16.json "via" · be:entities/ENTITY_TYPE/legal_activity_16.json "rule" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_2.json "ENTITY_ID:OBJ_lb_member" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_2.json "via" |
| legal-activity.conflict.msg-is-read-but-nothing-writes-it | the stored object declares `msg` with a subject and a body, and the screen reads both keys back and draws them as the message of a line | no saved automation writes either key. The words of a reply or a note go into legal-activity.f.what instead, which the same screen then reads as the body for those two kinds — so for every other kind the message is read from a field nothing fills and is always empty. Either the field is dead and should go, or something should be filling it; the code says only that nothing does | q.legal-activity-msg-writer | be:entities/ENTITY_TYPE/legal_activity_16.json "msg" · fe:data/intakeRecords.ts "message_subject: row.msg?.subject," · fe:data/intakeRecords.ts "message_body: said ? row.what : row.msg?.body," · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "ev: open ? 'reply' : 'note', what: text" |

## 14. Open questions

```question
id: q.legal-activity-the-routing-line-and-the-settings-button-go
blocks: [legal-activity.r.the-routing-line-is-kept-and-not-shown]
ask: Part 1 ships with the routing rules switched off, yet the Activity tab still showed "could not route this request — No routing rule fits this request", and the Intake list still had an Intake settings button beside New Request that opens the routing rules (LB-440). Should both go?
options: [both go: the routing line is kept on the record and left off the timeline, and the settings button is removed (recommended); the line stays and only the button goes; both stay until routing is switched on]
recommended: both go: the routing line is kept on the record and left off the timeline, and the settings button is removed
default_if_no_answer: both go: the routing line is kept on the record and left off the timeline, and the settings button is removed
door: two-way
who: QA for the PM, Hitansh Chandra
status: answered
answer: the recommended option — pm:answers.md "remove the settings icon, as there is no use of that without routing rules"
```

```question
id: q.legal-activity-who-userid-target
blocks: [legal-activity.l.who, legal-activity.f.who]
ask: Every activity line carries `who.userId`, and nothing on the record says which table that id belongs to. The object declares no foreign key on it, the reader could not resolve it, and the automations take it straight from the platform's signed-in user. What does it name, and must a stored one resolve?
options: [the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it (recommended); the `OBJ_lb_member` row of the person, so a line can be joined back to the legal team's own record; whatever the caller passed, with no target promised and no check]
recommended: the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it
default_if_no_answer: the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen; this book asserts no target
```

```question
id: q.legal-activity-ref-docid-target
blocks: [legal-activity.l.document, legal-activity.f.ref]
ask: A line may carry `ref.docId` with a version number beside it. The object declares no foreign key on it and the reader could not resolve it. `Legal Intake | Change Comment` fills it from the `legal_document` row it has just read, which is evidence but not a promise; `Legal Intake | Add Note` fills it from whatever the caller passes, unchecked. What does it name?
options: [a `legal_document` row, which is what Change Comment puts there (recommended); a version of a document rather than the document itself, with `v` naming the version inside it; anything the caller passes, with no target promised]
recommended: a `legal_document` row, which is what Change Comment puts there
default_if_no_answer: a `legal_document` row, which is what Change Comment puts there
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen; this book asserts no target
```

```question
id: q.legal-activity-mentions-shape
blocks: [legal-activity.conflict.mentions-is-a-list-of-people, legal-activity.f.mentions, legal-activity.history.thread, legal-activity.keep.with-request]
ask: The stored object declares `mentions` as a list of plain strings; two automations write a list of objects holding a person's id and their own name. So a person's name is kept in an undeclared shape, in a field the store marks as neither personal nor encrypted, for ever and with nothing masked or erased — and nothing in the app reads it back. What should a mention store on an activity line?
options: [the person's id only, so the name is read from the member record at the time of drawing and no copy of it is kept on the line (recommended); the id and the name together, as the automations write today, with the field declared that way and marked personal so an erase could at least find it; the name only, as a plain string, which is the shape the object declares today; nothing: drop the field from this object, because no screen reads it and the mention is already carried in the words of `what`]
recommended: the person's id only, so the name is read from the member record at the time of drawing and no copy of it is kept on the line
default_if_no_answer: the id and the name together, as the automations write today, with the field declared that way and marked personal so an erase could at least find it
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers held this — pm:answers.md "the developers' call: they will build this" — and exercised it on 2026-10-31 as dec.2026-10-31.a-mention-is-an-id-and-a-name, which takes the second option: the id and the name together, declared that way and marked personal. What was put to the PM before they delegated, carried here because the shape cannot be changed once rows exist: that a mention now grants sight of a comment (q.legal-comment-internal-mark, answered the same day), pm:answers.md "so the shape decides whether visibility rests on an id or on a spelling"; that pm:answers.md "the store declares a list of plain strings while two automations write objects holding an id and a name, so the code already disagrees with the record"; and that pm:answers.md "any name copied onto a line stays there for ever with no route to remove it". pm:answers.md "The PM delegated the choice with all three in front of them". The decision answers each of the three in turn; the short of it is that the name is on the line for ever inside the words of `what` whichever shape is chosen, so the only question the shape decides is whether the one copy is findable. The store was moved to the chosen shape on 2026-11-05 under dec.2026-11-05.mentions-is-stored-as-a-list-of-people and dec.2026-11-05.old-mention-rows-are-converted; what is left of legal-activity.conflict.mentions-is-a-list-of-people is the personal mark, q.legal-activity-mentions-pii-marker
```

```question
id: q.legal-activity-mentions-move-the-store
blocks: [legal-activity.f.mentions, legal-activity.conflict.mentions-is-a-list-of-people]
ask: OK to change legal_activity.mentions to a list of {userId, name} and add it to piiFields?
options: [yes: mentions becomes a list of {userId, name} and is added to piiFields (recommended); no: leave the store as it is and keep reading both shapes]
recommended: yes: mentions becomes a list of {userId, name} and is added to piiFields
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes — pm:answers.md "becomes a list of `{userId, name}` and is added to `piiFields`", decided as dec.2026-11-05.mentions-is-stored-as-a-list-of-people. The list half is done (legal_activity version 5); the piiFields half is q.legal-activity-mentions-pii-marker
```

```question
id: q.legal-activity-mentions-old-rows
blocks: [legal-activity.f.mentions, legal-activity.conflict.mentions-is-a-list-of-people]
ask: Old rows hold the tag as text. What happens to them when mentions becomes a list of {userId, name}?
options: [convert them: each text value becomes the {userId, name} it already spells out (recommended); leave them as text, and add a new field beside the old one]
recommended: convert them: each text value becomes the {userId, name} it already spells out
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: convert them — pm:answers.md "Convert them (recommended)", decided as dec.2026-11-05.old-mention-rows-are-converted. Done on 2026-11-05: all 34 rows that held JSON text were converted, 0 strings remain
```

```question
id: q.legal-activity-mentions-pii-marker
blocks: [legal-activity.conflict.mentions-is-a-list-of-people]
ask: The PM asked for mentions to be added to the object's piiFields. No builder tool can write piiFields, and nothing we can read says what the mark does to a read. If it masks the field on reads, the gated read could no longer see who a line names. How is the mark set, and what does it do to reads?
options: [ask the platform team what the mark does to reads and how it is set, and set it only if the gated read still sees mentions.userId (recommended); set it now through the Object UI or an admin, and fix the read if it breaks; leave it unset and keep the personal mark in this book only]
recommended: ask the platform team what the mark does to reads and how it is set, and set it only if the gated read still sees mentions.userId
default_if_no_answer: wait
door: one-way
who: the developers, with the platform team
level: main
status: answered
answer: option C as this page writes them - pm:answers.md "the personal data mark is not set at all, and the mark stays in this book only". She answered it on Atlas LB-657 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position. Recorded as dec.2026-11-19.the-mentions-list-gets-no-personal-mark.
```

```question
id: q.legal-activity-msg-writer
blocks: [legal-activity.conflict.msg-is-read-but-nothing-writes-it, legal-activity.f.msg]
ask: `msg.subject` and `msg.body` are declared on the object and read by the screen, and no saved automation writes either. The words of a reply or a note go into `what` instead. Should the field be filled or dropped?
options: [drop it: the words live in `what` and one home for the message is enough (recommended); fill it: a reply or a note writes its subject and body here and `what` goes back to being the composed sentence only, which is what the field was declared for; keep it unwritten for messages that arrive from a channel with a real subject line, and say on the record that nothing in the app fills it yet]
recommended: drop it: the words live in `what` and one home for the message is enough
default_if_no_answer: drop it: the words live in `what` and one home for the message is enough
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen; this book asserts no target
```

```question
id: q.legal-activity-stored-names-reused
blocks: [legal-activity.conflict.stored-names-reused-with-new-shapes, legal-activity.f.who, legal-activity.f.via, legal-activity.f.rule, legal-activity.f.contract-id]
ask: Four stored names carry over from the superseded thread object with a different shape behind each: `who` was a member id and is now an embedded person, `via` was a closed list of seven channels and is now a free string, `rule` was a key to a routing rule and is now a built sentence, and the contract key was renamed. Both objects are in the store at once. Should the new names be told apart from the old ones?
options: [leave them: the old object is superseded and nobody will join the two, and renaming a field after rows exist costs more than the confusion (recommended); rename on the new object, so no stored name means two things while both objects exist; keep the names and put the closed list back on `via`, which is the one of the four where the loss is a check rather than a shape]
recommended: leave them: the old object is superseded and nobody will join the two, and renaming a field after rows exist costs more than the confusion
default_if_no_answer: leave them: the old object is superseded and nobody will join the two, and renaming a field after rows exist costs more than the confusion
door: one-way
who: the PM, Apoorva Ankit, with whoever owns the stored objects
status: answered
answer: the developers hold this — pm:answers.md "the developers' call, as a naming and migration question rather than a product one". None of the three options was taken and this book asserts no rename. What was put to the PM before they delegated, carried here because a rename costs more the longer rows accumulate: pm:answers.md "four names carry over from the superseded thread object with a different shape behind each", and each of the four in their own words — pm:answers.md "`who` was a member id and now holds an embedded person, `via` was a closed list of seven channels and is now a free string with no check, `rule` was a key to a routing rule and is now a built sentence, and the contract key changed as well". What the book owes either way is the record of today, pm:answers.md "the book records what each field holds today, which it does on legal-activity"
```

```question
id: q.legal-activity-messages-column-by-role
blocks: [legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags]
ask: The requester view shows a status move and a reply, and nothing reads the mentions a line carries. What is the messages column a Non-Legal reader gets — which lines and which document comments — and does a junior and a senior get the same one?
options: [the items they are tagged in on the request plus the document comments they are tagged in, a junior only their own and a senior everything they are tagged in, with replies open on what they can see (recommended); the requester-visible rows only, as the view shows today, with tags as notices and not a layer; everything on the requests their role shows them, tagged or not]
recommended: the items they are tagged in on the request plus the document comments they are tagged in, a junior only their own and a senior everything they are tagged in, with replies open on what they can see
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, in the PM's own words — pm:answers.md "the requester view's messages column shows a non-legal reader the items where they are tagged on the request plus the doc comments where they are tagged; a junior non-legal only their own; a senior non-legal everything they are tagged in; and everyone may reply to what they can see". Decided by dec.2026-11-01.teams-and-roles-decide-visibility; carried by legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags
```

```question
id: q.legal-activity-a-tag-grants-sight-and-reply
blocks: [legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags, legal-activity.r.a-tagged-reply-moves-nothing]
ask: The 2026-11-01 model says a tagged Non-Legal person sees the items they are tagged in and may reply to what they see. Can a tagged person reply through the requester view's conditional "Legal needs something from you" board in both conditions — tagged in a doc comment, and tagged in an activity message — and what does a tagged person's reply do to the request?
options: [a tag grants sight of the tagged item and the ability to reply to it, in both places, per item; the reply is just a reply — it lands on the thread and moves nothing, and only the requester answering through the waiting board flips the wait back to legal (recommended); the tagged person replies only to doc comments, and a tagged activity message is read-only; a tagged person's reply counts as the requester's answer, flipping the wait back to legal]
recommended: a tag grants sight of the tagged item and the ability to reply to it, in both places, per item; the reply is just a reply — it lands on the thread and moves nothing, and only the requester answering through the waiting board flips the wait back to legal
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: sight and reply, in her own words — pm:answers.md "the tagged person would be able to see their messages and comments and will be able to reply to that thus". What a reply does to the request is a reading of that row, not her words, and the row marks it as one: the reply lands on the thread and moves nothing; only the requester answering through the waiting board flips the wait back to legal. Decided by dec.2026-11-01.teams-and-roles-decide-visibility; carried by legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags and legal-activity.r.a-tagged-reply-moves-nothing
```

```question
id: q.legal-activity-mention-outside-the-deal-team
blocks: [legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them]
ask: A reply's composer offers people to tag, and the 2026-10-29 answer made the deal team changeable by legal and the assignee only. May a reply tag somebody outside the deal team, and does the answer differ by team?
options: [a reply may mention anyone on the deal team; a Non-Legal writer tagging outside it is refused; a Legal writer tagging outside it gets an alert offering to add that person to the deal team, may add, and the tag lands once they are on it (recommended); anybody may tag anybody, with the tag as a notice only; nobody may tag outside the deal team, legal included]
recommended: a reply may mention anyone on the deal team; a Non-Legal writer tagging outside it is refused; a Legal writer tagging outside it gets an alert offering to add that person to the deal team, may add, and the tag lands once they are on it
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, in the PM's own words — pm:answers.md "during their replies they can mention anyone from the deal team, and the receiver sees the message according to their role. A non-legal writer cannot tag someone outside the deal team. Someone from legal who tags someone outside the deal team gets an alert to add them to the deal team, then they can add — the tag lands once the person is on it". Decided by dec.2026-11-01.teams-and-roles-decide-visibility; carried by legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them, and consistent with pm:answers.md "legal, and the person the request is assigned to, and nobody else"
```
