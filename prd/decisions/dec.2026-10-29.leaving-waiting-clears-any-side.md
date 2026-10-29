---
id: dec.2026-10-29.leaving-waiting-clears-any-side
kind: decision
title: Leaving Waiting clears whichever side was waited on, and the second line names it
status: agreed
---

# Leaving Waiting clears whichever side was waited on, and the second line names it

## 1. Question
When a request left Waiting, `Legal Intake | Update Field` cleared the side it waited on only when that
side was the person who asked. A wait on legal or on the other side stayed stored after the status had
moved on. Should leaving Waiting clear any side?

## 2. Choice

```decision
id: dec.2026-10-29.leaving-waiting-clears-any-side
question: When a request leaves Waiting, should the side it waits on be cleared whichever it is?
options: [yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it; no: only the requester's wait is cleared, as today; the side is kept as a record of the last wait, and screens show it only while the status is Waiting]
chosen: yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it
reason: the recommended option, and the one the PM's own answers lead to. The PM asked for a second line on leaving Waiting saying who is no longer being waited on, pm:answers.md:24 "one saying who is no longer being waited on", and said a side may be stored only while the request is Waiting, pm:answers.md:15 "refuse a side unless the same move puts the status into Waiting, or the status is already Waiting". A side kept after Waiting would break the second rule and contradict the first line.
door: two-way
decided_by: build agent for LB-88 (delegated by Sujal Aggarwal, 2026-10-29); step: recommended
date: 2026-10-29
answers: [q.legal-activity-update-field-other-waits]
changes: [legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries, legal-activity.legal-intake-update-field.r.status-and-stage-keep-in-step, legal-activity.legal-intake-update-field~legal-request.s.waiting-on-requester, legal-activity.legal-intake-update-field~legal-request.s.waiting-on-legal, legal-activity.legal-intake-update-field~legal-request.s.waiting-on-counterparty]
door_tests:
- stored data: no, `waitingOn` keeps its shape; it is unset in one more case, the same way it already was for the requester
- people part way: no in the door's sense: the people waited on are let go only at the moment the request stops being Waiting, which is what the PM's second line already says happens; nobody inside a wait that continues is touched
- deletes data: no, the thread line records who was waited on
- sends to real people: no, a thread line is written; nothing leaves the app
- money: no
- law or privacy: no
- permissions: no
may_change_if: a screen needs the last side waited on after the wait ends; the thread line keeps it
```

## 3. Why
The question was marked two-way on the book page, and both PM answers it rests on already say the wait
ends with the status. The side cleared is named in the second line ("is no longer waiting on legal",
"…on the other side", "…on the requester"), which is written a millisecond after the move's line so the
thread, ordered by time then row id, reads it second. A side left over from before the rule on a request
that is not Waiting is cleared silently by the next status move.
