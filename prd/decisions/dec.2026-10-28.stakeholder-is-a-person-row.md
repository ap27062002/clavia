---
id: dec.2026-10-28.stakeholder-is-a-person-row
kind: decision
title: A stakeholder is a row of its own, one per person per request, in the record that also holds a follower
status: agreed
---

# A stakeholder is a row of its own, one per person per request, in the record that also holds a follower

> **Replaced on 2026-10-29. The decision page that records the new shape is [dec.2026-10-29.people-are-lists-on-the-request](dec.2026-10-29.people-are-lists-on-the-request.md).**
> Code landed that holds the deal team as a list of maps on the request itself — each entry carrying
> the part the person plays, the side they are on, who added them and when — and the PM accepted it:
> `q.obj-lb-request-person-rows-are-arrays` on
> [the follow page](../part-4-requests/obj-lb-request/follow.md), answered from
> `prd-work/pm/answers.md:28`. So the record of its own chosen below is not what is built, and
> [dec.2026-10-28.follower-is-a-person-row](dec.2026-10-28.follower-is-a-person-row.md) goes the same
> way, because the two chose one shape together. What still holds from this page is that the part a
> person plays must be recorded and that a stakeholder takes part without owning the request — the
> list keeps both, in `title` and `side`. The replacing decision is [dec.2026-10-29.people-are-lists-on-the-request](dec.2026-10-29.people-are-lists-on-the-request.md).

## 1. Question
The request record carries no stakeholder field and no list of people, and its own description already calls the deal team a child object that does not exist. Where is a stakeholder stored?

## 2. Choice

```decision
id: dec.2026-10-28.stakeholder-is-a-person-row
question: Where is a stakeholder stored, given the request record has no field and no list for one?
options: [a new record, one row per person per request, carrying the part they play, which is what the record's own description points at and which could also carry a follower; a list of member keys on the request itself, with no part recorded; no store at all: keep the tab as the owner and the person who asked, and drop Add a stakeholder, which unwinds dec.2026-10-28.prototype-is-the-target for this one control]
chosen: a new record, one row per person per request, carrying the part they play, which is what the record's own description points at and which could also carry a follower
reason: the PM answered on 2026-10-28, pm:answers.md:9 "a new record, one row per person per request, carrying the part they play". The request record's own description already calls the deal team a child object, so a row per person is the shape it was written for, and a list of keys with no part recorded could not say why a person is there. The same record stores a follower, so one shape answers both doors.
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-28
answers: [q.intake-stakeholder-store]
changes: [obj-lb-request.add-stakeholder.r.records-the-person-and-their-part, obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today, obj-lb-request.add-stakeholder.k.same-time, obj-lb-request.add-stakeholder.t.tab, obj-lb-request.add-stakeholder.t.add]
may_change_if: the deal team turns out to be read from Salesforce rather than kept here
```

## 3. Why
This decision and [dec.2026-10-28.follower-is-a-person-row](dec.2026-10-28.follower-is-a-person-row.md) are two answers that chose one shape, asked as separate one-way doors and answered on the same day with the same record: one row per person per request, with a column for the part the person plays. Being on the deal team is one part; following the request is another. Whoever builds the record must read both decisions, because neither alone says what the column has to hold.

Option 3 would have unwound [dec.2026-10-28.prototype-is-the-target](dec.2026-10-28.prototype-is-the-target.md), which named Add a stakeholder in its own question and chose to write every such control as a target. It was not taken, so that decision stands untouched.

The action stays `ours: no-code-yet`. This decision settles the shape a stakeholder is stored in, not that the control is built.

**What `changes` gained on 2026-10-30.** `obj-lb-request.add-stakeholder.t.tab` and
`obj-lb-request.add-stakeholder.t.add` are now in the list, for the same reason as on the follow
page: both named this decision already, so nothing blocked, and the list therefore did not show that
the Deal Team tab and the button that would add somebody to it are reached by this decision. Reading
them again first was worth it on the tab, whose words have changed under it: the tab now lists a real
deal team, each entry with the part that person plays, taken from the list the request itself keeps
rather than from the record per person chosen above. So the tab carries the part a person plays, which
is the half of this decision that survived, in the store that replaced the half that did not. Where the stored place is `n/a` on the Deal Team tab today remains the honest state of the code: `obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today` keeps its `today` status and now names the shape that replaces it.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
