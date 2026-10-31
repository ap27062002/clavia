---
id: obj-lb-request.lb-intake-change-status
kind: action
thing: obj-lb-request
verb: update
title: Move a request's status or stage
who_may: [actor.lawyer, actor.legal-admin, actor.requester, actor.clavia]
started_from: [screen.intake-list.status-option, screen.intake-list.row-mark-completed, screen.intake-list.row-reopen, screen.request-page.more-mark-completed, screen.request-page.status-option-cancelled]
started_by: []
touches: []
writes_fields: [obj-lb-request.f.status, obj-lb-request.f.stage, obj-lb-request.f.stage-index, obj-lb-request.f.updated-at, obj-lb-request.f.waiting-on, obj-lb-request.f.completed-at]
writes_history: [kind.obj-lb-request-activity-kind.status]
edits_kinds: []
status: removed
old_ids: [obj-lb-request.lb-intake-change-status.r.stamps-and-clears-the-finish-time]
---

# Move a request's status or stage

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-request-lb-intake-change-status.md](../../answers/obj-lb-request-lb-intake-change-status.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Retired here does not mean gone from the repo.** `LB | intake.change_status` is still on disk at
saved version 1, which is still the live workflow version
(`be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:25 "workflowVersion"`), and every
quote on this page still resolves against it. The only thing that moved is who calls it: a status
move is written by `Legal Intake | Update Field` now, through its `status` case
(`fe:data/intakeActions.ts:3 "LB-72: Intake writes go to the agent team"`), and the five retired
intake runs are kept on disk until a later ticket removes them
(`fe:data/automationTypes.ts:33 "The five retired intake automations"`).

Read `status: removed` on this page as **this is not how Intake moves a status now**. It is the
record of the run that used to, kept because nine of the rules below carry PM rulings the move did
not unmake. A reader who finds the automation in the repo has found what this page describes. What
moves a status now is `legal-activity.legal-intake-update-field`, under
chg.2026-10-29.intake-moves-to-legal-objects, and all nine of those PM rulings are carried onto that
page under new ids, so nothing below is the only copy of a decision.

Somebody in legal picks a status from the menu on a request, or chooses Mark as Completed on a list row. Reopen was a fifth start when this page was written; LB-100 took it off the row menu, which is what q.obj-lb-request-reopen-a-done-request asked for. Two of the five controls that start it are targets with no code yet: Mark as Completed on the request menu, which is a shortcut to a move the app already makes, and Cancelled on the status menu, which needs a stored value the record does not have. One automation checks the move against the allowed moves and against the request's own stage ladder, writes the status, the stage and the stage index, sets or clears which side the work is waiting on, stamps or clears the completion time, and puts one entry on the activity thread.

## 2. Rules

#### obj-lb-request.lb-intake-change-status.r.writes-the-move · An allowed move is written and logged
**When** a move the allowed moves and the stage ladder both accept is asked for, **the system shall** store the new status, the new stage and its index, stamp the time of the write, and put one entry on the activity thread saying what moved.

```rule
id: obj-lb-request.lb-intake-change-status.r.writes-the-move
ears: event
uses: [obj-lb-request.f.status, obj-lb-request.f.stage, obj-lb-request.f.stage-index, obj-lb-request.f.updated-at, obj-lb-request.c.status-move-allowed, obj-lb-request.c.stage-in-ladder]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.marked-completed]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "newIndex = (ladder.indexOf(wantStage)) as Long"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:1121 "properties.stage_index"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:1471 "Log the status activity"
```

#### obj-lb-request.lb-intake-change-status.r.refuses-a-move-that-is-not-allowed · A move the list of allowed moves does not hold is refused
**If** the asked-for status is not one the request's own status may move to, **then the system shall** refuse, name both statuses in its message and write nothing at all; a Done request may therefore move nowhere.

```rule
id: obj-lb-request.lb-intake-change-status.r.refuses-a-move-that-is-not-allowed
ears: unwanted
uses: [obj-lb-request.c.status-move-allowed]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.reopen-is-refused]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "cannot move to"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "'done': []"
```

#### obj-lb-request.lb-intake-change-status.r.refuses-a-stage-off-the-ladder · A stage that is not a rung of this pipeline is refused
**If** the asked-for stage is not one of the rungs the request's pipeline declares, or the request's pipeline is not one of the five that have a ladder, **then the system shall** refuse, list the stages it would accept and write nothing.

```rule
id: obj-lb-request.lb-intake-change-status.r.refuses-a-stage-off-the-ladder
ears: unwanted
uses: [obj-lb-request.c.stage-in-ladder, obj-lb-request.f.pipeline]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.signing-on-an-advice-ask]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "Allowed stages: "
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "which has no stage ladder"
```

#### obj-lb-request.lb-intake-change-status.r.clavia-moves-it-when-it-starts-work · Clavia moves the status itself when it begins work
**When** Clavia begins work on a request a routing rule handed it, **the system shall** move that request's status to In progress itself, with nobody clicking anything, so the header stops saying New while the thread says Clavia has taken it on; where a lawyer handles the request instead, obj-lb-request.lb-intake-change-status.r.the-assignee-moves-it-by-hand is what moves it.

```rule
id: obj-lb-request.lb-intake-change-status.r.clavia-moves-it-when-it-starts-work
ears: event
uses: [obj-lb-request.f.status, obj-lb-request.f.handling]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.clavia-moves-it-to-in-progress]
proofs: []
sources:
  - pm:answers.md:13 "Clavia moves it itself when it starts work"
```

#### obj-lb-request.lb-intake-change-status.r.the-assignee-moves-it-by-hand · On a request a lawyer handles, the assignee moves the status themselves
**While** a request's handling gives the work to a lawyer rather than to Clavia, **the system shall** leave its status for the assignee to move with the status control when they start on it, so a lawyer-handled request does not sit at New with nothing to move it.

```rule
id: obj-lb-request.lb-intake-change-status.r.the-assignee-moves-it-by-hand
ears: state
uses: [obj-lb-request.f.status, obj-lb-request.f.handling, obj-lb-request.f.assignee]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.the-assignee-moves-it-herself]
proofs: []
sources:
  - pm:answers.md:13 "on a request a lawyer handles, where Clavia never starts, the assignee moves it by hand with the status control"
```

#### obj-lb-request.lb-intake-change-status.r.refuses-when-the-status-moved-under-it · A move whose starting status changed while the run was deciding is refused
**When** a move is about to be written, **the system shall** read the request again, and **if** its status is no longer the one the move was decided against, **then it shall** refuse and write nothing, so of two people moving one request at the same moment the second is told rather than silently overwriting the first.

```rule
id: obj-lb-request.lb-intake-change-status.r.refuses-when-the-status-moved-under-it
ears: complex
uses: [obj-lb-request.f.status, obj-lb-request.c.status-move-allowed]
cases: [same-time]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.second-mover-is-refused]
proofs: []
sources:
  - pm:answers.md:16 "the second run reads the request again just before it writes and refuses when the status has moved under it"
```

#### obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time · A stage moves one rung at a time, and the last rung is final
**When** a stage move is asked for, **the system shall** accept only the rung after the one the request is on or the one before it, and **shall** refuse any move off the last rung of the ladder, so a stage is guarded the way a status already is.

```rule
id: obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time
ears: event
uses: [obj-lb-request.f.stage, obj-lb-request.f.stage-index, obj-lb-request.c.stage-in-ladder]
cases: []
states: [obj-lb-request.s.stage-signed]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.signed-is-final-once-guarded]
proofs: []
sources:
  - pm:answers.md:20 "a stage may move to the next rung, or back one rung, and the last rung of a ladder is final"
```

#### obj-lb-request.lb-intake-change-status.r.a-move-backwards-warns-first · Moving a request backwards warns the person first
**When** a move would take a request to an earlier stage or back to an earlier status, **the system shall** warn the person that they are moving it back and let them stop, before anything is written.

```rule
id: obj-lb-request.lb-intake-change-status.r.a-move-backwards-warns-first
ears: event
uses: [obj-lb-request.f.stage, obj-lb-request.f.status]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.a-step-back-is-warned]
proofs: []
sources:
  - pm:answers.md:20 "any move backwards, of a stage or of a status, warns the person first that they are moving it back"
```

#### obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards · A stage may be set to any rung of its own ladder, in any direction
**When** a stage on the request's own ladder is asked for, **the system shall** write it and its index whatever rung the request is on now, so a Signed request may be sent back to Intake and walk its ladder backwards with no warning; no screen can send a stage at all, because the only control that moves a request sends a status by itself. obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time and obj-lb-request.lb-intake-change-status.r.a-move-backwards-warns-first are what must replace this.

```rule
id: obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards
ears: event
uses: [obj-lb-request.f.stage, obj-lb-request.f.stage-index, obj-lb-request.c.stage-in-ladder]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.signed-sent-back-to-intake]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "} else if (!wantStage.isEmpty() && !ladder.contains(wantStage)) {"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "newIndex = (ladder.indexOf(wantStage)) as Long"
  - fe:clavia/intake/common.tsx:194 "const move = async (r: RequestRow, status: RequestStatus)"
```

#### obj-lb-request.lb-intake-change-status.r.needs-something-to-change · A call that would change nothing writes nothing
**If** no status, stage or waiting side is given, or every value given is the one already stored, **then the system shall** write nothing, write no activity entry, and say that nothing changed.

```rule
id: obj-lb-request.lb-intake-change-status.r.needs-something-to-change
ears: unwanted
uses: [obj-lb-request.f.status]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.same-status-again]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:470 "Give at least one of status, stage or waiting_on"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "Nothing changed."
```

#### obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side · A side given is stored, and leaving Waiting clears it
**When** a move names which side the work sits with, **the system shall** store that side, and **if** the same move takes the status out of Waiting, **then it shall** clear the stored side instead and ignore the side it was given.

```rule
id: obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side
ears: complex
uses: [obj-lb-request.f.waiting-on]
cases: []
states: [obj-lb-request.s.waiting-for-requester, obj-lb-request.s.waiting-for-legal]
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.waiting-on-the-requester, obj-lb-request.lb-intake-change-status.x.waiting-on-legal-cleared]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "} else if (!wantWaiting.isEmpty()) {"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "clearWaiting = 'yes'"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "is not allowed. Use requester or legal"
```

#### obj-lb-request.lb-intake-change-status.r.a-side-needs-the-waiting-status · A side may only be stored on a request that is Waiting
**If** a move names a side to wait on while the request is not Waiting and the same move does not put it into Waiting, **then the system shall** refuse the move and store nothing, so no request carries a side it is waiting on while nobody has started it.

```rule
id: obj-lb-request.lb-intake-change-status.r.a-side-needs-the-waiting-status
ears: unwanted
uses: [obj-lb-request.f.waiting-on, obj-lb-request.f.status]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.a-side-on-a-new-request-is-refused]
proofs: []
sources:
  - pm:answers.md:15 "refuse a side unless the same move puts the status into Waiting, or the status is already Waiting"
```

#### obj-lb-request.lb-intake-change-status.r.the-waiting-side-needs-no-waiting-status · Today a side can be stored on a request nobody has started
**If** a move names a side to wait on without moving the status into Waiting, **then the system shall** store that side anyway, so a New request can carry a side it is waiting on, and the person who asked is told legal is waiting on them on work nobody has picked up; obj-lb-request.lb-intake-change-status.r.a-side-needs-the-waiting-status is what must replace this.

```rule
id: obj-lb-request.lb-intake-change-status.r.the-waiting-side-needs-no-waiting-status
ears: unwanted
uses: [obj-lb-request.f.waiting-on, obj-lb-request.f.status]
cases: []
states: [obj-lb-request.s.waiting-for-requester]
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.waiting-side-on-a-new-request]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "} else if (!wantWaiting.isEmpty()) {"
  - fe:clavia/intake/RequesterPortal.tsx:159 "waiting_on === 'requester'"
```

#### obj-lb-request.lb-intake-change-status.r.leaving-waiting-writes-two-entries · Leaving Waiting writes two entries, the move and the side let go
**When** a request leaves Waiting, **the system shall** write two entries on the activity thread: one saying which status it moved to, and one saying who is no longer being waited on.

```rule
id: obj-lb-request.lb-intake-change-status.r.leaving-waiting-writes-two-entries
ears: event
uses: [obj-lb-request.f.waiting-on, obj-lb-request.f.status]
cases: []
states: [obj-lb-request.s.waiting-for-legal]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.two-entries-on-leaving-waiting]
proofs: []
sources:
  - pm:answers.md:24 "say both, as two entries: one for the status move and one saying who is no longer being waited on"
```

#### obj-lb-request.lb-intake-change-status.r.leaving-waiting-reads-as-the-new-status · Today leaving Waiting is logged as the status it moved to and nothing more
**When** a request leaves Waiting, **the system shall** write the thread line for the status it moved to, and the line written for a cleared side is reached only when the status does not change, which the clearing itself requires, so no request's thread ever reads that it is no longer waiting.

```rule
id: obj-lb-request.lb-intake-change-status.r.leaving-waiting-reads-as-the-new-status
ears: event
uses: [obj-lb-request.f.waiting-on, obj-lb-request.f.status]
cases: []
states: [obj-lb-request.s.waiting-for-legal]
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.waiting-on-legal-cleared]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "def leavingWaiting = (curStatus == 'waiting' && newStatus != 'waiting')"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "what = 'no longer waiting'"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "what = 'moved to ' + (STATUS_LABEL[newStatus]"
```

#### obj-lb-request.lb-intake-change-status.r.stamps-the-finish-time · Becoming Done stamps the finish time
**When** a request becomes Done from a status that was not Done, **the system shall** stamp the time it finished, and that stamp then stands, because the allowed moves give Done no onward move.

```rule
id: obj-lb-request.lb-intake-change-status.r.stamps-the-finish-time
ears: event
uses: [obj-lb-request.f.completed-at, obj-lb-request.c.status-move-allowed]
cases: []
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.finish-time-stamped]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "setCompleted = 'yes'"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:1342 "properties.completed_at"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:1356 "Stamp completed at"
```

#### obj-lb-request.lb-intake-change-status.r.clearing-the-finish-time-is-unreachable · The branch that clears the finish time can never run
**If** a request were to leave Done, **then the system shall** clear its finish time; no allowed move takes a request out of Done and q.obj-lb-request-reopen-a-done-request settled that none ever will, so this branch of the automation is dead code to be taken out rather than a gap to be filled.

```rule
id: obj-lb-request.lb-intake-change-status.r.clearing-the-finish-time-is-unreachable
ears: unwanted
uses: [obj-lb-request.f.completed-at, obj-lb-request.c.status-move-allowed]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.finish-time-never-cleared]
proofs: []
sources:
  - pm:answers.md:12 "Done is the end, and Reopen is taken off the row menu"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "clearCompleted = 'yes'"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "'done': []]"
```

#### obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target · Cancelling a request is a target, not something the store can hold
**When** somebody cancels a request that is New, In progress or Waiting, **the system shall** store a cancelled status, clear the waiting side and log the cancellation on the activity thread, and **if** the request is Done, **then it shall** refuse; today it can do none of this, because the object declares four statuses and none of them is cancelled, so every such move is refused as a status that is not a status.

```rule
id: obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target
ears: complex
uses: [obj-lb-request.f.status, obj-lb-request.c.status-move-allowed]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [obj-lb-request.lb-intake-change-status.x.cancel-today-is-refused]
proofs: []
sources:
  - pm:answers.md:14 "allow it from New, In progress and Waiting but not from Done"
  - be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_2.json:921 "is not a status. Allowed"
```

## 3. Examples

```example
id: obj-lb-request.lb-intake-change-status.x.marked-completed
rules: [obj-lb-request.lb-intake-change-status.r.writes-the-move]
case: outside
states: []
given:
  - RQ-1052 is In progress at stage Drafting in the draft pipeline
  - Tom is a lawyer
when: Tom chooses Mark as Completed on the RQ-1052 row
then:
  - RQ-1052 is Done, its finish time is stamped and the write time is stamped
  - one entry appears on its activity thread saying it moved to Done
  - the person who asked sees the change on their own view of the request
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.reopen-is-refused
rules: [obj-lb-request.lb-intake-change-status.r.refuses-a-move-that-is-not-allowed]
case: outside
states: []
given:
  - RQ-1052 is Done
when: Tom chooses Reopen on the RQ-1052 row, which asks for In progress
then:
  - the run refuses and writes nothing
  - the message says RQ-1052 is Done and cannot move to In progress
  - RQ-1052 is still Done, and its finish time still stands
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.signing-on-an-advice-ask
rules: [obj-lb-request.lb-intake-change-status.r.refuses-a-stage-off-the-ladder]
case: outside
states: []
given:
  - RQ-1070 is an advice ask, so its pipeline is advice and its rungs are Intake, Research and Answered
when: a caller asks for stage Signing on RQ-1070
then:
  - the run refuses and writes nothing
  - the message lists intake, research and answered as the stages it would accept
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.same-status-again
rules: [obj-lb-request.lb-intake-change-status.r.needs-something-to-change]
case: same-time
states: []
given:
  - RQ-1052 is In progress at stage Drafting
when: a caller asks for In progress again
then:
  - nothing is written and no activity entry is added
  - the message says the request is already In progress at stage Drafting
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.waiting-on-the-requester
rules: [obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side]
case: outside
states: [obj-lb-request.s.waiting-for-requester]
given:
  - RQ-1052 is In progress, and legal needs the purpose before it can draft
when: Tom moves RQ-1052 to Waiting on the requester
then:
  - RQ-1052 is Waiting and the stored side is the requester
  - the activity thread says it is waiting on the requester
  - Ana's own view of the request tells her legal is waiting on her
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.waiting-on-legal-cleared
rules: [obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side, obj-lb-request.lb-intake-change-status.r.leaving-waiting-reads-as-the-new-status]
case: outside
states: [obj-lb-request.s.waiting-for-legal]
given:
  - RQ-1052 is Waiting with the stored side set to legal
when: Tom moves RQ-1052 to In progress
then:
  - the stored side is cleared, so nothing says the work is still held up
  - the activity thread says it moved to In progress, and never that it is no longer waiting
  - Ana's own view no longer says anybody is being waited on
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.signed-sent-back-to-intake
rules: [obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards]
case: outside
states: []
given:
  - RQ-1052 is at stage Signed in the draft pipeline, with a stage index of four
when: a caller asks for stage Intake on RQ-1052, sending no status
then:
  - the stage is written as Intake and the index as zero
  - one entry appears on the thread saying it moved to Intake
  - the requester view's tracker draws Intake again, as though the signing had not happened
  - no screen could have asked for this: the only control that moves a request sends a status
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.finish-time-stamped
rules: [obj-lb-request.lb-intake-change-status.r.stamps-the-finish-time]
case: time
states: []
given:
  - RQ-1052 is Waiting and carries no finish time
when: Tom moves RQ-1052 to Done
then:
  - the finish time is stamped with the moment of the write
  - the Completed column on the list shows that moment
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.finish-time-never-cleared
rules: [obj-lb-request.lb-intake-change-status.r.clearing-the-finish-time-is-unreachable]
case: time
states: []
given:
  - RQ-1052 is Done and carries a finish time
when: anybody asks for any of the other three statuses on it
then:
  - every one of those moves is refused, so nothing is written
  - the finish time still stands, and the branch written to clear it never runs
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.waiting-side-on-a-new-request
rules: [obj-lb-request.lb-intake-change-status.r.the-waiting-side-needs-no-waiting-status]
case: outside
states: [obj-lb-request.s.waiting-for-requester]
given:
  - RQ-1052 is New, with nobody on it
when: a caller passes the requester as the side to wait on, and no status
then:
  - the stored side becomes the requester, and the status is still New
  - Ana's own view of RQ-1052 tells her legal is waiting on her, on work nobody has picked up
  - the Intake list still counts RQ-1052 as new and unstarted
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.the-assignee-moves-it-herself
rules: [obj-lb-request.lb-intake-change-status.r.the-assignee-moves-it-by-hand]
case: who-may
states: []
given:
  - RQ-1070 is New, and the rule that fitted set its handling to a lawyer and gave it to Priya
when: Priya opens RQ-1070 and picks In progress from the status menu
then:
  - RQ-1070 is In progress, moved by Priya through the control that exists today
  - no automation moved it, because Clavia never starts on a request a lawyer handles
  - until she does, RQ-1070 reads New, which is true of it: nobody has started
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.clavia-moves-it-to-in-progress
rules: [obj-lb-request.lb-intake-change-status.r.clavia-moves-it-when-it-starts-work]
case: outside
states: []
given:
  - RQ-1052 is New, and a routing rule has just handed it to Clavia end to end
when: Clavia starts drafting it
then:
  - RQ-1052 is In progress, moved by Clavia and not by a person
  - the thread and the header agree: both say the work has been taken on
  - Ana's own view stops saying it is waiting to be picked up by legal
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.a-side-on-a-new-request-is-refused
rules: [obj-lb-request.lb-intake-change-status.r.a-side-needs-the-waiting-status]
case: outside
states: []
given:
  - RQ-1052 is New, with nobody on it
when: a caller passes the requester as the side to wait on, and no status
then:
  - the move is refused and nothing is written
  - the same call with the status set to Waiting is accepted, and stores the side
  - Ana is never told legal is waiting on her on work nobody has started
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.second-mover-is-refused
rules: [obj-lb-request.lb-intake-change-status.r.refuses-when-the-status-moved-under-it]
case: same-time
states: []
given:
  - RQ-1052 is In progress, and Tom and Priya both open the status menu on it
when: Tom moves it to Done and Priya, a moment later, moves it to Waiting
then:
  - Tom's move is written
  - Priya's run reads the request again, finds it Done rather than In progress, and refuses
  - Priya is told the status moved under her, and one entry stands on the thread rather than two
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.signed-is-final-once-guarded
rules: [obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time]
case: outside
states: [obj-lb-request.s.stage-signed]
given:
  - RQ-1052 is at stage Signing in the draft pipeline
when: a caller asks for Signed, and then asks to go back to Negotiation
then:
  - the move to Signed is accepted, because it is the next rung
  - the move off Signed is refused, because it is the last rung of that ladder
  - a request at Negotiation asked for Intake is also refused, because Intake is two rungs back
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.a-step-back-is-warned
rules: [obj-lb-request.lb-intake-change-status.r.a-move-backwards-warns-first]
case: outside
states: []
given:
  - RQ-1052 is In progress at stage Negotiation
when: Tom moves it back to Drafting, and on another request moves the status from Waiting back to In progress
then:
  - each time he is warned that he is moving it back, and can stop
  - nothing is written until he goes on
  - a forward move, and a move to Done, are written with no warning
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.two-entries-on-leaving-waiting
rules: [obj-lb-request.lb-intake-change-status.r.leaving-waiting-writes-two-entries]
case: outside
states: [obj-lb-request.s.waiting-for-legal]
given:
  - RQ-1052 is Waiting with the stored side set to legal
when: Tom moves RQ-1052 to In progress
then:
  - one entry says it moved to In progress
  - a second entry says legal is no longer being waited on
  - Ana's own view shows the move and no longer says anybody is being waited on
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.cancel-today-is-refused
rules: [obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target]
case: outside
states: []
given:
  - RQ-1052 is New, and the business has dropped the ask
when: a caller asks for the status cancelled
then:
  - the run refuses and writes nothing, because cancelled is not one of the four statuses the object declares
  - the request stays New, so the list still counts it as open work for legal
proof: none
```

```example
id: obj-lb-request.lb-intake-change-status.x.link-guesser-refused
rules: [obj-lb-request.r.who-may]
case: who-may
states: []
given:
  - actor.link-guesser has guessed the address of RQ-1052, which Ana submitted and they did not
  - the guesser is signed in as a requester
when: the guesser calls this automation to move RQ-1052 to Done
then:
  - the run refuses and writes nothing
  - the message says a requester did not submit RQ-1052, so they may not act on it
  - RQ-1052 is unchanged, and its activity thread gains no entry
proof: none
```

## 4. Ripple
None: this action writes fields of the request itself and an entry on its activity thread. It stores no id of another record, so it names no link.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-request.lb-intake-change-status~obj-lb-request.s.waiting-for-requester | obj-lb-request.s.waiting-for-requester | clear | the person who asked is put into the wait when the move names them, and taken out of it when the status leaves Waiting; their own view of the request changes with it | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side | today | see obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |
| obj-lb-request.lb-intake-change-status~obj-lb-request.s.waiting-for-legal | obj-lb-request.s.waiting-for-legal | clear | legal is shown as the side being waited on, and the mark is cleared when the status leaves Waiting | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side | today | see obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-request.lb-intake-change-status.k.same-time | same-time | obj-lb-request.lb-intake-change-status.r.refuses-when-the-status-moved-under-it |
| obj-lb-request.lb-intake-change-status.k.copy | copy | n/a: a request is never copied, so a move is never copied either |
| obj-lb-request.lb-intake-change-status.k.outside | outside | obj-lb-request.lb-intake-change-status.x.waiting-side-on-a-new-request |
| obj-lb-request.lb-intake-change-status.k.who-may | who-may | obj-lb-request.r.who-may |
| obj-lb-request.lb-intake-change-status.k.time | time | obj-lb-request.lb-intake-change-status.x.finish-time-stamped |
| obj-lb-request.lb-intake-change-status.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open |
| obj-lb-request.lb-intake-change-status.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request.lb-intake-change-status.t.reopen | screen.intake-list.row-reopen | Reopen | the finding this row carried was that the item was offered on every request that is not open, including a cancelled one, while Done is the end of the allowed moves, so pressing it could only ever end in a refusal. It has been acted on: q.obj-lb-request-reopen-a-done-request settled that the item comes off the row menu rather than the move being opened up, and LB-100 took it off, so a closed row's menu now offers only Open. There is no such control left to match | obj-lb-request.lb-intake-change-status.r.refuses-a-move-that-is-not-allowed | no |
| obj-lb-request.lb-intake-change-status.t.status-menu | screen.intake-list.status-option | New, In progress, Waiting, Done | the menu offers all four whatever the request stands at, and three of the four are refused from Done, so the menu offers moves that cannot be made | obj-lb-request.lb-intake-change-status.r.refuses-a-move-that-is-not-allowed | no |
| obj-lb-request.lb-intake-change-status.t.waiting-side | screen.intake-list.status-option | Waiting | the menu never asks which side the work is waiting on, so a move to Waiting from a screen leaves the stored side as it was | obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side | no |
| obj-lb-request.lb-intake-change-status.t.cancelled | screen.request-page.status-option-cancelled | Cancelled | was a target: this record's stored statuses hold no cancelled value, which q.obj-lb-request-cancelled-stored settled is to be added, and nothing added it here. The item itself is no longer missing — the status menu now offers Cancelled against the live record, so what it writes and what refuses it are settled on legal-activity.legal-intake-update-field | obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target | no |

## 8. Open questions

```question
id: q.obj-lb-request-stage-moves-one-way
blocks: [obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards, obj-lb-request.s.stage-signed, obj-lb-request.s.stage-answered, obj-lb-request.s.stage-notice-sent]
ask: The stage is checked only for belonging to the request's own ladder, so a Signed request can be sent back to Intake and the index rewritten. The status has a table of allowed moves and the stage has nothing of the kind. Should a stage move be guarded, and should any rung be final?
options: [guard it like the status: a stage may move to the next rung, or back one rung, and the last rung of a ladder is final; guard it one way only: a stage may never move to a lower index, so the last rung is final; leave it unguarded, as the code does today, because sending work back a stage is a real thing legal does and the thread records it]
recommended: guard it like the status: a stage may move to the next rung, or back one rung, and the last rung of a ladder is final
default_if_no_answer: leave it unguarded, as the code does today, because sending work back a stage is a real thing legal does and the thread records it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: guard it like the status, with the last rung final, and warn the person first on any move backwards of a stage or of a status (pm:answers.md:20 "any move backwards, of a stage or of a status, warns the person first")
```

```question
id: q.obj-lb-request-thread-line-on-leaving-waiting
blocks: [obj-lb-request.lb-intake-change-status.r.leaving-waiting-reads-as-the-new-status, obj-lb-request.lb-intake-change-status.x.waiting-on-legal-cleared]
ask: The automation holds a thread line for a request that is no longer waiting, and no run can reach it: clearing the stored side requires the status to change, and the status line is chosen first. Should leaving Waiting say more than the new status?
options: [leave it as it is: the new status is what a reader needs, and the unreachable line should be taken out of the automation; say both, as two entries: one for the status move and one saying who is no longer being waited on; say it in one line, naming the status and the side that was cleared]
recommended: say it in one line, naming the status and the side that was cleared
default_if_no_answer: leave it as it is: the new status is what a reader needs, and the unreachable line should be taken out of the automation
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: say both, as two entries: one for the status move and one saying who is no longer being waited on (pm:answers.md:24 "one for the status move and one saying who is no longer being waited on")
```

```question
id: q.obj-lb-request-waiting-side-without-waiting
blocks: [obj-lb-request.lb-intake-change-status.r.the-waiting-side-needs-no-waiting-status, obj-lb-request.lb-intake-change-status.x.waiting-side-on-a-new-request]
ask: The stored side to wait on is written whenever a caller gives one, whatever the status is, and the requester view reads that side alone to say legal is waiting on them. Should a side be storable on a request that is not Waiting?
options: [refuse a side unless the same move puts the status into Waiting, or the status is already Waiting; keep storing it whatever the status, and make the requester view read the status as well as the side; keep storing it whatever the status, as the code does today, and say nothing more]
recommended: refuse a side unless the same move puts the status into Waiting, or the status is already Waiting
default_if_no_answer: keep storing it whatever the status, and make the requester view read the status as well as the side
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: refuse a side unless the same move puts the status into Waiting, or the status is already Waiting (pm:answers.md:15 "refuse a side unless the same move puts the status into Waiting")
```

```question
id: q.obj-lb-request-change-status-same-time
blocks: [obj-lb-request.lb-intake-change-status.k.same-time, obj-lb-request.lb-intake-change-status.r.writes-the-move]
ask: Two people move the same request at the same moment. The run reads the request, decides the move and then writes, with nothing holding the row in between, so the second write lands on top of the first and both get an activity entry. What should happen?
options: [the second write wins and both entries stay, as the code does today; the second run reads the request again just before it writes and refuses when the status has moved under it; the row is held for the length of the run, so the second caller waits and then sees the real current status]
recommended: the second run reads the request again just before it writes and refuses when the status has moved under it
default_if_no_answer: the second write wins and both entries stay, as the code does today
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the second run reads the request again just before it writes and refuses when the status has moved under it (pm:answers.md:16 "refuses when the status has moved under it")
```
