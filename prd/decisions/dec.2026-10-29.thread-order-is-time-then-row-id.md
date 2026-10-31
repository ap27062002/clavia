---
id: dec.2026-10-29.thread-order-is-time-then-row-id
kind: decision
title: A thread is ordered by time then by row id, and two entries in one millisecond may read in the wrong order
status: agreed
---

# A thread is ordered by time then by row id, and two entries in one millisecond may read in the wrong order

## 1. Question
The old thread had an order number. A writer read the highest number on the request and added one, and
the read ordered by that number, then the clock, then the row id. LB-72 moved the thread to
`legal_activity`, which has **no order number at all**: the read now sorts by the clock and then by
the row's own id (`fe:data/intakeRecords.ts:1844 "{ field: 'properties.at', order: 'DESC' }"` and
`fe:data/intakeRecords.ts:1845 "{ field: 'id', order: 'DESC' }"`, both descending since LB-97, with
the adapted list turned round before it is drawn —
`fe:data/intakeRecords.ts:1851 "rows.map(adaptActivity).reverse()"` — so the keys and their order
are the ones chosen here and the thread still reads oldest-first), and the three automations that used
to allocate the number say in their own deployment notes that the allocation went with the move
(`be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_1.json:23 "seq allocation and duplicate retry removed"`).

So the first key of the ordering is gone, and with it the only record of which of two writes landed
first. Ticket LB-52, which the old code's comment named as the open fix for two posts sharing a
number, was answered by deletion rather than by a fix. What should order a thread now, and does
anything need to record write order?

## 2. Choice

```decision
id: dec.2026-10-29.thread-order-is-time-then-row-id
question: What orders a request's thread now that the order number is gone, and should a field record the order in which entries were written?
options: [ordering a thread by time and then by the row's own id is enough, no field records write order, and the book says plainly that two entries landing in the same millisecond may read in the wrong order; an order number is restored on legal_activity and every writer allocates it, so the order of writing is always recoverable; the store hands out a counter per request and the thread is ordered by it, so no writer has to allocate anything; ordering by time alone, with two entries in one millisecond left in whatever order the store returns them]
chosen: ordering a thread by time and then by the row's own id is enough, no field records write order, and the book says plainly that two entries landing in the same millisecond may read in the wrong order
reason: the PM answered on 2026-10-29, pm:answers.md:31 "ordering a thread by time and then by row id is enough, and no field needs to record write order". The second half of the answer is a condition on how it is written, not a caveat to be buried — pm:answers.md:31 "two entries landing in the same millisecond may read in the wrong order and the book says so rather than pretending otherwise" — so the rule this decision carries states the imperfection in its own sentence.
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-29
answers: [q.obj-lb-request-activity-write-order]
changes: [obj-lb-request-activity.r.ordered-by-time-then-row-id, legal-activity.r.ordered-by-time-then-row-id]
may_change_if: a thread has to be replayed as evidence of what was said in what order, where two entries in one millisecond reading the wrong way round would misrepresent what happened
```

## 3. Why

### The door is one way, and that is the cost the PM accepted
Rows written without an order field cannot be given one afterwards. If a sequence is ever wanted, it
can be allocated for rows written from that day on, but the order of writing for every row already in
the thread is gone and cannot be reconstructed — the clock is the only thing recorded, and inside a
millisecond it does not separate them. That is why this is marked a one-way door although restoring a
field is easy: the field is easy, the history is not.

### What the ordering still promises, and what it does not
The order is **stable**: the row id is a total tiebreak, so the same thread reads the same way on
every read, and no entry ever jumps around between two loads. What it is not is **true to the order of
writing** for two entries inside one millisecond, because the row id is the store's own handle and
records nothing about when the write landed. Those are different promises and only the first survives.
The thread is still the whole of a request's history
(obj-lb-request-activity.r.written-once), so the imperfection is in the record itself and not only in
a view of it.

### Why no field is the right answer anyway
Three questions on the old layer — q.obj-lb-request-activity-seq-collides,
q.obj-lb-request-activity-key-shape and q.obj-lb-request-route-same-time — were all about one
mechanism, and the recommended answer to the first of them (a unique index on the request and the
order number) only worked if no writer put the clock in the key, which two writers did. The number was
carrying two jobs at once: it ordered the thread and it made the primary key unique. On
`legal_activity` the store issues the row's id, so the second job is done by the store and the first
is done by the clock. Restoring a number would reintroduce the allocation — a read of the highest
value and an add — which is the race those three questions existed to describe.

### A defect this decision did not fix, since fixed
The screen that draws the thread said in its own header comment that the server ordered the list by
`(seq, at)`, over a read that no longer sorts on `seq` — a stale comment, raised for the developers as
`f.stale-seq-comment-over-the-thread-read` in `prd-work/findings.md`. It changed nothing about the
order the code produces. LB-52 corrected it to name the read's own order
(`fe:clavia/intake/RequestPage.tsx:421 "ordered by (at, id)"`), and gave the contract page's merge of
its two activity reads the same row-id tiebreak (`fe:data/contracts.ts:502 "(a.at ?? 0) - (b.at ?? 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)"`).
