---
id: dec.2026-10-29.people-are-lists-on-the-request
kind: decision
title: A follower and a deal-team member are entries in lists on the request itself
status: agreed
---

# A follower and a deal-team member are entries in lists on the request itself

## 1. Question
dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row chose a record of its own for both, one row per person per request. The code that landed keeps a follower as a platform user id in the request's `followers` list, and a deal-team member as a map in its `dealTeam` list with their title, their side, who added them and when. Which shape is the one that is built?

## 2. Choice

```decision
id: dec.2026-10-29.people-are-lists-on-the-request
question: Which shape is built for a follower and a deal-team member, now that the code holds both as lists on the request?
options: [the lists on the request are right and both decisions are replaced, so a follower and a deal-team member are fields of the request, a hard delete takes both away with it, and no record of its own is ever built; the record of its own is right and the lists are the gap, so the code is rewritten to the shape both decisions chose and the two lists are migrated into it; keep the lists for following, which needs only an id, and the record of its own for the deal team, which needs the part a person plays, splitting what the two decisions deliberately joined]
chosen: the lists on the request are right and both decisions are replaced, so a follower and a deal-team member are fields of the request, a hard delete takes both away with it, and no record of its own is ever built
reason: the PM answered on 2026-10-29, pm:answers.md:28 "the code is right and the two decisions change". A follower and a deal-team member are held as lists on the request, pm:answers.md:28 "a hard delete then takes both lists with the request, because they are fields of it".
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-29
answers: [q.obj-lb-request-person-rows-are-arrays]
changes: [legal-activity.legal-intake-update-field.r.following-puts-the-person-on-the-list, legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side, legal-request.f.followers, legal-request.f.deal-team]
may_change_if: a person must be found on many requests at once faster than reading every request's lists allows, or a follower or deal-team member needs facts of their own that a list entry cannot hold
```

## 3. Why
This replaces the two 2026-10-28 decisions together, because they chose one shape together. What still holds from them is why following has to be per person, and why a deal-team member's part must be recorded: the lists meet both. A follower is a platform user id; a deal-team member carries their title and their side.

Because both lists are fields of the request, legal-request.delete takes them with the request, and nothing else holds them.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
