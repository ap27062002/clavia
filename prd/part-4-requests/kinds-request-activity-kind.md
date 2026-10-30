---
id: kind.obj-lb-request-activity-kind
kind: kinds
title: Request activity kinds
of: OBJ_lb_request_activity.kind
closed: yes
status: removed
---

# Request activity kinds

## 1. What the list is
**Superseded: not what Intake does now.** The thread the app reads and writes is `legal_activity`, whose eleven line kinds are kind.legal-activity-ev. The retired thread object and its nine kinds remain in the repo for anyone searching it, unused by the app, and each row below is marked removed rather than deleted, under chg.2026-10-29.intake-moves-to-legal-objects.

The closed list of nine values the `kind` field of an activity row may hold. It says what one
entry in a request's timeline is, and the request page reads it to decide how to draw the
entry. The list is declared on the stored object and nothing widens it
(`be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:88 "kind"`).

Only three of the nine could be posted by a person: reply, comment and note. The other six were
written by the automation that caused them, and asking for one of them from the composer was
refused — see obj-lb-request-activity.c.postable-kind.

**Two of those three are what a person posts today, and the refusal is gone.** The composer that
reads this list is no longer the one the app runs: `Legal Intake | Add Note` writes `legal_activity`
and knows a reply and a note only (`fe:data/intakeActions.ts:390 "Those are the only two kinds the automation knows"`),
so **Comment cannot be posted at all**, and a kind outside the two is not refused but written as a
note (`be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_1.json:517 "ev: reply ? 'reply' : 'note'"`).
The whole of this list is therefore the record of a superseded layer, kept here under
chg.2026-10-29.intake-moves-to-legal-objects. It is still declared on the stored object, the object
still exists, and nothing the app calls reads either of them.

Three of the nine are declared and written by nothing saved: version, email and clavia. The PM
settled that all three stay, each to be written when the part that owns it is built — documents for
`version`, channels for `email`, and Clavia's own steps for `clavia` (`pm:answers.md:56 "all three stay, and each is written when the part that owns it is written"`).
**That ruling stands, and on 2026-10-30 it was carried to the live list, which is what "moved rather
than lapsed" had to mean and did not yet.** Those three rows read `planned` here until 2026-10-29;
every row below now reads `removed`, because this is not the list the app reads. Until the 30th the
ruling was quoted on this page alone, and a reader who found the PM's answer would have found it only
on a page marked as not what Intake does. It is now quoted by the three rows that replace these on
kind.legal-activity-ev — `kind.legal-activity-ev.version`, `.email` and `.clavia` — each under a new
id, because these ids carry the retired record's name. All three have a writer on the new record, so
the ruling is met there and not merely restated. Nothing in it is withdrawn by this page being
retired: this page is where it was made, and that is why the rows below are kept rather than dropped.

Three further facts about rows this list names, which belong here because the kind is what decides
them, and which the Contracts and Intake action pages carry in full:

* `event` rows **were** also written by the three Contracts review automations, with a contract on
  them instead of a request. None of those three has a page in this run, so no action id was ever
  named for them here — and none of them writes this list any more. All three moved to
  `legal_activity` under LB-73, where the field that says what a row is is `ev` and not `kind`, and
  each of them now writes `ev: clavia` rather than a value of this list
  (`be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_2.json:23 "instead of OBJ_lb_request_activity"`
  and `be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_2.json:1238 "clavia"`). So the only
  writers this list has left are the four superseded `LB | intake.*` automations, which nothing calls
  (`fe:data/automationTypes.ts:33 "The five retired intake automations"`). The list that replaced it
  is kind.legal-activity-ev, an added row of chg.2026-10-29.intake-moves-to-legal-objects that this
  run does not write.
* a `status` row is written marked for the requester, so the person who asked reads every status
  move and the words the lawyer typed with it — and **the second half of that is now settled against
  the code**. The PM ruled yes for the move and no for the note: a status row stays marked for the
  requester and the note the lawyer typed with it is kept off the row that reaches their page
  (`pm:answers.md:40 "yes for the move, no for the note"`, `pm:answers.md:40 "the note the lawyer typed with it is kept off it"`). The rule that writes the row is
  obj-lb-request.lb-intake-change-status.r.writes-the-move, and the field the note lands in today is
  obj-lb-request-activity.f.message-body; both are request-writer's to change. What this list records
  is that the kind stays `status`, the mark stays on, and the message body comes off
  (`be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:1458 "portal"`). That is the
  one kind other than `reply` that crosses to the requester, and
  q.obj-lb-request-activity-status-rows-reach-the-requester is where the PM settled what should
  cross and what should not.
* **a move that stops a request waiting writes two rows, not one.** The PM settled that the thread
  says both things, as two entries: one for the status move and one saying who is no longer being
  waited on (`pm:answers.md:24 "say both, as two entries"`). Both carry kind `status`, because that is the only
  kind the status-move automation ever writes (`be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:1452 "status"`), and
  both are written marked for the requester, because that automation sets the flag on every row it
  logs without reading a kind — so the person who asked sees two entries for one move. The second
  names a **side**, legal or the requester, not a person
  (`pm:answers.md:24 "one saying who is no longer being waited on"`), so it adds no name to the thread and
  nothing to the name-erasure decision. The two take consecutive order numbers, one per write. The
  rule that writes them is obj-lb-request.lb-intake-change-status.r.leaving-waiting-writes-two-entries,
  on the status-move action's own page; this list says only what kind they are and who may read them.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.obj-lb-request-activity-kind.event | `event` | Event | removed | obj-lb-request.lb-intake-create-request | obj-lb-request-activity.l.request, obj-lb-request-activity.l.who | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:94 "event" · be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:1848 "submitted this request" |
| kind.obj-lb-request-activity-kind.comment | `comment` | Comment | removed | obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.request, obj-lb-request-activity.l.who | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:98 "comment" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:384 "ALLOWED_KIND = ['reply', 'comment', 'note']" · fe:data/intakeActions.ts:399 "kind: 'reply' \| 'note'" |
| kind.obj-lb-request-activity-kind.note | `note` | Internal note | removed | obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.request, obj-lb-request-activity.l.who | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:102 "note" · fe:clavia/intake/RequestPage.tsx:1016 "'Posted. This stays inside legal.'" |
| kind.obj-lb-request-activity-kind.reply | `reply` | Reply | removed | obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.request, obj-lb-request-activity.l.who | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:106 "reply" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "portal = (kind == 'reply')" |
| kind.obj-lb-request-activity-kind.version | `version` | Version | removed | n/a: nothing saved writes one yet; it stays in the list and the documents part owes it (pm:answers.md:56 "all three stay, and each is written when the part that owns it is written") | n/a: it would name a document version, through obj-lb-request-activity.l.version-ref, which nothing fills | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:110 "version" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:171 "ENTITY_ID:OBJ_lb_document_version" |
| kind.obj-lb-request-activity-kind.status | `status` | Status | removed | obj-lb-request.lb-intake-change-status | obj-lb-request-activity.l.request, obj-lb-request-activity.l.who | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:114 "status" · be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:1452 "status" · pm:answers.md:24 "say both, as two entries" |
| kind.obj-lb-request-activity-kind.assign | `assign` | Assignment | removed | obj-lb-request.lb-intake-route-request | obj-lb-request-activity.l.request | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:118 "assign" · be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_1.json:1469 "assign" |
| kind.obj-lb-request-activity-kind.email | `email` | Email | removed | n/a: nothing saved writes one yet; it stays in the list and the channels part, part-9, owes it (pm:answers.md:56 "all three stay, and each is written when the part that owns it is written") | n/a: it would name its request only, through obj-lb-request-activity.l.request | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:122 "email" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:131 "via" |
| kind.obj-lb-request-activity-kind.clavia | `clavia` | Clavia | removed | n/a: nothing saved writes one yet; it stays in the list and Clavia's own first pass, carried by actor.clavia, owes it (pm:answers.md:56 "all three stay, and each is written when the part that owns it is written") | n/a: it would name its request only, through obj-lb-request-activity.l.request | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:126 "clavia" · pm:request-2026-10-28.md:22 "does the first pass on each one" |

## 3. Open questions

```question
id: q.obj-lb-request-activity-status-rows-reach-the-requester
blocks: [kind.obj-lb-request-activity-kind.status, obj-lb-request.history.status-moves, obj-lb-request.lb-intake-change-status.r.writes-the-move, obj-lb-request-activity.f.portal, obj-lb-request-activity.c.requester-may-see, obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind]
ask: A status row is written marked for the requester, and it carries the note the lawyer typed with the move in the same field a message uses. So the person who asked reads every status move and every word typed beside it. Was that meant? Since the PM's answer at `pm:answers.md:24 "say both, as two entries"`, a move that stops a request waiting writes two such rows rather than one, both marked for the requester, so whatever is decided here is decided twice over for that move. Each option moves rows on three pages, which is why they are all in the blocks list above: keeping the note off the row changes what obj-lb-request.history.status-moves says it copies and what obj-lb-request.lb-intake-change-status.r.writes-the-move writes; making a status row internal changes obj-lb-request-activity.f.portal's meaning, the condition obj-lb-request-activity.c.requester-may-see, and obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind, which today says the flag comes from the kind and would then have a second writer that ignores the kind.
options: [yes for the move, no for the note: a status row stays marked for the requester and its note is kept off it (recommended); yes for both: the note beside a status move is written for the requester to read, and the screen that takes it says so; no: a status row is internal like a comment, and the requester is told where things stand by the plain-language words on their own view instead; the person moving the status chooses, as the composer does for what they say]
recommended: yes for the move, no for the note: a status row stays marked for the requester and its note is kept off it
default_if_no_answer: yes for the move, no for the note: a status row stays marked for the requester and its note is kept off it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: yes for the move, no for the note: the row stays marked for the requester and the typed note comes off it (pm:answers.md:40 "yes for the move, no for the note")
```

```question
id: q.obj-lb-request-activity-three-unwritten-kinds
blocks: [kind.obj-lb-request-activity-kind.version, kind.obj-lb-request-activity-kind.email, kind.obj-lb-request-activity-kind.clavia]
ask: Three of the nine kinds — version, email and clavia — are declared on the stored object and written by nothing saved. The timeline the walkthrough describes needs all three: the original email, each new document version, and the line for every step Clavia took. Do they stay in the list?
options: [all three stay, and each is written when the part that owns it is written: documents for version, channels for email, the unattended first pass for clavia (recommended); version and email stay, and clavia is dropped, because Clavia's own steps are events like anybody else's; all three are dropped from the list until something writes them, and added back with the part that needs them]
recommended: all three stay, and each is written when the part that owns it is written: documents for version, channels for email, the unattended first pass for clavia
default_if_no_answer: all three stay, and each is written when the part that owns it is written: documents for version, channels for email, the unattended first pass for clavia
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: all three stay, each written when its part is built: documents for version, channels for email, Clavia for its own steps (pm:answers.md:56 "all three stay, and each is written when the part that owns it is written")
```
