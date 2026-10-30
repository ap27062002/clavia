---
id: legal-activity.legal-intake-update-field
kind: action
thing: legal-activity
verb: update
title: Change one field of a request
who_may: [actor.lawyer, actor.legal-admin, actor.clavia]
started_from: [screen.intake-list.status-option, screen.intake-list.row-mark-completed, screen.intake-list.row-reopen, screen.request-page.more-mark-completed, screen.request-page.status-option-cancelled]
started_by: []
touches: [legal-activity.l.request, legal-activity.l.who, legal-request.l.assignee, legal-request.l.main-document]
writes_fields: [legal-request.f.title, legal-request.f.status, legal-request.f.stage, legal-request.f.assignee, legal-request.f.assignee-name, legal-request.f.delegated-to, legal-request.f.urgent, legal-request.f.due, legal-request.f.followers, legal-request.f.waiting-on, legal-request.f.paper, legal-request.f.proposed-in, legal-request.f.governing-law, legal-request.f.counterparty-name, legal-request.f.counterparty, legal-request.f.deal, legal-request.f.deal-name, legal-request.f.type, legal-request.f.main-document-id, legal-request.f.fields, legal-request.f.obligations, legal-request.f.removed, legal-request.f.last-activity-at, legal-activity.f.request, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.field, kind.legal-activity-ev.status, kind.legal-activity-ev.assign, kind.legal-activity-ev.event]
edits_kinds: []
status: draft
old_ids: []
---

# Change one field of a request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-legal-intake-update-field.md](../../answers/legal-activity-legal-intake-update-field.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
One automation, `Legal Intake | Update Field`, changes any one named field of a request and writes
the activity line that says what changed
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:101 "Legal Intake | Update Field"`).
Given a request's id, a field name and a value, it fetches the request, decides what to set and what
to say about it, writes the one, writes the other, fetches the request once more and hands it back.
The file's own deployment state puts it at version 0
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:24 "workflowVersion"`), so that is
the definition quoted throughout.

**Its thing is the activity thread, because the line is the part of it that is always written.** A
run may be told to change a field that leaves the request untouched, and two of the fields it accepts
write no line at all; but every change a person can reach from a screen writes one `legal_activity`
row, and the thread is the record this action adds to rather than edits. What each change does to the
request's own columns is on
[legal-request/00-about.md](../legal-request/00-about.md); what a line looks like is on
[00-about.md](00-about.md).

**It narrowed five actions into one, and most of what it accepts no screen can reach.** The
automation declares twenty fields in its own input description
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:140 "removed (true deletes the request, false undoes it)"`);
the wrapper the screens call declares eleven of them
(`fe:data/intakeActions.ts:212 "export type LegalField ="`); and an Intake control reaches exactly
two, the status and the owner. Of the nine the wrapper offers and no control reaches, two are the
writes behind target rows the book already has — obj-lb-request.follow and obj-lb-request.delete —
and the other seven reach no screen. So the one automation did not widen what a person can do: it
gathered the writes of the retired status, routing and posting automations into one switch and left
most of its doors with nothing on the other side.

Three pages of this book keep their own ids for the work this automation does, because the action a
person performs is not the same thing as the automation behind it: obj-lb-request.assign,
obj-lb-request.follow and obj-lb-request.delete. This page is the field-by-field account and the home
of the status and stage rules; those three say what the control means.

## 2. Rules

#### legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other · One run changes one named field, and a name it does not know is refused
**When** a run is given a field name, **the system shall** change that one field and no other, except where keeping the status and the stage in step or clearing a value the change makes meaningless asks for a second column, and **if** the name is not one of the twenty it knows, **then it shall** refuse, write nothing and say that field cannot be changed here.

```rule
id: legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other
ears: event
uses: [legal-request.f.title, legal-request.f.urgent, legal-request.f.paper, legal-request.f.type, legal-request.f.fields]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-field-it-does-not-know]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:140 "removed (true deletes the request, false undoes it)"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "default: errors << 'field ' + field + ' cannot be changed here'"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "List TYPES = ['NDA','Contract review','Drafting','Advice','Termination','Privacy','Signature']"
  - fe:data/intakeActions.ts:212 "export type LegalField ="
```

**One of the twenty is missing in a way that matters: the ladder.** The run can set the kind of work
and whose paper the request starts from, and the ladder a request walks is worked out from those two
when it is created — but the ladder itself is not a field this run accepts. So changing an NDA into a
contract review later leaves the request walking the drafting ladder, and the rungs it is shown and
the status its stage maps to are the old kind of work's. See
legal-activity.legal-intake-update-field.r.a-type-change-leaves-the-request-on-the-old-ladder.

#### legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line · Most changes write their own line, and two write none
**When** a change is made, **the system shall** write one activity line saying what changed, in the words that change has, and **shall** write no line at all for the main document and for the obligations, so two of the twenty fields can be changed with nothing on the thread to show it.

```rule
id: legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line
ears: event
uses: [legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at, legal-activity.f.who, legal-request.f.main-document-id, legal-request.f.obligations]
cases: []
states: []
status: today
decision: none
questions: [q.legal-activity-update-field-silent-changes]
examples: [legal-activity.legal-intake-update-field.x.a-change-with-no-line]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "def act = { String what, String ev -> acts << [requestId: str(rec.id), who: [userId: userId, name: userName], ev: ev, what: what, at: now] }"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "case 'mainDocumentId': set('mainDocumentId', str(value)); break"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "case 'obligations':"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:359 "legal_activity"
```

The kinds of line this run writes are four of the eleven on
[kinds-legal-activity-ev.md](../kinds-legal-activity-ev.md): a status move, an assignment, a plain
field change, and an event for the deleted flag and its undo. The settings fields are the one case
that may write several lines in a run or none, because it is given a set of names and values and
writes a line for each name whose value really changed.

#### legal-activity.legal-intake-update-field.r.the-status-map-holds-seven-of-the-eight-stored-values · The run knows seven statuses, and the store has eight
**If** a run is asked for a status the run's own label map does not hold, **then the system shall** refuse and say it is an unknown status, and because that map holds seven of the eight values the record declares, the draft status is unreachable through this run — so a request that has been submitted can never be put back to a draft.

```rule
id: legal-activity.legal-intake-update-field.r.the-status-map-holds-seven-of-the-eight-stored-values
ears: unwanted
uses: [legal-request.f.status]
cases: []
states: [legal-request.s.draft]
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.draft-is-refused]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "Map STATUS_LABEL = [new: 'New', drafting: 'Drafting'"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "if (!STATUS_LABEL.containsKey(k)) { errors << 'unknown status ' + k; break }"
  - be:entities/ENTITY_TYPE/legal_request_1.json:196 "draft"
```

Whether that is a loss depends on who is meant to be able to pull a request back out of legal's
hands, which nothing in the book or the code answers today; the word the run says for the finished
status is not fixed either, since it depends on the ladder (see
legal-activity.legal-intake-update-field.r.done-is-refused-while-documents-are-unsigned-unless-forced).

#### legal-activity.legal-intake-update-field.r.any-status-may-follow-any-other · Any status may follow any other, and nothing in the store is final
**When** a status is asked for, **the system shall** check only that the run knows the value and then write it, with no table of allowed moves anywhere in the run, so every status is reachable from every other and nothing in the store makes any value an end.

```rule
id: legal-activity.legal-intake-update-field.r.any-status-may-follow-any-other
ears: event
uses: [legal-request.f.status]
cases: []
states: [legal-request.s.done, legal-request.s.cancelled]
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.done-reopens]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "if (!STATUS_LABEL.containsKey(k)) { errors << 'unknown status ' + k; break }"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "act('moved this to ' + STATUS_LABEL[k], 'status'); break"
```

**This is the single largest thing the re-point took away, and it is worth saying plainly what rests
on it.** The retired automation held a table of which status could follow which, and that table gave
the finished status no onward move at all
(`be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "'waiting': ['progress', 'done'], 'done': []]"`).
Three answered rulings leaned on it: that the finished status is the end, that a request may be
cancelled from the early statuses and never from the finished one, and that the last rung of a ladder
is final. None of the three has anything holding it up now. They are written below as the targets
they are — legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it,
legal-activity.legal-intake-update-field.r.cancelled-comes-from-the-early-statuses-and-never-from-the-finished-one
and legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-and-the-last-rung-is-final —
and the gap is `f.no-allowed-move-table-on-the-new-status` in `prd-work/findings.md`.

#### legal-activity.legal-intake-update-field.r.the-stage-and-the-status-keep-each-other-in-step · The stage follows the status, and the status follows the stage
**When** a status is set, **the system shall** move the stage to the rung of that request's own ladder which the status stands for, where the ladder has such a rung, and **when** a stage is set instead, **shall** set the status the rung maps to and **shall** refuse a rung number outside that ladder by naming the range it accepts.

```rule
id: legal-activity.legal-intake-update-field.r.the-stage-and-the-status-keep-each-other-in-step
ears: event
uses: [legal-request.f.stage, legal-request.f.status, legal-request.f.pipe]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-stage-outside-the-ladder]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:26 "status and stage keep each other consistent"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "if (stageName != null && stages.indexOf(stageName) >= 0) set('stage', stages.indexOf(stageName))"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "String st2 = STAGE_STATUS[stages[i]] ?: 'drafting'; set('status', st2)"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "errors << 'stage must be 0..'"
```

The mapping is not one to one in either direction. Three different rungs — drafting, reviewing and
researching — all map to the same status, and a status with no rung on the request's own ladder leaves
the stage where it was. A rung number is also taken only as a number: a numeric string is read as
minus one and refused, which the wrapper's own comment says costs a five hundred
(`fe:data/intakeActions.ts:245 "value as int : -1"`).

#### legal-activity.legal-intake-update-field.r.done-is-refused-while-documents-are-unsigned-unless-forced · Finishing is refused while fewer documents are signed than are needed, unless the caller forces it
**If** a run is asked to finish a request whose ladder is not the advice one, and fewer of its documents are signed than are needed, **then the system shall** refuse and say to pass force to mark it finished anyway, naming the finished word that request's own ladder uses; **when** the caller does pass force, **it shall** write the status.

```rule
id: legal-activity.legal-intake-update-field.r.done-is-refused-while-documents-are-unsigned-unless-forced
ears: complex
uses: [legal-request.f.status, legal-request.f.signed-count, legal-request.f.pipe]
cases: []
states: [legal-request.s.done]
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.unsigned-documents]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "errors << 'unsigned documents; pass force=true to mark it '"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "only agreements are signed: a question's finish is Answered, a notice's Sent"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:145 "true to mark Signed with unsigned documents"
```

This is the one guard on a status move that survives, and it is a guard on a count rather than on
where the request came from. The word the thread records for the finished status is the ladder's:
answered on an advice ask, sent on a notice, and signed on everything else.

#### legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared · Moving into Waiting parks it on the requester, and leaving it only clears that one side
**When** a status moves to Waiting, **the system shall** set the side waited on to the requester whatever side it held before, and **when** a status moves to anything else, **shall** clear the side only where the side held was the requester — so a request parked on the counterparty or on legal keeps that side after it has left Waiting altogether.

```rule
id: legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared
ears: complex
uses: [legal-request.f.waiting-on, legal-request.f.status]
cases: []
states: [legal-request.s.waiting]
status: today
decision: none
questions: [q.legal-activity-update-field-a-stale-waiting-side]
examples: [legal-activity.legal-intake-update-field.x.a-side-that-outlives-waiting]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "set('waitingOn', 'requester') else if (str(pr.waitingOn) == 'requester') unset('waitingOn')"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "waitingOn must be requester | counterparty | legal"
```

Both halves are surprises. A lawyer who parks a request on the counterparty and then moves it to
Waiting finds it parked on the requester instead, with nothing said about the change beyond the status
line. And a request moved from Waiting on legal to Negotiation keeps the side, so the requester's own
view goes on telling them who is being waited for after nobody is.

#### legal-activity.legal-intake-update-field.r.a-type-change-leaves-the-request-on-the-old-ladder · Changing the kind of work later leaves the request on the ladder it started on
**When** the kind of work is changed, **the system shall** store the new kind and change nothing else, so the request keeps the ladder it was given when it was made, keeps whatever rung it was on, and has its next status move measured against the old ladder's rungs.

```rule
id: legal-activity.legal-intake-update-field.r.a-type-change-leaves-the-request-on-the-old-ladder
ears: event
uses: [legal-request.f.type, legal-request.f.pipe, legal-request.f.stage]
cases: []
states: []
status: today
decision: none
questions: [q.legal-activity-update-field-type-change-and-the-ladder]
examples: [legal-activity.legal-intake-update-field.x.an-advice-ask-becomes-a-review]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "set('type', str(value)); act('set Type to ' + str(value), 'field'); break"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "List stages = PIPE[str(pr.pipe)] ?: PIPE.draft"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String pipe = type == 'Advice' ? 'advice'"
```

The paper the request starts from can be changed here too, and it is the other half of what the ladder
was worked out from, so the same mismatch follows from changing it.

#### legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request · A refused change writes nothing, and the run still answers with the request as it stands
**If** the run gathers any fault at all, **then the system shall** write neither the change nor the activity line, **shall** not touch the last-activity moment, and **shall** still read the request and answer with it beside the faults, so a caller that is refused gets the record back rather than nothing.

```rule
id: legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request
ears: unwanted
uses: [legal-request.f.last-activity-at]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-refusal-answers-with-the-request]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:307 "{{ n_plan.outputs.result.ok }}"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "if (!errors) set('lastActivityAt', now)"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:410 "n_after.outputs.properties"
```

#### legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps · The change and its line are two separate writes, in that order
**When** a change passes, **the system shall** write the request's columns first and the activity lines after, as two writes, so a run that stops between them leaves the request changed with nothing on its thread to say who changed it or when.

```rule
id: legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps
ears: event
uses: [legal-request.f.status, legal-activity.f.request]
cases: [part-done]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.the-line-is-lost]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:336 "n_plan.outputs.result.updateFields"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:360 "n_plan.outputs.result.activities"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:349 "storage_by_unifyapps_bulk_create_records"
```

Which way that fails is worth naming: it fails towards a request whose columns moved and whose history
does not say so, which on a record whose whole history is its thread
(legal-activity.r.written-once) cannot be put right afterwards.

#### legal-activity.legal-intake-update-field.r.asks-nobody-who-they-are-and-refuses-nobody · The run never asks who is calling it and refuses nobody
**The system shall** put the signed-in person's handle and name on the line it writes and shall do nothing further with the question of who is calling: not one node fetches a member row, not one node weighs what the caller is entitled to do, and not one branch turns a caller away — which leaves any field of any request open to whoever can reach the automation and knows an id.

```rule
id: legal-activity.legal-intake-update-field.r.asks-nobody-who-they-are-and-refuses-nobody
ears: ubiquitous
uses: [legal-activity.f.who, legal-request.f.status]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-stranger-moves-a-request]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "String userId = str(binding.hasVariable('userId') ? userId : null)"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "def act = { String what, String ev -> acts << [requestId: str(rec.id), who: [userId: userId, name: userName], ev: ev, what: what, at: now] }"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:192 "legal_request"
```

The screens are the only boundary: the status menu and the owner picker are on internal screens that
a requester never sees. The PM has settled who may post to a request, under
dec.2026-10-29.only-people-on-the-request-may-post, which is the thread's own rule and not this
field write's; what nobody has settled is who may change a request's columns. The gap is
`f.update-field-is-not-gated` in `prd-work/findings.md`.

#### legal-activity.legal-intake-update-field.r.clavia-moves-the-status-when-it-starts-work · Clavia moves the status itself when it begins work
**When** work starts on a request the rules gave to Clavia, **the system shall** have Clavia carry the status forward of its own accord and with no click behind it, so that the top of the page and the thread beneath it never tell a reader two different things about whether anybody has begun. Where the work went to a lawyer, legal-activity.legal-intake-update-field.r.the-owner-moves-the-status-by-hand is the rule that applies.

```rule
id: legal-activity.legal-intake-update-field.r.clavia-moves-the-status-when-it-starts-work
ears: event
uses: [legal-request.f.status, legal-request.f.handling, legal-request.f.delegated-to]
cases: []
states: [legal-request.s.new]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.clavia-moves-it-itself]
proofs: []
sources:
  - pm:answers.md:13 "Clavia moves it itself when it starts work"
```

Nothing does this. The automation can be called with a status, and the three values the handling
column declares are exactly the three the answer speaks of, so the record is ready for it; what is
missing is anything that calls the run when Clavia starts. So a request routed to Clavia end to end
sits at New with a thread that says Clavia has it, which is the contradiction the PM was shown.

#### legal-activity.legal-intake-update-field.r.the-owner-moves-the-status-by-hand · On a request a lawyer handles, the owner moves the status themselves
**While** the work on a request belongs to a lawyer and not to Clavia, **the system shall** hold the status still until whoever has the request moves it themselves from the status control, so that a request of that kind is never stranded at its opening status waiting on something that is never going to come.

```rule
id: legal-activity.legal-intake-update-field.r.the-owner-moves-the-status-by-hand
ears: state
uses: [legal-request.f.status, legal-request.f.handling, legal-request.f.assignee]
cases: []
states: [legal-request.s.new]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.the-owner-moves-it-herself]
proofs: []
sources:
  - pm:answers.md:13 "on a request a lawyer handles, where Clavia never starts, the assignee moves it by hand with the status control"
```

This half is built: the status control on the list and on the request page both call this run with the
status field, and both are open to whoever is on the screen.

#### legal-activity.legal-intake-update-field.r.a-move-whose-starting-status-changed-is-refused · A move decided against a status that has since changed is refused
**When** the moment to write a move arrives, **the system shall** fetch the request once more, compare the status it is about to write over with the status the move was worked out against, and **if** the two differ, **then it shall** turn the move away having written nothing — so that where two people move one request together, the later of them hears about it instead of quietly erasing the earlier.

```rule
id: legal-activity.legal-intake-update-field.r.a-move-whose-starting-status-changed-is-refused
ears: complex
uses: [legal-request.f.status]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.the-second-mover-is-refused]
proofs: []
sources:
  - pm:answers.md:16 "the second run reads the request again just before it writes and refuses when the status has moved under it"
```

**The run reads the request twice and compares neither reading with anything.** It fetches the request
before it decides and fetches it again after it has written, and the second read is only there to
answer the caller with
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:385 "n_start.outputs.id"`). The write
itself is filtered on the request's id alone and on nothing about its current status
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:331 "{{ n_start.outputs.id }}"`), so
of two moves landing together the later simply wins and neither person is told. The machinery for this
exists in the same automation set — the number allocator claims under a compare-and-set on the value it
read (legal-intake-settings.legal-intake-create-request.r.the-number-comes-from-a-stored-counter) — so
the gap is that it was not used here. `f.update-field-has-no-compare-and-set` in
`prd-work/findings.md`.

#### legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-and-the-last-rung-is-final · A stage moves one rung at a time, and the last rung is final
**When** a rung is asked for, **the system shall** allow only the one immediately above or the one immediately below where the request stands, and **shall** turn away anything that would carry it off the top of its ladder, so that a rung is as hard to jump as a status ought to be.

```rule
id: legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-and-the-last-rung-is-final
ears: event
uses: [legal-request.f.stage, legal-request.f.pipe]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.the-last-rung-is-final]
proofs: []
sources:
  - pm:answers.md:20 "a stage may move to the next rung, or back one rung, and the last rung of a ladder is final"
```

The run checks one thing about a rung number and it is not either half of this: that the number is
inside the ladder's range. A request on the last rung may be sent to the first in one call, and a
request on the first to the last.

#### legal-activity.legal-intake-update-field.r.a-move-backwards-warns-the-person-first · Moving a request backwards warns the person first
**When** what is asked for would carry a request to a rung or a status it has already been past, **the system shall** say so to the person who asked and give them the chance to think again, and shall do this before a single column is written.

```rule
id: legal-activity.legal-intake-update-field.r.a-move-backwards-warns-the-person-first
ears: event
uses: [legal-request.f.stage, legal-request.f.status]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-step-back-is-warned]
proofs: []
sources:
  - pm:answers.md:20 "any move backwards, of a stage or of a status, warns the person first that they are moving it back"
```

Nothing warns. The status menu writes the moment an item is chosen
(`fe:clavia/intake/common.tsx:164 "await updateField({ id: r.id, field: 'status', value: toLegalStatus(status) })"`),
and the automation has no notion of a direction to warn about, since it holds no order for its
statuses at all.

#### legal-activity.legal-intake-update-field.r.a-waiting-side-needs-the-waiting-status · A side waited on may only be stored on a request that is Waiting
**If** a side to be waited on is named for a request that is not held up, and the same call does not hold it up either, **then the system shall** turn the call away and write nothing down, so that no request ever carries the name of somebody it is waiting for while nobody has so much as picked it up.

```rule
id: legal-activity.legal-intake-update-field.r.a-waiting-side-needs-the-waiting-status
ears: unwanted
uses: [legal-request.f.waiting-on, legal-request.f.status]
cases: []
states: [legal-request.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-side-on-a-new-request]
proofs: []
sources:
  - pm:answers.md:15 "refuse a side unless the same move puts the status into Waiting, or the status is already Waiting"
```

The run checks the side is one of the three the record declares and checks nothing about the status, so
a request at New can be parked on the counterparty. This is the same guard as
legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared
read from the other end: one says a side may not outlive the status, the other records that it does.

#### legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-lines · Leaving Waiting writes two lines, the move and the side let go
**When** a request stops being held up, **the system shall** put two entries on its thread rather than one: the first naming the status it has gone to, the second naming the side that is no longer being waited for.

```rule
id: legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-lines
ears: event
uses: [legal-request.f.waiting-on, legal-request.f.status, legal-activity.f.what]
cases: []
states: [legal-request.s.waiting-for-legal, legal-request.s.waiting-for-counterparty, legal-request.s.waiting-for-requester]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.two-lines-on-leaving-waiting]
proofs: []
sources:
  - pm:answers.md:24 "say both, as two entries: one for the status move and one saying who is no longer being waited on"
```

One line is written, not two: the status move. Clearing the side is folded into the same change and
says nothing of its own, and on two of the three sides the side is not cleared at all. The run does
write a line about a side when a side is set or cleared by name
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "'is no longer waiting on anyone'"`),
so the words this ruling asks for exist — they are simply not reached from a status move.

#### legal-activity.legal-intake-update-field.r.cancelled-comes-from-the-early-statuses-and-never-from-the-finished-one · Cancelling is allowed from the early statuses and never from the finished one
**When** somebody cancels a request that is New, in progress or Waiting, **the system shall** store the cancelled status, let the waiting side go and put the cancellation on the activity thread, and **if** the request is already finished, **then it shall** refuse.

```rule
id: legal-activity.legal-intake-update-field.r.cancelled-comes-from-the-early-statuses-and-never-from-the-finished-one
ears: complex
uses: [legal-request.f.status, legal-request.f.waiting-on]
cases: []
states: [legal-request.s.cancelled, legal-request.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.cancelling-a-finished-request]
proofs: []
sources:
  - pm:answers.md:14 "add it, and allow it from New, In progress and Waiting but not from Done"
```

**The half that was impossible is now built and the half that was easy is now gone.** When this was
answered the record declared four statuses and cancelled was none of them, so the ruling was a target
twice over. The record holds the value now
(`be:entities/ENTITY_TYPE/legal_request_1.json:224 "cancelled"`), and the run will write it. What it
will not do is refuse it from the finished status, because there is no table of allowed moves left to
refuse with. The waiting side is let go only where it was the requester's.

#### legal-activity.legal-intake-update-field.r.a-move-to-cancelled-or-signed-is-not-offered-an-undo · A move to Cancelled or to the finished status is written with nothing offered to take it back
**When** a request is moved to Cancelled or to its ladder's finished status, **the system shall** write that move and leave it written: the message confirming it carries no control that reverses it, the thread line it wrote is never taken off the thread, and the only route back is somebody choosing another status by hand.

```rule
id: legal-activity.legal-intake-update-field.r.a-move-to-cancelled-or-signed-is-not-offered-an-undo
ears: event
uses: [legal-request.f.status, legal-activity.f.what]
cases: []
states: [legal-request.s.cancelled, legal-request.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.nothing-takes-a-cancellation-back]
proofs: []
sources:
  - pm:answers.md:88 "there is no Undo on a status change to Cancelled or to Signed"
  - pm:answers.md:88 "the only way back is to set the status again by hand"
```

**What the ruling costs, which the PM was told before giving it and accepted.** Choosing Cancelled is
not only a word written on a row. The busy check goes with it: whatever is out for signature on that
request is voided, and every approval still sitting with somebody is withdrawn. Setting the status
back by hand afterwards brings none of that back — no envelope is sent out again, no approval is
asked for a second time, and the people who were told it had all been called off are not told it is
on again. So one wrong item chosen on the status menu destroys real work, and with nothing offered to
take the move back there is no step between the choosing and the loss:
`pm:answers.md:88 "a mis-click on Cancelled destroys real work that nobody can get back"`.

**The spec asks for the opposite, and only one person has ruled.** Section 4.3 of
`prd-work/spec/requests-prd-2026-10-30.md` closes by giving the message an Undo button that puts the
old status back and takes the log entry off, and its own edge case E-43 lists that as behaving
already. This rule goes the other way, on Apoorva Ankit's ruling of 2026-10-30. The senior lead was
never put the Undo, so none of this is on his word, and the page is deliberately silent on how the
two would rank: if somebody argues later for the spec's Undo, that is a live disagreement with
nothing in the book to settle it.

**What the deployed layer does, which is not the delete story over again.** On delete the code
offers an undo the ruling takes away. On a status change it offers none: the one place a status move
is made shows a message that says only where the request has gone, with no action beside it
(`fe:clavia/intake/common.tsx:166 "labelOf(REQUEST_STATUS_LABEL, status).toLowerCase()"`),
and the run itself has nothing to reverse either, because a thread line is written once
(legal-activity.r.written-once). The Undo the spec's E-43 calls working is the prototype's
(`proto:src/modules-work.js:1192 "{ label: 'Undo', run: () => { r.status = was; (r.activity || []).pop()"`),
which also pops the activity entry it had just written. So this ruling asks for no code change in the
deployed layer and names no gap: what it does is stop the Undo being built from the spec later.

#### legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it · The finished status is the end, and nothing moves a request out of it
**The system shall** treat the finished status as a request's last: no move of any kind carries a request out of it, and the row-menu item that offers to put a finished request back into the work is taken off the menu rather than made to work.

```rule
id: legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it
ears: ubiquitous
uses: [legal-request.f.status]
cases: []
states: [legal-request.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.reopen-succeeds-today]
proofs: []
sources:
  - pm:answers.md:12 "no: Done is the end, and Reopen is taken off the row menu"
```

**This ruling has got worse rather than better, and it is the clearest case of what the lost move
table cost.** On the retired automation Reopen was a control that could only ever be refused, so the
menu item was wrong and the behaviour was right. Now the behaviour is wrong too: the run writes
whatever known status it is given, so pressing Reopen on a finished request moves it and writes a
line saying so. The retired page's sibling ruling about clearing a finish time has no successor and
needs none — this record has no finish-time column for a reopening to leave stale, so the dead branch
that ruling was about does not exist here.

#### legal-activity.legal-intake-update-field.r.the-removed-flag-is-not-a-delete · The deleted flag with its undo is not what Delete means
**If** this run is asked to mark a request deleted, **then the system shall** take the request, its thread, its documents and their versions away for good instead, because a flag the list stops showing, with an undo that turns it back off, is not what the word on the control means.

```rule
id: legal-activity.legal-intake-update-field.r.the-removed-flag-is-not-a-delete
ears: unwanted
uses: [legal-request.f.removed]
cases: []
states: []
status: decided
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [legal-activity.legal-intake-update-field.x.the-flag-is-set-and-undone]
proofs: []
sources:
  - pm:answers.md:27 "the decision stands and the code is wrong"
  - pm:answers.md:27 "the soft-delete flag is not what Delete means"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "a soft delete the list stops showing; false is the toast's Undo"
```

**This was settled on 2026-10-29 after the PM was shown the new code, and it was settled the other
way.** The run's own comment calls its deleted case a soft delete the list stops showing, with false
as the toast's undo, and it refuses a second deletion with the words already deleted and a restore of
something undeleted with not deleted
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "act(rm ? 'deleted this request' : 'restored this request', 'event')"`).
The PM's answer is that the decision of 2026-10-28 stands, the undo goes, and closing the distance is
the developers' work rather than a change to
[dec.2026-10-28.delete-is-a-hard-delete](../../decisions/dec.2026-10-28.delete-is-a-hard-delete.md).
So this is one rule and not a disagreement between two sources: the question was asked and answered.
What the thread owes a delete is legal-activity.r.a-request-delete-takes-the-whole-thread, and what the
control means is obj-lb-request.delete. The developer gap is
`f.update-field-delete-is-soft` in `prd-work/findings.md`.

## 3. Examples

```example
id: legal-activity.legal-intake-update-field.x.a-field-it-does-not-know
rules: [legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other]
case: outside
states: []
given:
  - RQ-1052 is a contract review on the other side's paper
when: a caller asks this run to change the ladder the request walks, or the handling, or the triaged mark
then:
  - the run refuses each one by name, saying that field cannot be changed here, and writes nothing
  - the request is read back and answered with unchanged, so the caller can see what it still holds
  - of the twenty names it does know, the kind of work and the paper are both there and the ladder is not
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-change-with-no-line
rules: [legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line]
case: outside
states: []
given:
  - RQ-1052 has three documents and the second is being made the main one
when: the main document is changed, and then the obligations are replaced with a new list
then:
  - both changes are written to the request
  - the thread gains nothing for either, so the Activity tab shows the last thing before them as the last thing that happened
  - a change to the settings fields in the same request writes one line per name whose value really changed, and none for a name set to what it already held
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.draft-is-refused
rules: [legal-activity.legal-intake-update-field.r.the-status-map-holds-seven-of-the-eight-stored-values]
case: outside
states: [legal-request.s.draft]
given:
  - RQ-1052 was submitted from a chat, so it was a draft before it had a number
when: somebody asks this run to put it back to a draft
then:
  - the run refuses, saying it is an unknown status, and writes nothing
  - the record would hold the value, since it declares eight and the draft status is one of them
  - the only way a request is ever a draft is the assistant's own run, before it is submitted
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.done-reopens
rules: [legal-activity.legal-intake-update-field.r.any-status-may-follow-any-other]
case: outside
states: [legal-request.s.done, legal-request.s.cancelled]
given:
  - RQ-1052 was signed three months ago and is finished
when: somebody chooses New on the status menu, and then Cancelled
then:
  - both moves are written, each with a line on the thread saying where it moved to
  - nothing refuses either, because the run holds no table of which status may follow which
  - the retired automation refused both, which is what the three rulings about finality were written against
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-stage-outside-the-ladder
rules: [legal-activity.legal-intake-update-field.r.the-stage-and-the-status-keep-each-other-in-step]
case: outside
states: []
given:
  - RQ-1052 walks the advice ladder, which has three rungs
when: a caller sets the rung to four, and then to the last rung
then:
  - the four is refused by naming the range the ladder accepts, and nothing is written
  - the last rung is written, and the status is set to the finished one the rung maps to
  - moving the status to Negotiation instead would leave the rung alone, because the advice ladder has no negotiating rung
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.unsigned-documents
rules: [legal-activity.legal-intake-update-field.r.done-is-refused-while-documents-are-unsigned-unless-forced]
case: outside
states: [legal-request.s.done]
given:
  - RQ-1052 walks the drafting ladder and needs two signatures, of which one has come in
when: a lawyer chooses the finished status, and then a caller asks again with force
then:
  - the first is refused, and the words name signing because that is the finished word of this ladder
  - the second is written, and the thread says the request moved to Signed
  - the same two calls on an advice ask are both written, because the count is not checked on that ladder
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-side-that-outlives-waiting
rules: [legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared]
case: outside
states: [legal-request.s.waiting, legal-request.s.waiting-for-requester, legal-request.s.waiting-for-counterparty, legal-request.s.waiting-for-legal]
given:
  - RQ-1052 is at Negotiation and a lawyer has parked it on the counterparty by name
when: the lawyer moves it to Waiting, and later moves it to Negotiation again
then:
  - the move to Waiting quietly changes the side from the counterparty to the requester, with only the status line to show anything happened
  - the move back to Negotiation clears the side, because by then the side was the requester
  - had the side been legal rather than the requester, the move out of Waiting would have left it there, and the requester's own view would go on saying who is being waited for
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.an-advice-ask-becomes-a-review
rules: [legal-activity.legal-intake-update-field.r.a-type-change-leaves-the-request-on-the-old-ladder]
case: outside
states: []
given:
  - RQ-1052 came in as a question, so it walks the advice ladder and is on its researching rung
when: a lawyer changes the kind of work to a contract review
then:
  - the kind of work is stored and the thread says so
  - the ladder is still the advice one, so the request's rungs are the three a question has and not the five a review has
  - a later move to the signing status leaves the rung alone, because the advice ladder has no signing rung
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-refusal-answers-with-the-request
rules: [legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request]
case: outside
states: []
given:
  - RQ-1052 is at Negotiation
when: a caller asks for a rung outside the ladder
then:
  - neither the request nor the thread is written, and the last-activity moment is left as it was
  - the run reads the request and answers with every column it holds, beside the fault
  - the list and the request page both show RQ-1052 exactly as before
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.the-line-is-lost
rules: [legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps]
case: part-done
states: []
given:
  - RQ-1052 is at Negotiation and Roger moves it to the signing status
when: the change is written and the step that writes the activity line then fails
then:
  - RQ-1052 is out for signature, and its last-activity moment has moved
  - its thread says nothing about the move, so nothing anywhere records that Roger made it or when
  - no part of this can be put right later, because a thread line is written once and the moment it would have carried is gone
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-stranger-moves-a-request
rules: [legal-activity.legal-intake-update-field.r.asks-nobody-who-they-are-and-refuses-nobody]
case: who-may
states: []
given:
  - actor.link-guesser has a request id and can reach the automation
when: they ask it to mark the request finished, and then to set the deleted flag
then:
  - both are written, and the thread records them against whatever name the platform gives for the caller
  - no node of the run read a member row, resolved a role or refused anybody
  - the only thing that keeps a requester out of this is that the status menu and the owner picker are on screens they never see
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.clavia-moves-it-itself
rules: [legal-activity.legal-intake-update-field.r.clavia-moves-the-status-when-it-starts-work]
case: outside
states: [legal-request.s.new]
given:
  - RQ-1052 was routed to Clavia end to end by the NDAs on our paper rule
when: Clavia starts drafting
then:
  - the status moves on by itself, with nobody clicking anything
  - the header and the thread say the same thing about the request
  - today the status stays at New while the thread says Clavia has taken it on, because nothing calls this run when Clavia starts
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.the-owner-moves-it-herself
rules: [legal-activity.legal-intake-update-field.r.the-owner-moves-the-status-by-hand]
case: outside
states: [legal-request.s.new]
given:
  - RQ-1052 was routed to Grace, with a lawyer handling it, so Clavia never starts on it
when: Grace opens it and chooses the drafting status
then:
  - the status is written and the thread says Grace moved it
  - nothing was waiting for Clavia to move it first
  - this half is built: the status control on the list and on the request page both call this run
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.the-second-mover-is-refused
rules: [legal-activity.legal-intake-update-field.r.a-move-whose-starting-status-changed-is-refused]
case: same-time
states: []
given:
  - RQ-1052 is at Negotiation, and both Roger and Grace have it open
when: Roger moves it to the signing status and Grace, a moment later, moves it to Waiting
then:
  - Grace is refused and told the status moved under her, and her change is not written
  - today both are written: Roger's lands, Grace's overwrites it, and each gets its own line, so the thread reads as two deliberate moves
  - nothing in the run compares the status it decided against with the status it is writing over
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.the-last-rung-is-final
rules: [legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-and-the-last-rung-is-final]
case: outside
states: []
given:
  - RQ-1052 walks the drafting ladder and is on its last rung
when: a caller sets the rung to the first one
then:
  - the run refuses, because the last rung is the end and a move is one rung either way
  - today it is written, and the status is set to the one that rung maps to
  - the only thing the run checks about a rung is that the number is inside the ladder
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-step-back-is-warned
rules: [legal-activity.legal-intake-update-field.r.a-move-backwards-warns-the-person-first]
case: outside
states: []
given:
  - RQ-1052 is out for signature
when: Roger chooses Waiting on the status menu
then:
  - he is warned that he is moving the request back and can stop before anything is written
  - today the write goes the instant he chooses the item, and nothing asks him anything
  - the run could not warn him in any case: it holds no order for its statuses, so it does not know the move is backwards
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-side-on-a-new-request
rules: [legal-activity.legal-intake-update-field.r.a-waiting-side-needs-the-waiting-status]
case: outside
states: [legal-request.s.waiting]
given:
  - RQ-1052 is at New and nobody has started on it
when: a caller sets the side waited on to the counterparty, without touching the status
then:
  - the run refuses and stores nothing, because the request is not Waiting and this change does not make it so
  - today it is written: the side is checked against the three the record declares and the status is not looked at
  - the requester's own view then tells them legal is waiting on the other side of a request nobody has picked up
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.two-lines-on-leaving-waiting
rules: [legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-lines]
case: outside
states: [legal-request.s.waiting-for-legal, legal-request.s.waiting-for-counterparty, legal-request.s.waiting-for-requester]
given:
  - RQ-1052 is Waiting on the requester
when: Roger moves it to Negotiation
then:
  - two lines are written: one saying it moved to Negotiation, and one saying the requester is no longer being waited on
  - today one line is written, the status move, and the side is let go silently inside the same change
  - had it been Waiting on legal or on the counterparty, the side would not even have been let go
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.cancelling-a-finished-request
rules: [legal-activity.legal-intake-update-field.r.cancelled-comes-from-the-early-statuses-and-never-from-the-finished-one]
case: outside
states: [legal-request.s.cancelled, legal-request.s.done]
given:
  - RQ-1052 is signed and finished, and RQ-1053 is Waiting on the counterparty
when: somebody cancels each of them
then:
  - RQ-1053 is cancelled, the side it was waiting on is let go and the thread says so
  - RQ-1052 is refused, because a finished request is not one of the three the cancellation is allowed from
  - today both are written, and RQ-1053 keeps the counterparty as the side it waits on because only the requester is ever let go
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.nothing-takes-a-cancellation-back
rules: [legal-activity.legal-intake-update-field.r.a-move-to-cancelled-or-signed-is-not-offered-an-undo]
case: outside
states: [legal-request.s.cancelled, legal-request.s.done]
given:
  - RQ-1052 is at Negotiation, one of its documents is out for signature and an approval on another is still unanswered
when: Grace means to choose Waiting, chooses Cancelled by one row, and looks for a way out of it
then:
  - the envelope is voided and the unanswered approval is withdrawn, and the message that follows offers her nothing to press
  - choosing Negotiation again puts the status back and leaves the voided envelope voided and the withdrawn approval withdrawn
  - the line saying she cancelled it stays on the thread beside the line saying she moved it back, so the mistake is readable rather than erased
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.reopen-succeeds-today
rules: [legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it]
case: outside
states: [legal-request.s.done]
given:
  - RQ-1052 is finished, and the row menu still offers Reopen
when: a lawyer presses Reopen
then:
  - the run refuses, and the control is taken off the menu rather than made to work
  - today the move is written and the thread says the request moved back, so the menu item that was merely wrong now does something the PM ruled out
  - nothing stale is left behind by it on this record, because there is no finish-time column for a reopening to contradict
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.the-flag-is-set-and-undone
rules: [legal-activity.legal-intake-update-field.r.the-removed-flag-is-not-a-delete]
case: outside
states: []
given:
  - RQ-1052 has forty activity lines, three documents and a contract opened from it
when: a legal admin deletes it, and then presses the undo on the message that follows
then:
  - the delete should have taken the request, its thread, its documents and their versions away for good, with no undo to press and the delete refused while the contract stands
  - today the first call sets a flag the list stops showing and writes an event line saying the request was deleted; the second clears the flag and writes one saying it was restored
  - everything is still stored throughout, and a second delete is refused with the words already deleted
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field~legal-activity.l.request | legal-activity.l.request | keep | each line this run writes is given the id of the request it has just changed, and the request row is not read or written again to attach it | n/a: the request row is not touched by the pointer; the columns it does get are in writes_fields | today | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "def act = { String what, String ev -> acts << [requestId: str(rec.id), who: [userId: userId, name: userName], ev: ev, what: what, at: now] }" |
| legal-activity.legal-intake-update-field~legal-activity.l.who | legal-activity.l.who | copy | whoever the run is acting as is copied into each line rather than pointed at, as a handle and a display name taken from the platform, so a line reads the same for ever afterwards however the platform user behind it changes | legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line | today | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:279 "{{ __USER__.outputs.name }}" |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | legal-request.l.assignee | keep | nothing of the person is written: the run stores the handle it was handed and the display name it was handed beside it, and reads no record to check either; where it is given a name and no handle it stores the name alone | n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key | today | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "set('assignee', uid); set('assigneeName', aname)" |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | legal-request.l.main-document | keep | the document row is neither read nor written: the run stores whatever handle it is given, so a request can be pointed at a document that does not exist | n/a: the document row itself is not touched, and this book has no document action page yet: the seven are owed under dec.2026-10-30.intake-documents-back-in | today | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_0.json:272 "case 'mainDocumentId': set('mainDocumentId', str(value)); break" |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field~legal-request.s.waiting-for-requester | legal-request.s.waiting-for-requester | clear | the person who asked stops being the one waited on the moment the status leaves Waiting, and is also made the one waited on whenever the status enters Waiting, whichever side was named before | legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared | today | see legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-for-counterparty | legal-request.s.waiting-for-counterparty | keep | the other side stays named as the one waited on after the status has left Waiting, so the requester's own view goes on telling them the other side owes the next move | legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared | today | see legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-for-legal | legal-request.s.waiting-for-legal | keep | legal stays named as the side waited on after the status has left Waiting, for the same reason, and a later move into Waiting replaces it with the requester without saying so | legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared | today | see legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.legal-intake-update-field.k.same-time | same-time | legal-activity.legal-intake-update-field.r.a-move-whose-starting-status-changed-is-refused |
| legal-activity.legal-intake-update-field.k.copy | copy | n/a: nothing copies a request and nothing copies an activity line; every line this run writes is built fresh from the change it made, and a run given the value a field already holds writes the value again rather than copying anything |
| legal-activity.legal-intake-update-field.k.outside | outside | legal-activity.legal-intake-update-field.x.a-field-it-does-not-know |
| legal-activity.legal-intake-update-field.k.who-may | who-may | legal-activity.legal-intake-update-field.r.asks-nobody-who-they-are-and-refuses-nobody |
| legal-activity.legal-intake-update-field.k.time | time | n/a: a change takes effect at once and nothing in this run waits, is scheduled or expires; the one moment it writes is the clock reading of the run itself, which is also the moment every line it writes is stamped with |
| legal-activity.legal-intake-update-field.k.part-done | part-done | legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field.t.status-option | screen.intake-list.status-option | New, In progress, Waiting or Done | the menu offers four words; the run knows seven statuses and the record declares eight, so three of the store's values cannot be chosen from here at all and one of them cannot be reached by this run by any route. In progress is sent as the drafting status, and the finished word the thread records depends on the request's ladder rather than on the word on the menu | legal-activity.legal-intake-update-field.r.the-status-map-holds-seven-of-the-eight-stored-values | no |
| legal-activity.legal-intake-update-field.t.row-reopen | screen.intake-list.row-reopen | Reopen | the PM settled that the finished status is the end and that this control comes off the menu. It is still on it, and it now works: the run writes the move and puts a line on the thread saying so, where the retired automation refused it | legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it | no |
| legal-activity.legal-intake-update-field.t.row-mark-completed | screen.intake-list.row-mark-completed | Mark as Completed | the move is refused outright while fewer of the request's documents are signed than are needed, and the screen offers no way to pass the force the refusal asks for; the thread then records answered, sent or signed depending on the request's ladder, and never the word completed | legal-activity.legal-intake-update-field.r.done-is-refused-while-documents-are-unsigned-unless-forced | no |
| legal-activity.legal-intake-update-field.t.status-option-cancelled | screen.request-page.status-option-cancelled | Cancelled | the PM settled that the option is offered from New, in progress and Waiting and never on a finished request. Nothing in the run enforces that, so wherever the option is put the guard has to be the screen's own until a table of allowed moves exists | legal-activity.legal-intake-update-field.r.cancelled-comes-from-the-early-statuses-and-never-from-the-finished-one | no |

## 8. Open questions

```question
id: q.legal-activity-update-field-status-undo
blocks: [legal-activity.legal-intake-update-field.r.a-move-to-cancelled-or-signed-is-not-offered-an-undo, legal-activity.legal-intake-update-field.t.status-option-cancelled, legal-activity.legal-intake-update-field.t.row-mark-completed]
ask: Cancelling a request voids whatever is out for signature on it and withdraws every approval still unanswered, and finishing one is the other end a request is not meant to come back from. Should the message that follows either move offer a way of taking it back, as the 2026-10-30 Intake spec's section 4.3 says it should?
options: [no way back is offered for either move: what is written stays written, the thread keeps the line, and a person who chose wrongly sets the status again by hand; the message offers a short window in which the status goes back and the thread line is removed, as the spec describes; the move is written with no way back, and what is offered instead is a question before it, so the busy check is named and confirmed rather than reversed afterwards]
recommended: the move is written with no way back, and what is offered instead is a question before it, so the busy check is named and confirmed rather than reversed afterwards
default_if_no_answer: no way back is offered for either move: what is written stays written, the thread keeps the line, and a person who chose wrongly sets the status again by hand
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option — pm:answers.md:88 "there is no Undo on a status change to Cancelled or to Signed", with pm:answers.md:88 "the move is written, the activity line stands, and the only way back is to set the status again by hand". The recommended option was not taken: no confirmation step is asserted here either, so this answer settles the Undo and nothing else. It had been put to the senior lead twice and he could not settle it, because both times he said to accept Apoorva's stance and she had none on this point; she has one now, dated 2026-10-30, and dec.2026-10-30.the-senior-lead-is-the-final-word is where that round trip is recorded. The cost is the irreversible half, stated in full beside the rule and quoted onto it: pm:answers.md:88 "a mis-click on Cancelled destroys real work that nobody can get back". Section 4.3 of the 2026-10-30 Intake spec asks for the opposite and the senior lead was not asked about it, so no claim is made about which authority would win; a later dispute about the spec's Undo is unsettled and would need asking afresh
```

```question
id: q.legal-activity-update-field-silent-changes
blocks: [legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line, legal-request.f.main-document-id, legal-request.f.obligations]
ask: Eighteen of the twenty fields this run accepts write a line on the request's thread; the main document and the obligations write none, so both can be changed with nothing anywhere recording that they were. The thread is the whole of a request's history. Should those two write a line as well?
options: [both write a line, so every change a request undergoes is on its thread and the history has no holes in it; neither writes a line, and the book says plainly that these two columns have no history, because the obligations keep their own history on the Obligations page and the main document is a pointer rather than a fact about the work; the main document writes a line and the obligations do not, because a change of main document is a change a reader of the thread would want to see and an obligations list is its own record]
recommended: both write a line, so every change a request undergoes is on its thread and the history has no holes in it
default_if_no_answer: both write a line, so every change a request undergoes is on its thread and the history has no holes in it
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-activity-update-field-a-stale-waiting-side
blocks: [legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared, legal-request.f.waiting-on, legal-request.s.waiting-for-counterparty, legal-request.s.waiting-for-legal]
ask: Moving a request into Waiting sets the side waited on to the requester, whatever side was named before, and moving it out of Waiting clears the side only where the side was the requester. So a request parked on the counterparty loses that fact when it is paused, and a request parked on legal keeps it after it has been un-paused. What should a status move do to the side?
options: [a move into Waiting leaves whatever side is named and only sets the requester when no side is named, and a move out of Waiting clears whichever side is named; a move into Waiting always sets the requester as it does today and a move out always clears, whichever side was named, so the side never outlives the status; the side is left entirely alone by a status move and is only ever set or cleared by naming it, so the two are independent and a screen is what keeps them in step]
recommended: a move into Waiting leaves whatever side is named and only sets the requester when no side is named, and a move out of Waiting clears whichever side is named
default_if_no_answer: a move into Waiting leaves whatever side is named and only sets the requester when no side is named, and a move out of Waiting clears whichever side is named
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-activity-update-field-type-change-and-the-ladder
blocks: [legal-activity.legal-intake-update-field.r.a-type-change-leaves-the-request-on-the-old-ladder, legal-request.f.pipe, legal-request.f.type, legal-request.f.paper]
ask: The ladder a request walks is worked out from the kind of work and the paper when the request is made, and then stored. This run can change both of those and cannot change the ladder, so a question that turns out to be a contract review keeps the three rungs of a question for the rest of its life. What should happen to the ladder when the kind of work or the paper changes?
options: [the ladder is worked out again from the new pair and the rung is moved to the nearest one it has, so the request's path always matches what it actually is; the ladder is worked out again only while the request is still on its first rung, and after that it is frozen, so nobody's view of a request in flight changes under them; the ladder stays as it is and the book says so, because the path a request was put on is part of its history and a new path is a new request]
recommended: the ladder is worked out again only while the request is still on its first rung, and after that it is frozen, so nobody's view of a request in flight changes under them
default_if_no_answer: the ladder is worked out again only while the request is still on its first rung, and after that it is frozen, so nobody's view of a request in flight changes under them
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```
