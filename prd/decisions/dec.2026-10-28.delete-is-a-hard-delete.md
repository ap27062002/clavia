---
id: dec.2026-10-28.delete-is-a-hard-delete
kind: decision
title: Deleting a request takes it away for good, at once, and the number is never handed out again
status: agreed
---

# Deleting a request takes it away for good, at once, and the number is never handed out again

## 1. Question
How far does Delete reach, is it a removal or a hiding, and what becomes of the number afterwards? A real request owns rows in three other places, and each of them has to be answered: the thread it accumulates, the documents and versions the create automation writes for it, and any contract later opened from it.

## 2. Choice

```decision
id: dec.2026-10-28.delete-is-a-hard-delete
question: How far does Delete reach, and is it a delete at all?
options: [take the request, its thread, its documents and their versions away for good at once, refuse the delete while a contract opened from it exists, and keep the number reserved so it is never handed out again; take the request, its thread, its documents and their versions away for good at once, refuse the delete while a contract exists, and let the next ask reuse the freed number as the allocator would today; mark the request deleted and hide it, its thread, its documents and their versions everywhere, leave any contract standing and pointing at the hidden request, then take all of it away for good when the keeping period ends, keeping the number reserved; mark the request deleted and hide it and everything under it, never take any of it away so the record is always there to answer with, and keep the number reserved]
chosen: take the request, its thread, its documents and their versions away for good at once, refuse the delete while a contract opened from it exists, and keep the number reserved so it is never handed out again
reason: the PM answered on 2026-10-28, pm:answers.md:8 "take the request, its thread, its documents and their versions away for good at once". A delete that hides rather than removes is not what the word says on the control, and a person who deletes a request expects it gone. The contract is the one thing that may not be orphaned, so the delete is refused while one exists rather than cascading into Contracts. The number stays reserved, and since 2026-10-30 this sentence says why correctly: a number is never worked out from what is in the store, because the allocator is a stored counter on the one settings row that each create raises by one under a compare-and-set before it writes, so it only ever climbs and a deleted request's number never comes back into the pool.
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-28
answers: [q.obj-lb-request-delete-is-really-a-delete]
changes: [obj-lb-request.delete.r.takes-the-thread, obj-lb-request.delete.r.takes-the-documents-and-the-contract, obj-lb-request.delete.r.a-number-is-never-used-again, obj-lb-request.delete~obj-lb-request-activity.l.request, obj-lb-request.delete.k.time, obj-lb-request-activity.l.request, obj-lb-request.delete.t.row-item, obj-lb-request.delete.t.menu-item, obj-lb-request.delete.t.no-warning, legal-activity.r.a-request-delete-takes-the-whole-thread, legal-activity.l.request, legal-activity.keep.with-request]
may_change_if: a retention rule is named that a hard delete would breach, and legal would rather keep the record than let a person remove it
```

## 3. Why
**This choice was made with a known conflict in view, and the PM asked for the conflict to be visible rather than buried.**

An immediate permanent delete can pre-empt whatever retention duty `q.intake-keep-years` settles. If that question comes back with a keeping period of years, a person with the delete control can destroy in month two a record the duty says to keep — the request, its whole thread including the original message and the words the person who asked wrote, and every document version on it. Nothing in this decision stops that, and no check can see it, because the two live on different pages and the period is not set.

The alternatives were put and declined. A restricted delete, where only a legal admin may delete and only before the record is of record, and a soft delete, where the row is hidden at once and removed when the period ends, were both offered: the soft delete is option 3 above and was the option the question recommended. The PM chose the hard delete on 2026-10-28, expressly, knowing that it wins over retention, and asked that the tension be written down rather than left implicit. So it is written here, on `duty.intake-keep-request`, and in the rules this decision changes.

The two things to re-read when `q.intake-keep-years` is answered are this decision and that duty. If the period is long enough that a delete would breach it, this is the decision to reopen; `may_change_if` above says so.

**What changed on 2026-10-30, and what did not.** The reason was wrong about the allocator, and the choice was not. Until 2026-10-30 the reason above justified the reservation by saying the allocator counts from the highest number still stored. That was true of the create run this book was first written against; it is not true of the one that runs now. A request's number comes from a stored counter on the settings row — `legal-intake-settings.f.next-number` — which the create run raises by one under a compare-and-set guarded on the value it had just read, retrying up to three times when another run got there first, and gives the request the number its own claim returned. No stored request is read to work a number out. So the reservation the PM asked for is what the counter already does rather than a protection against the allocator rescanning the rows, and the stale sentence had been justifying the right choice with a mechanism that no longer exists. Nothing in the chosen option changes; only the reason for one clause of it does. No check could have seen this: a reason sentence is prose, and prose that names no source resolves against nothing.

**`may_change_if` has fired, and the PM has already closed it.** The condition written above is the retention route — a records rule a hard delete would breach. A second route opened instead, which the condition does not describe: the code now disagrees with the choice outright, setting a flag the list stops showing and offering an Undo that clears it again, while nothing on disk takes an activity line away. The PM was shown that and ruled on 2026-10-29 that this decision stands and the code is wrong — the Undo goes, the flag is not what Delete means, and closing the gap is the developers' work and not a change here (`pm:answers.md:27 "This is a gap for the developers to close, not a change to dec.2026-10-28.delete-is-a-hard-delete"`). So the door is still shut, deliberately, and it is shut by a dated answer rather than by nobody having noticed. The three screen-text rows and the live record's rows that carry this are now named in `changes` above, so what the decision reaches is on the page and not only in the rows.

**And `q.intake-keep-years` has been answered since, which changes what the retention route would mean.** The keeping answer came back "for ever, and nothing sweeps them away", and the masking it came with was then dropped whole. A hard delete therefore remains the only operation in this book that can take a personal value out of the store. That sharpens the tension recorded above rather than easing it. No keeping period is left for a delete to breach, and no erase path stands beside it.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
