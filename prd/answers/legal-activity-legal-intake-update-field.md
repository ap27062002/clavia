---
id: book.answer-legal-activity-legal-intake-update-field
kind: generated
title: What happens when someone does this: Change one field of a request
status: generated
---

# What happens when: Change one field of a request

Action `legal-activity.legal-intake-update-field`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/legal-intake-update-field.md](../part-4-requests/legal-activity/legal-intake-update-field.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Clavia (`actor.clavia`).
- **Started from:** "Mark as Completed" on Intake list (the row menu, while the request is not done. **It sets one field: `status`**, to the legal value `done`, through the one shared `useStatusMove` the list and the request page both call (fe:clavia/intake/common.tsx:164 "await updateField({ id: r.id, field: 'status', value: toLegalStatus(status) })")); "Reopen" on Intake list (the row menu, while the request is done. **A control the PM has decided to take off the menu** (2026-10-28): Done is the end. It is on the menu today and can only ever be refused, because the move table the status automation holds gives Done no onward move at all, so every press ends in the refusal message and nothing is written. The choice is to remove the control, not to make it work. It still calls the one automation that can refuse it, now `Legal Intake | Update Field` on the `status` field and no longer the retired status automation); "New, In progress, Waiting or Done" on Intake list (the status menu, which the list and the request page share. **It sets one field: `status`.** The four words shown are the UI's own four; the automation stores seven, and `progress` is sent as `drafting` (fe:clavia/intake/common.tsx:155 "UI status goes to Update Field as the LEGAL status (`progress` starts as `drafting`).")); "Mark as Completed" on Request page (target, no code yet: inside screen.request-page.more, the request menu, under dec.2026-10-28.prototype-is-the-target. That menu holds two items today and this is not one of them, so the only way to this move from the request page is the status menu. It is a shortcut to a move the app already makes, not a new one, and the move it would make sets one field, `status`); "Cancelled" on Request page (target, no code yet, and a decided one: the PM answered on 2026-10-28 that the value is to be added. A fifth option inside screen.intake-list.status-option, the shared status menu, under dec.2026-10-28.prototype-is-the-target. **The store has the value now**: `legal_request.status` includes `cancelled`, so what is missing is only the control, not the value — which is a change from what this row said against the old record, where four values were declared and `cancelled` was none of them. Setting it is one field, `status`. **The option is offered from New, In progress and Waiting only, and never on a request that is Done**, so the menu shows four options on a Done request and five on every other).
- **Where the code starts it:** `screen.intake-list.status-option`, `screen.intake-list.row-mark-completed`, `screen.intake-list.row-reopen`, `screen.request-page.more-mark-completed`, `screen.request-page.status-option-cancelled`.
- **Its own rules:** 22 (11 decided, 11 today).
- **Linked things it reaches:** 4 rows. **People part way through:** 3 rows.
- **At a glance:** legal-activity.l.request → keep; legal-activity.l.who → copy; legal-request.l.assignee → keep; legal-request.l.main-document → keep; people in legal-request.s.waiting-for-counterparty → keep; people in legal-request.s.waiting-for-legal → keep; people in legal-request.s.waiting-for-requester → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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
[legal-request/00-about.md](../part-4-requests/legal-request/00-about.md); what a line looks like is on
[00-about.md](../part-4-requests/legal-activity/00-about.md).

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

(from [part-4-requests/legal-activity/legal-intake-update-field.md](../part-4-requests/legal-activity/legal-intake-update-field.md))

## 2. Rules it follows

#### legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other · One run changes one named field, and a name it does not know is refused
**When** a run is given a field name, **the system shall** change that one field and no other, except where keeping the status and the stage in step or clearing a value the change makes meaningless asks for a second column, and **if** the name is not one of the twenty it knows, **then it shall** refuse, write nothing and say that field cannot be changed here.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.a-field-it-does-not-know: Given RQ-1052 is a contract review on the other side's paper. When a caller asks this run to change the ladder the request walks, or the handling, or the triaged mark. Then the run refuses each one by name, saying that field cannot be changed here, and writes nothing; the request is read back and answered with unchanged, so the caller can see what it still holds; of the twenty names it does know, the kind of work and the paper are both there and the ladder is not.

#### legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line · Most changes write their own line, and two write none
**When** a change is made, **the system shall** write one activity line saying what changed, in the words that change has, and **shall** write no line at all for the main document and for the obligations, so two of the twenty fields can be changed with nothing on the thread to show it.
- Status: today; open: q.legal-activity-update-field-silent-changes.
- Example legal-activity.legal-intake-update-field.x.a-change-with-no-line: Given RQ-1052 has three documents and the second is being made the main one. When the main document is changed, and then the obligations are replaced with a new list. Then both changes are written to the request; the thread gains nothing for either, so the Activity tab shows the last thing before them as the last thing that happened; a change to the settings fields in the same request writes one line per name whose value really changed, and none for a name set to what it already held.

#### legal-activity.legal-intake-update-field.r.the-status-map-holds-seven-of-the-eight-stored-values · The run knows seven statuses, and the store has eight
**If** a run is asked for a status the run's own label map does not hold, **then the system shall** refuse and say it is an unknown status, and because that map holds seven of the eight values the record declares, the draft status is unreachable through this run — so a request that has been submitted can never be put back to a draft.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.draft-is-refused: Given RQ-1052 was submitted from a chat, so it was a draft before it had a number. When somebody asks this run to put it back to a draft. Then the run refuses, saying it is an unknown status, and writes nothing; the record would hold the value, since it declares eight and the draft status is one of them; the only way a request is ever a draft is the assistant's own run, before it is submitted.

#### legal-activity.legal-intake-update-field.r.any-status-may-follow-any-other · Any status may follow any other, and nothing in the store is final
**When** a status is asked for, **the system shall** check only that the run knows the value and then write it, with no table of allowed moves anywhere in the run, so every status is reachable from every other and nothing in the store makes any value an end.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.done-reopens: Given RQ-1052 was signed three months ago and is finished. When somebody chooses New on the status menu, and then Cancelled. Then both moves are written, each with a line on the thread saying where it moved to; nothing refuses either, because the run holds no table of which status may follow which; the retired automation refused both, which is what the three rulings about finality were written against.

#### legal-activity.legal-intake-update-field.r.the-stage-and-the-status-keep-each-other-in-step · The stage follows the status, and the status follows the stage
**When** a status is set, **the system shall** move the stage to the rung of that request's own ladder which the status stands for, where the ladder has such a rung, and **when** a stage is set instead, **shall** set the status the rung maps to and **shall** refuse a rung number outside that ladder by naming the range it accepts.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.a-stage-outside-the-ladder: Given RQ-1052 walks the advice ladder, which has three rungs. When a caller sets the rung to four, and then to the last rung. Then the four is refused by naming the range the ladder accepts, and nothing is written; the last rung is written, and the status is set to the finished one the rung maps to; moving the status to Negotiation instead would leave the rung alone, because the advice ladder has no negotiating rung.

#### legal-activity.legal-intake-update-field.r.done-is-refused-while-documents-are-unsigned-unless-forced · Finishing is refused while fewer documents are signed than are needed, unless the caller forces it
**If** a run is asked to finish a request whose ladder is not the advice one, and fewer of its documents are signed than are needed, **then the system shall** refuse and say to pass force to mark it finished anyway, naming the finished word that request's own ladder uses; **when** the caller does pass force, **it shall** write the status.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.unsigned-documents: Given RQ-1052 walks the drafting ladder and needs two signatures, of which one has come in. When a lawyer chooses the finished status, and then a caller asks again with force. Then the first is refused, and the words name signing because that is the finished word of this ladder; the second is written, and the thread says the request moved to Signed; the same two calls on an advice ask are both written, because the count is not checked on that ladder.

#### legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared · Moving into Waiting parks it on the requester, and leaving it only clears that one side
**When** a status moves to Waiting, **the system shall** set the side waited on to the requester whatever side it held before, and **when** a status moves to anything else, **shall** clear the side only where the side held was the requester — so a request parked on the counterparty or on legal keeps that side after it has left Waiting altogether.
- Status: today; open: q.legal-activity-update-field-a-stale-waiting-side.
- Example legal-activity.legal-intake-update-field.x.a-side-that-outlives-waiting: Given RQ-1052 is at Negotiation and a lawyer has parked it on the counterparty by name. When the lawyer moves it to Waiting, and later moves it to Negotiation again. Then the move to Waiting quietly changes the side from the counterparty to the requester, with only the status line to show anything happened; the move back to Negotiation clears the side, because by then the side was the requester; had the side been legal rather than the requester, the move out of Waiting would have left it there, and the requester's own view would go on saying who is being waited for.

#### legal-activity.legal-intake-update-field.r.a-type-change-leaves-the-request-on-the-old-ladder · Changing the kind of work later leaves the request on the ladder it started on
**When** the kind of work is changed, **the system shall** store the new kind and change nothing else, so the request keeps the ladder it was given when it was made, keeps whatever rung it was on, and has its next status move measured against the old ladder's rungs.
- Status: today; open: q.legal-activity-update-field-type-change-and-the-ladder.
- Example legal-activity.legal-intake-update-field.x.an-advice-ask-becomes-a-review: Given RQ-1052 came in as a question, so it walks the advice ladder and is on its researching rung. When a lawyer changes the kind of work to a contract review. Then the kind of work is stored and the thread says so; the ladder is still the advice one, so the request's rungs are the three a question has and not the five a review has; a later move to the signing status leaves the rung alone, because the advice ladder has no signing rung.

#### legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request · A refused change writes nothing, and the run still answers with the request as it stands
**If** the run gathers any fault at all, **then the system shall** write neither the change nor the activity line, **shall** not touch the last-activity moment, and **shall** still read the request and answer with it beside the faults, so a caller that is refused gets the record back rather than nothing.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.a-refusal-answers-with-the-request: Given RQ-1052 is at Negotiation. When a caller asks for a rung outside the ladder. Then neither the request nor the thread is written, and the last-activity moment is left as it was; the run reads the request and answers with every column it holds, beside the fault; the list and the request page both show RQ-1052 exactly as before.

#### legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps · The change and its line are two separate writes, in that order
**When** a change passes, **the system shall** write the request's columns first and the activity lines after, as two writes, so a run that stops between them leaves the request changed with nothing on its thread to say who changed it or when.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.the-line-is-lost: Given RQ-1052 is at Negotiation and Roger moves it to the signing status. When the change is written and the step that writes the activity line then fails. Then RQ-1052 is out for signature, and its last-activity moment has moved; its thread says nothing about the move, so nothing anywhere records that Roger made it or when; no part of this can be put right later, because a thread line is written once and the moment it would have carried is gone.

#### legal-activity.legal-intake-update-field.r.asks-nobody-who-they-are-and-refuses-nobody · The run never asks who is calling it and refuses nobody
**The system shall** put the signed-in person's handle and name on the line it writes and shall do nothing further with the question of who is calling: not one node fetches a member row, not one node weighs what the caller is entitled to do, and not one branch turns a caller away — which leaves any field of any request open to whoever can reach the automation and knows an id.
- Status: today.
- Example legal-activity.legal-intake-update-field.x.a-stranger-moves-a-request: Given actor.link-guesser has a request id and can reach the automation. When they ask it to mark the request finished, and then to set the deleted flag. Then both are written, and the thread records them against whatever name the platform gives for the caller; no node of the run read a member row, resolved a role or refused anybody; the only thing that keeps a requester out of this is that the status menu and the owner picker are on screens they never see.

#### legal-activity.legal-intake-update-field.r.clavia-moves-the-status-when-it-starts-work · Clavia moves the status itself when it begins work
**When** work starts on a request the rules gave to Clavia, **the system shall** have Clavia carry the status forward of its own accord and with no click behind it, so that the top of the page and the thread beneath it never tell a reader two different things about whether anybody has begun. Where the work went to a lawyer, legal-activity.legal-intake-update-field.r.the-owner-moves-the-status-by-hand is the rule that applies.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.clavia-moves-it-itself: Given RQ-1052 was routed to Clavia end to end by the NDAs on our paper rule. When Clavia starts drafting. Then the status moves on by itself, with nobody clicking anything; the header and the thread say the same thing about the request; today the status stays at New while the thread says Clavia has taken it on, because nothing calls this run when Clavia starts.

#### legal-activity.legal-intake-update-field.r.the-owner-moves-the-status-by-hand · On a request a lawyer handles, the owner moves the status themselves
**While** the work on a request belongs to a lawyer and not to Clavia, **the system shall** hold the status still until whoever has the request moves it themselves from the status control, so that a request of that kind is never stranded at its opening status waiting on something that is never going to come.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.the-owner-moves-it-herself: Given RQ-1052 was routed to Grace, with a lawyer handling it, so Clavia never starts on it. When Grace opens it and chooses the drafting status. Then the status is written and the thread says Grace moved it; nothing was waiting for Clavia to move it first; this half is built: the status control on the list and on the request page both call this run.

#### legal-activity.legal-intake-update-field.r.a-move-whose-starting-status-changed-is-refused · A move decided against a status that has since changed is refused
**When** the moment to write a move arrives, **the system shall** fetch the request once more, compare the status it is about to write over with the status the move was worked out against, and **if** the two differ, **then it shall** turn the move away having written nothing — so that where two people move one request together, the later of them hears about it instead of quietly erasing the earlier.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.the-second-mover-is-refused: Given RQ-1052 is at Negotiation, and both Roger and Grace have it open. When Roger moves it to the signing status and Grace, a moment later, moves it to Waiting. Then Grace is refused and told the status moved under her, and her change is not written; today both are written: Roger's lands, Grace's overwrites it, and each gets its own line, so the thread reads as two deliberate moves; nothing in the run compares the status it decided against with the status it is writing over.

#### legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-and-the-last-rung-is-final · A stage moves one rung at a time, and the last rung is final
**When** a rung is asked for, **the system shall** allow only the one immediately above or the one immediately below where the request stands, and **shall** turn away anything that would carry it off the top of its ladder, so that a rung is as hard to jump as a status ought to be.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.the-last-rung-is-final: Given RQ-1052 walks the drafting ladder and is on its last rung. When a caller sets the rung to the first one. Then the run refuses, because the last rung is the end and a move is one rung either way; today it is written, and the status is set to the one that rung maps to; the only thing the run checks about a rung is that the number is inside the ladder.

#### legal-activity.legal-intake-update-field.r.a-move-backwards-warns-the-person-first · Moving a request backwards warns the person first
**When** what is asked for would carry a request to a rung or a status it has already been past, **the system shall** say so to the person who asked and give them the chance to think again, and shall do this before a single column is written.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.a-step-back-is-warned: Given RQ-1052 is out for signature. When Roger chooses Waiting on the status menu. Then he is warned that he is moving the request back and can stop before anything is written; today the write goes the instant he chooses the item, and nothing asks him anything; the run could not warn him in any case: it holds no order for its statuses, so it does not know the move is backwards.

#### legal-activity.legal-intake-update-field.r.a-waiting-side-needs-the-waiting-status · A side waited on may only be stored on a request that is Waiting
**If** a side to be waited on is named for a request that is not held up, and the same call does not hold it up either, **then the system shall** turn the call away and write nothing down, so that no request ever carries the name of somebody it is waiting for while nobody has so much as picked it up.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.a-side-on-a-new-request: Given RQ-1052 is at New and nobody has started on it. When a caller sets the side waited on to the counterparty, without touching the status. Then the run refuses and stores nothing, because the request is not Waiting and this change does not make it so; today it is written: the side is checked against the three the record declares and the status is not looked at; the requester's own view then tells them legal is waiting on the other side of a request nobody has picked up.

#### legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-lines · Leaving Waiting writes two lines, the move and the side let go
**When** a request stops being held up, **the system shall** put two entries on its thread rather than one: the first naming the status it has gone to, the second naming the side that is no longer being waited for.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.two-lines-on-leaving-waiting: Given RQ-1052 is Waiting on the requester. When Roger moves it to Negotiation. Then two lines are written: one saying it moved to Negotiation, and one saying the requester is no longer being waited on; today one line is written, the status move, and the side is let go silently inside the same change; had it been Waiting on legal or on the counterparty, the side would not even have been let go.

#### legal-activity.legal-intake-update-field.r.cancelled-comes-from-the-early-statuses-and-never-from-the-finished-one · Cancelling is allowed from the early statuses and never from the finished one
**When** somebody cancels a request that is New, in progress or Waiting, **the system shall** store the cancelled status, let the waiting side go and put the cancellation on the activity thread, and **if** the request is already finished, **then it shall** refuse.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.cancelling-a-finished-request: Given RQ-1052 is signed and finished, and RQ-1053 is Waiting on the counterparty. When somebody cancels each of them. Then RQ-1053 is cancelled, the side it was waiting on is let go and the thread says so; RQ-1052 is refused, because a finished request is not one of the three the cancellation is allowed from; today both are written, and RQ-1053 keeps the counterparty as the side it waits on because only the requester is ever let go.

#### legal-activity.legal-intake-update-field.r.a-move-to-cancelled-or-signed-is-not-offered-an-undo · A move to Cancelled or to the finished status is written with nothing offered to take it back
**When** a request is moved to Cancelled or to its ladder's finished status, **the system shall** write that move and leave it written: the message confirming it carries no control that reverses it, the thread line it wrote is never taken off the thread, and the only route back is somebody choosing another status by hand.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.nothing-takes-a-cancellation-back: Given RQ-1052 is at Negotiation, one of its documents is out for signature and an approval on another is still unanswered. When Grace means to choose Waiting, chooses Cancelled by one row, and looks for a way out of it. Then the envelope is voided and the unanswered approval is withdrawn, and the message that follows offers her nothing to press; choosing Negotiation again puts the status back and leaves the voided envelope voided and the withdrawn approval withdrawn; the line saying she cancelled it stays on the thread beside the line saying she moved it back, so the mistake is readable rather than erased.

#### legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it · The finished status is the end, and nothing moves a request out of it
**The system shall** treat the finished status as a request's last: no move of any kind carries a request out of it, and the row-menu item that offers to put a finished request back into the work is taken off the menu rather than made to work.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.reopen-succeeds-today: Given RQ-1052 is finished, and the row menu still offers Reopen. When a lawyer presses Reopen. Then the run refuses, and the control is taken off the menu rather than made to work; today the move is written and the thread says the request moved back, so the menu item that was merely wrong now does something the PM ruled out; nothing stale is left behind by it on this record, because there is no finish-time column for a reopening to contradict.

#### legal-activity.legal-intake-update-field.r.the-removed-flag-is-not-a-delete · The deleted flag with its undo is not what Delete means
**If** this run is asked to mark a request deleted, **then the system shall** take the request, its thread, its documents and their versions away for good instead, because a flag the list stops showing, with an undo that turns it back off, is not what the word on the control means.
- Status: decided.
- Example legal-activity.legal-intake-update-field.x.the-flag-is-set-and-undone: Given RQ-1052 has forty activity lines, three documents and a contract opened from it. When a legal admin deletes it, and then presses the undo on the message that follows. Then the delete should have taken the request, its thread, its documents and their versions away for good, with no undo to press and the delete refused while the contract stands; today the first call sets a flag the list stops showing and writes an event line saying the request was deleted; the second clears the flag and writes one saying it was restored; everything is still stored throughout, and a second delete is refused with the words already deleted.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. Each line this run writes is given the id of the request it has just changed, and the request row is not read or written again to attach it.
- **legal-activity.l.who** (legal-activity → unknown): **copy**. Whoever the run is acting as is copied into each line rather than pointed at, as a handle and a display name taken from the platform, so a line reads the same for ever afterwards however the platform user behind it changes.
  - Rule [legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line](../part-4-requests/legal-activity/legal-intake-update-field.md) · Most changes write their own line, and two write none (its words are above).
- **legal-request.l.assignee** (legal-request → unknown): **keep**. Nothing of the person is written: the run stores the handle it was handed and the display name it was handed beside it, and reads no record to check either; where it is given a name and no handle it stores the name alone.
  - Not decided: [q.legal-request-platform-user-target](../part-4-requests/legal-request/00-about.md). Open question: Three keys on a request name a person by their platform user id: the submitter inside the submitter map, each deal-team entry, and the owner. The owner's column declares a foreign key to the platform's own USER reference and declares it unenforced; the other two declare nothing at all. What is on the other end of these keys, as far as this book is concerned?
- **legal-request.l.main-document** (legal-request → legal-document): **keep**. The document row is neither read nor written: the run stores whatever handle it is given, so a request can be pointed at a document that does not exist.

## 4. People part way through

- **Waiting on the counterparty on legal-request** (`legal-request.s.waiting-for-counterparty`): **keep**. The other side stays named as the one waited on after the status has left Waiting, so the requester's own view goes on telling them the other side owes the next move.
  - Rule [legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared](../part-4-requests/legal-activity/legal-intake-update-field.md) · Moving into Waiting parks it on the requester, and leaving it only clears that one side (its words are above).
- **Waiting on legal on legal-request** (`legal-request.s.waiting-for-legal`): **keep**. Legal stays named as the side waited on after the status has left Waiting, for the same reason, and a later move into Waiting replaces it with the requester without saying so.
  - Rule [legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared](../part-4-requests/legal-activity/legal-intake-update-field.md) · Moving into Waiting parks it on the requester, and leaving it only clears that one side (its words are above).
- **Waiting on the requester on legal-request** (`legal-request.s.waiting-for-requester`): **clear**. The person who asked stops being the one waited on the moment the status leaves Waiting, and is also made the one waited on whenever the status enters Waiting, whichever side was named before.
  - Rule [legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared](../part-4-requests/legal-activity/legal-intake-update-field.md) · Moving into Waiting parks it on the requester, and leaving it only clears that one side (its words are above).

## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Field changed (kind.legal-activity-ev.field). Triggers that listen: none.
- Status (kind.legal-activity-ev.status). Triggers that listen: none.
- Assigned (kind.legal-activity-ev.assign). Triggers that listen: none.
- Event (kind.legal-activity-ev.event). Triggers that listen: none.

## 6. History rows it writes

- [legal-activity.history.thread](../part-4-requests/legal-activity/00-about.md): the activity line itself: this thing **is** the request's history, of a kind from kind.legal-activity-ev. Copies: legal-activity.f.who, legal-activity.f.what, legal-activity.f.to, legal-activity.f.rule, legal-activity.f.mentions. Name readable after the target is deleted: yes: a line keeps the copy of the person it was written for — their own name and email address — and keeps a name inside the routing sentence, so all of them read back after the member row behind them is gone. People are copied into the line, not pointed at, so no change to a member row reaches them. Kept for: for ever: nothing sweeps a line away, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked, and nothing masks or erases anything in one, under dec.2026-10-29.nothing-is-masked-access-is-the-protection. See legal-activity.r.a-thread-row-is-kept-whole-and-for-ever.
- [legal-request.history.activity](../part-4-requests/legal-request/00-about.md): one `legal_activity` row per write, of a kind from [kinds-legal-activity-ev.md](../kinds-legal-activity-ev.md), carrying who acted and the change in words. Copies: legal-request.f.submitter · legal-request.f.assignee-name · legal-request.f.title. Name readable after the target is deleted: yes, for ever: the submitted row carries the submitter map it copied, and an assign line carries the owner's name inside its words, so the thread reads the same after any platform user has gone. dec.2026-10-29.nothing-is-masked-access-is-the-protection keeps both there with nothing to mask them and nothing to take them out. Kept for: for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- A person's history row of type Field changed (kind.legal-activity-ev.field); see [kind.legal-activity-ev.field](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Status (kind.legal-activity-ev.status); see [kind.legal-activity-ev.status](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Assigned (kind.legal-activity-ev.assign); see [kind.legal-activity-ev.assign](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Event (kind.legal-activity-ev.event); see [kind.legal-activity-ev.event](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **copy**: n/a, nothing copies a request and nothing copies an activity line; every line this run writes is built fresh from the change it made, and a run given the value a field already holds writes the value again rather than copying anything.
- **outside**: [legal-activity.legal-intake-update-field.x.a-field-it-does-not-know](../part-4-requests/legal-activity/legal-intake-update-field.md). Given RQ-1052 is a contract review on the other side's paper. When a caller asks this run to change the ladder the request walks, or the handling, or the triaged mark. Then the run refuses each one by name, saying that field cannot be changed here, and writes nothing; the request is read back and answered with unchanged, so the caller can see what it still holds; of the twenty names it does know, the kind of work and the paper are both there and the ladder is not.
- **part-done**: [legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps](../part-4-requests/legal-activity/legal-intake-update-field.md) · The change and its line are two separate writes, in that order (today).
- **same-time**: [legal-activity.legal-intake-update-field.r.a-move-whose-starting-status-changed-is-refused](../part-4-requests/legal-activity/legal-intake-update-field.md) · A move decided against a status that has since changed is refused (decided).
- **time**: n/a, a change takes effect at once and nothing in this run waits, is scheduled or expires; the one moment it writes is the clock reading of the run itself, which is also the moment every line it writes is stamped with.
- **who-may**: [legal-activity.legal-intake-update-field.r.asks-nobody-who-they-are-and-refuses-nobody](../part-4-requests/legal-activity/legal-intake-update-field.md) · The run never asks who is calling it and refuses nobody (today).

## 8. Where the screen says something else

- screen.intake-list.status-option shows: New, In progress, Waiting or Done. What really happens: the menu offers four words; the run knows seven statuses and the record declares eight, so three of the store's values cannot be chosen from here at all and one of them cannot be reached by this run by any route. In progress is sent as the drafting status, and the finished word the thread records depends on the request's ladder rather than on the word on the menu (rule [legal-activity.legal-intake-update-field.r.the-status-map-holds-seven-of-the-eight-stored-values](../part-4-requests/legal-activity/legal-intake-update-field.md)).
- screen.intake-list.row-reopen shows: Reopen. What really happens: the PM settled that the finished status is the end and that this control comes off the menu. It is still on it, and it now works: the run writes the move and puts a line on the thread saying so, where the retired automation refused it (rule [legal-activity.legal-intake-update-field.r.done-is-the-end-and-nothing-reopens-it](../part-4-requests/legal-activity/legal-intake-update-field.md)).
- screen.intake-list.row-mark-completed shows: Mark as Completed. What really happens: the move is refused outright while fewer of the request's documents are signed than are needed, and the screen offers no way to pass the force the refusal asks for; the thread then records answered, sent or signed depending on the request's ladder, and never the word completed (rule [legal-activity.legal-intake-update-field.r.done-is-refused-while-documents-are-unsigned-unless-forced](../part-4-requests/legal-activity/legal-intake-update-field.md)).
- screen.request-page.status-option-cancelled shows: Cancelled. What really happens: the PM settled that the option is offered from New, in progress and Waiting and never on a finished request. Nothing in the run enforces that, so wherever the option is put the guard has to be the screen's own until a table of allowed moves exists (rule [legal-activity.legal-intake-update-field.r.cancelled-comes-from-the-early-statuses-and-never-from-the-finished-one](../part-4-requests/legal-activity/legal-intake-update-field.md)).

## 9. Rules on other pages that decide part of this

- [legal-activity.r.a-thread-row-is-kept-whole-and-for-ever](../part-4-requests/legal-activity/00-about.md) · A thread line is kept whole and for ever: nothing is masked, swept or erased (decided).

## 10. Open questions on the way

- [q.legal-activity-update-field-a-stale-waiting-side](../part-4-requests/legal-activity/legal-intake-update-field.md) (two-way door, open): Moving a request into Waiting sets the side waited on to the requester, whatever side was named before, and moving it out of Waiting clears the side only where the side was the requester. So a request parked on the counterparty loses that fact when it is paused, and a request parked on legal keeps it after it has been un-paused. What should a status move do to the side? If no answer: a move into Waiting leaves whatever side is named and only sets the requester when no side is named, and a move out of Waiting clears whichever side is named.
- [q.legal-activity-update-field-silent-changes](../part-4-requests/legal-activity/legal-intake-update-field.md) (two-way door, open): Eighteen of the twenty fields this run accepts write a line on the request's thread; the main document and the obligations write none, so both can be changed with nothing anywhere recording that they were. The thread is the whole of a request's history. Should those two write a line as well? If no answer: both write a line, so every change a request undergoes is on its thread and the history has no holes in it.
- [q.legal-activity-update-field-status-undo](../part-4-requests/legal-activity/legal-intake-update-field.md) (two-way door, answered): Cancelling a request voids whatever is out for signature on it and withdraws every approval still unanswered, and finishing one is the other end a request is not meant to come back from. Should the message that follows either move offer a way of taking it back, as the 2026-10-30 Intake spec's section 4.3 says it should? If no answer: no way back is offered for either move: what is written stays written, the thread keeps the line, and a person who chose wrongly sets the status again by hand.
- [q.legal-activity-update-field-type-change-and-the-ladder](../part-4-requests/legal-activity/legal-intake-update-field.md) (two-way door, open): The ladder a request walks is worked out from the kind of work and the paper when the request is made, and then stored. This run can change both of those and cannot change the ladder, so a question that turns out to be a contract review keeps the three rungs of a question for the rest of its life. What should happen to the ladder when the kind of work or the paper changes? If no answer: the ladder is worked out again only while the request is still on its first rung, and after that it is frozen, so nobody's view of a request in flight changes under them.
- [q.legal-request-platform-user-target](../part-4-requests/legal-request/00-about.md) (two-way door, open): Three keys on a request name a person by their platform user id: the submitter inside the submitter map, each deal-team entry, and the owner. The owner's column declares a foreign key to the platform's own USER reference and declares it unenforced; the other two declare nothing at all. What is on the other end of these keys, as far as this book is concerned? If no answer: the platform's own user record, which this app does not store and this book does not page, so each row is data with an outside handle and not a link into this app.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
