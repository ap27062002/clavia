---
id: book.answer-obj-lb-request-lb-intake-change-status
kind: generated
title: What happens when someone does this: Move a request's status or stage
status: generated
---

# What happens when: Move a request's status or stage

Action `obj-lb-request.lb-intake-change-status`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/obj-lb-request/lb-intake-change-status.md](../part-4-requests/obj-lb-request/lb-intake-change-status.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`), Clavia (`actor.clavia`).
- **Started from:** the Status kind on Request activity kinds.
- **Where the code starts it:** `screen.intake-list.status-option`, `screen.intake-list.row-mark-completed`, `screen.intake-list.row-reopen`, `screen.request-page.more-mark-completed`, `screen.request-page.status-option-cancelled`.
- **Its own rules:** 18 (18 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 2 rows.
- **At a glance:** people in obj-lb-request.s.waiting-for-legal → clear; people in obj-lb-request.s.waiting-for-requester → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

**Superseded: not what Intake does now.** The status menu and Mark as Completed call legal-activity.legal-intake-update-field. The old status automation is in the repo and never called. All nine rules the PM decided here moved to the new page under new ids; what remains below is marked removed.

Somebody in legal picks a status from the menu on a request, or chooses Mark as Completed or Reopen on a list row. Two of the five controls that start it are targets with no code yet: Mark as Completed on the request menu, which is a shortcut to a move the app already makes, and Cancelled on the status menu, which needs a stored value the record does not have. One automation checks the move against the allowed moves and against the request's own stage ladder, writes the status, the stage and the stage index, sets or clears which side the work is waiting on, stamps or clears the completion time, and puts one entry on the activity thread.

(from [part-4-requests/obj-lb-request/lb-intake-change-status.md](../part-4-requests/obj-lb-request/lb-intake-change-status.md))

## 2. Rules it follows

#### obj-lb-request.lb-intake-change-status.r.writes-the-move · An allowed move is written and logged
**When** a move the allowed moves and the stage ladder both accept is asked for, **the system shall** store the new status, the new stage and its index, stamp the time of the write, and put one entry on the activity thread saying what moved.
- Status: removed.
- Uses the test [obj-lb-request.c.status-move-allowed](../part-4-requests/obj-lb-request/00-about.md) (the status move is allowed): New may go to In progress; In progress may go to Waiting or Done; Waiting may go to In progress or Done; Done may go nowhere, so a reopen is the Waiting-to-In-progress move and not a Done-to-In-progress one. Under obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target the first three each gain Cancelled, and Done does not
- Uses the test [obj-lb-request.c.stage-in-ladder](../part-4-requests/obj-lb-request/00-about.md) (the stage belongs to this pipeline): the asked-for stage is one of the rungs the request's own pipeline declares, and the pipeline itself is one of the five the ladder table holds; the test is membership only, and asks nothing about which rung the request is on now
- Example obj-lb-request.lb-intake-change-status.x.marked-completed: Given RQ-1052 is In progress at stage Drafting in the draft pipeline; Tom is a lawyer. When Tom chooses Mark as Completed on the RQ-1052 row. Then RQ-1052 is Done, its finish time is stamped and the write time is stamped; one entry appears on its activity thread saying it moved to Done; the person who asked sees the change on their own view of the request.

#### obj-lb-request.lb-intake-change-status.r.refuses-a-move-that-is-not-allowed · A move the list of allowed moves does not hold is refused
**If** the asked-for status is not one the request's own status may move to, **then the system shall** refuse, name both statuses in its message and write nothing at all; a Done request may therefore move nowhere.
- Status: removed.
- Uses the test [obj-lb-request.c.status-move-allowed](../part-4-requests/obj-lb-request/00-about.md) (the status move is allowed): New may go to In progress; In progress may go to Waiting or Done; Waiting may go to In progress or Done; Done may go nowhere, so a reopen is the Waiting-to-In-progress move and not a Done-to-In-progress one. Under obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target the first three each gain Cancelled, and Done does not
- Example obj-lb-request.lb-intake-change-status.x.reopen-is-refused: Given RQ-1052 is Done. When Tom chooses Reopen on the RQ-1052 row, which asks for In progress. Then the run refuses and writes nothing; the message says RQ-1052 is Done and cannot move to In progress; RQ-1052 is still Done, and its finish time still stands.

#### obj-lb-request.lb-intake-change-status.r.refuses-a-stage-off-the-ladder · A stage that is not a rung of this pipeline is refused
**If** the asked-for stage is not one of the rungs the request's pipeline declares, or the request's pipeline is not one of the five that have a ladder, **then the system shall** refuse, list the stages it would accept and write nothing.
- Status: removed.
- Uses the test [obj-lb-request.c.stage-in-ladder](../part-4-requests/obj-lb-request/00-about.md) (the stage belongs to this pipeline): the asked-for stage is one of the rungs the request's own pipeline declares, and the pipeline itself is one of the five the ladder table holds; the test is membership only, and asks nothing about which rung the request is on now
- Example obj-lb-request.lb-intake-change-status.x.signing-on-an-advice-ask: Given RQ-1070 is an advice ask, so its pipeline is advice and its rungs are Intake, Research and Answered. When a caller asks for stage Signing on RQ-1070. Then the run refuses and writes nothing; the message lists intake, research and answered as the stages it would accept.

#### obj-lb-request.lb-intake-change-status.r.clavia-moves-it-when-it-starts-work · Clavia moves the status itself when it begins work
**When** Clavia begins work on a request a routing rule handed it, **the system shall** move that request's status to In progress itself, with nobody clicking anything, so the header stops saying New while the thread says Clavia has taken it on; where a lawyer handles the request instead, obj-lb-request.lb-intake-change-status.r.the-assignee-moves-it-by-hand is what moves it.
- Status: removed.
- Example obj-lb-request.lb-intake-change-status.x.clavia-moves-it-to-in-progress: Given RQ-1052 is New, and a routing rule has just handed it to Clavia end to end. When Clavia starts drafting it. Then RQ-1052 is In progress, moved by Clavia and not by a person; the thread and the header agree: both say the work has been taken on; Ana's own view stops saying it is waiting to be picked up by legal.

#### obj-lb-request.lb-intake-change-status.r.the-assignee-moves-it-by-hand · On a request a lawyer handles, the assignee moves the status themselves
**While** a request's handling gives the work to a lawyer rather than to Clavia, **the system shall** leave its status for the assignee to move with the status control when they start on it, so a lawyer-handled request does not sit at New with nothing to move it.
- Status: removed.
- Example obj-lb-request.lb-intake-change-status.x.the-assignee-moves-it-herself: Given RQ-1070 is New, and the rule that fitted set its handling to a lawyer and gave it to Priya. When Priya opens RQ-1070 and picks In progress from the status menu. Then RQ-1070 is In progress, moved by Priya through the control that exists today; no automation moved it, because Clavia never starts on a request a lawyer handles; until she does, RQ-1070 reads New, which is true of it: nobody has started.

#### obj-lb-request.lb-intake-change-status.r.refuses-when-the-status-moved-under-it · A move whose starting status changed while the run was deciding is refused
**When** a move is about to be written, **the system shall** read the request again, and **if** its status is no longer the one the move was decided against, **then it shall** refuse and write nothing, so of two people moving one request at the same moment the second is told rather than silently overwriting the first.
- Status: removed.
- Uses the test [obj-lb-request.c.status-move-allowed](../part-4-requests/obj-lb-request/00-about.md) (the status move is allowed): New may go to In progress; In progress may go to Waiting or Done; Waiting may go to In progress or Done; Done may go nowhere, so a reopen is the Waiting-to-In-progress move and not a Done-to-In-progress one. Under obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target the first three each gain Cancelled, and Done does not
- Example obj-lb-request.lb-intake-change-status.x.second-mover-is-refused: Given RQ-1052 is In progress, and Tom and Priya both open the status menu on it. When Tom moves it to Done and Priya, a moment later, moves it to Waiting. Then Tom's move is written; Priya's run reads the request again, finds it Done rather than In progress, and refuses; Priya is told the status moved under her, and one entry stands on the thread rather than two.

#### obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time · A stage moves one rung at a time, and the last rung is final
**When** a stage move is asked for, **the system shall** accept only the rung after the one the request is on or the one before it, and **shall** refuse any move off the last rung of the ladder, so a stage is guarded the way a status already is.
- Status: removed.
- Uses the test [obj-lb-request.c.stage-in-ladder](../part-4-requests/obj-lb-request/00-about.md) (the stage belongs to this pipeline): the asked-for stage is one of the rungs the request's own pipeline declares, and the pipeline itself is one of the five the ladder table holds; the test is membership only, and asks nothing about which rung the request is on now
- Example obj-lb-request.lb-intake-change-status.x.signed-is-final-once-guarded: Given RQ-1052 is at stage Signing in the draft pipeline. When a caller asks for Signed, and then asks to go back to Negotiation. Then the move to Signed is accepted, because it is the next rung; the move off Signed is refused, because it is the last rung of that ladder; a request at Negotiation asked for Intake is also refused, because Intake is two rungs back.

#### obj-lb-request.lb-intake-change-status.r.a-move-backwards-warns-first · Moving a request backwards warns the person first
**When** a move would take a request to an earlier stage or back to an earlier status, **the system shall** warn the person that they are moving it back and let them stop, before anything is written.
- Status: removed.
- Example obj-lb-request.lb-intake-change-status.x.a-step-back-is-warned: Given RQ-1052 is In progress at stage Negotiation. When Tom moves it back to Drafting, and on another request moves the status from Waiting back to In progress. Then each time he is warned that he is moving it back, and can stop; nothing is written until he goes on; a forward move, and a move to Done, are written with no warning.

#### obj-lb-request.lb-intake-change-status.r.a-stage-may-move-backwards · A stage may be set to any rung of its own ladder, in any direction
**When** a stage on the request's own ladder is asked for, **the system shall** write it and its index whatever rung the request is on now, so a Signed request may be sent back to Intake and walk its ladder backwards with no warning; no screen can send a stage at all, because the only control that moves a request sends a status by itself. obj-lb-request.lb-intake-change-status.r.a-stage-moves-one-rung-at-a-time and obj-lb-request.lb-intake-change-status.r.a-move-backwards-warns-first are what must replace this.
- Status: removed.
- Uses the test [obj-lb-request.c.stage-in-ladder](../part-4-requests/obj-lb-request/00-about.md) (the stage belongs to this pipeline): the asked-for stage is one of the rungs the request's own pipeline declares, and the pipeline itself is one of the five the ladder table holds; the test is membership only, and asks nothing about which rung the request is on now
- Example obj-lb-request.lb-intake-change-status.x.signed-sent-back-to-intake: Given RQ-1052 is at stage Signed in the draft pipeline, with a stage index of four. When a caller asks for stage Intake on RQ-1052, sending no status. Then the stage is written as Intake and the index as zero; one entry appears on the thread saying it moved to Intake; the requester view's tracker draws Intake again, as though the signing had not happened; no screen could have asked for this: the only control that moves a request sends a status.

#### obj-lb-request.lb-intake-change-status.r.needs-something-to-change · A call that would change nothing writes nothing
**If** no status, stage or waiting side is given, or every value given is the one already stored, **then the system shall** write nothing, write no activity entry, and say that nothing changed.
- Status: removed.
- Example obj-lb-request.lb-intake-change-status.x.same-status-again: Given RQ-1052 is In progress at stage Drafting. When a caller asks for In progress again. Then nothing is written and no activity entry is added; the message says the request is already In progress at stage Drafting.

#### obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side · A side given is stored, and leaving Waiting clears it
**When** a move names which side the work sits with, **the system shall** store that side, and **if** the same move takes the status out of Waiting, **then it shall** clear the stored side instead and ignore the side it was given.
- Status: removed.
- Example obj-lb-request.lb-intake-change-status.x.waiting-on-the-requester: Given RQ-1052 is In progress, and legal needs the purpose before it can draft. When Tom moves RQ-1052 to Waiting on the requester. Then RQ-1052 is Waiting and the stored side is the requester; the activity thread says it is waiting on the requester; Ana's own view of the request tells her legal is waiting on her.
- Example obj-lb-request.lb-intake-change-status.x.waiting-on-legal-cleared: Given RQ-1052 is Waiting with the stored side set to legal. When Tom moves RQ-1052 to In progress. Then the stored side is cleared, so nothing says the work is still held up; the activity thread says it moved to In progress, and never that it is no longer waiting; Ana's own view no longer says anybody is being waited on.

#### obj-lb-request.lb-intake-change-status.r.a-side-needs-the-waiting-status · A side may only be stored on a request that is Waiting
**If** a move names a side to wait on while the request is not Waiting and the same move does not put it into Waiting, **then the system shall** refuse the move and store nothing, so no request carries a side it is waiting on while nobody has started it.
- Status: removed.
- Example obj-lb-request.lb-intake-change-status.x.a-side-on-a-new-request-is-refused: Given RQ-1052 is New, with nobody on it. When a caller passes the requester as the side to wait on, and no status. Then the move is refused and nothing is written; the same call with the status set to Waiting is accepted, and stores the side; Ana is never told legal is waiting on her on work nobody has started.

#### obj-lb-request.lb-intake-change-status.r.the-waiting-side-needs-no-waiting-status · Today a side can be stored on a request nobody has started
**If** a move names a side to wait on without moving the status into Waiting, **then the system shall** store that side anyway, so a New request can carry a side it is waiting on, and the person who asked is told legal is waiting on them on work nobody has picked up; obj-lb-request.lb-intake-change-status.r.a-side-needs-the-waiting-status is what must replace this.
- Status: removed.
- Example obj-lb-request.lb-intake-change-status.x.waiting-side-on-a-new-request: Given RQ-1052 is New, with nobody on it. When a caller passes the requester as the side to wait on, and no status. Then the stored side becomes the requester, and the status is still New; Ana's own view of RQ-1052 tells her legal is waiting on her, on work nobody has picked up; the Intake list still counts RQ-1052 as new and unstarted.

#### obj-lb-request.lb-intake-change-status.r.leaving-waiting-writes-two-entries · Leaving Waiting writes two entries, the move and the side let go
**When** a request leaves Waiting, **the system shall** write two entries on the activity thread: one saying which status it moved to, and one saying who is no longer being waited on.
- Status: removed.
- Example obj-lb-request.lb-intake-change-status.x.two-entries-on-leaving-waiting: Given RQ-1052 is Waiting with the stored side set to legal. When Tom moves RQ-1052 to In progress. Then one entry says it moved to In progress; a second entry says legal is no longer being waited on; Ana's own view shows the move and no longer says anybody is being waited on.

#### obj-lb-request.lb-intake-change-status.r.leaving-waiting-reads-as-the-new-status · Today leaving Waiting is logged as the status it moved to and nothing more
**When** a request leaves Waiting, **the system shall** write the thread line for the status it moved to, and the line written for a cleared side is reached only when the status does not change, which the clearing itself requires, so no request's thread ever reads that it is no longer waiting.
- Status: removed.
- Example obj-lb-request.lb-intake-change-status.x.waiting-on-legal-cleared: Given RQ-1052 is Waiting with the stored side set to legal. When Tom moves RQ-1052 to In progress. Then the stored side is cleared, so nothing says the work is still held up; the activity thread says it moved to In progress, and never that it is no longer waiting; Ana's own view no longer says anybody is being waited on.

#### obj-lb-request.lb-intake-change-status.r.stamps-the-finish-time · Becoming Done stamps the finish time
**When** a request becomes Done from a status that was not Done, **the system shall** stamp the time it finished, and that stamp then stands, because the allowed moves give Done no onward move.
- Status: removed.
- Uses the test [obj-lb-request.c.status-move-allowed](../part-4-requests/obj-lb-request/00-about.md) (the status move is allowed): New may go to In progress; In progress may go to Waiting or Done; Waiting may go to In progress or Done; Done may go nowhere, so a reopen is the Waiting-to-In-progress move and not a Done-to-In-progress one. Under obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target the first three each gain Cancelled, and Done does not
- Example obj-lb-request.lb-intake-change-status.x.finish-time-stamped: Given RQ-1052 is Waiting and carries no finish time. When Tom moves RQ-1052 to Done. Then the finish time is stamped with the moment of the write; the Completed column on the list shows that moment.

#### obj-lb-request.lb-intake-change-status.r.clearing-the-finish-time-is-unreachable · The branch that clears the finish time can never run
**If** a request were to leave Done, **then the system shall** clear its finish time; no allowed move takes a request out of Done and q.obj-lb-request-reopen-a-done-request settled that none ever will, so this branch of the automation is dead code to be taken out rather than a gap to be filled.
- Status: removed.
- Uses the test [obj-lb-request.c.status-move-allowed](../part-4-requests/obj-lb-request/00-about.md) (the status move is allowed): New may go to In progress; In progress may go to Waiting or Done; Waiting may go to In progress or Done; Done may go nowhere, so a reopen is the Waiting-to-In-progress move and not a Done-to-In-progress one. Under obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target the first three each gain Cancelled, and Done does not
- Example obj-lb-request.lb-intake-change-status.x.finish-time-never-cleared: Given RQ-1052 is Done and carries a finish time. When anybody asks for any of the other three statuses on it. Then every one of those moves is refused, so nothing is written; the finish time still stands, and the branch written to clear it never runs.

#### obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target · Cancelling a request is a target, not something the store can hold
**When** somebody cancels a request that is New, In progress or Waiting, **the system shall** store a cancelled status, clear the waiting side and log the cancellation on the activity thread, and **if** the request is Done, **then it shall** refuse; today it can do none of this, because the object declares four statuses and none of them is cancelled, so every such move is refused as a status that is not a status.
- Status: removed.
- Uses the test [obj-lb-request.c.status-move-allowed](../part-4-requests/obj-lb-request/00-about.md) (the status move is allowed): New may go to In progress; In progress may go to Waiting or Done; Waiting may go to In progress or Done; Done may go nowhere, so a reopen is the Waiting-to-In-progress move and not a Done-to-In-progress one. Under obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target the first three each gain Cancelled, and Done does not
- Example obj-lb-request.lb-intake-change-status.x.cancel-today-is-refused: Given RQ-1052 is New, and the business has dropped the ask. When a caller asks for the status cancelled. Then the run refuses and writes nothing, because cancelled is not one of the four statuses the object declares; the request stays New, so the list still counts it as open work for legal.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Waiting on legal on obj-lb-request** (`obj-lb-request.s.waiting-for-legal`): **clear**. Legal is shown as the side being waited on, and the mark is cleared when the status leaves Waiting.
  - Rule [obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side](../part-4-requests/obj-lb-request/lb-intake-change-status.md) · A side given is stored, and leaving Waiting clears it (its words are above).
- **Waiting on the requester on obj-lb-request** (`obj-lb-request.s.waiting-for-requester`): **clear**. The person who asked is put into the wait when the move names them, and taken out of it when the status leaves Waiting; their own view of the request changes with it.
  - Rule [obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side](../part-4-requests/obj-lb-request/lb-intake-change-status.md) · A side given is stored, and leaving Waiting clears it (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Status (kind.obj-lb-request-activity-kind.status): the Status kind on Request activity kinds. Home: [kind.obj-lb-request-activity-kind.status](../part-4-requests/kinds-request-activity-kind.md).

History types it writes, and the triggers that listen to them:

- Status (kind.obj-lb-request-activity-kind.status). Triggers that listen: none.

## 6. History rows it writes

- [obj-lb-request.history.status-moves](../part-4-requests/obj-lb-request/00-about.md): one activity row of kind.obj-lb-request-activity-kind.status, with the move in words, the note the caller typed, and the acting member's own full name. Copies: obj-lb-request.f.request-key · obj-lb-request-activity.f.message-body · obj-lb-request-activity.f.who-label. Name readable after the target is deleted: yes, for ever: the row keeps the name it copied, so the thread reads the same afterwards; under dec.2026-10-29.kept-for-ever-and-only-free-text-masked the name stays and only the typed note on the row is masked once the request is done. Kept for: for ever.
- [obj-lb-request-activity.history.timeline](../part-4-requests/obj-lb-request-activity/00-about.md): the activity row itself: this thing **is** the request's history, of a kind from kind.obj-lb-request-activity-kind. Copies: obj-lb-request-activity.f.who-label, obj-lb-request-activity.f.to-name, obj-lb-request-activity.f.message-subject, obj-lb-request-activity.f.message-body, obj-lb-request-activity.f.rule-text. Name readable after the target is deleted: yes: the row keeps the full name it copied, the first name a reply was addressed to, and the owner's full name inside the rule sentence, so all three read back after the member row is gone. dec.2026-10-29.kept-for-ever-and-only-free-text-masked is why they are there, and why they stay: a member's name is never erased, and the masking reaches the message body only (obj-lb-request-activity.r.names-stay-and-free-text-is-masked). dec.2026-10-28.history-keeps-a-name-until-erasure, which had every name erased at the end of a period, is superseded. Kept for: for ever: nothing sweeps a row away, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- A person's history row of type Status (kind.obj-lb-request-activity-kind.status); see [kind.obj-lb-request-activity-kind.status](../part-4-requests/kinds-request-activity-kind.md).

## 7. Other cases

- **changed-while-open**: n/a, settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open.
- **copy**: n/a, a request is never copied, so a move is never copied either.
- **input-while-busy**: n/a, settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs.
- **outside**: [obj-lb-request.lb-intake-change-status.x.waiting-side-on-a-new-request](../part-4-requests/obj-lb-request/lb-intake-change-status.md). Given RQ-1052 is New, with nobody on it. When a caller passes the requester as the side to wait on, and no status. Then the stored side becomes the requester, and the status is still New; Ana's own view of RQ-1052 tells her legal is waiting on her, on work nobody has picked up; the Intake list still counts RQ-1052 as new and unstarted.
- **same-time**: [obj-lb-request.lb-intake-change-status.r.refuses-when-the-status-moved-under-it](../part-4-requests/obj-lb-request/lb-intake-change-status.md) · A move whose starting status changed while the run was deciding is refused (removed).
- **time**: [obj-lb-request.lb-intake-change-status.x.finish-time-stamped](../part-4-requests/obj-lb-request/lb-intake-change-status.md). Given RQ-1052 is Waiting and carries no finish time. When Tom moves RQ-1052 to Done. Then the finish time is stamped with the moment of the write; the Completed column on the list shows that moment.
- **who-may**: [obj-lb-request.r.who-may](../part-4-requests/obj-lb-request/00-about.md) · Creating, moving, routing and posting each resolve who is acting (removed).

## 8. Where the screen says something else

- screen.intake-list.row-reopen shows: Reopen. What really happens: the item is offered on every request that is not open, and Done is the end of the allowed moves, so pressing it on a Done request can only ever end in a refusal; q.obj-lb-request-reopen-a-done-request settled that the item comes off the row menu rather than the move being opened up (rule [obj-lb-request.lb-intake-change-status.r.refuses-a-move-that-is-not-allowed](../part-4-requests/obj-lb-request/lb-intake-change-status.md)).
- screen.intake-list.status-option shows: New, In progress, Waiting, Done. What really happens: the menu offers all four whatever the request stands at, and three of the four are refused from Done, so the menu offers moves that cannot be made (rule [obj-lb-request.lb-intake-change-status.r.refuses-a-move-that-is-not-allowed](../part-4-requests/obj-lb-request/lb-intake-change-status.md)).
- screen.intake-list.status-option shows: Waiting. What really happens: the menu never asks which side the work is waiting on, so a move to Waiting from a screen leaves the stored side as it was (rule [obj-lb-request.lb-intake-change-status.r.sets-and-clears-the-waiting-side](../part-4-requests/obj-lb-request/lb-intake-change-status.md)).
- screen.request-page.status-option-cancelled shows: Cancelled. What really happens: a target: no such item exists on the menu today, and the stored statuses hold no cancelled value for it to write, which q.obj-lb-request-cancelled-stored settled is to be added (rule [obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target](../part-4-requests/obj-lb-request/lb-intake-change-status.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-request-activity.r.names-stay-and-free-text-is-masked](../part-4-requests/obj-lb-request-activity/00-about.md) · A member's name stays for ever; the free text is masked once the request is done (removed; open: q.obj-lb-request-member-name-erasure, q.obj-lb-request-what-else-is-masked-at-completion).
- [obj-lb-request.r.who-may](../part-4-requests/obj-lb-request/00-about.md) · Creating, moving, routing and posting each resolve who is acting (removed).

## 10. Open questions on the way

- [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:202 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:253 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (before LB-127 the hook read `if (statusOf(r) === status) return false`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it? If no answer: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes.
- [q.obj-lb-request-change-status-same-time](../part-4-requests/obj-lb-request/lb-intake-change-status.md) (two-way door, answered): Two people move the same request at the same moment. The run reads the request, decides the move and then writes, with nothing holding the row in between, so the second write lands on top of the first and both get an activity entry. What should happen? If no answer: the second write wins and both entries stay, as the code does today.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1203 "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:285 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:540 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:112 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.
- [q.obj-lb-request-member-name-erasure](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): A member's name is kept for ever and nothing erases it. The name a status row holds sits in a field of its own, and the name composed into the routing sentence sits inside free words where no field marks it, so a former employee's name is in every request they ever touched and no operation in the book or the code takes it out. Staff have erasure rights of their own, and the only erasure that exists is a legal admin deleting the whole request. How does a member's name leave the record when that member must be erased? This got harder on 2026-10-29, and the recommended option below no longer answers it. People are now copied into the rows rather than pointed at: the request carries the submitter as a map of platform user id, name, email address and team, and every activity row carries who acted as a map of id and name. Building a name at read time from the member record reaches none of that — there is no reference left to build from, the copies are the record, and an email address on every request row is a second kind of personal value the option was never framed against. q.obj-lb-request-embedded-people-kept-for-ever settled that all of it is kept and that the exposure is accepted; it left this question open, and an option that erases anything at all now has to reach a map on a request row, a map on every thread entry and a name inside a sentence. If no answer: an erase of its own: given a member, the system finds every row holding their name and blanks the name while leaving the rest of the row, including the name inside a routing sentence.
- [q.obj-lb-request-stage-moves-one-way](../part-4-requests/obj-lb-request/lb-intake-change-status.md) (two-way door, answered): The stage is checked only for belonging to the request's own ladder, so a Signed request can be sent back to Intake and the index rewritten. The status has a table of allowed moves and the stage has nothing of the kind. Should a stage move be guarded, and should any rung be final? If no answer: leave it unguarded, as the code does today, because sending work back a stage is a real thing legal does and the thread records it.
- [q.obj-lb-request-thread-line-on-leaving-waiting](../part-4-requests/obj-lb-request/lb-intake-change-status.md) (two-way door, answered): The automation holds a thread line for a request that is no longer waiting, and no run can reach it: clearing the stored side requires the status to change, and the status line is chosen first. Should leaving Waiting say more than the new status? If no answer: leave it as it is: the new status is what a reader needs, and the unreachable line should be taken out of the automation.
- [q.obj-lb-request-waiting-side-without-waiting](../part-4-requests/obj-lb-request/lb-intake-change-status.md) (two-way door, answered): The stored side to wait on is written whenever a caller gives one, whatever the status is, and the requester view reads that side alone to say legal is waiting on them. Should a side be storable on a request that is not Waiting? If no answer: keep storing it whatever the status, and make the requester view read the status as well as the side.
- [q.obj-lb-request-what-else-is-masked-at-completion](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): The masking is the free text only, named as the words a requester typed and the bodies of messages. The request carries four more personal values the answer does not reach: the address typed over the counterparty's own, the AI summary and its bullets, which name the people the request is about in Clavia's words rather than the requester's, the people copied on a signature request, and the seeded source state, which holds a whole request's people and activity verbatim. Which of those does the masking reach? If no answer: only the two named, and the other four stay for ever like a member's name.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
