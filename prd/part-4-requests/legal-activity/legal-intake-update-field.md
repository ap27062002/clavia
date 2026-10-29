---
id: legal-activity.legal-intake-update-field
kind: action
thing: legal-activity
verb: domain
title: Change one field of a request, and say so on its thread
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.intake-list.status-option, screen.intake-list.row-mark-completed, screen.intake-list.assignee-option, screen.request-page.assignee-option, screen.request-page.follow, screen.request-page.remove-stakeholder]
started_by: []
touches: [legal-activity.l.request, legal-request.l.assignee, legal-request.l.followers]
writes_fields: [legal-request.f.title, legal-request.f.status, legal-request.f.stage, legal-request.f.waiting-on, legal-request.f.assignee, legal-request.f.assignee-name, legal-request.f.delegated-to, legal-request.f.urgent, legal-request.f.due, legal-request.f.followers, legal-request.f.paper, legal-request.f.proposed-in, legal-request.f.governing-law, legal-request.f.counterparty-name, legal-request.f.counterparty, legal-request.f.deal, legal-request.f.deal-name, legal-request.f.main-document-id, legal-request.f.type, legal-request.f.fields, legal-request.f.obligations, legal-request.f.removed, legal-request.f.last-activity-at, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.field, kind.legal-activity-ev.status, kind.legal-activity-ev.assign, kind.legal-activity-ev.event]
edits_kinds: []
status: draft
old_ids: []
---

# Change one field of a request, and say so on its thread

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-legal-intake-update-field.md](../../answers/legal-activity-legal-intake-update-field.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
`Legal Intake | Update Field` changes one named field of a request and writes a line on its thread saying what changed. The Intake screens call it for the status menu, Mark as Completed, the assignee menu and Follow. It took over from the retired status-move, assign and follow pages (chg.2026-10-29.intake-moves-to-legal-objects), and the PM's decided rules from them follow below with new ids.

Twenty field names are accepted. A status and a stage keep each other in step, and the `removed` flag is the code's soft delete, which the PM has called a gap (see legal-request.delete).

Since LB-88 and LB-127 (chg.2026-10-29.update-field-guards) a caller may also send `expected`, the status, stage or follower list it saw; the run refuses when the stored value is no longer that. The run also reads the request a second time just before it writes, and refuses when the status, the stage, the side waited on or the followers moved in between. The status menu and Follow send `expected`.

## 2. Rules

#### legal-activity.legal-intake-update-field.r.only-a-member-may-change · Only a member of the team, and a requester only on their own request, may change a field
**If** the signed-in person has no member row, or is a requester who did not submit the request, or holds any role but admin, lawyer or requester, **then the system shall** refuse and write nothing.

```rule
id: legal-activity.legal-intake-update-field.r.only-a-member-may-change
ears: unwanted
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-requester-on-someone-elses-request]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:452 "role == 'admin' || role == 'lawyer'"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:452 "is a requester and did not submit this request"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:452 "You have no member record in this workspace"
```

#### legal-activity.legal-intake-update-field.r.one-named-field-and-a-line · One call changes one named field and writes the line that says so
**When** a field is changed, **the system shall** change only that one field, refuse a field name it does not know and a move to the status the request already has, write a thread line naming the change, and move the request's last activity time to now; **if** the change is refused, **then it shall** write nothing. The main document and the obligations are the two fields it changes without a line.

```rule
id: legal-activity.legal-intake-update-field.r.one-named-field-and-a-line
ears: event
uses: [legal-request.f.last-activity-at, legal-activity.f.what]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.urgent-is-marked]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "default: errors << 'field ' + field + ' cannot be changed here'"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "if (!errors) set('lastActivityAt', now)"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "case 'mainDocumentId': set('mainDocumentId', str(value)); break"
```

#### legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step · A status sets its stage, and a stage sets its status
**When** the status is changed, **the system shall** move the stage to the rung of the request's path that the status stands for, where the path has one, set the wait to the person who asked when it becomes Waiting, and clear whichever side is stored when it leaves Waiting; **when** the stage is changed, **it shall** set the status that rung stands for (which rungs it may move to is legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time).

```rule
id: legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step
ears: event
uses: [legal-request.f.status, legal-request.f.stage, legal-request.f.pipe, legal-request.f.waiting-on]
cases: [outside]
states: [legal-request.s.waiting-on-requester]
status: today
decision: dec.2026-10-29.leaving-waiting-clears-any-side
questions: []
examples: [legal-activity.legal-intake-update-field.x.waiting-names-the-requester]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "the stage follows the status where the path has that step"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "if (k == 'waiting') { if (curStatus != 'waiting') set('waitingOn', 'requester') }"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "String st2 = STAGE_STATUS[stages[i]] ?: 'drafting'"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "stage must be 0.."
```

#### legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused · Done with unsigned documents is refused unless forced
**If** a request on any path but advice is moved to done while fewer of its documents are signed than are out to be signed, **then the system shall** refuse unless the caller passes force.

```rule
id: legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused
ears: unwanted
uses: [legal-request.f.status, legal-request.f.signed-count]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.done-with-one-unsigned]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "unsigned documents; pass force=true"
```

#### legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name · A request is given to a user, to a name, or to nobody
**When** the assignee is changed, **the system shall** store the user id and their name, or a name alone for a legal-team member the tenant has no user for, or clear both when nobody is given, and **shall** stop Clavia working the request alone once a person has it.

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
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "someone on the legal team the tenant has no user for yet"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "if (!uid) { unset('assignee'); unset('assigneeName'); act('unassigned this', 'assign')"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "Clavia stops working it alone"
  - fe:clavia/intake/common.tsx:387 "export function useAssign()"
  - fe:clavia/intake/RequestPage.tsx:994 "if (row.remove === 'assignee') return { ...base, run: () => void assign(r, null) }"
```

#### legal-activity.legal-intake-update-field.r.followers-is-the-whole-list · The follower list is replaced whole
**When** the followers are changed, **the system shall** store the list it is given in place of the one stored, so the screen sends the whole list with one person added or taken away; **if** the caller also sends the list it saw and the stored list is no longer that, **then it shall** refuse and store nothing, so nobody who followed meanwhile is dropped (dec.2026-10-29.a-stale-write-is-refused).

```rule
id: legal-activity.legal-intake-update-field.r.followers-is-the-whole-list
ears: event
uses: [legal-request.f.followers]
cases: [same-time]
states: []
status: today
decision: dec.2026-10-29.a-stale-write-is-refused
questions: []
examples: [legal-activity.legal-intake-update-field.x.follow-adds-tom]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "set('followers', f); act('changed who follows this', 'field')"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "the followers changed under you since the page was read"
  - fe:clavia/intake/common.tsx:253 "value: toggleFollower(r.followers, me),"
  - fe:clavia/intake/common.tsx:254 "expected: r.followers ?? []"
```

#### legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps · The deleted flag hides a request and keeps it
**When** `removed` is set, **the system shall** keep the request and its thread and stop showing it on the list, and **when** it is cleared, show it again; it refuses to set a flag already set and to clear one already clear. No screen sends it, and the PM answered that this flag is not what Delete means (legal-request.delete).

```rule
id: legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps
ears: event
uses: [legal-request.f.removed]
cases: [outside]
states: []
status: today
decision: none
questions: []
examples: [legal-activity.legal-intake-update-field.x.the-flag-is-set]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "a soft delete the list stops showing"
```

#### legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work · Clavia moves the status itself when it begins work
**When** Clavia begins work on a request a routing rule handed it, **the system shall** move its status out of New itself, to the status the screens show as In progress, with nobody clicking anything. The screens show Drafting, Negotiation and Out for signature as In progress, and send In progress as Drafting. No code moves the status for Clavia today: the moment Clavia begins work is in the assistant's own tools, which the agent team owns (LB-68), and LB-88 did not build it.

```rule
id: legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work
ears: event
uses: [legal-request.f.status, legal-request.f.handling]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.clavia-moves-it]
proofs: []
sources:
  - pm:answers.md:13 "Clavia moves it itself when it starts work"
  - fe:data/intakeRecords.ts:688 "progress: 'drafting'"
```

#### legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand · On a request a lawyer handles, the assignee moves the status
**While** a lawyer, not Clavia, is set to handle a request, **the system shall** leave the status alone until the person it is given to changes it from the status menu. Today nothing else moves it: routing leaves the status alone, and giving the request to someone writes the assignee only.

```rule
id: legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand
ears: state
uses: [legal-request.f.status, legal-request.f.handling, legal-request.f.assignee]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.priya-moves-it]
proofs: []
sources:
  - pm:answers.md:13 "the assignee moves it by hand with the status control"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "act(uid == userId ? 'took this on' : ('assigned this to ' + aname), 'assign')"
```

#### legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it · A move whose starting status changed meanwhile is refused
**When** two people change one request's status at once, **the system shall** check the stored status again just before writing, and **if** it no longer matches what the mover saw, **then it shall** refuse and store nothing. Today the status menu sends the status it last read as `expected` and the run refuses when the stored one differs; the run also reads the request again just before the write and refuses when the status moved since its first read. A caller that sends no `expected` is checked only by that second read. The second read narrows the window but does not close it: two runs that both pass it a moment apart can still both write.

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
  - pm:answers.md:16 "the second run reads the request again just before it writes and refuses when the status has moved under it"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "the status moved under you: it is now"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:751 "the status moved under you while this change ran"
  - fe:clavia/intake/common.tsx:194 "expected: r.legal_status"
```

#### legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time · A stage moves one rung at a time, and the last rung is final
**When** somebody moves a stage, **the system shall** allow one step forward or one step back along the path, and nothing at all from its last rung. Today the run refuses any other rung, and any stage move on a request at the last rung or done. No screen moves a stage on its own; the status menu moves it with the status.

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
  - pm:answers.md:20 "a stage may move to the next rung, or back one rung, and the last rung of a ladder is final"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "a stage moves one rung at a time: from "
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "the last rung, which is final"
```

#### legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first · Moving a request backwards warns first
**When** a change would send a request back, to an earlier stage or an earlier status, **the system shall** first tell the person so and let them call it off, storing nothing until they go on. Today the status menu asks first for a move to New from any other status, and for In progress from a stage past Drafting; the run itself still allows the move.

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
  - pm:answers.md:20 "any move backwards, of a stage or of a status, warns the person first that they are moving it back"
  - fe:clavia/intake/common.tsx:316 "if (movesBack(r, k)) setBack(k)"
  - fe:data/intakeRecords.ts:709 "export function movesBack("
```

#### legal-activity.legal-intake-update-field.r.a-side-needs-the-waiting-status · A side to wait on needs the Waiting status
**If** a change names a side to wait on while the request is not Waiting and the same change does not make it Waiting, **then the system shall** refuse and store nothing. Today the run refuses a side unless the request is Waiting, and a move into Waiting names the person who asked; clearing a side is allowed at any status. No screen names a side.

```rule
id: legal-activity.legal-intake-update-field.r.a-side-needs-the-waiting-status
ears: unwanted
uses: [legal-request.f.waiting-on, legal-request.f.status]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.a-side-on-a-new-request]
proofs: []
sources:
  - pm:answers.md:15 "refuse a side unless the same move puts the status into Waiting, or the status is already Waiting"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "a side to wait on needs the Waiting status"
```

#### legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries · Leaving Waiting writes two lines
**When** a request leaves Waiting, **the system shall** write two thread lines: the status it moved to, and who is no longer being waited on. Today the run writes both, the second a millisecond after the first so it reads second, and clears whichever side was stored (dec.2026-10-29.leaving-waiting-clears-any-side). A stage move that takes a request out of Waiting does the same.

```rule
id: legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries
ears: event
uses: [legal-request.f.waiting-on, legal-request.f.status]
cases: []
states: [legal-request.s.waiting-on-legal]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.two-lines-on-leaving-waiting, legal-activity.legal-intake-update-field.x.leaving-a-wait-on-either-side]
proofs: []
sources:
  - pm:answers.md:24 "say both, as two entries: one for the status move and one saying who is no longer being waited on"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "act('is no longer waiting on ' + (side ? (SIDE_SAID[side] ?: ('the ' + side)) : 'anyone'), 'field', now + 1)"
```

#### legal-activity.legal-intake-update-field.r.done-is-the-end · Done is the end
**If** a request is done, **then the system shall** refuse any move to another status, and no screen shall offer Reopen. Today the run refuses every status move on a done request, and the status button of a done request does not open its menu.

```rule
id: legal-activity.legal-intake-update-field.r.done-is-the-end
ears: unwanted
uses: [legal-request.f.status]
cases: []
states: [legal-request.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.done-stays-done]
proofs: []
sources:
  - pm:answers.md:12 "Done is the end, and Reopen is taken off the row menu"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "and Done is the end: it cannot be moved to "
  - fe:clavia/intake/common.tsx:326 "disabled={isPending || done}"
```

#### legal-activity.legal-intake-update-field.r.cancelled-from-open-only · A request may be cancelled while it is open, and never once done
**When** somebody cancels a request that is not done, **the system shall** store cancelled, and **if** the request is done, **then it shall** refuse. Today the run stores Cancelled from any status but done, and the status menu offers it.

```rule
id: legal-activity.legal-intake-update-field.r.cancelled-from-open-only
ears: complex
uses: [legal-request.f.status]
cases: []
states: [legal-request.s.cancelled]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.legal-intake-update-field.x.cancel-a-new-request]
proofs: []
sources:
  - pm:answers.md:14 "allow it from New, In progress and Waiting but not from Done"
  - be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_4.json:620 "if (curStatus == 'done')"
```

#### legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list · Following puts the person on the request's own list
**When** somebody follows a request, **the system shall** add their platform user id to the request's list of followers, so the request shows in their Following view and nobody else's, and **when** they stop, take it off again.

```rule
id: legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list
ears: event
uses: [legal-request.f.followers]
cases: []
states: []
status: decided
decision: dec.2026-10-29.people-are-lists-on-the-request
questions: []
examples: [legal-activity.legal-intake-update-field.x.follow-adds-tom]
proofs: []
sources:
  - pm:answers.md:28 "a follower and a deal-team member are held as lists on the request itself"
```

## 3. Examples

```example
id: legal-activity.legal-intake-update-field.x.a-requester-on-someone-elses-request
rules: [legal-activity.legal-intake-update-field.r.only-a-member-may-change]
case: who-may
states: []
given:
  - Mia's member row says requester, and RQ-1052 was submitted by Roger
when: Mia changes RQ-1052's due date
then:
  - the run refuses, saying she is a requester and did not submit it
  - nothing is written, and no line is added
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.urgent-is-marked
rules: [legal-activity.legal-intake-update-field.r.one-named-field-and-a-line]
case: outside
states: []
given:
  - Priya is a lawyer and RQ-1052 is not urgent
when: Priya marks it urgent
then:
  - urgent is stored as true and nothing else changes
  - one line says she marked it urgent, and the last activity time moves to now
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.waiting-names-the-requester
rules: [legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step]
case: outside
states: [legal-request.s.waiting-on-requester]
given:
  - RQ-1052 is at Drafting on the draft path
when: Priya picks Waiting from the status menu
then:
  - the status is Waiting, and the wait is set to the person who asked
  - the stage stays where it was, because the draft path has no Waiting rung
  - one line says she moved it to Waiting
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.done-with-one-unsigned
rules: [legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused]
case: outside
states: []
given:
  - RQ-1052 is on the draft path with two documents out to be signed and one signed
when: Priya marks it completed
then:
  - the run refuses, naming the unsigned documents
  - the same call with force marks it done
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.given-to-a-name
rules: [legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name]
case: outside
states: []
given:
  - Ana is on the legal team in Settings and has no user in the tenant yet
  - RQ-1052 was handed to Clavia end to end
when: Priya gives RQ-1052 to Ana
then:
  - the assignee is cleared and the assignee name says Ana
  - Clavia no longer works it alone
  - one line says Priya assigned it to Ana
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.follow-adds-tom
rules: [legal-activity.legal-intake-update-field.r.followers-is-the-whole-list, legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list]
case: outside
states: []
given:
  - RQ-1052 is followed by Priya
when: Tom presses Follow on RQ-1052
then:
  - the follower list is stored as Priya and Tom
  - RQ-1052 shows in Tom's Following view and in Priya's, and in nobody else's
  - had another person followed it after Tom's page loaded, the whole list Tom's screen sent would have left them off
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.the-flag-is-set
rules: [legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps]
case: outside
states: []
given:
  - RQ-1052 is on the list
when: a caller sets removed on RQ-1052
then:
  - the list stops showing RQ-1052, and the request and its thread are still stored
  - a second call setting removed is refused as already deleted
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.clavia-moves-it
rules: [legal-activity.legal-intake-update-field.r.clavia-moves-it-when-it-starts-work]
case: outside
states: []
given:
  - RQ-1052 is New, and a routing rule handed it to Clavia end to end
when: Clavia starts drafting it
then:
  - RQ-1052 is no longer New, and the screens show it as In progress
  - nobody pressed anything
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.priya-moves-it
rules: [legal-activity.legal-intake-update-field.r.the-assignee-moves-it-by-hand]
case: who-may
states: []
given:
  - RQ-1070 is New, handled by a lawyer, and given to Priya
when: Priya picks In progress from the status menu
then:
  - RQ-1070 is stored as Drafting and shown as In progress
  - until she did, it read New, which was true
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.second-mover-refused
rules: [legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it]
case: same-time
states: []
given:
  - RQ-1052 is Drafting, and Tom and Priya both open its status menu
when: Tom marks it done and Priya, a moment later, picks Waiting
then:
  - Tom's move is written
  - Priya's run finds the status moved under it and refuses
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.two-rungs-refused
rules: [legal-activity.legal-intake-update-field.r.a-stage-moves-one-rung-at-a-time]
case: outside
states: []
given:
  - RQ-1052 is at Negotiation on the draft path
when: a caller asks for Intake, and then for Signing, and then from Signed for Negotiation
then:
  - Intake is refused, because it is two rungs back
  - Signing is accepted
  - nothing moves a request off Signed
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-step-back-warned
rules: [legal-activity.legal-intake-update-field.r.a-move-backwards-warns-first]
case: outside
states: []
given:
  - RQ-1052 is at Negotiation
when: Tom moves it back to Drafting
then:
  - he is warned that he is moving it back, and can stop
  - nothing is written until he goes on
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.a-side-on-a-new-request
rules: [legal-activity.legal-intake-update-field.r.a-side-needs-the-waiting-status]
case: outside
states: []
given:
  - RQ-1052 is New
when: a caller sets the side to wait on to the requester, with no status
then:
  - the change is refused and nothing is stored
  - Ana is never told legal waits on her for work nobody has started
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.two-lines-on-leaving-waiting
rules: [legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries]
case: outside
states: [legal-request.s.waiting-on-legal]
given:
  - RQ-1052 is Waiting on legal
when: Tom moves it to Drafting
then:
  - one line says it moved to Drafting
  - a second line says legal is no longer being waited on
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.leaving-a-wait-on-either-side
rules: [legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries]
case: outside
states: [legal-request.s.waiting-on-requester, legal-request.s.waiting-on-counterparty]
given:
  - RQ-1052 is Waiting on the person who asked, and RQ-1060 is Waiting on the other side
when: Tom moves both to Drafting
then:
  - each request has a line saying it moved to Drafting, and a second line after it saying the requester, or the other side, is no longer being waited on
  - neither request still stores a side to wait on
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.done-stays-done
rules: [legal-activity.legal-intake-update-field.r.done-is-the-end]
case: time
states: [legal-request.s.done]
given:
  - RQ-1052 is done
when: anybody asks for any other status on it
then:
  - the move is refused and nothing is written
proof: none
```

```example
id: legal-activity.legal-intake-update-field.x.cancel-a-new-request
rules: [legal-activity.legal-intake-update-field.r.cancelled-from-open-only]
case: outside
states: [legal-request.s.cancelled]
given:
  - RQ-1052 is New and the business dropped the ask; RQ-1040 is done
when: a lawyer cancels both
then:
  - RQ-1052 is stored as cancelled
  - RQ-1040 is refused and stays done
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field~legal-activity.l.request | legal-activity.l.request | keep | the request keeps every line already on its thread and gains the line for this change | legal-activity.legal-intake-update-field.r.one-named-field-and-a-line | today | see legal-activity.legal-intake-update-field.r.one-named-field-and-a-line |
| legal-activity.legal-intake-update-field~legal-request.l.assignee | legal-request.l.assignee | keep | the user given the request is not changed; only the request's pointer at them is | legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name | today | see legal-activity.legal-intake-update-field.r.assign-by-user-or-by-name |
| legal-activity.legal-intake-update-field~legal-request.l.followers | legal-request.l.followers | keep | the users on the list are not changed; only the list is | legal-activity.legal-intake-update-field.r.followers-is-the-whole-list | today | see legal-activity.legal-intake-update-field.r.followers-is-the-whole-list |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-requester | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting, and taken out of it when the status leaves Waiting, with a line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | today | see legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-legal | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | decided | see legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |
| legal-activity.legal-intake-update-field~legal-request.s.waiting-on-counterparty | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | decided | see legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.legal-intake-update-field.k.same-time | same-time | legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it |
| legal-activity.legal-intake-update-field.k.copy | copy | n/a: no automation copies a request, so no change is copied either |
| legal-activity.legal-intake-update-field.k.outside | outside | legal-activity.legal-intake-update-field.x.waiting-names-the-requester |
| legal-activity.legal-intake-update-field.k.who-may | who-may | legal-activity.legal-intake-update-field.r.only-a-member-may-change |
| legal-activity.legal-intake-update-field.k.time | time | legal-activity.legal-intake-update-field.x.done-stays-done |
| legal-activity.legal-intake-update-field.k.part-done | part-done | q.legal-activity-update-field-half-done |
| legal-activity.legal-intake-update-field.k.changed-while-open | changed-while-open | n/a: settled by dec.2026-10-29.a-stale-write-is-refused, built as legal-activity.legal-intake-update-field.r.refuses-when-the-status-moved-under-it and the followers check |
| legal-activity.legal-intake-update-field.k.input-while-busy | input-while-busy | n/a: settled by dec.2026-10-29.one-call-at-a-time-per-control: a second press while the call runs is dropped on the screen |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field.t.mark-as-completed | screen.intake-list.row-mark-completed | Mark as Completed | the request is stored as done, which the screens show as Done; on a path with unsigned documents the run refuses | legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused | yes |
| legal-activity.legal-intake-update-field.t.follow | screen.request-page.follow | Follow, and Following once it is on | the signed-in person's user id is added to or taken off the request's follower list, the shape dec.2026-10-29.people-are-lists-on-the-request settled | legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list | yes |

## 8. Open questions

```question
id: q.legal-activity-update-field-other-waits
blocks: [legal-activity.legal-intake-update-field~legal-request.s.waiting-on-legal, legal-activity.legal-intake-update-field~legal-request.s.waiting-on-counterparty]
ask: When a request leaves Waiting, `Legal Intake | Update Field` clears the side it waits on only when that side is the person who asked. A wait on legal or on the other side stays stored after the status has moved on. Should leaving Waiting clear any side?
options: [yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it (recommended); no: only the requester's wait is cleared, as today; the side is kept as a record of the last wait, and screens show it only while the status is Waiting]
recommended: yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it
default_if_no_answer: yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: "yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it. Decided as a two-way door in dec.2026-10-29.leaving-waiting-clears-any-side"
```

```question
id: q.legal-activity-update-field-half-done
blocks: [legal-activity.legal-intake-update-field.k.part-done, legal-activity.legal-intake-change-deal-team.k.part-done]
ask: `Legal Intake | Update Field` and `Legal Intake | Change Deal Team` each write the request and then the thread line, as two writes. If the line fails after the field is written, the change stands with nothing on the thread saying so. What should happen?
options: [the field change stands and the line is written again until it lands, so the thread catches up (recommended); the field change is undone and the person is told the change failed; nothing: a change with no line is accepted]
recommended: the field change stands and the line is written again until it lands, so the thread catches up
default_if_no_answer: the field change stands and the line is written again until it lands, so the thread catches up
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68), with the PM, Apoorva Ankit
status: open
answer: none
```
