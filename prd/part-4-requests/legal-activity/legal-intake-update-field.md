---
id: legal-activity.legal-intake-update-field
kind: action
thing: legal-activity
verb: domain
title: Change one field of a request
feature: feat.intake-work.scope.status
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.intake-list.status-option, screen.intake-list.assignee-option, screen.intake-list.due-button, screen.request-page.assignee-option, screen.request-page.more-mark-completed, screen.request-page.remove-stakeholder, screen.request-page.status-option-cancelled, screen.request-page.more-message]
started_by: []
touches: [legal-activity.l.request, legal-activity.l.who, legal-request.l.assignee, legal-request.l.main-document]
writes_fields: [legal-request.f.title, legal-request.f.status, legal-request.f.stage, legal-request.f.assignee, legal-request.f.assignee-name, legal-request.f.delegated-to, legal-request.f.urgent, legal-request.f.due, legal-request.f.waiting-on, legal-request.f.paper, legal-request.f.proposed-in, legal-request.f.governing-law, legal-request.f.contact, legal-request.f.counterparty-name, legal-request.f.counterparty, legal-request.f.deal, legal-request.f.deal-name, legal-request.f.type, legal-request.f.main-document-id, legal-request.f.fields, legal-request.f.obligations, legal-request.f.removed, legal-request.f.last-activity-at, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.field, kind.legal-activity-ev.status, kind.legal-activity-ev.assign, kind.legal-activity-ev.event]
edits_kinds: []
status: draft
old_ids: [legal-activity.legal-intake-update-field.r.only-a-member-may-change, legal-activity.legal-intake-update-field.r.one-named-field-and-a-line, legal-activity.legal-intake-update-field.r.any-status-may-follow-any-other, legal-activity.legal-intake-update-field.r.the-stage-and-the-status-keep-each-other-in-step, legal-activity.legal-intake-update-field.r.done-is-refused-while-documents-are-unsigned-unless-forced, legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared, legal-activity.legal-intake-update-field.r.asks-nobody-who-they-are-and-refuses-nobody, legal-activity.legal-intake-update-field.r.clavia-moves-the-status-when-it-starts-work, legal-activity.legal-intake-update-field.r.the-owner-moves-the-status-by-hand, legal-activity.legal-intake-update-field.r.a-move-whose-starting-status-changed-is-refused, legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-and-the-last-rung-is-final, legal-activity.legal-intake-update-field.r.a-move-backwards-warns-the-person-first, legal-activity.legal-intake-update-field.r.a-waiting-side-needs-the-waiting-status, legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-lines, legal-activity.legal-intake-update-field.r.cancelled-comes-from-the-early-statuses-and-never-from-the-finished-one, legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it, legal-activity.legal-intake-update-field.r.the-removed-flag-is-not-a-delete, legal-activity.legal-intake-update-field.r.a-move-into-done-masks-the-free-text-and-should-not, legal-activity.legal-intake-update-field.x.done-masks-the-words, legal-activity.legal-intake-update-field~legal-request.l.followers]
---

# Change one field of a request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-legal-intake-update-field.md](../../answers/legal-activity-legal-intake-update-field.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
One automation, `Legal Intake | Update Field`, changes any one named field of a request and writes
the activity line that says what changed
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Legal Intake | Update Field"`).
Given a request's id, a field name and a value, it fetches the request, reads the team, works out who
is calling and whether they may act on that request, refuses them if not, decides what to set and
what to say about it, reads the request again just before it writes and refuses a change the request
has moved out from under, writes the one, writes the other, fetches the request once more and hands
it back. The file's own deployment state puts it at version 4
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "workflowVersion"`), so that is
the definition quoted throughout. Three things in it arrived after this page was first written and
are marked at each rule they touch: the authority gate, the stale-write refusal of LB-88 and LB-127
(chg.2026-10-29.update-field-guards), and the status and stage guards that make Done an end and a
rung a single step.

**Its thing is the activity thread, because the line is the part of it that is always written.** A
run may be told to change a field that leaves the request untouched, and two of the fields it accepts
write no line at all; but every change a person can reach from a screen writes one `legal_activity`
row, and the thread is the record this action adds to rather than edits. What each change does to the
request's own columns is on
[legal-request/00-about.md](../legal-request/00-about.md); what a line looks like is on
[00-about.md](00-about.md).

**It narrowed five actions into one, and the doors it left shut have since been opened.** The
automation declares nineteen field names in its own input description
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "removed (true deletes the request, false undoes it)"`),
and the wrapper the screens call now declares all nineteen
(`fe:data/intakeActions.ts "export type LegalField ="`). The run itself takes a twentieth name that the
description does not list, `contact`, who signs for the other side
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "case 'contact':"`), so it knows twenty names in all. When this page was first written the
wrapper declared eleven of the twenty the run then took and an Intake control reached exactly two, the status and the
owner. LB-125 changed that: the Details fields were made editable, and a control now reaches seven —
the status, the owner, the kind of work, whose paper it starts from, the due date, whether it is
urgent, and the side waited on. Who follows was an eighth until LB-90 (PR #120) took the Follow
controls out, because following is being on the deal team and Change Deal Team writes that;
LB-337 (PR #291) then took `followers` out of the run itself, which now refuses it
(`fe:clavia/intake/common.tsx "export function useEditField()"`,
`fe:data/intakeRecords.ts "export type DetailEdit = {"`). Thirteen of the twenty still reach no
screen, among them the title, the governing law, the obligations, the main document and the deleted
flag; the deleted flag is reached by nothing on purpose, which is
legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps. Two columns a reader may look
for are outside the twenty altogether, so no later change can touch either: `handling`, who handles
the request, and `source`, the channel it arrived on. Both are settled when the request is raised,
by legal-intake-settings.legal-intake-create-request and by nothing afterwards.

Three pages of this book keep their own ids for the work this automation does, because the action a
person performs is not the same thing as the automation behind it: obj-lb-request.assign,
obj-lb-request.follow and obj-lb-request.delete. This page is the field-by-field account and the home
of the status and stage rules; those three say what the control means. obj-lb-request.follow is
removed: no Follow control exists any more, and following is
legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both.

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
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "removed (true deletes the request, false undoes it)"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "case 'contact':"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "default: errors << 'field ' + field + ' cannot be changed here'"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "List TYPES = ['NDA','Contract review','Drafting','Advice','Termination','Privacy','Signature','Other']"
  - fe:data/intakeActions.ts "export type LegalField ="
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
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "def act = { String what, String ev, long at = now -> Map line = [requestId: str(rec.id), who: [userId: userId, name: userName], ev: ev, what: what, at: at]"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "case 'mainDocumentId': set('mainDocumentId', str(value)); break"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "case 'obligations':"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "legal_activity"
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
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Map STATUS_LABEL = [new: 'New', drafting: 'Drafting'"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "if (!STATUS_LABEL.containsKey(k)) { errors << 'unknown status ' + k; break }"
  - be:entities/ENTITY_TYPE/legal_request_29.json "draft"
```

Whether that is a loss depends on who is meant to be able to pull a request back out of legal's
hands, which nothing in the book or the code answers today; the word the run says for the finished
status is not fixed either, since it depends on the ladder (see
legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused).

#### legal-activity.legal-intake-update-field.r.a-status-may-follow-any-other-but-done-is-closed · Among the open statuses any may follow any other, and Done is closed
**When** a status is asked for, **the system shall** refuse a value it does not know, refuse the status the request already holds, and refuse every move at all once the request is Done; **otherwise** it **shall** write the value, so among the open statuses any may follow any other and there is no table saying which may follow which.

```rule
id: legal-activity.legal-intake-update-field.r.a-status-may-follow-any-other-but-done-is-closed
ears: event
uses: [legal-request.f.status]
cases: []
states: [legal-request.s.done, legal-request.s.cancelled]
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.done-is-closed-and-cancelled-is-not]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "if (!STATUS_LABEL.containsKey(k)) { errors << 'unknown status ' + k; break }"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "and Done is the end: it cannot be moved to "
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Nothing was changed"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "act('moved this to ' + STATUS_LABEL[k], 'status')"
```

**This page used to say the opposite, and it was wrong even when it was written against an older
export.** The claim was that the re-point had dropped the retired automation's table of which status
could follow which — a table that gave the finished status no onward move at all
(`be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_4.json "'waiting': ['progress', 'done'], 'done': []]"`)
— and that three answered rulings had nothing holding them up. The current export has the part that
mattered most: a request that is Done refuses every status move by name, which is both
legal-activity.legal-intake-update-field.r.done-is-the-end and the refusing half of
legal-activity.legal-intake-update-field.r.cancelled-from-open-only, and `case 'stage'` carries the
one-rung guard of legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time. All
three rulings are met. There is no finding here, and the sentence that said nothing in the store is
final has been taken out rather than softened.

**What is genuinely not guarded is which open status may follow which.** Nothing stops a request out
for signature going straight back to New, and nothing but the screen's warning
(legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first) makes a backwards move
different from a forwards one. That is a smaller thing than a reopened request and nobody has asked
for more, so it is recorded here and not raised as a question.

#### legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step · The stage follows the status, the status follows the stage, and the side waited on follows both
**When** a status is set, **the system shall** move the stage to the rung of that request's own ladder which the status stands for, where the ladder has such a rung, **shall** set the side waited on to the person who asked when the status becomes Waiting from anything else, and **shall** clear whichever side is stored when the status leaves Waiting; and **when** a stage is set instead, **shall** set the status that rung stands for, clear a stored side in the same way, and refuse a rung number outside that ladder by naming the range it accepts.

```rule
id: legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step
ears: event
uses: [legal-request.f.stage, legal-request.f.status, legal-request.f.pipe, legal-request.f.waiting-on]
cases: []
states: [legal-request.s.waiting, legal-request.s.waiting-on-requester]
status: today
decision: dec.2026-10-29.leaving-waiting-clears-any-side
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-stage-outside-the-ladder, legal-activity.legal-intake-update-field.x.a-side-that-outlives-waiting]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "status and stage keep each other consistent"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "if (stageName != null && stages.indexOf(stageName) >= 0) set('stage', stages.indexOf(stageName))"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "String st2 = STAGE_STATUS[stages[i]] ?: 'drafting'"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "if (k == 'waiting') { if (curStatus != 'waiting') set('waitingOn', 'requester') }"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "errors << 'stage must be 0..'"
```

The mapping is not one to one in either direction. Three different rungs — drafting, reviewing and
researching — all map to the same status, and a status with no rung on the request's own ladder leaves
the stage where it was. A rung number is also taken only as a number: a numeric string is read as
minus one and refused, which the wrapper's own comment says costs a five hundred
(`fe:data/intakeActions.ts "value as int : -1"`).

**The side waited on used to be two surprises and is now neither.** This page carried a rule of its
own saying that a move into Waiting overwrote whatever side was named with the requester, and that a
move out cleared the side only where the side was the requester — so a request parked on the
counterparty lost that fact when it was paused, and a request parked on legal kept it after it had
been un-paused. The second half is gone: the run now clears whichever side is stored when the status
leaves Waiting, which is what dec.2026-10-29.leaving-waiting-clears-any-side settled, and it writes
the second thread line that goes with it
(legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries). The first half is
narrowed rather than gone: the requester is named only on a move into Waiting *from another status*,
so a request already Waiting on the counterparty keeps that side when the side is set again, and only
a request paused afresh is parked on the requester. Nothing says so on the thread beyond the status
line, and nobody has asked for more.

#### legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused · Finishing is refused while fewer documents are signed than are needed, unless the caller forces it
**If** a run is asked to finish a request whose ladder is not the advice one, and fewer of its documents are signed than are needed, **then the system shall** refuse and say to pass force to mark it finished anyway, naming the finished word that request's own ladder uses; **when** the caller does pass force, **it shall** write the status.

```rule
id: legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused
ears: complex
uses: [legal-request.f.status, legal-request.f.signed-count, legal-request.f.pipe]
cases: []
states: [legal-request.s.done]
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.done-with-one-unsigned]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "errors << 'unsigned documents; pass force=true to mark it '"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "only agreements are signed: a question's finish is Answered, a notice's Sent"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "true to mark Signed with unsigned documents"
```

This is a guard on a count rather than on where the request came from, and it stands beside the
Done-is-the-end refusal rather than in place of it. The word the thread records for the finished
status is the ladder's: answered on an advice ask, sent on a notice, and signed on everything else.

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
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "set('type', str(value)); act('set Type to ' + str(value), 'field'); break"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "List stages = PIPE[str(pr.pipe)] ?: PIPE.draft"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "String pipe = type == 'Advice' ? 'advice'"
```

The paper the request starts from can be changed here too, and it is the other half of what the ladder
was worked out from, so the same mismatch follows from changing it.

#### legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request · A refused change writes nothing, and the run still answers with the request as it stands
**If** the run gathers any fault at all, or refuses the caller because they may not make this change, **then the system shall** write neither the change nor the activity line, **shall** not touch the last-activity moment, and **shall** still answer with the request as it stands beside the faults, so a caller that is refused gets the record back rather than nothing; **where** the caller is refused because they may not make this change, **the system shall** answer with the request only when the caller may read it under legal-request.r.who-may-read-a-request and legal-request.r.roles-widen-who-may-read (an Admin, for a request that is not deleted; its requester; and, once it is submitted, the person it is assigned to or somebody on its deal team), without its portal token, and **shall** answer anybody else with the faults alone, so they learn nothing of the request.

```rule
id: legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request
ears: unwanted
uses: [legal-request.f.submitter, legal-request.f.assignee, legal-request.f.deal-team]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.a-refused-change-answers-with-the-request-to-a-reader
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-refusal-answers-with-the-request, legal-activity.legal-intake-update-field.x.a-refused-move-answers-a-reader-only]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "{{ n_plan.outputs.result.ok }}"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "if (!errors) set('lastActivityAt', now)"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "n_after.outputs.properties"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "if (mayRead) { shown = [:] + reqProps; shown.remove('portalToken') }"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "(readsAll || readsOwn || (!reqDraft && (readsAssigned || readsTeam)))"
```

**The who-may refusal answers with the request from QA version 56 (LB-1160).** Until then the first
refusal, the test of who may make this change, answered only its sentence and no request, while the
two later refusals already answered with it. It now answers with the request to a caller who may
read it, by the same test `Legal Intake | Get Request (gated)` uses, and with the sentence alone to
anybody else, as dec.2026-11-30.a-refused-change-answers-with-the-request-to-a-reader settles. A
lawyer who is neither the request's owner nor on it is refused with no request, because being on
the Legal side no longer reads a request one is not on.

#### legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps · The change and its line are two separate writes, in that order
**When** a change passes, **the system shall** write the request's columns first and the activity lines after, as two writes, so a run that stops between them leaves the request changed with nothing on its thread to say who changed it or when.

```rule
id: legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps
ears: event
uses: [legal-request.f.status, legal-activity.f.request-id]
cases: [part-done]
states: []
status: unknown
decision: none
questions: [q.legal-activity-update-field-half-done, q.legal-activity-update-field-how-a-test-sees-the-two-writes]
level: edge
examples: [legal-activity.legal-intake-update-field.x.the-line-is-lost]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "n_plan.outputs.result.updateFields"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "n_plan.outputs.result.activities"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "storage_by_unifyapps_bulk_create_records"
```

Which way that fails is worth naming: it fails towards a request whose columns moved and whose history
does not say so, which on a record whose whole history is its thread
(legal-activity.r.written-once) cannot be put right afterwards.

#### legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins · The assignee or a legal admin moves the status, completes it and sets the due date; only a legal admin assigns
**Where** a request's status is moved, the request is marked completed or its due date is changed, **the system shall** let only the person the request is assigned to, or a legal admin, do it; **and where** a request is assigned or its assignee changed, **the system shall** let only a legal admin do it. A lawyer the request is not assigned to, and the person who asked, see each value and cannot change it.

```rule
id: legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins
ears: optional
uses: [legal-request.f.status, legal-request.f.assignee, legal-activity.f.who]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-02.who-may-change-a-request
questions: [q.legal-activity-update-field-who-may-change-status-assignee-done]
examples: [legal-activity.legal-intake-update-field.x.a-lawyer-on-someone-elses-request]
proofs: []
sources:
  - pm:answers.md "Status and Mark as Completed: legal admin and the assignee. Assigned to: legal admin only"
  - pm:answers.md "Every other field the list lets you edit (the due date): legal admin and the assignee"
  - pm:answers.md "Team should be legal and role should be admin"
  - fe:data/access.ts "export function isLegalAdmin(roleIds: RoleIds, access: Access): boolean {"
  - fe:data/members.ts "export function canWorkRequest("
  - fe:data/members.ts "export function canAssign(me: AccessViewer): boolean {"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

Who is a **legal admin** here is read only as legal-request.r.a-person-is-one-team-and-one-role says (dec.2026-11-19.side-and-level-roles-given-by-six-teams), so a Non-Legal Admin is not one.

**The server still differs (a gap).** On the screens, `canWorkRequest` and `canAssign` now ask `isLegalAdmin`, which takes both roles from the settings row with no id held in the code. The automation behind this page has not moved yet: its caller check still reads the retired team and the old Admin role, and falls back to ids it ships with when the settings row is empty, so a call sent by hand is judged the old way until that automation is changed too.

The screens follow this today: the status menu, Mark as Completed (on the list's row menu and on the request page's menu) and the due date are offered to the assignee and to a legal admin, and the assignee picker to a legal admin only; anyone else sees the value with no control. **The server holds the same line** from version 11 of `Legal Intake \| Update Field`: it reads the caller's roles (a failed read counts as not a legal admin) and teams, and refuses a status, stage or due change from anyone but the assignee or a legal admin, and an assignee change from anyone but a legal admin, writing nothing (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Only a legal admin can assign a request, so nothing was changed."`). A call sent by hand is refused too.

#### legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change · Any signed-in user may change the other fields
**If** nobody is signed in, or the request named cannot be read, **then the system shall** refuse and write nothing at all; **otherwise**, for every field but status, stage, due and assignee (r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins), it **shall** go on for any signed-in user, whatever their role and whether or not they are on the request, and put that person's handle and name on every line it writes.

```rule
id: legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change
ears: unwanted
uses: [legal-activity.f.who, legal-request.f.submitter, legal-request.f.status]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-requester-on-someone-elses-request]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "Every other field: any signed-in user (dec.2026-10-31.intake-people-are-platform-users)."
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "You are not signed in, so nothing was recorded."
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "That request could not be read, so nothing was done."
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Refuse without writing anything"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "def act = { String what, String ev, long at = now -> Map line = [requestId: str(rec.id), who: [userId: userId, name: userName], ev: ev, what: what, at: at]"
```

**The member gate this page used to describe is gone.** Up to version 4 the run read the team,
matched the signed-in user to a member row and refused a stranger, a requester on someone else's
request, or any role but admin, lawyer or requester. Since dec.2026-10-31.intake-people-are-platform-users
the run reads no member row: it resolves the signed-in platform user
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Resolve the acting member and decide whether they may act on this request"`),
branches on the verdict, and refuses, writing nothing, only a caller who is not signed in or a request
it could not read. That decision chose this on purpose, until roles are added; it is narrower again
only when roles come.

**So nothing on the server asks who is on the request.** Any signed-in user may change any field of
any request. The PM made who may reach a request the whole of the protection
(dec.2026-10-29.nothing-is-masked-access-is-the-protection), and for a field change that protection
is today the sign-in alone. The run also still turns `skipPermissionCheck` off on the write
itself (`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "skipPermissionCheck"`),
so whatever the store enforces on a `legal_request` row is enforced under the gate as well.

#### legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work · When Clavia begins work the status stays at New
**When** work starts on a request the rules gave to Clavia, and Clavia publishes its first draft, **the system shall** leave the status at New and **shall not** move it of its own accord; the thread says Clavia has begun, and whoever picks the request up moves the status from the status control. Where the work went to a lawyer, legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand is the rule that applies.

```rule
id: legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work
ears: event
uses: [legal-request.f.status, legal-request.f.handling, legal-request.f.delegated-to]
cases: []
states: [legal-request.s.new]
status: unknown
decision: none
questions: [q.legal-activity-a-request-clavia-starts-stays-new, q.legal-activity-update-field-how-a-request-reaches-clavia]
level: edge
examples: [legal-activity.legal-intake-update-field.x.clavia-moves-it]
proofs: []
sources:
  - pm:answers.md "The status would remain as 'New'"
  - be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "status: 'new',"
```

This is what the code does today: `Legal Intake | Create Request` stores the request at New, adds
Clavia's first draft, and nothing moves the status after. Until 2026-11-04 the rule said Clavia moves
it itself (q.obj-lb-request-routed-status, "Clavia moves it itself when it starts work"); LB-463
asked again and the newer answer, q.legal-activity-a-request-clavia-starts-stays-new, keeps it at New. The id is kept so the links to it hold.

#### legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand · On a request a lawyer handles, the owner moves the status themselves
**While** the work on a request belongs to a lawyer and not to Clavia, **the system shall** hold the status still until whoever has the request moves it themselves from the status control, so that a request of that kind is never stranded at its opening status waiting on something that is never going to come.

```rule
id: legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand
ears: state
uses: [legal-request.f.status, legal-request.f.handling, legal-request.f.assignee]
cases: []
states: [legal-request.s.new]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.priya-moves-it]
proofs: []
sources:
  - pm:answers.md "on a request a lawyer handles, where Clavia never starts, the assignee moves it by hand with the status control"
```

This half is built: the status control on the list and on the request page both call this run with the
status field, and both are open to whoever is on the screen.

#### legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it · A move decided against a status that has since changed is refused
**When** the moment to write a move arrives, **the system shall** fetch the request once more, compare the status it is about to write over with the status the move was worked out against, and **if** the two differ, **then it shall** turn the move away having written nothing — so that where two people move one request together, the later of them hears about it instead of quietly erasing the earlier.

```rule
id: legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it
ears: complex
uses: [legal-request.f.status]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.second-mover-refused]
proofs: []
sources:
  - pm:answers.md "the second run reads the request again just before it writes and refuses when the status has moved under it"
```

**This was a gap and is now built, twice over.** LB-88 and LB-127
(chg.2026-10-29.update-field-guards) gave the run two defences the page used to say it had none of. A
caller may send `expected`, the status or rung it saw, and a stored value that is no
longer that is refused with words naming what it has become
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "the status moved under you: it is now "`);
the status menu sends it, and so did the Follow button until LB-90 took it out
(`fe:clavia/intake/common.tsx "expected: r.legal_status,"`). And whether or not a caller sends it,
the run reads the request again just before the write and refuses when the status, the rung, the side
waited on moved in between
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Refuse when the request moved since it was first read"`).

**The second read narrows the window and does not close it.** Two runs that both pass it a moment
apart can still both write, because the write is a plain update on the request's id rather than a
compare-and-set on the value it read. The machinery for that exists in the same automation set — the
number allocator claims under a compare-and-set
(legal-intake-settings.legal-intake-create-request.r.the-number-comes-from-a-stored-counter) — so
`f.update-field-has-no-compare-and-set` in `prd-work/findings.md` stays open, as the narrow residue of
what it used to name whole. A caller that sends no `expected` has only the second read between it and
a silent overwrite.

#### legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time · A stage moves one rung at a time, and the last rung is final
**When** a rung is asked for, **the system shall** allow only the one immediately above or the one immediately below where the request stands, and **shall** turn away anything that would carry it off the top of its ladder, so that a rung is as hard to jump as a status ought to be.

```rule
id: legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time
ears: event
uses: [legal-request.f.stage, legal-request.f.pipe]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.two-rungs-refused]
proofs: []
sources:
  - pm:answers.md "a stage may move to the next rung, or back one rung, and the last rung of a ladder is final"
```

**Both halves are built, and this page used to say neither was.** The run refuses a rung that is not
one step either way, naming the one or two it would accept
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "a stage moves one rung at a time: from "`),
and refuses any rung move at all from the last rung of a ladder or from a request that is Done
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "the last rung, which is final"`).
It still refuses a rung outside the ladder's range as well. No screen moves a rung on its own: the
status menu moves it with the status, through
legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step. There is no gap here.

#### legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first · Moving a request backwards warns the person first
**When** what is asked for would carry a request to a rung or a status it has already been past, **the system shall** say so to the person who asked and give them the chance to think again, and shall do this before a single column is written.

```rule
id: legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first
ears: event
uses: [legal-request.f.stage, legal-request.f.status]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-step-back-warned]
proofs: []
sources:
  - pm:answers.md "any move backwards, of a stage or of a status, warns the person first that they are moving it back"
```

**The warning is built, and it is the screen's rather than the run's.** The status menu works out
whether the item chosen would send the request back and asks first when it would
(`fe:clavia/intake/common.tsx "if (movesBack(r, k)) setBack(k)"`,
`fe:data/intakeRecords.ts "export function movesBack("`), so nothing is written until the person
goes on. The question is drawn in the app's own confirm, the one every other "are you sure" uses,
with Cancel and Move it back (LB-438; `fe:clavia/intake/common.tsx "<ClaviaConfirm"`). The run itself still allows a backwards move without comment, because it holds no order for
its statuses; that is the right division, since a warning is something a person sees and an
automation called from the agent has nobody to warn. What the menu asks about is a move to New from
any other status, whatever the stage, and otherwise a status whose rung on **this request's own
ladder** stands behind the rung it is on: Out for signature is rung 3 of the drafting ladder and
rung 1 of the signing one, so the same move is a different question on each. Waiting and Cancelled
stand for no rung and are never a move back, nor is the finished status, which is the last rung, nor
a status whose stage this request's ladder has not got — Drafting or Negotiation on an advice ask.
While the menu showed four words over the store's seven it could ask only one of these questions, In
progress against rung 1, so a move from Out for signature back to Negotiation went unasked.

#### legal-activity.legal-intake-update-field.r.a-side-needs-the-waiting-status · A side waited on may only be stored on a request that is Waiting
**If** a side to be waited on is named for a request that is not held up, and the same call does not hold it up either, **then the system shall** turn the call away and write nothing down, so that no request ever carries the name of somebody it is waiting for while nobody has so much as picked it up.

```rule
id: legal-activity.legal-intake-update-field.r.a-side-needs-the-waiting-status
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
  - pm:answers.md "refuse a side unless the same move puts the status into Waiting, or the status is already Waiting"
```

**This is built.** The run refuses a named side unless the request is already Waiting, and says which
status it is instead
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "a side to wait on needs the Waiting status"`);
it still checks the side is one of the three the record declares
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "waitingOn must be requester | counterparty | legal"`).
Clearing a side is allowed at any status, which the answer does not forbid. No screen names a side
directly; the side moves with the status, through
legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step.

#### legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries · Leaving Waiting writes two lines, the move and the side let go
**When** a request stops being held up, **the system shall** put two entries on its thread rather than one: the first naming the status it has gone to, the second naming the side that is no longer being waited for.

```rule
id: legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries
ears: event
uses: [legal-request.f.waiting-on, legal-request.f.status, legal-activity.f.what]
cases: []
states: [legal-request.s.waiting-on-legal, legal-request.s.waiting-on-counterparty, legal-request.s.waiting-on-requester]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.two-lines-on-leaving-waiting]
proofs: []
sources:
  - pm:answers.md "say both, as two entries: one for the status move and one saying who is no longer being waited on"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "act('is no longer waiting on ' + (side ? (SIDE_SAID[side] ?: ('the ' + side)) : 'anyone'), 'field', now + 1)"
```

**Both lines are written, and this page used to say only one was.** Leaving Waiting clears whichever
side is stored and writes the second line naming it, a millisecond after the first so that ordering a
thread by time and then by row id reads them in the right order
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "act('is no longer waiting on ' + (side ? (SIDE_SAID[side] ?: ('the ' + side)) : 'anyone'), 'field', now + 1)"`).
A rung move that takes a request out of Waiting does the same. Which side is cleared was settled
separately, as dec.2026-10-29.leaving-waiting-clears-any-side, and is recorded on
legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step. There is no gap here.

#### legal-activity.legal-intake-update-field.r.cancelled-from-open-only · Cancelling is allowed from the early statuses and never from the finished one
**When** somebody cancels a request that is New, in progress or Waiting, **the system shall** store the cancelled status, let the waiting side go and put the cancellation on the activity thread, and **if** the request is already finished, **then it shall** refuse.

```rule
id: legal-activity.legal-intake-update-field.r.cancelled-from-open-only
ears: complex
uses: [legal-request.f.status, legal-request.f.waiting-on]
cases: []
states: [legal-request.s.cancelled, legal-request.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.cancel-a-new-request]
proofs: []
sources:
  - pm:answers.md "add it, and allow it from New, In progress and Waiting but not from Done"
```

**Both halves are built, and when this was answered neither was.** The record declared four statuses
then and cancelled was none of them; it holds the value now
(`be:entities/ENTITY_TYPE/legal_request_29.json "cancelled"`) and the run writes it from any open
status. And the refusal the ruling asks for is there: a request that is Done refuses every status
move, Cancelled included, by name
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "if (curStatus == 'done')"`). The
waiting side is let go whichever side it was, through
legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step. The one thing the ruling
names that is still only a target is the control: the Cancelled option on the status menu has no code
yet, so there is nowhere a person presses this today.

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
  - pm:answers.md "there is no Undo on a status change to Cancelled or to Signed"
  - pm:answers.md "the only way back is to set the status again by hand"
```

**What the ruling costs, which the PM was told before giving it and accepted.** Choosing Cancelled is
not only a word written on a row. The busy check goes with it: whatever is out for signature on that
request is voided, and every approval still sitting with somebody is withdrawn. Setting the status
back by hand afterwards brings none of that back — no envelope is sent out again, no approval is
asked for a second time, and the people who were told it had all been called off are not told it is
on again. So one wrong item chosen on the status menu destroys real work, and with nothing offered to
take the move back there is no step between the choosing and the loss:
`pm:answers.md "a mis-click on Cancelled destroys real work that nobody can get back"`.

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
(`fe:clavia/intake/common.tsx "statusLabel(status, r.pipeline).toLowerCase()"`),
and the run itself has nothing to reverse either, because a thread line is written once
(legal-activity.r.written-once). The Undo the spec's E-43 calls working is the prototype's
(`proto:src/modules-work.js "{ label: 'Undo', run: () => { r.status = was; (r.activity || []).pop()"`),
which also pops the activity entry it had just written. So this ruling asks for no code change in the
deployed layer and names no gap: what it does is stop the Undo being built from the spec later.

#### legal-activity.legal-intake-update-field.r.done-is-the-end · The finished status is the end, and nothing moves a request out of it
**The system shall** treat the finished status as a request's last: no move of any kind carries a request out of it, and the row-menu item that offers to put a finished request back into the work is taken off the menu rather than made to work.

```rule
id: legal-activity.legal-intake-update-field.r.done-is-the-end
ears: ubiquitous
uses: [legal-request.f.status]
cases: []
states: [legal-request.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.done-stays-done]
proofs: []
sources:
  - pm:answers.md "no: Done is the end, and Reopen is taken off the row menu"
```

**This ruling is met at both ends, and this page used to say it was met at neither.** The run refuses
every status move on a request that is Done, naming the finished word that request's ladder uses and
the status that was asked for
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "and Done is the end: it cannot be moved to "`),
and a rung move on a Done request is refused with it. On the screens, LB-100 took the Reopen item off
the row menu — a closed row's menu now offers Open and nothing else — and the status button of a
finished request does not open its menu at all
(`fe:clavia/intake/common.tsx "disabled={isPending || done || !may}"`). The retired page's sibling ruling
about clearing a finish time has no successor and needs none: this record has no finish-time column
for a reopening to leave stale, so the dead branch that ruling was about does not exist here.

#### legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps · The deleted flag hides a request and keeps it, and nothing in the app sets it
**When** this run is asked to set the deleted flag, **the system shall** keep the request and its thread and stop the list showing it, **shall** show it again when the flag is cleared, and **shall** refuse to set a flag already set or clear one already clear; and **because** a flag that hides is not what Delete means, no control in the app **shall** send it.

```rule
id: legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps
ears: event
uses: [legal-request.f.removed]
cases: []
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.the-flag-is-set]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "a soft delete the list stops showing; false is the toast's Undo"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "act(rm ? 'deleted this request' : 'restored this request', 'event')"
  - fe:data/intakeActions.ts "Deliberately NOT `updateField({ field: 'removed' })`"
```

**This page used to say the flag was Delete and that the code was the gap, and both halves have
moved.** The PM settled on 2026-10-29 that the decision of 2026-10-28 stood and the code was wrong:
`pm:answers.md "the decision stands and the code is wrong"`, and
`pm:answers.md "the soft-delete flag is not what Delete means"`. That gap is now closed, and not by
changing this run. A delete automation of its own was built instead. What it takes away, what it
refuses and what no longer sets the flag are on legal-request.delete and on
[dec.2026-10-28.delete-is-a-hard-delete](../../decisions/dec.2026-10-28.delete-is-a-hard-delete.md),
which own them between them; this page restates none of it.
What the thread owes a delete is legal-activity.r.a-request-delete-takes-the-whole-thread. So
`f.update-field-delete-is-soft` is closed.

**What is left here is a case nothing reaches.** This run's deleted case is untouched and still
behaves exactly as its own comment describes, including the undo. Nothing in the app sends it: the
delete the app calls is deliberately not this one, and the code says so where a reader would look for
it. It is recorded as a `today` rule rather than taken out because the automation still accepts the
field, so a caller reaching the automation directly can still hide a request — and because the two
event lines it writes, deleted and restored, are kinds of thread line this book has to account for.

#### legal-activity.legal-intake-update-field.r.a-move-into-done-masks-nothing · A move into Done masks nothing
**The system shall** mask nothing: no field of a request and no word of its thread shall be overwritten, blanked or replaced at any point, because who may reach a request is the whole of the protection and masking is not part of it.

```rule
id: legal-activity.legal-intake-update-field.r.a-move-into-done-masks-nothing
ears: ubiquitous
uses: [legal-request.f.status, legal-request.f.detail, legal-request.f.purpose]
cases: []
states: [legal-request.s.done]
status: decided
decision: dec.2026-10-29.nothing-is-masked-access-is-the-protection
questions: []
examples: [legal-activity.legal-intake-update-field.x.done-keeps-the-words]
proofs: []
sources:
  - pm:answers.md "nothing is masked at all: masking is the wrong tool and it is dropped"
  - pm:answers.md "Who may reach a request is the protection"
  - fe:data/intakeActions.ts "so a move into Done reports nothing about masking and the screen says nothing"
```

**This was a gap and it is closed.** LB-95 first built a masking step for an earlier decision,
dec.2026-10-29.kept-for-ever-and-only-free-text-masked, which the PM reversed the same day in favour of
making the access rules real. The run handed a request that had just moved into Done to
`Legal Intake | Mask at completion`, and the screen warned when the masking failed. LB-95 then took it
out again (PR #121, in Update Field version 7): the deployed `Legal Intake | Update Field` is now
version 8 and `Legal Intake | Signing` version 3, neither calls `Mask at completion`, and the app no
longer reads a masked count or a masking error, so a move into Done reports nothing about masking. The count of masked requests on UAT is 0, so
no request lost its words while the step ran there.

**The backend folder now holds what runs.** It holds Update Field version 8 and Signing version 3,
the deployed ones, and neither names `Mask at completion` anywhere. Version 8 only adds how a due date
set by hand is recorded
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "set('dueSource', 'manual')"`),
and a move into Done still hands nothing to the mask. Signing's only calls are to
`Legal Document | SharePoint`
(`be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "\"automationId\": \"6ae5fdc8bd879d1920878b09\""`)
and to the document automation named in settings
(`be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "automationIds.doc_api"`), never to the mask.
Both still declare `masked` and `maskError` in their answer, marked
`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "No longer returned: nothing is masked at completion"`;
nothing fills either and the app reads neither. `Legal Intake | Mask at completion` itself is still
deployed and nothing calls it; retiring it is a separate step for the owner.

**The test rows show it.** On 2026-10-31, rows u20 to u25 in
`tests/automations/6adca4097922217b4163b717.json` move QA requests into Done and read back the
detail, a note, a reply, every other thread line and a message body word for word; all 25 rows pass.
No `legal_request` row's detail and no `legal_activity` line reads the mask sentence, so no request
lost its words while the step ran.

#### legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name · A request is given to a user, to a name, or to nobody
**When** the assignee is changed, **the system shall** store the user's handle and their name, or a name alone for a legal-team member the tenant has no user for yet, or clear both when nobody is given, and **shall** stop Clavia working the request alone once a person has it.

```rule
id: legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name
ears: event
uses: [legal-request.f.assignee, legal-request.f.assignee-name, legal-request.f.delegated-to]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.given-to-a-name]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "someone on the legal team the tenant has no user for yet"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "if (!uid) { unset('assignee'); unset('assigneeName'); act('unassigned this', 'assign')"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "Clavia stops working it alone"
  - fe:clavia/intake/common.tsx "export function useAssign()"
```

Since dec.2026-10-31.intake-people-are-platform-users every screen that assigns picks a user of the
app and sends their handle with their name, so no screen uses the name-only form any more; the run
still accepts it from any other caller, and a name alone is not tested for a side. For a handle,
the run reads only that user's app roles, to refuse one not on the Legal side
(obj-lb-request.assign.r.only-the-legal-side-may-be-picked, dec.2026-11-19.side-and-level-roles-given-by-six-teams); it then stores the handle it is handed and the display
name it is handed beside it. The line it writes says who took it on when the caller is the person
being given it, and who it was assigned to otherwise.

#### legal-activity.legal-intake-update-field.r.followers-is-the-whole-list · The follower list was replaced whole (removed)
**When** a caller changed the followers, **the system shall** have stored the list it was given in place of the one stored, so a caller sent the whole list with one person added or taken away; **and if** the caller also sent the list it saw and the stored list was no longer that, **then it shall** have refused and stored nothing. Since LB-337 the run refuses the field instead.

```rule
id: legal-activity.legal-intake-update-field.r.followers-is-the-whole-list
ears: event
uses: [legal-request.f.followers]
cases: [same-time]
states: []
status: removed
decision: dec.2026-10-29.a-stale-write-is-refused
questions: []
examples: [legal-activity.legal-intake-update-field.x.follow-adds-tom]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "default: errors << 'field ' + field + ' cannot be changed here'"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "title | status | stage | assignee | urgent | due | waitingOn | paper"
  - fe:data/intakeRecords.ts "which nothing on screen writes any more."
```

**Removed by LB-337 (PR #291): the run no longer takes the field, and this rule is what it did.**
Until LB-90 (PR #120) the Follow button sent the whole list with the list it saw. LB-90 took the
button out and pointed the Following view at the deal team, and LB-337 took the `followers` case out
of the run (version 12): a caller that sends `field: followers` now gets the same refusal as any
other name the run does not know, `field followers cannot be changed here`, and nothing is stored
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "default: errors << 'field ' + field + ' cannot be changed here'"`). The field list the run declares no longer names it
(`be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "title | status | stage | assignee | urgent | due | waitingOn | paper"`).
So the deal team, written by legal-activity.legal-intake-change-deal-team, is the one list of the
people on a request, as legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both says.
The stored `followers` column is still on every request, and nothing writes it.

#### legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list · Following puts the person on the request's own list (removed)
**When** somebody followed a request, **the system shall** have added their platform user handle to the request's own list of followers, and taken it off again when they stopped.

```rule
id: legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list
ears: event
uses: [legal-request.f.followers]
cases: []
states: []
status: removed
decision: dec.2026-10-29.people-are-lists-on-the-request
questions: []
examples: [legal-activity.legal-intake-update-field.x.there-is-no-follow-to-press]
proofs: []
sources:
  - pm:answers.md "a follower and a deal-team member are held as lists on the request itself"
  - pm:answers.md "no Follow control is to be built"
```

**Removed.** The PM settled on 2026-10-30 that following is being on the deal team and that no Follow control is to be built, and LB-90 (PR #120) took the Follow controls out, so nothing follows a request this way any more. What following means now is legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both.

The handle it wrote was the signed-in person's own platform user handle, from the session, read
through the same accessor the Following view used. That accessor, `followerId`, is still the
signed-in person's platform user id, and the "mine" and Following views both compare against it
(`fe:data/intakeRecords.ts "export function followerId(me: Pick<SignedInUser, 'userId'>): string | undefined {"`).

## 3. Examples

```example
id: legal-activity.legal-intake-update-field.x.a-lawyer-on-someone-elses-request
rules: [legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins]
case: who-may
states: []
given:
  - RQ-1052 is assigned to Aisha Rahman, a lawyer
  - Matt Rivera is a lawyer too, and RQ-1052 is not his; Grace Coleman is a legal admin (the Legal access role and the Admin level role)
when: each of them opens the Intake list and RQ-1052's row menu
then:
  - Aisha can move the status and change the due date, and cannot change who it is assigned to
  - Matt sees the status, the due date and Aisha's name, with no control on any of them, so he cannot move it on or close it
  - Grace can do all three, assigning included
  - no one's menu offers Mark as Completed, which is gone from the row and the request page on purpose (LB-838; screen.intake-list.row-mark-completed, screen.request-page.more-mark-completed)
proof: none
```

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
  - read back: the reopened request shows the new main document and obligations, and its Activity tab ends where it ended before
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
id: legal-activity.legal-intake-update-field.x.done-is-closed-and-cancelled-is-not
rules: [legal-activity.legal-intake-update-field.r.a-status-may-follow-any-other-but-done-is-closed]
case: outside
states: [legal-request.s.done, legal-request.s.cancelled]
given:
  - RQ-1052 was signed three months ago and is finished, and RQ-1060 is out for signature
when: somebody asks for New on RQ-1052, then Cancelled on RQ-1052, then New on RQ-1060
then:
  - both asks on RQ-1052 are refused by name, because Done is the end
  - the ask on RQ-1060 is written, with a line saying it moved to New, because nothing orders the open statuses
  - asking for the status RQ-1060 already holds would be refused too, with nothing changed
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-stage-outside-the-ladder
rules: [legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step]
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
id: legal-activity.legal-intake-update-field.x.done-with-one-unsigned
rules: [legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused]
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
rules: [legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step]
case: outside
states: [legal-request.s.waiting, legal-request.s.waiting-on-requester, legal-request.s.waiting-on-counterparty, legal-request.s.waiting-on-legal]
given:
  - RQ-1052 is at Negotiation, and a lawyer means to pause it and wait on the other side
when: the lawyer moves it to Waiting, names the other side, and later moves it to Negotiation again
then:
  - the move to Waiting parks it on the person who asked, because it came from another status and no side was named yet
  - naming the other side is then accepted, because the request is Waiting by that point
  - the move back to Negotiation clears the other side and writes a second line saying it is no longer waiting on them
  - trying to name the other side first, while it was still at Negotiation, would have been refused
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
  - read back: the reopened request shows the new kind of work and still the three rungs of the advice ladder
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
id: legal-activity.legal-intake-update-field.x.a-refused-move-answers-a-reader-only
rules: [legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request]
case: who-may
states: [legal-request.s.new]
given:
  - RQ-1052 is New, was raised by Roger in sales and is assigned to Aisha Rahman, a lawyer
  - Matt Rivera is a lawyer who is not on RQ-1052; neither Roger nor Matt is an Admin
when: Roger, and then Matt, each send a move of RQ-1052 to Negotiation by hand
then:
  - both are refused with "Only the assignee or a legal admin can change the status, so nothing was changed."
  - Roger's answer carries RQ-1052 as it stands, New and with Aisha as its owner, because he raised it and may read it
  - Matt's answer carries the sentence and no request, because he may not read RQ-1052
  - neither answer carries the request's portal token
  - read back: RQ-1052 is still New, its thread has no new line and its last-activity moment has not moved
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
  - read back: the reopened RQ-1052 shows the signing status in its header and nothing about the move on its Activity tab
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-requester-on-someone-elses-request
rules: [legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change]
case: who-may
states: []
given:
  - RQ-1052 was submitted by Roger; Mia is signed in and is not on RQ-1052 at all
  - Ben has no member row in the workspace, and is signed in too
when: Mia changes RQ-1052's due date, then Ben does, and then a caller with no sign-in tries
then:
  - Mia's change is made, and the field line names her as the one who made it
  - Ben's change is made too, because no member row is read and no role is checked
  - the caller with no sign-in is refused in words saying they are not signed in, and nothing is written
  - the refusal writes no line and does not move the last-activity moment, because it comes before the change is worked out
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.clavia-moves-it
rules: [legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work]
case: outside
states: [legal-request.s.new]
given:
  - RQ-1052 was routed to Clavia end to end by the NDAs on our paper rule
when: Clavia starts drafting
then:
  - Clavia publishes v1 of the NDA as its first draft, and the thread says so
  - the status stays at New, in the header, on the list and in Details; nothing moves it by itself
  - read back: the Intake list, opened next, shows the request at New, and its Activity tab shows Clavia's first draft
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.priya-moves-it
rules: [legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand]
case: outside
states: [legal-request.s.new]
given:
  - RQ-1052 was routed to Grace, with a lawyer handling it, so Clavia never starts on it
when: Grace opens it and chooses the drafting status
then:
  - the status is written and the thread says Grace moved it
  - nothing was waiting for Clavia to move it first
  - this half is built: the status control on the list and on the request page both call this run
  - read back: the Intake list, once Grace goes back to it, shows the request at the drafting status
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.second-mover-refused
rules: [legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it]
case: same-time
states: []
given:
  - RQ-1052 is at Negotiation, and both Roger and Grace have it open
when: Roger moves it to the signing status and Grace, a moment later, moves it to Waiting
then:
  - Grace is refused and told the status moved under her, and her change is not written
  - the status menu sends the status it last read, so her run refuses before it works anything out
  - a caller that sent no expected status would still be caught by the read the run makes just before it writes
  - two runs a moment apart could still both pass that read and both write, which is the window that is left
  - read back: the Intake list, opened next by either of them, shows the request at the signing status
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.two-rungs-refused
rules: [legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time]
case: outside
states: []
given:
  - RQ-1052 walks the drafting ladder and is on its negotiating rung; RQ-1060 is on the ladder's last rung
when: a caller asks RQ-1052 for the first rung, then for the signing rung, then asks RQ-1060 for the first rung
then:
  - the first ask is refused, naming the one or two rungs it would accept, because it is more than one step
  - the signing rung is accepted, because it is the next one up
  - the ask on RQ-1060 is refused outright, because the last rung is final
  - a rung number outside the ladder altogether is refused by naming the range
  - read back: the reopened RQ-1052 shows the signing rung and RQ-1060 shows the rung it was on
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-step-back-warned
rules: [legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first]
case: outside
states: []
given:
  - RQ-1052 is out for signature
when: Roger chooses New on the status menu
then:
  - he is warned that he is moving the request back and can stop before anything is written
  - nothing is sent to the automation until he goes on
  - the warning is the screen's: the run itself would have written the move without comment, because it holds no order for its statuses
  - read back: had Roger gone on, the Intake list, once he goes back to it, shows the request as New; had he stopped, it shows the status it had
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-side-on-a-new-request
rules: [legal-activity.legal-intake-update-field.r.a-side-needs-the-waiting-status]
case: outside
states: [legal-request.s.waiting]
given:
  - RQ-1052 is at New and nobody has started on it
when: a caller sets the side waited on to the counterparty, without touching the status
then:
  - the run refuses and stores nothing, naming the status the request actually holds
  - the same call on a request already Waiting is accepted
  - clearing a side is accepted at any status, because there is nothing to mislead anybody about
  - so no requester is ever told legal is waiting on the other side of a request nobody has picked up
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.two-lines-on-leaving-waiting
rules: [legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries]
case: outside
states: [legal-request.s.waiting-on-legal, legal-request.s.waiting-on-counterparty, legal-request.s.waiting-on-requester]
given:
  - RQ-1052 is Waiting on the requester
when: Roger moves it to Negotiation
then:
  - two lines are written: one saying it moved to Negotiation, and one saying the requester is no longer being waited on
  - the second line is stamped a millisecond after the first, so a thread ordered by time and then by row id reads them in that order
  - had it been Waiting on legal or on the other side, the same two lines would have been written and that side let go
  - read back: the reopened request's Activity tab shows the move to Negotiation and, after it, the line saying the requester is no longer waited on
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.cancel-a-new-request
rules: [legal-activity.legal-intake-update-field.r.cancelled-from-open-only]
case: outside
states: [legal-request.s.cancelled, legal-request.s.done]
given:
  - RQ-1052 is signed and finished, and RQ-1053 is Waiting on the counterparty
when: somebody cancels each of them
then:
  - RQ-1053 is cancelled, the other side it was waiting on is let go, and the thread carries both lines
  - RQ-1052 is refused by name, because Done is the end and a cancellation is a move like any other
  - nobody presses this on a screen yet: the Cancelled option on the status menu has no code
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
  - read back: the reopened request's Activity tab shows both lines, the cancellation and the move back to Negotiation
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.done-stays-done
rules: [legal-activity.legal-intake-update-field.r.done-is-the-end]
case: outside
states: [legal-request.s.done]
given:
  - RQ-1052 is finished
when: anybody asks for any other status on it, or for any rung
then:
  - every ask is refused by name and nothing is written
  - there is nothing on a screen to press: the Reopen item is off the row menu, and the status button of a finished request does not open its menu
  - nothing stale is left behind either way, because this record has no finish-time column for a reopening to contradict
  - read back: the reopened request still shows its finished status, and its Activity tab gains no line
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.the-flag-is-set
rules: [legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps]
case: outside
states: []
given:
  - RQ-1052 has forty activity lines, three documents and a contract opened from it
when: a caller reaching the automation directly sets the deleted flag, and then clears it again
then:
  - the first call hides RQ-1052 from the list and writes an event line saying the request was deleted; everything is still stored
  - the second shows it again and writes one saying it was restored
  - a second call setting the flag is refused with the words already deleted, and clearing an undeleted one with not deleted
  - a legal admin pressing Delete on a screen does none of this: that is legal-request.delete, which destroys the rows for good
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.done-keeps-the-words
rules: [legal-activity.legal-intake-update-field.r.a-move-into-done-masks-nothing]
case: "n/a: an always-true rule, not a case"
states: [legal-request.s.done]
given:
  - RQ-1052's ask reads "Northwind want our standard mutual NDA before the board meeting on the 12th"
when: a lawyer marks it completed
then:
  - the move to Done is written and those words stay exactly as the person wrote them
  - nothing is masked, so the screen has no masking to report and says nothing about it
  - reaching the request is what keeps the words private
  - read back: the request shows the person's words on its Overview exactly as they were written
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.there-is-no-follow-to-press
rules: [legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list]
case: n/a: a removed rule, kept for its history
states: []
given:
  - Tom in Sales wants to keep an eye on RQ-1052, which Grace owns
when: Tom opens RQ-1052 and looks for a Follow button, and then for a Follow item on the row menu
then:
  - there is neither, and nothing writes his id to the request's followers list
  - Grace adds Tom as a stakeholder on the Deal Team tab, and that is what following is
  - read back: Tom's Following view on the Intake list lists RQ-1052
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.given-to-a-name
rules: [legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name]
case: outside
states: []
given:
  - Ana is a user of the app
  - RQ-1052 was handed to Clavia end to end by a routing rule
when: Priya gives RQ-1052 to Ana from the assignee menu, and then unassigns it again
then:
  - the handle is Ana's platform user id and the assignee name says Ana
  - Clavia no longer works it alone, and the thread says Priya assigned it to Ana
  - unassigning clears both the handle and the name, with a line saying she unassigned it
  - had Priya given it to herself, the line would have said she took it on
  - a caller that sends a name and no handle, which no screen does today, stores the name alone
  - read back: after the first step the Intake list, once Priya goes back to it, shows Ana in the Assigned to column of RQ-1052; after the second it shows Unassigned
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.follow-adds-tom
rules: [legal-activity.legal-intake-update-field.r.followers-is-the-whole-list]
case: n/a: a removed rule, kept for its history
states: []
given:
  - RQ-1052's followers list holds Priya's id, and a caller reaches the automation directly
when: it sends the field followers with the list Priya and Tom
then:
  - the run refuses it, saying field followers cannot be changed here, and writes nothing
  - Tom follows the request by being put on its deal team instead
  - read back: the request's stored followers list still holds Priya alone
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field~legal-activity.l.request | legal-activity.l.request | keep | each line this run writes is given the id of the request it has just changed, and the request row is not read or written again to attach it | n/a: the request row is not touched by the pointer; the columns it does get are in writes_fields | today | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "def act = { String what, String ev, long at = now -> Map line = [requestId: str(rec.id), who: [userId: userId, name: userName], ev: ev, what: what, at: at]" |
| legal-activity.legal-intake-update-field~legal-activity.l.who | legal-activity.l.who | copy | whoever the run is acting as is copied into each line rather than pointed at, as a handle and a display name taken from the platform, so a line reads the same for ever afterwards however the platform user behind it changes | legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line | today | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "{{ __USER__.outputs.name }}" |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | legal-request.l.assignee | keep | nothing of the person is written: the run stores the handle it was handed and the display name it was handed beside it; before it does, it reads that user's app roles (their own and their teams') and refuses one who holds no Legal access role named in the settings row's `legalAccess`, writing nothing (obj-lb-request.assign.r.only-the-legal-side-may-be-picked, dec.2026-11-19.side-and-level-roles-given-by-six-teams); where it is given a name and no handle it stores the name alone, untested, and a cleared owner is not tested either | n/a: the target of this key is outside this app and nothing of it is touched; q.legal-request-platform-user-target asks what stands behind the key | today | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "set('assignee', uid); set('assigneeName', aname)" |
| legal-activity.legal-intake-update-field~legal-request.l.main-document | legal-request.l.main-document | keep | the document row is neither read nor written: the run stores whatever handle it is given, so a request can be pointed at a document that does not exist | n/a: the document row itself is not touched, and this book has no document action page yet: the seven are owed under dec.2026-10-30.intake-documents-back-in | today | be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_56.json "case 'mainDocumentId': set('mainDocumentId', str(value)); break" |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-requester | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting from another status, and taken out of it when the status leaves Waiting, with a second line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | today | see legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-counterparty | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | today | see legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-legal | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | today | see legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.legal-intake-update-field.k.same-time | same-time | legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it |
| legal-activity.legal-intake-update-field.k.copy | copy | n/a: nothing copies a request and nothing copies an activity line; every line this run writes is built fresh from the change it made, and a run given the value a field already holds is refused rather than copying anything |
| legal-activity.legal-intake-update-field.k.outside | outside | legal-activity.legal-intake-update-field.x.a-field-it-does-not-know |
| legal-activity.legal-intake-update-field.k.who-may | who-may | legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change |
| legal-activity.legal-intake-update-field.k.time | time | legal-activity.legal-intake-update-field.x.done-stays-done |
| legal-activity.legal-intake-update-field.k.part-done | part-done | legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps |
| legal-activity.legal-intake-update-field.k.call-fails | call-fails | legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps |
| legal-activity.legal-intake-update-field.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open and is built as legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it and the followers check beside it |
| legal-activity.legal-intake-update-field.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs: a second press while the call runs is dropped on the screen |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field.t.status-option | screen.intake-list.status-option | New, In progress, Waiting or Done | the menu offers four words; the run knows seven statuses and the record declares eight, so three of the store's values cannot be chosen from here at all and one of them cannot be reached by this run by any route. In progress is sent as the drafting status, and the finished word the thread records depends on the request's ladder rather than on the word on the menu | legal-activity.legal-intake-update-field.r.the-status-map-holds-seven-of-the-eight-stored-values | no |
| legal-activity.legal-intake-update-field.t.row-reopen | screen.intake-list.row-reopen | Reopen | nothing: the item is off the menu since LB-100, so there is no text to match and no move to make. Had it stayed, the run would refuse it anyway | legal-activity.legal-intake-update-field.r.done-is-the-end | yes |
| legal-activity.legal-intake-update-field.t.row-mark-completed | screen.intake-list.row-mark-completed | Mark as Completed | nothing: the item is off the row menu since 2026-11-14 (LB-838), when the PM ruled that a fully signed request moves itself to Signed (legal-request.r.a-fully-signed-request-moves-itself), so there is no text to match and no move to make from the row. The request page's own Mark as Completed (screen.request-page.more-mark-completed) is not changed by this | legal-request.r.a-fully-signed-request-moves-itself | yes |
| legal-activity.legal-intake-update-field.t.status-option-cancelled | screen.request-page.status-option-cancelled | Cancelled | nothing yet: the option has no code. When it is built the run already refuses it on a finished request, so the screen does not have to be the guard | legal-activity.legal-intake-update-field.r.cancelled-from-open-only | yes |
| legal-activity.legal-intake-update-field.t.follow | screen.request-page.follow | Follow, and Unfollow once it is on | nothing: the button is gone since LB-90 (PR #120), so there is no text to match and no list to write. Following is being on the deal team, and Add a stakeholder is the Follow control | legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | yes |

## 8. Open questions

```question
id: q.legal-activity-a-request-clavia-starts-stays-new
blocks: [legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work]
ask: After a request routed to Clavia is submitted, Clavia publishes its first draft (v1) and the AI summary says Clavia is handling it, while the status stays New in the header, the list and Details (RQ-1950, RQ-1951, LB-463). The book had Clavia move the status itself when it starts work, and nothing does. Should the status move, and to what?
options: [Clavia moves it to Drafting when it publishes its first draft (recommended); the status stays New until a person moves it]
recommended: Clavia moves it to Drafting when it publishes its first draft
default_if_no_answer: the status stays New until a person moves it
door: two-way
who: Aashima Chopra
status: answered
answer: the status stays New (pm:answers.md "The status would remain as 'New'"); nothing changes in the code or on the backend
```

```question
id: q.legal-activity-update-field-who-may-change-status-assignee-done
blocks: [legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change, screen.intake-list.status-option, screen.intake-list.assignee-option, screen.intake-list.row-mark-completed, screen.request-page.assignee-option, screen.request-page.more-mark-completed, screen.request-page.status-option-cancelled]
ask: Who may change a request's status, assign it, and mark it completed? The book says three things today. The screen rows for those controls list only lawyers and legal admins, but their only source is the app's code. This action's who_may lists the requester as well. And dec.2026-10-31.intake-people-are-platform-users lets any signed-in user change any field of any request until roles exist, which is what the server and the screens do now: a requester sees the status menu, the assignee picker and Mark as Completed on their own requests, and the server takes the change. No PM answer says who may do these three things.
options: [only lawyers and legal admins: the controls are hidden from everyone else, as Delete already is, and once roles exist the server refuses anyone else too; lawyers and legal admins, and the requester on their own request; any signed-in user, as today, until roles exist]
recommended: only lawyers and legal admins: the controls are hidden from everyone else, as Delete already is, and once roles exist the server refuses anyone else too
default_if_no_answer: any signed-in user, as today, until roles exist
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: neither the recommended option nor the others — pm:answers.md "Status and Mark as Completed: legal admin and the assignee. Assigned to: legal admin only". The due date goes with the status (pm:answers.md "Every other field the list lets you edit (the due date): legal admin and the assignee"). Decided in dec.2026-11-02.who-may-change-a-request; the rule is legal-activity.legal-intake-update-field.r.status-done-and-due-are-the-assignees-and-assigning-is-an-admins
```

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
answer: the first option — pm:answers.md "there is no Undo on a status change to Cancelled or to Signed", with pm:answers.md "the move is written, the activity line stands, and the only way back is to set the status again by hand". The recommended option was not taken: no confirmation step is asserted here either, so this answer settles the Undo and nothing else. It had been put to the senior lead twice and he could not settle it, because both times he said to accept Apoorva's stance and she had none on this point; she has one now, dated 2026-10-30, and dec.2026-10-30.the-senior-lead-is-the-final-word is where that round trip is recorded. The cost is the irreversible half, stated in full beside the rule and quoted onto it: pm:answers.md "a mis-click on Cancelled destroys real work that nobody can get back". Section 4.3 of the 2026-10-30 Intake spec asks for the opposite and the senior lead was not asked about it, so no claim is made about which authority would win; a later dispute about the spec's Undo is unsettled and would need asking afresh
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
status: answered
answer: the recommended option — pm:answers.md "yes, both should write a line". Both the main document and the obligations are to write an activity line like the other eighteen; neither does today
```

```question
id: q.legal-activity-update-field-other-waits
blocks: [legal-activity.legal-intake-update-field~legal-request.s.waiting-on-legal, legal-activity.legal-intake-update-field~legal-request.s.waiting-on-counterparty]
ask: When a request leaves Waiting, `Legal Intake | Update Field` once cleared the side it waits on only when that side was the person who asked, so a wait on legal or on the other side stayed stored after the status had moved on. Should leaving Waiting clear any side?
options: [yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it (recommended); no: only the requester's wait is cleared, as it was; the side is kept as a record of the last wait, and screens show it only while the status is Waiting]
recommended: yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it
default_if_no_answer: yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: "yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it. Decided as a two-way door in dec.2026-10-29.leaving-waiting-clears-any-side, and built: the run now clears any side and writes the second line, which is legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step and legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries"
```

```question
id: q.legal-activity-update-field-half-done
blocks: [legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps]
ask: `Legal Intake | Update Field` writes the request's columns and then the thread lines, as two writes. If the lines fail after the columns are written, the change stands with nothing on the thread saying who made it or when, and a thread line is written once so it cannot be put right afterwards. What should happen?
options: [the field change stands and the line is written again until it lands, so the thread catches up (recommended); the field change is undone and the person is told the change failed; nothing: a change with no line is accepted]
recommended: the field change stands and the line is written again until it lands, so the thread catches up
default_if_no_answer: the field change stands and the line is written again until it lands, so the thread catches up
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68), with the PM, Apoorva Ankit
status: answered
answer: the PM defers this to the owning team — pm:answers.md "developers' call". Neither of the other two options is taken; the recommended option stands as what the team builds against, not as something the book asserts is already true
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
status: answered
answer: the recommended option, in the PM's own words — pm:answers.md "will not change in mid negotiation or mid request". The ladder is worked out again only while the request is still on its first rung, and is frozen after that
```

```question
id: q.legal-activity-update-field-how-a-test-sees-the-two-writes
blocks: [legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps]
ask: The rule says Update Field writes the request's columns first and the activity lines after, as two writes, so a run that stops between them leaves the change with no line. A test on the tenant cannot make the line write fail after the columns are written (it may not change code, the clock or shared data), so no test can see what such a run leaves. What must the book say so a test can see it?
options: [a row reads the saved Update Field automation as stored: the columns are written by one step and the lines by a later step, in that order | engineering adds a test-only switch on the QA tenant that makes the line write fail once, and the book names it, so a row sees the changed request with no line on its Activity tab | the rule stays a build rule with no proof row, and the book says why]
recommended: a row reads the saved Update Field automation as stored: the columns are written by one step and the lines by a later step, in that order
default_if_no_answer: a row reads the saved Update Field automation as stored: the columns are written by one step and the lines by a later step, in that order
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-activity-update-field-how-a-request-reaches-clavia
blocks: [legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work]
ask: The rule says a request the rules gave to Clavia stays at New when Clavia publishes its first draft. Its example needs a request routed to Clavia end to end by a routing rule, but Part 1 ships with the routing rules switched off (legal-activity.r.the-routing-line-is-kept-and-not-shown), and the book gives no other way for a request to go to Clavia or for Clavia to start drafting it. So no test can reach the state the rule speaks of. How does a request reach Clavia in Part 1?
options: [nothing does in Part 1: the rule moves to the feature that switches the routing rules on, and gets its proof row there | the PM names another way a request goes to Clavia in Part 1 (a control, a request type, or a setting), and the book adds it so a row can start from it]
recommended: nothing does in Part 1: the rule moves to the feature that switches the routing rules on, and gets its proof row there
default_if_no_answer: wait
door: one-way
level: edge
who: product
status: open
answer: none
```
