---
id: kind.obj-lb-request-activity-kind
kind: kinds
title: Request activity kinds
of: OBJ_lb_request_activity.kind
closed: yes
status: draft
---

# Request activity kinds

## 1. What the list is
The closed list of nine values the `kind` field of an activity row may hold. It says what one
entry in a request's timeline is, and the request page reads it to decide how to draw the
entry. The list is declared on the stored object and nothing widens it
(`be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:88 "kind"`).

Only three of the nine can be posted by a person: reply, comment and note. The other six are
written by the automation that causes them, and asking for one of them from the composer is
refused — see obj-lb-request-activity.c.postable-kind.

Three of the nine are declared and written by nothing saved: version, email and clavia. The
part that would write each is outside this run, so each row below says so rather than naming an
action it does not have.

Three further facts about rows this list names, which belong here because the kind is what decides
them, and which the Contracts and Intake action pages carry in full:

* `event` rows are also written by the three Contracts review automations, with a contract on
  them instead of a request. None of those three has a page in this run, so no action id is
  named for them here
  (`be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_1.json:1382 "kind"`).
* a `status` row is written marked for the requester, so the person who asked reads every status
  move and the words the lawyer typed with it
  (`be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:1458 "portal"`). That is the
  one kind other than `reply` that crosses to the requester, and
  q.obj-lb-request-activity-status-rows-reach-the-requester asks whether it should.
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
| kind.obj-lb-request-activity-kind.event | `event` | Event | built | obj-lb-request.lb-intake-create-request | obj-lb-request-activity.l.request, obj-lb-request-activity.l.who | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:94 "event" · be:entities/WORKFLOW_DEFINITION/6ae1a4eee88be842a1321ac6_3.json:1848 "submitted this request" |
| kind.obj-lb-request-activity-kind.comment | `comment` | Comment | built | obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.request, obj-lb-request-activity.l.who | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:98 "comment" · fe:clavia/intake/RequestPage.tsx:93 "Only people in legal see this." |
| kind.obj-lb-request-activity-kind.note | `note` | Internal note | built | obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.request, obj-lb-request-activity.l.who | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:102 "note" · fe:clavia/intake/RequestPage.tsx:99 "The requester is never shown a note" |
| kind.obj-lb-request-activity-kind.reply | `reply` | Reply | built | obj-lb-request-activity.lb-intake-post-activity | obj-lb-request-activity.l.request, obj-lb-request-activity.l.who | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:106 "reply" · be:entities/WORKFLOW_DEFINITION/6ae1a2d3ee6a624e0e15fa3d_1.json:787 "portal = (kind == 'reply')" |
| kind.obj-lb-request-activity-kind.version | `version` | Version | planned | n/a: nothing saved writes a version row; the documents part that would is out of this run | n/a: it would name a document version, through obj-lb-request-activity.l.version-ref, which nothing fills | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:110 "version" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:171 "ENTITY_ID:OBJ_lb_document_version" |
| kind.obj-lb-request-activity-kind.status | `status` | Status | built | obj-lb-request.lb-intake-change-status | obj-lb-request-activity.l.request, obj-lb-request-activity.l.who | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:114 "status" · be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:1452 "status" · pm:answers.md:24 "say both, as two entries" |
| kind.obj-lb-request-activity-kind.assign | `assign` | Assignment | built | obj-lb-request.lb-intake-route-request | obj-lb-request-activity.l.request | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:118 "assign" · be:entities/WORKFLOW_DEFINITION/6ae1a3f1dd4a2e2af4583dcf_1.json:1469 "assign" |
| kind.obj-lb-request-activity-kind.email | `email` | Email | planned | n/a: nothing saved writes an email row; the channel connectors that would bring a message in are part-9 and out of this run | n/a: it would name its request only, through obj-lb-request-activity.l.request | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:122 "email" · be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:131 "via" |
| kind.obj-lb-request-activity-kind.clavia | `clavia` | Clavia | planned | n/a: nothing saved writes a clavia row; the unattended first pass that would is a target carried by actor.clavia | n/a: it would name its request only, through obj-lb-request-activity.l.request | no | n/a: a timeline row is not a trigger; nothing listens to one | be:entities/ENTITY_TYPE/OBJ_lb_request_activity_1.json:126 "clavia" · pm:request-2026-10-28.md:22 "does the first pass on each one" |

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
status: open
answer: none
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
status: open
answer: none
```
