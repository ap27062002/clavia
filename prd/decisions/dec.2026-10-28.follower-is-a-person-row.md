---
id: dec.2026-10-28.follower-is-a-person-row
kind: decision
title: A follower is a row of its own, one per person per request, in the record that also holds a stakeholder
status: agreed
---

# A follower is a row of its own, one per person per request, in the record that also holds a stakeholder

> **Replaced on 2026-10-29. The decision page that records the new shape is still owed.**
> Code landed that holds a follower as a list of platform user ids on the request itself, and the PM
> accepted it: `q.obj-lb-request-person-rows-are-arrays` on
> [the follow page](../part-4-requests/obj-lb-request/follow.md), answered from
> `prd-work/pm/answers.md:28`. So the record of its own chosen below is not what is built, and
> [dec.2026-10-28.stakeholder-is-a-person-row](dec.2026-10-28.stakeholder-is-a-person-row.md) goes the
> same way, because the two chose one shape together. What still holds from this page is why following
> has to be per person at all, and why one true-or-false on the request could never say it — the list
> answers both. The replacing decision is deferred deliberately: it must name the rows on the
> `legal_request` pages that the re-point plan has yet to write, and a `changes:` list written now
> could only name rules that plan retires.

## 1. Question
Following has to be per person, and the request carries one true-or-false mark that cannot say who follows it. Where is a follower stored?

## 2. Choice

```decision
id: dec.2026-10-28.follower-is-a-person-row
question: Where is a follower stored, given the request carries one boolean that cannot say who follows it?
options: [a new record, one row per person per request, which also lets two people follow the same request at once and could carry a stakeholder's part in the same column; a list of member keys on the request itself; keep the single mark and read it as "somebody in legal is watching this", which is not what Follow means]
chosen: a new record, one row per person per request, which also lets two people follow the same request at once and could carry a stakeholder's part in the same column
reason: the PM answered on 2026-10-28, pm:answers.md:10 "a new record, one row per person per request, the same record that stores a stakeholder". One boolean on the request cannot name a person, so the Following view can only ever show everybody the same rows. A row per person per request names the person, lets two people follow one request, and is the same shape a deal-team stakeholder needs, so one record with a column for the part a person plays carries both.
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-28
answers: [q.obj-lb-request-follow-per-person]
changes: [obj-lb-request.follow.r.marks-it-followed, obj-lb-request.follow.r.the-same-control-stops-following, obj-lb-request.follow.r.one-mark-for-everybody-today, obj-lb-request.follow.k.same-time, obj-lb-request.f.followed, obj-lb-request.follow.t.row-item, obj-lb-request.follow.t.empty-view]
may_change_if: following turns out to need nothing per person after all, and a team-wide watch is enough
```

## 3. Why
This decision and [dec.2026-10-28.stakeholder-is-a-person-row](dec.2026-10-28.stakeholder-is-a-person-row.md) are two answers that chose one shape. They were asked as separate one-way doors, each question naming the other, and the PM answered both on the same day with the same record: one row per person per request, with a column for the part the person plays. Following is one part; being on the deal team is another. Whoever builds the record must read both decisions, because neither alone says what the column has to hold.

What becomes of `obj-lb-request.f.followed`, the single boolean titled Following on the request: it is superseded. Nothing has ever written it, and nothing now will, because a mark on the request cannot say which person follows it. The field row says so and names this decision. It is not removed from the store by this decision — that is a change note's job, not a decision's — but no rule in this book will write it again.

Both actions stay `ours: no-code-yet`. This decision settles the shape a follower is stored in, not that Follow is built.

**What `changes` gained on 2026-10-30.** `obj-lb-request.follow.t.row-item` and
`obj-lb-request.follow.t.empty-view` are now in the list. Both already named this decision in their
own words, so `K68` was satisfied without them and they sat outside the list for two days: a reader
of this page could not see that the Follow item on the row menu and the empty Following view are
things this decision decides. They are. The first is the control the chosen shape would be written
by, and the second is a view that can only ever be empty until something writes a follower, which is
the whole of what the single boolean could not do. Both were re-read against the rewritten frontend
before being listed, not added to clear a count.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
