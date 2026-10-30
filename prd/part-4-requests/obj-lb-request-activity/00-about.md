---
id: obj-lb-request-activity
kind: thing
title: Request activity
part: part-4-requests
features: [feat.intake-work, feat.intake-requester-view, feat.intake-triage]
stored_as: OBJ_lb_request_activity
parent: none
held_by: []
runs: no
status: removed
old_ids: [obj-lb-request-activity.r.names-are-kept-then-erased, obj-lb-request-activity.x.names-are-kept-then-erased, obj-lb-request-activity.r.names-stay-and-free-text-is-masked, obj-lb-request-activity.x.names-stay-and-free-text-is-masked]
---

# Request activity

## 1. What it is
**What `status: removed` says here, and what it does not.** The table is still in the repo, at the
version every row below quotes (`be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:6 "version"`,
which reads 1), and every automation that ever wrote it is still on disk too. The one change is that
the Intake screens no longer read it: a request's timeline is read from `legal_activity` now
(`fe:data/intakeRecords.ts:5 "LB-72: requests, their activity and their documents are read from the agent team"`).
The retired writers are kept because nothing has removed them yet
(`fe:data/automationTypes.ts:33 "The five retired intake automations"`).

This page is therefore the historical record of a thread store, not a note that a store vanished. A
reader who finds `OBJ_lb_request_activity_1.json` in the repo has found exactly what this page
describes, and should not read that as the book lagging the code. The thread Intake keeps now is
`legal-activity`, under chg.2026-10-29.intake-moves-to-legal-objects.

Only rule blocks, kind rows and ripple or part-way rows can carry a status at all here; a field,
state, link, condition, history, keep, conflict, example, case or screen-text row has no status
column, so for most of this page it is the front matter and this section that do the retiring.

Where a rule is deliberately not `removed`, it is one whose sentence survived the move and is still
true of the code that runs — the composer's Enter key, what a requester may post. The 200-row read
cap used to be the clearest of those and is not one any more: LB-97 replaced it with a read that
takes the newest 50 and a control that asks for the ones before them, which is what
q.obj-lb-request-activity-read-cap settled, so obj-lb-request-activity.r.read-caps-at-200 keeps its
id and says the new thing. A rule marked `decided` is a target a person settled; it outlives the
store it was written against and is owed a new id under the `legal_*` thing that now holds its
subject.

One entry in the timeline of one request: what was asked, what Clavia did, a reply to or from
the person who asked, a comment or an internal note between lawyers, a status move, an
assignment, or a document version. A request's whole history is these rows, and nothing else
keeps it. Each row is written once and never changed, so the timeline only grows: the thing
carries no state of its own. What a screen shows is not the whole of it at once, though — a read
takes the newest page of 50 and offers a control for the ones before it; see
obj-lb-request-activity.r.read-caps-at-200.

The same table also holds the timeline of a contract, through its `contract` field. The Intake
screens never read that field; the rows with it belong to the Contracts part, which this run
does not write.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-request-activity.f.activity-key | activity key | `activity_key` | text | yes | no | n/a: the row's own key, not a link | the row's own handle, and the table's primary key. Seven automations wrote rows and built it three different ways; four write it today and build it two ways, the three Contracts review runs having moved to `legal_activity` and stopped composing a key at all. See obj-lb-request-activity.r.key-is-built-three-ways for which, for which of them two runs at once can collide on, and for why none of it can be reached from the product any more | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:48 "activity_key" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:52 "primaryKey" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "activityKey = key + '-a' + seq" |
| obj-lb-request-activity.f.request | request | `request` | id | no | no | obj-lb-request-activity.l.request | the request the row sits on; exactly one of request or contract is set | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:63 "exactly one of request or contract is set" |
| obj-lb-request-activity.f.seq | order | `seq` | number | yes | no | n/a: not an id | where the row sits in the timeline; the writer reads the highest number on the request and adds one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:65 "seq" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "seq = maxSeq + 1L" |
| obj-lb-request-activity.f.who | who | `who` | id | no | no | obj-lb-request-activity.l.who | the member the row is recorded as, resolved from the signed-in user | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:75 "ENTITY_ID:OBJ_lb_member" |
| obj-lb-request-activity.f.who-label | who, in words | `who_label` | text | no | yes | n/a: not an id | the member's own full name, copied into the row, or `Clavia`, or an outside person as they are known; this is a person's name held as text, which is why it is marked personal. It stays stored as it is and is never erased — a member is staff acting in their job, and there is no erasure path and none to be built (pm:answers.md:34 "nothing takes a name out: it stays"). Nothing reaches it but deleting the whole request. See obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:78 "who_label" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "if (!actorName.isEmpty()) whoLabel = actorName" |
| obj-lb-request-activity.f.what | what | `what` | text | yes | no | n/a: not an id | the one line the timeline shows. Every writer picks it from a fixed set of sentences, never from typed words | be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "what = 'replied to the requester'" · be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_1.json:1047 "what = 'routed this request'" |
| obj-lb-request-activity.f.kind | kind | `kind` | choice | yes | no | n/a: not an id | which of the nine kinds the row is; the closed list is kind.obj-lb-request-activity-kind | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:88 "kind" |
| obj-lb-request-activity.f.via | via | `via` | choice | no | no | n/a: not an id | the channel the message came in on: teams, slack, outlook, gmail, jira, servicenow or salesforce. The composer's automation does write it, from whatever the caller passes, and refuses a value outside the seven; what no screen does is pass one, so no row written from inside the app carries a channel | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:131 "via" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:912 "n_ql5ty.outputs.result.via" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:384 "ALLOWED_VIA = ['teams', 'slack'" |
| obj-lb-request-activity.f.version-ref | about version | `version_ref` | id | no | no | obj-lb-request-activity.l.version-ref | the document version the row is about | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:171 "ENTITY_ID:OBJ_lb_document_version" |
| obj-lb-request-activity.f.at | when | `at` | date | yes | no | n/a: not an id | the moment the row was written, in epoch milliseconds, taken from the server's own clock | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:174 "at" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "def now = System.currentTimeMillis()" |
| obj-lb-request-activity.f.to-name | to | `to_name` | text | no | yes | n/a: not an id | the first name a reply is addressed to, as the caller passed it. It is a name in a field rather than a typed message, and nothing masks or erases either kind: it reads back for as long as the row does (pm:answers.md:36 "nothing is masked at all: masking is the wrong tool") | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:181 "to_name" |
| obj-lb-request-activity.f.message-subject | message subject | `message_subject` | text | no | yes | n/a: not an id | the subject line of the message, in the words whoever wrote it used. It is kept whole and for ever like the body beside it: masking was dropped before it ever reached a subject (pm:answers.md:36 "nothing is masked at all: masking is the wrong tool") | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:186 "message_subject" |
| obj-lb-request-activity.f.message-body | message | `message_body` | text | no | yes | n/a: not an id | the message itself, free text exactly as it was typed, on both sides of the legal and requester line. It is kept whole and for ever: nothing masks it at completion or at any other time (pm:answers.md:36 "nothing is masked at all: masking is the wrong tool"), so the words stay readable for as long as the row does (see obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever) | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:190 "message_body" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:908 "message_body" |
| obj-lb-request-activity.f.rule-text | rule | `rule_text` | text | no | yes | n/a: not an id | the routing rule sentence that decided the assignment the row records. It is built by joining words, and when the rule names an owner the sentence ends with that person's own full name, read off their member row — which is why it is marked personal. The name stays composed into the sentence and neither is ever erased. Of all the places a name sits this is the hardest to reach, because it is words and not a field: an erase that blanked a column would walk straight past it. See obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:195 "rule_text" · be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_1.json:1047 "ruleText = ruleText + ', assigned to ' + nameOf(assignee)" · be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_1.json:1471 "rule_text" |
| obj-lb-request-activity.f.links | linked requests | `links` | json | no | no | obj-lb-request-activity.l.links | other requests this row names, kept as a list of strings and never joined into one. Which handle those strings carry is the developers' call: nothing reads or writes the field today and the product asks nothing of it yet (`pm:answers.md:55 "nothing reads or writes the field today"`) | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:200 "links" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:202 "Linked requests" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:384 "if (!s.isEmpty()) links << s.toString()" |
| obj-lb-request-activity.f.portal | requester link sent | `portal` | bool | no | no | n/a: not an id | true when the requester view shows the row, and the whole of the line between what legal says to itself and what the requester reads. The composer sets it from the kind; the status-move automation does not read a kind at all and writes it true on every row it logs, so a status move crosses to the requester too — and under the PM's answer a move that stops a request waiting logs **two** such rows, not one, so the requester sees both — see q.obj-lb-request-activity-status-rows-reach-the-requester | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:207 "portal" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "portal = (kind == 'reply')" · be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:1458 "portal" · pm:answers.md:24 "say both, as two entries" |
| obj-lb-request-activity.f.first-pass | first pass ready | `first_pass` | bool | no | no | n/a: not an id | true on the row that records a contract review's first pass; only the Contracts part wrote it. **Nothing writes it any more.** `LB \| review.complete` still logs a first-pass row, but it logs it to `legal_activity` and dropped this marker when it moved, so the field is declared on the stored object and written by nothing saved | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:211 "first_pass" · be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_2.json:28 "logs a first-pass activity row" · be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_2.json:23 "first_pass marker dropped" |
| obj-lb-request-activity.f.contract | contract | `contract` | id | no | no | obj-lb-request-activity.l.contract | the contract the row sits on instead of a request. The row shape the Intake screens read ends without it, so no Intake screen can show such a row — which is still true after the re-point, where the row the screens are handed ends at the requester flag | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:221 "ENTITY_ID:OBJ_lb_contract" · fe:data/intakeRecords.ts:328 "portal?: boolean" |

## 3. States
None: an activity row has no state. Every automation that touches the table creates a row or
reads one, and not one of them updates or deletes a row, so nothing a row holds ever changes
(`be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:887 "storage_by_unifyapps_create_record"`).
`portal` and `first_pass` are written once with the row and are written as fields above, not as
states.

## 4. Part-way states
None: an activity row holds nobody part way through anything. It is one finished entry. The
waiting that a request puts a person in is a state of the request, not of its timeline
(`be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:18 "One entry in a request's Activity"`).

## 5. Part-way things that reach it
None: this thing has no part-way state, so nothing reaches one through it.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| obj-lb-request-activity.l.request | obj-lb-request | `request` | one | foreign key | id only | cascade obj-lb-request.delete.r.takes-the-thread | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no inventory action merges one | n/a: an activity row is never copied; nothing writes a second row from an old one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:61 "ENTITY_ID:OBJ_lb_request" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:258 "request_seq" |
| obj-lb-request-activity.l.who | n/a: the member table `OBJ_lb_member`, which is a Settings record with no page this run; see the Not written table on part-0-front/features.md | `who` | one | foreign key | id only | n/a: a member is a Settings record; this run writes no member action, so nothing deletes one | n/a: members have no archive in the store | n/a: members are never merged | n/a: an activity row is never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:75 "ENTITY_ID:OBJ_lb_member" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:793 "n_6779w.outputs.member_key" |
| obj-lb-request-activity.l.version-ref | n/a: the document version table `OBJ_lb_document_version`, the retired version layer, which has no page because the re-point replaced it with `legal_document` and dec.2026-10-30.intake-documents-back-in brought back that record and not this one | `version_ref` | one | foreign key | id only | n/a: the retired version layer has no action page and no action deletes a version | n/a: versions have no archive in the store | n/a: versions are never merged | n/a: an activity row is never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:171 "ENTITY_ID:OBJ_lb_document_version" |
| obj-lb-request-activity.l.contract | n/a: the contract table `OBJ_lb_contract`, which belongs to part-7-contracts and has no page this run | `contract` | one | foreign key | id only | n/a: contracts are part-7 and no action in this run deletes one | n/a: contracts have no archive in the store | n/a: contracts are never merged | n/a: an activity row is never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:221 "ENTITY_ID:OBJ_lb_contract" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:272 "contract_seq" |
| obj-lb-request-activity.l.links | unknown | `links[]` | many | nothing | id only | unknown q.obj-lb-request-activity-links-target | unknown q.obj-lb-request-activity-links-target | unknown q.obj-lb-request-activity-links-target | n/a: an activity row is never copied | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:200 "links" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:202 "Linked requests" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Post a reply, a comment or an internal note on a request](../../answers/obj-lb-request-activity-lb-intake-post-activity.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| obj-lb-request.delete (Delete a request) | obj-lb-request-activity.l.request | cascade | Deleting a request takes its whole thread with it | obj-lb-request.delete.r.takes-the-thread | [open](../../answers/obj-lb-request-delete.md) |
| obj-lb-request.delete (Delete a request) | obj-lb-request-activity.l.request | cascade | every activity entry on the request is deleted in the same run, so none is left pointing at a request that has gone; dec.2026-10-28.delete-is-a-hard-delete settles that the run really removes them, at once | obj-lb-request.delete.r.takes-the-thread | [open](../../answers/obj-lb-request-delete.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Comment kind on Request activity kinds (`kind.obj-lb-request-activity-kind.comment`) | obj-lb-request-activity.lb-intake-post-activity | [open](../../answers/obj-lb-request-activity-lb-intake-post-activity.md) |
| the Internal note kind on Request activity kinds (`kind.obj-lb-request-activity-kind.note`) | obj-lb-request-activity.lb-intake-post-activity | [open](../../answers/obj-lb-request-activity-lb-intake-post-activity.md) |
| the Reply kind on Request activity kinds (`kind.obj-lb-request-activity-kind.reply`) | obj-lb-request-activity.lb-intake-post-activity | [open](../../answers/obj-lb-request-activity-lb-intake-post-activity.md) |
| Clavia (agent) (`actor.clavia`) | obj-lb-request-activity.lb-intake-post-activity | [open](../../answers/obj-lb-request-activity-lb-intake-post-activity.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| obj-lb-request-activity.c.postable-kind | may be posted from a composer | the kind is reply, comment or note. The other six kinds are refused, because the automation that causes them writes them itself | be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:384 "ALLOWED_KIND = ['reply', 'comment', 'note']" |
| obj-lb-request-activity.c.requester-may-see | the requester may see the row | the row's `portal` is true, which on the layer the screens read is the stored `internal` mark being exactly false. It is still the one value that decides, and since LB-85 it is asked twice: once by the requester view's own read, which narrows on it at the server, and once by the filter in the browser behind that clause. A row whose mark is missing fails both, as it did the browser filter alone | be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "portal = (kind == 'reply')" · fe:data/intakeRecords.ts:1143 "portal: row.internal === false" · fe:data/intakeRecords.ts:1420 "property: 'properties.internal', filter: { operator: 'EQUAL' as const, value: false }" |

## 9. Always-true rules

#### obj-lb-request-activity.r.one-owner · A row hangs on a request or on a contract, never both
**The system shall** give every activity row exactly one owner, either a request in `request` or a contract in `contract`, and shall keep one index per owner so a timeline can be read from either side.

```rule
id: obj-lb-request-activity.r.one-owner
ears: ubiquitous
uses: [obj-lb-request-activity.f.request, obj-lb-request-activity.f.contract]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.x.one-owner]
proofs: []
sources:
  - be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:63 "exactly one of request or contract is set"
  - be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:258 "request_seq"
  - be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:272 "contract_seq"
```

#### obj-lb-request-activity.r.written-once · The timeline only grows
**The system shall** write an activity row once and never change or remove it, so a request's history is read back exactly as it was recorded.

```rule
id: obj-lb-request-activity.r.written-once
ears: ubiquitous
uses: [obj-lb-request-activity.f.seq, obj-lb-request-activity.f.at]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.x.written-once]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:887 "storage_by_unifyapps_create_record"
  - be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:362 "versioningEnabled"
  - fe:data/intakeRecords.ts:1415 "intake-request-activity"
```

#### obj-lb-request-activity.r.ordered-by-seq · The order was `seq`, then `at`, then the row id — superseded
**When** a request's timeline is read, **the system shall** order it by `seq`, then by `at`, then by the row's own id, so two rows that share a number and a millisecond still come back in the same order on every read. That is how the read of `OBJ_lb_request_activity` was built, and it is **no longer how any Intake screen reads a timeline**, under chg.2026-10-29.intake-moves-to-legal-objects.

```rule
id: obj-lb-request-activity.r.ordered-by-seq
ears: event
uses: [obj-lb-request-activity.f.seq, obj-lb-request-activity.f.at]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request-activity.x.ordered-by-seq]
proofs: []
sources:
  - be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:65 "seq"
  - be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:258 "request_seq"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "seq = maxSeq + 1L"
```

**The ordering fact itself moved, and it lost a rung.** The timeline is now read from
`legal_activity`, which has no `seq` field, so the first of the three keys is simply not there to sort
on. What is left is two: the clock, then the row's own id
(`fe:data/intakeRecords.ts:1424 "{ field: 'properties.at', order: 'DESC' }"` and
`fe:data/intakeRecords.ts:1425 "{ field: 'id', order: 'DESC' }"`), which the reader names in its own
words as `fe:data/intakeRecords.ts:1374 "A request's activity, oldest first on screen"`. Both keys
read **descending** and the adapted list is then turned round
(`fe:data/intakeRecords.ts:1431 "adaptActivity(r, index)).reverse()"`), so the two keys are the same
two in the same order and the thread still reaches the screen oldest-first; the descent is how the
newest page is taken, not a change of ordering. LB-97 made it so, for the reason the cap rule below
carries.

**What that costs is the promise this rule was written to make.** Under the old read, two rows written
in the same millisecond were separated by their order numbers; now the clock is the first key, so two
rows that share a millisecond fall through to the row id, and the row id is the store's own handle
rather than anything that records which write landed first. The order is still **stable** — the same
on every read, which is what the tiebreak is for — but it is no longer **true to the order of
writing** for two rows inside one millisecond. Nothing on the new layer records that order at all,
because the number that used to was removed with the allocation
(obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one). The screen that draws the
timeline has not caught up with this: its own header comment still says the server ordered the list by
`(seq, at)` (`fe:clavia/intake/RequestPage.tsx:353 "ordered by (seq, at)"`), which is a stale comment
over a read that no longer sorts on `seq` — a defect for the developers, raised as
`f.stale-seq-comment-over-the-thread-read`, and LB-97 left it untouched. What replaces this rule is
the next one, which the PM settled on 2026-10-29.

#### obj-lb-request-activity.r.ordered-by-time-then-row-id · The order is the clock, then the row id, and one millisecond may read the wrong way round
**When** a request's timeline is read, **the system shall** order it by the moment each entry was written and then by the row's own id, and **shall** keep no field recording the order in which entries were written — so the thread reads the same way on every read, and two entries written in the same millisecond may read in the wrong order.

```rule
id: obj-lb-request-activity.r.ordered-by-time-then-row-id
ears: event
uses: [obj-lb-request-activity.f.at]
cases: [same-time]
states: []
status: removed
decision: dec.2026-10-29.thread-order-is-time-then-row-id
questions: []
examples: [obj-lb-request-activity.x.ordered-by-time-then-row-id]
proofs: []
sources:
  - pm:answers.md:31 "ordering a thread by time and then by row id is enough"
  - pm:answers.md:31 "two entries landing in the same millisecond may read in the wrong order"
  - fe:data/intakeRecords.ts:1424 "{ field: 'properties.at', order: 'DESC' }"
  - fe:data/intakeRecords.ts:1425 "{ field: 'id', order: 'DESC' }"
  - fe:data/intakeRecords.ts:1431 "adaptActivity(r, index)).reverse()"
  - fe:data/intakeRecords.ts:1374 "A request's activity, oldest first on screen"
```

**The second half of that sentence is part of the decision, not a caveat on it.** The PM chose this
knowing what it costs and asked that the book say so rather than imply the order is dependable
(`pm:answers.md:31 "the book says so rather than pretending otherwise"`). What survives is
**stability**: the row id is a total tiebreak, so no entry moves between two reads. What does not
survive is **fidelity to the order of writing** inside one millisecond, because the row id is the
store's own handle and records nothing about when the write landed. Since the thread is the whole of a
request's history and nothing else keeps it (obj-lb-request-activity.r.written-once), that
imperfection sits in the record itself and not merely in a view of it.

The door is one-way. Rows are being written now with no order field, so if a sequence were ever added
later, the order of writing for everything already in a thread could not be recovered — the clock is
all that was kept, and inside a millisecond it does not separate two entries.

**The code that shows this inverted when the paging landed, and the rule did not.** The read asks the
store for the newest entries first, on `at` descending with the row id descending behind it, and the
adapted list is reversed before anything draws it. So the two keys and their order are the ones the
PM chose and the thread reads oldest-first on screen as before; what descending buys is which end of
a long thread the page is taken from, which is obj-lb-request-activity.r.read-caps-at-200's subject
and not this rule's.

#### obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever · A thread row is kept whole and for ever: nothing is masked, swept or erased
**The system shall** keep every activity row, and every word in it, for as long as its request, which is for ever: no row is swept away at any date, nothing in one is masked at any point, and no name is ever taken out — so every message, every subject, every addressed first name, every member's full name and every routing sentence reads back exactly as it was written.

```rule
id: obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever
ears: ubiquitous
uses: [obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.rule-text, obj-lb-request-activity.f.message-body, obj-lb-request-activity.f.message-subject, obj-lb-request-activity.f.to-name]
cases: []
states: []
status: decided
decision: dec.2026-10-29.nothing-is-masked-access-is-the-protection
questions: []
examples: [obj-lb-request-activity.x.a-thread-row-is-kept-whole-and-for-ever]
proofs: []
sources:
  - pm:answers.md:26 "kept for ever and nothing sweeps them away"
  - pm:answers.md:34 "nothing takes a name out: it stays"
  - pm:answers.md:36 "nothing is masked at all: masking is the wrong tool"
```

The choice is the PM's, three answers deep. dec.2026-10-29.kept-for-ever-and-only-free-text-masked
settled that a row is kept for ever and nothing sweeps it away, and that half stands. Its other half —
that the free text would be masked once the request was done — **is gone**: the PM dropped masking
altogether (`pm:answers.md:36 "nothing is masked at all: masking is the wrong tool"`), on the ground that masking is the wrong
tool and that who may reach a request is the right one
(`pm:answers.md:36 "Who may reach a request is the protection"`). A member's name was already outside any
masking and is now expressly never taken out at all, with no erasure path and none to be built
(`pm:answers.md:34 "nothing takes a name out: it stays"`). The decision page that supersedes the
masking half is dec.2026-10-29.nothing-is-masked-access-is-the-protection, and this rule names it;
its `changes` names this rule back.

This rule has had three names in a day, and each rename was the rule being made to say what the
answer said rather than what the book hoped. The front matter's `old_ids` carries all four ids, two
rules and their two examples, because other owners' `changes` lists still point at them.

**So the thread is complete and permanent.** Every message body, every subject, every addressed first
name, every member's full name and the owner's name composed inside a routing sentence stays readable
for as long as the row exists, which is always. Nothing in the code does any of this either way:
no code masks, no code sweeps, and no code erases.

**The one thing standing between that record and anybody who can guess a request number has not been
built.** The PM made access the whole of the protection — one protection done properly rather than two
done partly (`pm:answers.md:36 "One protection done properly rather than two done partly"`) — and the code has no
access boundary on either side of a thread. The read half is `f.requester-view-leaks-every-request`:
the requester view resolves nobody, so a request number is the only key it asks for. The write half is
`f.add-note-is-not-gated`: the posting automation never loads the request it is posting on, so it has
nothing to test a person against. Both are open findings, not rules. What the protection must be is
settled — dec.2026-10-29.only-people-on-the-request-may-post chose that only the people on a
request may post to it — and what exists is nothing. That gap is now the entire privacy position of
this thread, and it is carried by
obj-lb-request-activity.lb-intake-post-activity.r.only-people-on-the-request-may-post and by
obj-lb-request-activity.conflict.history-personal.

#### obj-lb-request-activity.r.the-whole-timeline-is-reachable · Every row of a thread can be reached, newest first
**When** a request's thread is read, **the system shall** page through the whole of it, newest page first, so no row is ever out of reach however long the thread runs.

```rule
id: obj-lb-request-activity.r.the-whole-timeline-is-reachable
ears: event
uses: [obj-lb-request-activity.f.seq, obj-lb-request-activity.f.at]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request-activity.x.the-whole-timeline-is-reachable]
proofs: []
sources:
  - pm:answers.md:41 "page through the whole timeline, newest page first"
  - pm:answers.md:41 "so nothing is ever out of reach"
```

The 200-oldest cap the row above records goes with this. Newest page first also turns the order the
other way up: `obj-lb-request-activity.r.read-caps-at-200` reads oldest first, which is what makes
the cap lose the newest entries rather than the oldest.

#### obj-lb-request-activity.r.key-is-built-three-ways · One primary key, three constructions, and only one of them was safe against two runs at once — superseded
**The system shall** give every activity row a primary key built in one of three ways, depending on which automation writes it: the request key, `-a`, the order number and the clock (the composer and the status move); the request key, `-a` and the order number, with no clock (the creation of a request, where the number is fixed at 1, and a routing run, where it is read and added to); or the contract key, `-act-` and the order number (the three Contracts review runs). Only the first can never collide, because only it carries the clock. Two of those three writers have since stopped writing this table and the third shape has gone with them, and none of the four that remain is called — so this is the record of a layer, not of what runs, under chg.2026-10-29.intake-moves-to-legal-objects.

```rule
id: obj-lb-request-activity.r.key-is-built-three-ways
ears: ubiquitous
uses: [obj-lb-request-activity.f.activity-key, obj-lb-request-activity.f.seq]
cases: []
states: []
status: removed
decision: none
questions: [q.obj-lb-request-activity-key-shape]
examples: [obj-lb-request-activity.x.key-is-built-three-ways]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "activityKey = key + '-a' + seq + '-' + now"
  - be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_1.json:1047 "activity_key: (text(value('request_key')) + '-a' + nextSeq).toString()"
  - be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:1687 "activity_key: (rk + '-a1').toString()"
  - be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_1.json:23 "instead of OBJ_lb_request_activity"
```

**Re-checked against the new layer: it is now four writers and two constructions, and the third
construction is gone.** The `-act-` shape was the three Contracts review runs', and all three moved to
`legal_activity`. Their write nodes say which object they write, so this does not rest on a
deployment note: `LB | review.start`
(`be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_1.json:2012 "legal_activity"`),
`LB | review.decide_clause`
(`be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_1.json:1604 "legal_activity"`) and
`LB | review.complete`
(`be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_2.json:1232 "legal_activity"`) each name
`legal_activity` there, and not one of the three names `OBJ_lb_request_activity` on any node.
On that object they compose no key at all and allocate no number; each writes a row whose author and
kind are set directly (`be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_2.json:1238 "clavia"`).
Nothing on disk builds a `-act-` key any longer. The four writers left — the composer, the status
move, the creation of a request and the routing run — are exactly the four superseded
`LB | intake.*` automations, which are all still on disk at the versions cited here and are all no
longer called (`fe:data/automationTypes.ts:33 "The five retired intake automations"`).

**What that does to the exposure this rule was written to carry.** The unsafe construction — a key
with no clock, which two runs at once compute the same — is still unsafe and still in the code, on the
creation and routing runs. But nothing calls either of them, so the collision can no longer be
reached from the product. **It was not fixed; it was stranded.** And the new layer does not inherit it:
there is no composed key to collide, because the store gives each row its own id and the adapter uses
that (`fe:data/intakeRecords.ts:1124 "activity_key: row.id"`). So
q.obj-lb-request-activity-key-shape has lost its subject along with
q.obj-lb-request-activity-seq-collides and q.obj-lb-request-route-same-time — the three that had to be
answered together are now all three about code the app does not run. None of them should be answered
against the new layer; what shape a `legal_activity` key has is legal-activity's to say.

**The shape of the key is the developers' call, and this rule is the record of today.** The PM ruled that the product needs only that two runs can never lose one another's row, and that how a key delivers it is for the developers to choose (`pm:answers.md:46 "the shape of the key is the developers' call"`). What the product did keep is the **order number**, which is a different thing: it is what lets a legal thread prove what was said in what order, and the PM settled it in obj-lb-request-activity.lb-intake-post-activity.r.the-store-issues-the-order-number. So the three constructions below stay written as what the code does now, not as something to be chosen between.

**The routing collision is prevented upstream, and the key is unchanged.** The refusal that stops two routing runs racing is stated once, on legal-intake-settings.legal-intake-create-request, which is the run that enforces it; it is not restated here. What matters on this page is what it did **not** do: it put no clock in the routing key (`pm:answers.md:17 "so the second entry never arises"`). The PM was shown that option and chose the refusal instead. So two of the three constructions still cannot tell two writes apart, nothing prevents two Contracts review runs on one contract, and the shape itself is still undecided — q.obj-lb-request-activity-key-shape is where it gets decided, and this answer did not answer it.

#### obj-lb-request-activity.r.read-caps-at-200 · A timeline read takes the newest 50, and a control asks for the ones before them
**When** a request's timeline is read, **the system shall** take the newest 50 entries, show them oldest-first, and offer the reader a control that asks for 50 more each time it is pressed, shown only while older entries exist — so the newest entry is always on screen and the reader is never left with part of a thread and nothing saying so.

```rule
id: obj-lb-request-activity.r.read-caps-at-200
ears: event
uses: [obj-lb-request-activity.f.at]
cases: []
states: []
status: removed
decision: none
questions: [q.obj-lb-request-activity-read-cap]
examples: [obj-lb-request-activity.x.read-caps-at-200]
proofs: []
sources:
  - fe:data/intakeRecords.ts:1371 "export const ACTIVITY_PAGE_SIZE = 50"
  - fe:data/intakeRecords.ts:1427 "limit: ACTIVITY_PAGE_SIZE * Math.max(1, pages)"
  - fe:data/intakeRecords.ts:1424 "{ field: 'properties.at', order: 'DESC' }"
  - fe:clavia/intake/RequestPage.tsx:1355 "{(moreActivity || morePending) && ("
  - fe:clavia/intake/RequestPage.tsx:1361 "anchorRef.current = captureAnchor(leftRef.current)"
  - fe:clavia/intake/RequestPage.tsx:1365 "Show earlier activity"
```

**The heading and the id name the thing this rule used to say, and the behaviour behind it has been
replaced.** The read that came through the re-point took the **first** 200 rows ascending, which on a
long request is the wrong 200: a thread grows at the newest end, so the entries a cap of that shape
drops are the most recent ones — including a reply the person who asked is waiting on — and nothing
on screen said any were missing. LB-97 turned the read round. Both sort keys now read descending so
the page comes off the newest end, the adapted list is reversed for display, and the page is 50
rather than 200. The id is kept because
chg.2026-10-29.intake-moves-to-legal-objects names this row, and the two numbers in it are the old
cap and the new page size.

**What the control promises, and what it does not.** `hasMore` on the read says whether anything
older exists, and the Show earlier activity button is drawn only when it does, so silence now means
there is nothing being hidden. Each press grows the one read's limit rather than keeping pages in the
screen's own state, which is deliberate: an entry posted between two presses cannot be skipped or
shown twice, as it could with a limit and an offset over a list that is being appended to. Nothing
pages forward: there is no way to ask for less than the newest 50 again once more has been asked for,
short of leaving the page.
Since LB-107 a press keeps the reader on the row they were reading: the thread already drawn stays on
screen while the bigger page loads, and once it lands the scroll moves by however far that row moved,
whichever side of it the new entries arrived on.

**q.obj-lb-request-activity-read-cap has since been answered, and the code already meets it.** The
PM settled on 2026-10-29 that the whole timeline is to be paged through, newest page first, so
nothing is ever out of reach (`pm:answers.md:41 "page through the whole timeline, newest page first"`),
and that the 200-oldest cap goes. LB-97 had already built exactly that, so the answer and the code
agree and nothing is owed here. The live statement of it is on the thread Intake keeps now; this
copy is retired with the rest of the page.

```example
id: obj-lb-request-activity.x.one-owner
rules: [obj-lb-request-activity.r.one-owner]
case: n/a: an always-true rule, not a case
states: []
given:
  - request RQ-1052 exists
when: a lawyer posts a comment on RQ-1052
then:
  - the new row's request is RQ-1052
  - the new row's contract is empty
proof: none
```

```example
id: obj-lb-request-activity.x.written-once
rules: [obj-lb-request-activity.r.written-once]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has one row, a1, that says Ana commented
when: Ana posts a second comment
then:
  - a1 is unchanged, word for word
  - a second row a2 is added after it
proof: none
```

```example
id: obj-lb-request-activity.x.a-thread-row-is-kept-whole-and-for-ever
rules: [obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has a comment row recorded as Ana Flores, whose message reads "chasing Northwind for the signatory"
  - it has an assign row whose rule sentence ends "assigned to Ana Flores", and a reply row addressed to Roger
  - Ana leaves the company a year later and asks to be erased
when: RQ-1052 is marked done, and then a year passes
then:
  - every word of the comment still reads back, because nothing is masked at any point
  - the name Ana Flores still reads back on the comment row and inside the assign row's sentence, and Roger's first name still reads back on the reply
  - no row is swept away at any date, and Ana's request cannot be met without deleting RQ-1052 itself
  - anybody who can guess the number RQ-1052 can read all of it, because no code asks who is reading
proof: none
```

```example
id: obj-lb-request-activity.x.the-whole-timeline-is-reachable
rules: [obj-lb-request-activity.r.the-whole-timeline-is-reachable]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has 201 rows, the newest being a reply the person who asked is waiting on
when: a lawyer opens the Activity tab and keeps paging
then:
  - the first page holds the newest rows, the reply among them
  - paging on reaches every one of the 201, and the oldest is the last thing reached
  - today the one read returns rows 1 to 200 and the reply is not among them
proof: none
```

```example
id: obj-lb-request-activity.x.key-is-built-three-ways
rules: [obj-lb-request-activity.r.key-is-built-three-ways]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has one activity row, so the highest order number on it is 1
  - contract C-7 opened from RQ-1052 has one activity row of its own
when: Ana posts a comment at the same moment as a status move lands on RQ-1052; two Contracts review runs start on C-7 together; and separately somebody asks for RQ-1052 to be routed again when it is already triaged
then:
  - the comment and the status move each add the clock, so they get two different keys, RQ-1052-a2-1793175681787 and RQ-1052-a2-1793175681788, and both rows are stored sharing order number 2
  - the two review runs both read 1, both work out 2, and both build the key C-7-act-2, so the two rows cannot both be stored under it — nothing prevents that race
  - the second routing run is refused before it writes, so the routing key never collides, which is a refusal upstream and not a key that can tell two writes apart
  - only RQ-1052-a2 and C-7-act-2 are shapes anyone declared; the two clock-bearing keys are not the shape the store's own help text gives
proof: none
```

```example
id: obj-lb-request-activity.x.read-caps-at-200
rules: [obj-lb-request-activity.r.read-caps-at-200]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has 201 activity rows, the newest being a reply the person who asked is waiting on
when: a lawyer opens the Activity tab and then presses Show earlier activity three times
then:
  - the tab opens on rows 152 to 201, oldest-first, so the reply the person who asked is waiting on is on screen at once
  - Show earlier activity is offered, because older entries exist, and each press brings 50 more of them back
  - after the third press all 201 rows are shown and the control is no longer offered, which is how the reader knows there is nothing older
proof: none
```

```example
id: obj-lb-request-activity.x.ordered-by-time-then-row-id
rules: [obj-lb-request-activity.r.ordered-by-time-then-row-id]
case: same-time
states: []
given:
  - RQ-1052's thread has an internal note from Ana and a reply from Roger, both written in the same millisecond
  - Roger's reply answers Ana's note, so Ana's was written first
when: a lawyer opens the Activity tab, closes it and opens it again
then:
  - both reads put the two entries in the same order as each other, because the row id breaks the tie the same way every time
  - that order may be Roger's reply above Ana's note, which is the wrong way round, and nothing on the page says so
  - no field anywhere records that Ana's was written first, so the true order cannot be recovered from the thread
proof: none
```

```example
id: obj-lb-request-activity.x.ordered-by-seq
rules: [obj-lb-request-activity.r.ordered-by-seq]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has two rows that both carry seq 4, written one millisecond apart
when: a lawyer opens the Activity tab
then:
  - both rows are listed under seq 4
  - the earlier `at` is listed first, and the same way on every later read
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | obj-lb-request-activity.lb-intake-post-activity | be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:161 "LB \| intake.post_activity" |
| update | n/a: no automation updates an activity row; the seven that touched the table, and the four that still do, only create and read | be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:887 "storage_by_unifyapps_create_record" |
| delete | n/a: no action of this thing deletes a row; the only thing that takes one away is the cascade from a request delete, obj-lb-request.delete.r.takes-the-thread | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:362 "versioningEnabled" |
| archive | n/a: no archive. The evidence is an absence, so no running line can carry it: the stored object declares the row as one finished entry and none of the automations that touch the table — the seven that did, or the four that still do — does anything but create and read, so no code path to search for was found | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:18 "One entry in a request's Activity" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:887 "storage_by_unifyapps_create_record" |
| restore | n/a: nothing to restore, for the same absence as the archive row above: no code path takes a row away, so there is none to put back. The declared description and the create-only node are the whole of the evidence | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:18 "One entry in a request's Activity" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:887 "storage_by_unifyapps_create_record" |
| move | n/a: a row cannot move to another request; `request` is written with the row and never updated | be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:904 "n_ql5ty.outputs.result.request_key" |
| copy | n/a: never copied. An absence again: every write to the table is a create built from fresh values, and no code path was found that reads one row to write another | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:18 "One entry in a request's Activity" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:887 "storage_by_unifyapps_create_record" |
| merge | n/a: never merged. An absence again: the declared description gives a row one owner and one order number, and no code path was found that folds two rows into one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:18 "One entry in a request's Activity" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:887 "storage_by_unifyapps_create_record" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| obj-lb-request-activity.history.timeline | obj-lb-request-activity.lb-intake-post-activity, obj-lb-request.lb-intake-create-request, obj-lb-request.lb-intake-change-status, obj-lb-request.lb-intake-route-request | the activity row itself: this thing **is** the request's history, of a kind from kind.obj-lb-request-activity-kind | obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.to-name, obj-lb-request-activity.f.message-subject, obj-lb-request-activity.f.message-body, obj-lb-request-activity.f.rule-text | yes: the row keeps the full name it copied, the first name a reply was addressed to, and the owner's full name inside the rule sentence, so all three read back after the member row is gone. dec.2026-10-29.kept-for-ever-and-only-free-text-masked is why they are there, and why they stay: no name is ever erased and nothing in a row is ever masked, so all five fields read back for as long as the row does (obj-lb-request-activity.r.a-thread-row-is-kept-whole-and-for-ever). dec.2026-10-28.history-keeps-a-name-until-erasure, which had every name erased at the end of a period, is superseded, and the masking half of dec.2026-10-29.kept-for-ever-and-only-free-text-masked is dropped | for ever: nothing sweeps a row away, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked | be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:908 "message_body" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:911 "n_pb8ew.outputs.result.who_label" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:311 "piiFields" · pm:answers.md:26 "kept for ever and nothing sweeps them away" · pm:answers.md:34 "nothing takes a name out: it stays" · pm:answers.md:36 "nothing is masked at all: masking is the wrong tool" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| obj-lb-request-activity.keep.with-request | An activity row lives as long as the request it sits on, which under dec.2026-10-29.kept-for-ever-and-only-free-text-masked is for ever: no date falls and nothing sweeps a row away. Nothing in it is masked, at completion or ever — masking was dropped whole (pm:answers.md:36 "nothing is masked at all: masking is the wrong tool") — and no name is taken out of it, with no erasure path and none to be built (pm:answers.md:34 "nothing takes a name out: it stays"). So the record is complete and permanent: every message body, every subject, every addressed first name, every member's full name and every routing sentence reads back for as long as the row exists. That is not a gap in itself, because the PM chose it knowingly; the gap is what was chosen instead. The protection is meant to be who may reach a request (pm:answers.md:36 "Who may reach a request is the protection"), settled by dec.2026-10-29.only-people-on-the-request-may-post under q.obj-lb-request-activity-who-may-post — and it does not exist in the code. The requester view resolves nobody, so a request number is the only key it asks for (f.requester-view-leaks-every-request), and the posting automation never loads the request it writes on, so it can test nobody (f.add-note-is-not-gated). The only erasure the book has is obj-lb-request.delete, which reaches a name by destroying the whole request. | duty.intake-keep-request | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:311 "piiFields" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:282 "encryptedFields" · pm:answers.md:26 "kept for ever and nothing sweeps them away" · pm:answers.md:36 "nothing is masked at all: masking is the wrong tool" · pm:answers.md:36 "Who may reach a request is the protection" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| obj-lb-request-activity.conflict.history-personal | the code keeps every personal value a thread row holds, in full and for ever: the message, its subject, the first name a reply is addressed to, the full name of whoever acted and the owner's own full name inside the routing sentence. Nothing masks any of it, nothing erases any of it, and — the part that matters now — nothing asks who is reading or writing it: the requester view resolves nobody and the posting automation never loads the request it writes on | the PM settled that keeping all of it is right, and that the protection is who may reach a request, one done properly rather than two done partly, with dec.2026-10-29.only-people-on-the-request-may-post choosing that only the people on a request may post to it. So the decision names a boundary the code does not have on either side. That is the whole of what is left of this row: not whether the data may be kept, which is settled, but that the one thing meant to guard it is unbuilt | q.obj-lb-request-activity-who-may-post | pm:answers.md:36 "Who may reach a request is the protection" · fe:data/intakeRecords.ts:1418 "property: 'properties.requestId'" · fe:clavia/intake/RequesterPortal.tsx:149 "filter((a) => a.portal === true)" · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:590 "legal_activity" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:311 "piiFields" |
| obj-lb-request-activity.conflict.what-names-people | in every saved automation the description line is picked from a fixed set of sentences, so obj-lb-request-activity.f.what carries no personal value and is marked not personal | the walkthrough's thread has Clavia entries that name a person, such as writing to Tom, which would put a person's name in that same field. The PM ruled this the developers' call and put one thing on the record with it: because nothing is masked and nothing is erased, a name written into the description line sits in free text that no operation can find, while obj-lb-request-activity.f.to-name and obj-lb-request-activity.f.who-label are at least marked personal and locatable. So the choice is not neutral — it decides whether a name is findable at all | q.obj-lb-request-activity-what-names-people | pm:answers.md:68 "sits in free text that no operation can find" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "what = 'replied to the requester'" · pm:request-2026-10-28.md:97 "wrote to Tom," |
| obj-lb-request-activity.conflict.key-shape | the stored object declares the primary key's shape as the request key followed by `-a` and a number, and the creation and routing runs keep it | the composer and the status move append the clock to it, and the three Contracts review runs used the contract key with `-act-` instead, so three of the seven writers built a key the declared shape does not describe. Those three have since moved to `legal_activity` and compose no key, which leaves two of the four remaining writers still undescribed by the declared shape — and neither of the four is called any more, so the disagreement stands in the code and is unreachable from the product | q.obj-lb-request-activity-key-shape | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:51 "<request>-aNN." · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "activityKey = key + '-a' + seq + '-' + now" · be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "activityKey = key + '-a' + seq" |

## 14. Open questions

```question
id: q.obj-lb-request-activity-input-while-a-call-runs
blocks: [obj-lb-request-activity.lb-intake-post-activity.k.input-while-busy]
ask: Posting leaves the browser and takes time, and the two composers answer a second send differently. The request page's composer turns its send button off while the post runs but leaves the box typeable and Enter wired to send (`fe:clavia/intake/RequestPage.tsx:1334 "disabled={!note.trim() || posting"`, `fe:clavia/intake/RequestPage.tsx:1328 "if (e.key === 'Enter' && !e.shiftKey)"`), and the handler behind both tests only that there are words, so Enter pressed during a post in flight starts a second one with the same words — the box is cleared on success and not before. The kind buttons stay live through it too, and the mark that decides who may read the row follows the kind. The requester view's Send Answer turns off the same way and does test the flag again in its handler (before LB-127 the handler read `if (!body || isPending) return`), so the same press is dropped there rather than sent. What should a composer do with a second send while the first is still running?
options: [the box and Enter go dead with the button while the post runs, and the handler tests the flag again, so one press is one row wherever it is pressed (recommended); the handler test alone is added to the request page's composer, matching the requester view, and the box stays typeable; the second send is held and posted when the first finishes, so nothing typed is lost; nothing changes: two presses may write two rows, and a duplicate entry is left for whoever reads the thread]
recommended: the box and Enter go dead with the button while the post runs, and the handler tests the flag again, so one press is one row wherever it is pressed
default_if_no_answer: the box and Enter go dead with the button while the post runs, and the handler tests the flag again, so one press is one row wherever it is pressed
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the Intake screens
status: answered
answer: "the box and Enter go dead with the button while the post runs, and the handler tests the flag again, so one press is one row wherever it is pressed. Decided as a two-way door in dec.2026-10-29.one-call-at-a-time-per-control"
```

```question
id: q.obj-lb-request-activity-write-order
blocks: [obj-lb-request-activity.r.ordered-by-time-then-row-id]
ask: The thread used to carry an order number, allocated by each writer and sorted on first. The new object has no such field, so the read now sorts by the clock and then by the row's own id, and nothing records which of two writes landed first. Ticket LB-52, which the old code named as the fix for two posts sharing a number, was answered by deletion rather than by a fix. What orders a thread now, and should a field record the order in which entries were written?
options: [ordering a thread by time and then by the row's own id is enough, no field records write order, and the book says plainly that two entries landing in the same millisecond may read in the wrong order; an order number is restored on legal_activity and every writer allocates it, so the order of writing is always recoverable; the store hands out a counter per request and the thread is ordered by it, so no writer has to allocate anything; ordering by time alone, with two entries in one millisecond left in whatever order the store returns them]
recommended: ordering a thread by time and then by the row's own id is enough, no field records write order, and the book says plainly that two entries landing in the same millisecond may read in the wrong order
default_if_no_answer: ordering a thread by time and then by the row's own id is enough, no field records write order, and the book says plainly that two entries landing in the same millisecond may read in the wrong order
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: time then row id is enough and no field records write order, with the imperfection stated rather than hidden (pm:answers.md:31 "the book says so rather than pretending otherwise"). Carried by dec.2026-10-29.thread-order-is-time-then-row-id
```

```question
id: q.obj-lb-request-activity-links-target
blocks: [obj-lb-request-activity.l.links, obj-lb-request-activity.f.links]
ask: The `links` field is titled "Linked requests" and holds a list of plain strings. Which records do those strings name, and by which handle? Nothing in the app fills the field today, and the inventory gives it no target.
options: [request keys of obj-lb-request, the same handle people say out loud (recommended); stored row ids of obj-lb-request; activity keys of other rows in this same table; anything the caller passes, with no target promised]
recommended: request keys of obj-lb-request, the same handle people say out loud
default_if_no_answer: request keys of obj-lb-request, the same handle people say out loud
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call: nothing reads or writes the field and the product asks nothing of it yet (pm:answers.md:55 "nothing reads or writes the field today")
```

```question
id: q.obj-lb-request-activity-what-names-people
blocks: [obj-lb-request-activity.conflict.what-names-people, obj-lb-request-activity.f.what]
ask: May the `what` line of a timeline row name a person, as the walkthrough's entries do ("wrote to Tom")? Today every writer picks `what` from a fixed set of sentences, so the field is marked not personal and is copied into the history row freely.
options: [no: `what` stays a fixed sentence, and any name goes in to_name or who_label, which are already marked personal (recommended); yes: `what` may name a person, and the field is marked personal, which brings it under the same keeping period as the message; yes, and the name is filled in by the screen at reading time from to_name, so the stored line still carries none]
recommended: no: `what` stays a fixed sentence, and any name goes in to_name or who_label, which are already marked personal
default_if_no_answer: no: `what` stays a fixed sentence, and any name goes in to_name or who_label, which are already marked personal
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call, on the record that an unmarked name in free text is findable by nothing (pm:answers.md:68 "sits in free text that no operation can find")
```

```question
id: q.obj-lb-request-activity-read-cap
blocks: [obj-lb-request-activity.r.read-caps-at-200]
ask: A timeline read returns the 200 oldest rows and no more. On a long request the newest entries — including a reply the person who asked is waiting on — reach no screen, and nothing says they are missing. What should a read promise?
options: [page through the whole timeline, newest page first, so nothing is ever out of reach (recommended); keep one read but take the 200 newest rows instead of the oldest, and say on screen that older entries are not shown; raise the cap to a number no real request reaches and warn in the logs when one gets near it; leave the cap as it is, and say nothing: a request with 200 entries is not a case the product serves]
recommended: page through the whole timeline, newest page first, so nothing is ever out of reach
default_if_no_answer: page through the whole timeline, newest page first, so nothing is ever out of reach
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: page through the whole timeline, newest page first, and the 200-oldest cap goes (pm:answers.md:41 "page through the whole timeline, newest page first")
```

```question
id: q.obj-lb-request-activity-key-shape
blocks: [obj-lb-request-activity.r.key-is-built-three-ways, obj-lb-request-activity.conflict.key-shape, obj-lb-request-activity.f.activity-key]
ask: Seven automations write activity rows and build the primary key three ways. Two of them add the clock and can never collide; the routing run builds the request key and the order number alone, so two runs at once compute the same key and one row cannot be stored. What shape should the key be? Two other questions can each decide this same mechanism and should be answered together with it, not apart from it: q.obj-lb-request-activity-seq-collides, whose recommended answer is a unique index on the request and the order number, which only works if no writer puts the clock in the key; and q.obj-lb-request-route-same-time, one of whose options puts the clock in the key in its own words. Answering any one of the three alone can leave the other two saying something different.
options: [one shape for every writer, the request or contract key with the order number and the clock, so no two runs can ever collide (recommended); one shape with no clock, and a retry on the write when the key is taken, so the key stays the short readable handle the store's help text declares; the store hands out the key, and no automation builds one; leave the three shapes as they are, and let the routing run lose a row when two people route at once]
recommended: one shape for every writer, the request or contract key with the order number and the clock, so no two runs can ever collide
default_if_no_answer: one shape for every writer, the request or contract key with the order number and the clock, so no two runs can ever collide
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the automations
status: answered
answer: the developers' call: the product needs only that two runs can never lose one another's row (pm:answers.md:46 "the shape of the key is the developers' call")
```
