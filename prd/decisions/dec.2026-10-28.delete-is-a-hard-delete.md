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
reason: the PM answered on 2026-10-28, pm:answers.md:8 "take the request, its thread, its documents and their versions away for good at once". A delete that hides rather than removes is not what the word says on the control, and a person who deletes a request expects it gone. The contract is the one thing that may not be orphaned, so the delete is refused while one exists rather than cascading into Contracts. The number stays reserved because the allocator counts from the highest number still stored, so without a reservation a hard delete of the highest-numbered request would hand its number to the next ask.
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-28
answers: [q.obj-lb-request-delete-is-really-a-delete]
changes: [obj-lb-request.delete.r.takes-the-thread, obj-lb-request.delete.r.takes-the-documents-and-the-contract, obj-lb-request.delete.r.a-number-is-never-used-again, obj-lb-request.delete~obj-lb-request-activity.l.request, obj-lb-request.delete.k.time, obj-lb-request-activity.l.request, legal-request.delete.r.takes-the-thread, legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract, legal-request.delete.r.a-number-is-never-used-again, legal-request.delete~legal-activity.l.request, legal-request.delete~legal-document.l.request, legal-request.delete~legal-comment.l.request, legal-activity.l.request, legal-document.l.request, legal-comment.l.request]
may_change_if: a retention rule is named that a hard delete would breach, and legal would rather keep the record than let a person remove it
```

## 3. Why
**This choice was made with a known conflict in view, and the PM asked for the conflict to be visible rather than buried.**

An immediate permanent delete can pre-empt whatever retention duty `q.intake-keep-years` settles. If that question comes back with a keeping period of years, a person with the delete control can destroy in month two a record the duty says to keep — the request, its whole thread including the original message and the words the person who asked wrote, and every document version on it. Nothing in this decision stops that, and no check can see it, because the two live on different pages and the period is not set.

The alternatives were put and declined. A restricted delete, where only a legal admin may delete and only before the record is of record, and a soft delete, where the row is hidden at once and removed when the period ends, were both offered: the soft delete is option 3 above and was the option the question recommended. The PM chose the hard delete on 2026-10-28, expressly, knowing that it wins over retention, and asked that the tension be written down rather than left implicit. So it is written here, on `duty.intake-keep-request`, and in the rules this decision changes.

The two things to re-read when `q.intake-keep-years` is answered are this decision and that duty. If the period is long enough that a delete would breach it, this is the decision to reopen; `may_change_if` above says so.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
