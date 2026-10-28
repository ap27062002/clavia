---
id: dec.2026-10-28.stakeholder-is-a-person-row
kind: decision
title: A stakeholder is a row of its own, one per person per request, in the record that also holds a follower
status: agreed
---

# A stakeholder is a row of its own, one per person per request, in the record that also holds a follower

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
changes: [obj-lb-request.add-stakeholder.r.records-the-person-and-their-part, obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today, obj-lb-request.add-stakeholder.k.same-time]
may_change_if: the deal team turns out to be read from Salesforce rather than kept here
```

## 3. Why
This decision and [dec.2026-10-28.follower-is-a-person-row](dec.2026-10-28.follower-is-a-person-row.md) are two answers that chose one shape, asked as separate one-way doors and answered on the same day with the same record: one row per person per request, with a column for the part the person plays. Being on the deal team is one part; following the request is another. Whoever builds the record must read both decisions, because neither alone says what the column has to hold.

Option 3 would have unwound [dec.2026-10-28.prototype-is-the-target](dec.2026-10-28.prototype-is-the-target.md), which named Add a stakeholder in its own question and chose to write every such control as a target. It was not taken, so that decision stands untouched.

The action stays `ours: no-code-yet`. This decision settles the shape a stakeholder is stored in, not that the control is built. Where the stored place is `n/a` on the Deal Team tab today remains the honest state of the code: `obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today` keeps its `today` status and now names the shape that replaces it.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
