---
id: legal-activity
kind: thing
title: Legal activity
part: part-4-requests
features: [feat.intake-work, feat.intake-requester-view]
stored_as: legal_activity
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Legal activity

## 1. What it is
One line of a request's history: who did or said what, and when. Every write the Intake screens make through the `Legal Intake | …` automations adds one or more of these rows, and the request page reads them as its thread. A row is written once and never changed: no automation in the export updates or deletes one.

It replaces the retired activity record, obj-lb-request-activity, which the app no longer reads (chg.2026-10-29.intake-moves-to-legal-objects). A row can also belong to a contract review, through `contractId`.

## 2. Fields
The store declares 14 fields, every one optional.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.f.request-id | request | `requestId` | id | no | no | legal-activity.l.request | the request this line belongs to | be:entities/ENTITY_TYPE/legal_activity_1.json:55 "requestId" |
| legal-activity.f.who | person | `who` | json | no | yes | legal-activity.l.who | who acted, copied in as a map of user id, name, email address and team | be:entities/ENTITY_TYPE/legal_activity_1.json:67 "who" |
| legal-activity.f.ev | event | `ev` | choice | no | no | n/a: not an id | what kind of line it is; the closed list is kind.legal-activity-ev | be:entities/ENTITY_TYPE/legal_activity_1.json:86 "ev" |
| legal-activity.f.what | what | `what` | text | no | yes | n/a: not an id | the line in words. For a note or a reply it is the text a person wrote; for a change it is a sentence with the new value in it, which can be a person's name | be:entities/ENTITY_TYPE/legal_activity_1.json:140 "what" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:517 "what: text, internal: !reply" |
| legal-activity.f.internal | internal | `internal` | bool | no | no | n/a: not an id | true keeps the line inside legal; a note is internal and a reply is not | be:entities/ENTITY_TYPE/legal_activity_1.json:146 "internal" |
| legal-activity.f.via | channel | `via` | text | no | no | n/a: not an id | the channel a message went out or came in on | be:entities/ENTITY_TYPE/legal_activity_1.json:152 "via" |
| legal-activity.f.to | to | `to` | text | no | yes | n/a: a name, not an id | who a reply is addressed to | be:entities/ENTITY_TYPE/legal_activity_1.json:159 "to" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:517 "a.to = str(p" |
| legal-activity.f.ref | reference | `ref` | json | no | no | legal-activity.l.document | the document version a line is about, as a document id and a version number | be:entities/ENTITY_TYPE/legal_activity_1.json:166 "ref" |
| legal-activity.f.msg | message | `msg` | json | no | yes | n/a: keys are subject and body, the words of a message, none an id | a message's subject and body | be:entities/ENTITY_TYPE/legal_activity_1.json:179 "msg" |
| legal-activity.f.rule | rule | `rule` | text | no | yes | n/a: a sentence, not an id | the routing sentence Clavia writes when a request is submitted, which names the person it was given to | be:entities/ENTITY_TYPE/legal_activity_1.json:192 "rule" · be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "routeThen(rt, assigneeName)" |
| legal-activity.f.attachments | attachments | `attachments` | json | no | no | n/a: keys are name, source, sourceType, fileType, mimeType, size and url, which describe a file and name no record | the files a line carries | be:entities/ENTITY_TYPE/legal_activity_1.json:199 "attachments" |
| legal-activity.f.mentions | mentions | `mentions` | json | no | yes | q.legal-activity-mentions-shape | the people a note mentions. The store declares a list of strings; see legal-activity.conflict.mentions-shape | be:entities/ENTITY_TYPE/legal_activity_1.json:231 "mentions" |
| legal-activity.f.at | at | `at` | date | no | no | n/a: not an id | when it happened, kept as epoch milliseconds | be:entities/ENTITY_TYPE/legal_activity_1.json:238 "at" |
| legal-activity.f.contract-id | contract | `contractId` | id | no | no | legal-activity.l.contract | set when the line belongs to a contract review | be:entities/ENTITY_TYPE/legal_activity_1.json:246 "contractId" |

## 3. States
None: a line is written once and never changed, so it has no state of its own.

## 4. Part-way states
None: a line holds nobody part way through anything.

## 5. Part-way things that reach it
None: no link carries a wait into a line.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-activity.l.request | legal-request | `requestId` | one | nothing | id only | cascade legal-request.delete.r.takes-the-thread | n/a: a request has no archived state | n/a: requests are never merged | n/a: no automation in the export updates or copies a line | be:entities/ENTITY_TYPE/legal_activity_1.json:63 "ENTITY_ID:legal_request" · be:entities/ENTITY_TYPE/legal_activity_1.json:65 "foreignKeyConstraintEnforced" |
| legal-activity.l.who | unknown | `who.userId` | one | nothing | id only | unknown q.legal-activity-person-ids | unknown q.legal-activity-person-ids | unknown q.legal-activity-person-ids | n/a: no automation in the export updates or copies a line | be:entities/ENTITY_TYPE/legal_activity_1.json:72 "userId" |
| legal-activity.l.document | unknown | `ref.docId` | one | nothing | id only | unknown q.legal-activity-doc-ref | unknown q.legal-activity-doc-ref | unknown q.legal-activity-doc-ref | n/a: no automation in the export updates or copies a line | be:entities/ENTITY_TYPE/legal_activity_1.json:171 "docId" |
| legal-activity.l.contract | n/a: a contract, stored in `OBJ_lb_contract`, whose thing page belongs to part-7-contracts and is not written | `contractId` | one | nothing | id only | n/a: no action in the inventory deletes a contract | n/a: contracts have no archive in the store | n/a: contracts are never merged | n/a: no automation in the export updates or copies a line | be:entities/ENTITY_TYPE/legal_activity_1.json:255 "ENTITY_ID:OBJ_lb_contract" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Post a note inside legal or a reply to the person who asked](../../answers/legal-activity-legal-intake-add-note.md), [Add a person to a request's deal team, or take them off](../../answers/legal-activity-legal-intake-change-deal-team.md), [Change one field of a request, and say so on its thread](../../answers/legal-activity-legal-intake-update-field.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-request.delete (Delete a request for good) | legal-activity.l.request | cascade | Deleting a request takes its whole thread | legal-request.delete.r.takes-the-thread | [open](../../answers/legal-request-delete.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request to legal) | legal-activity.l.request | keep | the new request gets its first two thread lines | legal-intake-settings.legal-intake-create-request.r.writes-two-lines | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-request.delete (Delete a request for good) | legal-activity.l.request | cascade | every line of the thread is deleted in the same run | legal-request.delete.r.takes-the-thread | [open](../../answers/legal-request-delete.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Comparison kind on Legal document kinds (`kind.legal-document-kind.comparison`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Document kind on Legal document kinds (`kind.legal-document-kind.document`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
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
| the Chat kind on Where a legal request arrived from (`kind.legal-request-source.chat`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Form kind on Where a legal request arrived from (`kind.legal-request-source.form`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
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
| the Addendum kind on Legal template kinds (`kind.legal-template-kind.addendum`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Agreement kind on Legal template kinds (`kind.legal-template-kind.agreement`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Letter kind on Legal template kinds (`kind.legal-template-kind.letter`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| the Order form kind on Legal template kinds (`kind.legal-template-kind.order-form`) | legal-activity.legal-intake-update-field | [open](../../answers/legal-activity-legal-intake-update-field.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no test is shared by two rules about a line.

## 9. Always-true rules

#### legal-activity.r.names-stay-and-free-text-is-masked · A line keeps its names for ever; its free text is masked once the request is done
**The system shall** keep every line for as long as its request, which is for ever, and **when** the request is done mask the free text on it — the words of a note or a reply, and the body of a message — while a member's name in `who`, and inside the routing sentence, stays readable. Today `Legal Intake | Mask at completion`, called at the move into Done, replaces `what` on a note or a reply line, and `msg.body` on any line, whole by the sentence dec.2026-10-29.masked-text-reads-masked-once-done names; every other field and every other line keeps its words. A note or a reply posted after Done is not masked (q.legal-request-mask-after-done-writes).

```rule
id: legal-activity.r.names-stay-and-free-text-is-masked
ears: ubiquitous
uses: [legal-activity.f.who, legal-activity.f.what, legal-activity.f.msg, legal-activity.f.rule]
cases: []
states: []
status: decided
decision: dec.2026-10-29.kept-for-ever-and-only-free-text-masked
questions: []
examples: [legal-activity.x.names-stay]
proofs: []
sources:
  - pm:answers.md:26 "kept for ever and nothing sweeps them away"
  - pm:answers.md:26 "the name of a member stays, because a member is staff"
  - be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json:903 "in ['note', 'reply']"
  - be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json:903 "nm.body = MASK"
```

```example
id: legal-activity.x.names-stay
rules: [legal-activity.r.names-stay-and-free-text-is-masked]
case: time
states: []
given:
  - RQ-1052 has a note from Ana that reads "chasing Northwind for the signatory", and a routing line naming Priya
when: RQ-1052 is done, and a year passes
then:
  - the words of Ana's note are masked
  - Ana's name on the note, and Priya's inside the routing sentence, still read back
  - no line is swept away at any date
proof: none
```

#### legal-activity.r.ordered-by-time-then-row-id · A thread is ordered by the clock, then by the row id
**When** a request's thread is read, **the system shall** order it by the moment each line was written and then by the row's own id, and keep no field recording the order lines were written in, so two lines written in the same millisecond may read the wrong way round.

```rule
id: legal-activity.r.ordered-by-time-then-row-id
ears: event
uses: [legal-activity.f.at]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-29.thread-order-is-time-then-row-id
questions: []
examples: [legal-activity.x.same-millisecond]
proofs: []
sources:
  - pm:answers.md:31 "ordering a thread by time and then by row id is enough"
  - fe:data/intakeRecords.ts:1264 "{ field: 'properties.at', order: 'DESC' }"
  - fe:data/intakeRecords.ts:1265 "{ field: 'id', order: 'DESC' }"
```

```example
id: legal-activity.x.same-millisecond
rules: [legal-activity.r.ordered-by-time-then-row-id]
case: same-time
states: []
given:
  - a note from Ana and a reply from Roger were written in the same millisecond, Ana's first
when: a lawyer opens the thread twice
then:
  - both reads give the same order, because the row id breaks the tie the same way each time
  - that order may put Roger's reply above Ana's note, and nothing says so
proof: none
```

## 10. Actions
Three of the automations that write a line change nothing else but the request, so their pages are here.

| verb | action | source |
|---|---|---|
| create | n/a: a line is written by whichever action made the change it records; legal-activity.legal-intake-add-note is the one whose whole job is a line | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| update | n/a: no automation in the export updates a line; every one only creates it | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| delete | n/a: no automation in the export deletes a line | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| archive | n/a: a line has no archived state | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| restore | n/a: nothing takes a line away, so nothing puts one back | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| move | n/a: a line is written with its request and never moved to another | be:entities/ENTITY_TYPE/legal_activity_1.json:55 "requestId" |
| copy | n/a: no automation writes a line from another line | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| merge | n/a: lines are never merged | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| change a field | legal-activity.legal-intake-update-field | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:221 "Legal Intake \| Update Field" |
| add a note or a reply | legal-activity.legal-intake-add-note | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:124 "Legal Intake \| Add Note" |
| change the deal team | legal-activity.legal-intake-change-deal-team | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:101 "Legal Intake \| Change Deal Team" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-activity.history.itself | legal-intake-settings.legal-intake-create-request, legal-activity.legal-intake-update-field, legal-activity.legal-intake-add-note, legal-activity.legal-intake-change-deal-team | the line itself: this thing is the request's history | legal-activity.f.who · legal-activity.f.what · legal-activity.f.to · legal-activity.f.msg · legal-activity.f.rule · legal-activity.f.mentions · dec.2026-10-29.kept-for-ever-and-only-free-text-masked | yes, for ever: the line keeps the person map, the sentence and the words it was written with. Under dec.2026-10-29.kept-for-ever-and-only-free-text-masked a member's name stays and only free text is masked once the request is done | for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" · pm:answers.md:26 "kept for ever and nothing sweeps them away" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-activity.keep.for-ever | A line lives as long as its request, which under dec.2026-10-29.kept-for-ever-and-only-free-text-masked is for ever: no date falls and no timer sweeps a line away. Once the request is done the free text on its lines is to be masked: the words of a note or a reply in `what`, and the body of a message. `Legal Intake \| Mask at completion` does this at the move into Done (dec.2026-10-29.masked-text-reads-masked-once-done). A member's name in `who` is not free text, so the decision keeps it, and q.obj-lb-request-member-name-erasure asks how a person could ever be taken out. | duty.intake-keep-request | pm:answers.md:26 "kept for ever and nothing sweeps them away" · pm:answers.md:26 "the words a requester typed and the bodies of messages" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-activity.conflict.copied-person | the retired thread record, obj-lb-request-activity, stores `who` as the key of a member row and `via` as a pick list | this record copies the person who acted in as a map of user id, name, email address and team, and keeps `via` as plain text, so the same stored names hold other shapes on the two records | q.legal-request-copied-facts-not-keys | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:75 "ENTITY_ID:OBJ_lb_member" · be:entities/ENTITY_TYPE/legal_activity_1.json:67 "who" · be:entities/ENTITY_TYPE/legal_activity_1.json:152 "via" |
| legal-activity.conflict.mentions-shape | the store declares `mentions` as a list of strings | `Legal Intake \| Add Note` writes a list of maps, each with a user id and a name, which is the shape a comment's `mentions` has | q.legal-activity-mentions-shape | be:entities/ENTITY_TYPE/legal_activity_1.json:231 "mentions" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:517 "mentions: asList(p.mentions).collect { asMap(it) }" |

## 14. Open questions

```question
id: q.legal-activity-person-ids
blocks: [legal-activity.l.who]
ask: Each line copies who acted as a map with a `userId`. The store does not say what that id names, and nothing reads it back as a key. Is it a platform user id, and what happens to a line when that user is removed from the tenant?
options: [a platform user id; when the user is removed the line keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names (recommended); a platform user id, and removing the user clears the id but keeps the name; a member id of the legal team]
recommended: a platform user id; when the user is removed the line keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names
default_if_no_answer: a platform user id; when the user is removed the line keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```

```question
id: q.legal-activity-doc-ref
blocks: [legal-activity.l.document]
ask: A line about a document version carries `ref.docId`. The store does not declare it as a key. Is it the id of a legal-document row, and what should a line show when that document is removed?
options: [a legal-document id; a removed document leaves the line as it was, with its words (recommended); a legal-document id, and the line is hidden when the document is removed; the id of the editable doc artifact, not of the document row]
recommended: a legal-document id; a removed document leaves the line as it was, with its words
default_if_no_answer: a legal-document id; a removed document leaves the line as it was, with its words
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```

```question
id: q.legal-activity-mentions-shape
blocks: [legal-activity.conflict.mentions-shape, legal-activity.f.mentions]
ask: The store declares a line's `mentions` as a list of strings, and `Legal Intake | Add Note` writes a list of maps with a user id and a name. Which shape is right?
options: [maps with a user id and a name, as the code writes and as a comment's mentions are, and the store's declaration is changed to match (recommended); a list of user ids only, and the name is looked up when the line is shown; a list of names only]
recommended: maps with a user id and a name, as the code writes and as a comment's mentions are, and the store's declaration is changed to match
default_if_no_answer: wait
door: one-way
who: the agent team that owns the Legal Intake automations (LB-68), with the PM, Apoorva Ankit
status: open
answer: none
```
