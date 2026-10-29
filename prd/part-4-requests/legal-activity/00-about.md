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
| legal-activity.l.request | legal-request | `requestId` | one | nothing | id only | n/a: no automation deletes a request; deleting one sets its `removed` flag and keeps the row, so its lines stay. See legal-request.conflict.soft-delete | n/a: a request has no archived state | n/a: requests are never merged | n/a: no automation in the export updates or copies a line | be:entities/ENTITY_TYPE/legal_activity_1.json:63 "ENTITY_ID:legal_request" · be:entities/ENTITY_TYPE/legal_activity_1.json:65 "foreignKeyConstraintEnforced" |
| legal-activity.l.who | unknown | `who.userId` | one | nothing | id only | unknown q.legal-activity-person-ids | unknown q.legal-activity-person-ids | unknown q.legal-activity-person-ids | n/a: no automation in the export updates or copies a line | be:entities/ENTITY_TYPE/legal_activity_1.json:72 "userId" |
| legal-activity.l.document | unknown | `ref.docId` | one | nothing | id only | unknown q.legal-activity-doc-ref | unknown q.legal-activity-doc-ref | unknown q.legal-activity-doc-ref | n/a: no automation in the export updates or copies a line | be:entities/ENTITY_TYPE/legal_activity_1.json:171 "docId" |
| legal-activity.l.contract | n/a: a contract, stored in `OBJ_lb_contract`, whose thing page belongs to part-7-contracts and is not written | `contractId` | one | nothing | id only | n/a: no action in the inventory deletes a contract | n/a: contracts have no archive in the store | n/a: contracts are never merged | n/a: no automation in the export updates or copies a line | be:entities/ENTITY_TYPE/legal_activity_1.json:255 "ENTITY_ID:OBJ_lb_contract" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

<!-- made by build.py: end -->

## 8. Conditions
None: the tests that rules share are written with the action pages part 2 adds.

## 9. Always-true rules
None: the rules about a line are about the action that writes it, and live on those pages, which part 2 adds.

## 10. Actions
Three of the automations that write a line change nothing else but the request, so part 2 of chg.2026-10-29.intake-moves-to-legal-objects puts their pages here: `Legal Intake | Update Field`, `Legal Intake | Add Note` and `Legal Intake | Change Deal Team`.

| verb | action | source |
|---|---|---|
| create | n/a: not written yet. A line is written by whichever automation made the change it records; its page comes in part 2 | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| update | n/a: no automation in the export updates a line; every one only creates it | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| delete | n/a: no automation in the export deletes a line | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| archive | n/a: a line has no archived state | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| restore | n/a: nothing takes a line away, so nothing puts one back | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| move | n/a: a line is written with its request and never moved to another | be:entities/ENTITY_TYPE/legal_activity_1.json:55 "requestId" |
| copy | n/a: no automation writes a line from another line | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| merge | n/a: lines are never merged | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" |
| change a field | n/a: not written yet. `Legal Intake \| Update Field`; its page goes here in part 2 | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_1.json:131 "Legal Intake \| Update Field" |
| add a note or a reply | n/a: not written yet. `Legal Intake \| Add Note`; its page goes here in part 2 | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:124 "Legal Intake \| Add Note" |
| change the deal team | n/a: not written yet. `Legal Intake \| Change Deal Team`; its page goes here in part 2 | be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_0.json:101 "Legal Intake \| Change Deal Team" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-activity.history.itself | n/a: the writers' pages come in part 2; today they are every `Legal Intake \| …` and `Legal Document \| …` automation that changes a request, a document or a comment | the line itself: this thing is the request's history | legal-activity.f.who · legal-activity.f.what · legal-activity.f.to · legal-activity.f.msg · legal-activity.f.rule · legal-activity.f.mentions · dec.2026-10-29.kept-for-ever-and-only-free-text-masked | yes, for ever: the line keeps the person map, the sentence and the words it was written with. Under dec.2026-10-29.kept-for-ever-and-only-free-text-masked a member's name stays and only free text is masked once the request is done | for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked | be:entities/ENTITY_TYPE/legal_activity_1.json:18 "One line of a request's history" · pm:answers.md:26 "kept for ever and nothing sweeps them away" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-activity.keep.for-ever | A line lives as long as its request, which under dec.2026-10-29.kept-for-ever-and-only-free-text-masked is for ever: no date falls and no timer sweeps a line away. Once the request is done the free text on its lines is to be masked: the words of a note or a reply in `what`, and the body of a message. No code masks anything yet. A member's name in `who` is not free text, so the decision keeps it, and q.obj-lb-request-member-name-erasure asks how a person could ever be taken out. | duty.intake-keep-request | pm:answers.md:26 "kept for ever and nothing sweeps them away" · pm:answers.md:26 "the words a requester typed and the bodies of messages" |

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
