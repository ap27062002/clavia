---
id: obj-lb-request.follow
kind: action
thing: obj-lb-request
verb: domain
title: Follow a request
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.intake-list.row-follow]
started_by: []
ours: no-code-yet
touches: []
writes_fields: [obj-lb-request.f.followed]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Follow a request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-request-follow.md](../../answers/obj-lb-request-follow.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A target. dec.2026-10-28.follower-is-a-person-row settles where a follower is stored: a row of its own, one
per person per request, in the same record that holds a deal-team stakeholder, with a column for the part the
person plays. dec.2026-10-28.stakeholder-is-a-person-row is the other half of that one shape. The single
boolean on the request is superseded.

**Read the live record's rule before this page's rules.** On 2026-10-30 the PM settled that following
is not a concept of its own at all: putting somebody on a request's deal team is what makes them
follow it, and no Follow item of its own is to be built anywhere. That is
legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both, on the record Intake keeps
now, and it is the live statement of what Follow means. Everything below describes the control as it
was understood on 2026-10-28, against the retired record, and is kept as the history of how that was
reached.

Following a request is how somebody gets told what happens to it without owning it. The record already carries a mark titled Following, and the list already offers a Following view that filters on that mark, but nothing on any screen or in any automation writes it, so the view can only ever be empty. This page says what Follow must do, and names the one question the stored shape cannot answer as it stands.

## 2. Rules

#### obj-lb-request.follow.r.marks-it-followed · Follow marks the request and the Following view shows it
**When** somebody chooses Follow on a request, **the system shall** write a row naming that person and this request, with their part recorded as following, so the request appears in their Following view and in nobody else's until they stop.

```rule
id: obj-lb-request.follow.r.marks-it-followed
ears: event
uses: [obj-lb-request.f.followed]
cases: []
states: []
status: decided
decision: dec.2026-10-28.follower-is-a-person-row
questions: []
examples: [obj-lb-request.follow.x.follow-from-the-row-menu]
proofs: []
sources:
  - pm:answers.md:10 "a new record, one row per person per request"
  - pm:answers.md:52 "the same updates the person who asked gets: picked up, waiting on you, and done"
```

#### obj-lb-request.follow.r.the-same-control-stops-following · The same item takes the mark off again
**When** somebody who already follows a request chooses the item again, **the system shall** take their own row off the request, so it leaves their Following view and nothing further is sent to them about it, and anybody else following it is untouched. While they do follow it, what reaches them is the three updates the person who asked gets: that it has been picked up, that it is waiting on them, and that it is done.

```rule
id: obj-lb-request.follow.r.the-same-control-stops-following
ears: event
uses: [obj-lb-request.f.followed]
cases: []
states: []
status: decided
decision: dec.2026-10-28.follower-is-a-person-row
questions: []
examples: [obj-lb-request.follow.x.stop-following]
proofs: []
sources:
  - pm:request-2026-10-28.md:38 "Follow (get updates on it)"
```

#### obj-lb-request.follow.r.one-mark-for-everybody-today · Following is a list of people kept on the request, not the one true-or-false this object declares
**While** Intake reads the request the app writes today rather than this object, **the system shall** show each person only the requests they themselves follow, because the Following view filters on a list of platform user ids held on the request, and not on the single true-or-false this object declares; a member the tenant has no platform user for matches nothing and so follows nothing. The list is still kept on the request and is not the row per person dec.2026-10-28.follower-is-a-person-row chose, and q.obj-lb-request-person-rows-are-arrays settled that: the PM took the code on 2026-10-29, so both that decision and dec.2026-10-28.stakeholder-is-a-person-row are replaced, and a hard delete takes the list with the request because it is a field of it.

```rule
id: obj-lb-request.follow.r.one-mark-for-everybody-today
ears: state
uses: [obj-lb-request.f.followed]
cases: []
states: []
status: today
decision: dec.2026-10-28.follower-is-a-person-row
questions: []
examples: [obj-lb-request.follow.x.one-mark-shared]
proofs: []
sources:
  - be:entities/ENTITY_TYPE/OBJ_lb_request_2.json:416 "followed"
  - fe:data/intakeRecords.ts:963 "followers holds platform USER ids; a member with none follows nothing"
  - fe:data/intakeRecords.ts:965 "property: 'properties.followers'"
  - fe:clavia/intake/IntakeListScreen.tsx:45 "k: 'following', label: 'Following'"
  - pm:answers.md:28 "a follower and a deal-team member are held as lists on the request itself"
```

## 3. Examples

```example
id: obj-lb-request.follow.x.follow-from-the-row-menu
rules: [obj-lb-request.follow.r.marks-it-followed]
case: outside
states: []
given:
  - Tom is a lawyer and RQ-1052 is owned by Priya
when: Tom chooses Follow on the RQ-1052 row
then:
  - one row is written naming Tom and RQ-1052, with his part recorded as following
  - RQ-1052 appears in Tom's Following view and in nobody else's
  - Priya still owns RQ-1052, and nothing about who owns it changes
proof: none
```

```example
id: obj-lb-request.follow.x.stop-following
rules: [obj-lb-request.follow.r.the-same-control-stops-following]
case: outside
states: []
given:
  - Tom follows RQ-1052
when: Tom chooses the same item again
then:
  - RQ-1052 leaves Tom's Following view
  - Tom is told nothing further about RQ-1052
  - while he did follow it he was told three things and no more: that it had been picked up, that it was waiting on him, and that it was done
proof: none
```

```example
id: obj-lb-request.follow.x.one-mark-shared
rules: [obj-lb-request.follow.r.one-mark-for-everybody-today]
case: who-may
states: []
given:
  - RQ-1052's list of followers holds Tom's platform user id and nobody else's
when: Tom and Priya each open their own Following view
then:
  - Tom sees RQ-1052 and Priya does not, so the two views can be told apart
  - a member the tenant has no platform user for sees nothing at all in the view, because the list is searched for an empty id
  - the view is filtered on that id alone and asks nothing about whether the person may read the request, so it would work the same for actor.link-guesser
proof: none
```

## 4. Ripple
None: following a request writes one mark on the request itself. It stores no id of another record, so it names no link.

## 5. People part way through
None: following does not touch the status, so nobody's wait starts or ends because of it. The two waits on the thing page belong to obj-lb-request.lb-intake-change-status.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-request.follow.k.same-time | same-time | obj-lb-request.follow.r.marks-it-followed |
| obj-lb-request.follow.k.copy | copy | n/a: a request is never copied, so a follower list is never copied either |
| obj-lb-request.follow.k.outside | outside | obj-lb-request.follow.r.the-same-control-stops-following |
| obj-lb-request.follow.k.who-may | who-may | obj-lb-request.follow.x.one-mark-shared |
| obj-lb-request.follow.k.time | time | n/a: following takes effect at once, and nothing about it is timed |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request.follow.t.row-item | screen.intake-list.row-follow | Follow | a target: no such item is on the row menu today, which holds Open and one status item and nothing else. A run that writes a follower does now exist — it takes the whole list of people and replaces it — but no control on any screen calls it, and the list it writes is not the row per person dec.2026-10-28.follower-is-a-person-row chose, which the PM replaced on 2026-10-29 in favour of the list | obj-lb-request.follow.r.marks-it-followed | no |
| obj-lb-request.follow.t.empty-view | screen.intake-list.view-following | Following, and when it is empty, You are not following any request | true of every person today, because no screen writes the list the view filters on, so the view reads as a choice nobody has made rather than a feature that is not built; dec.2026-10-28.follower-is-a-person-row is the shape that was to fill it, and the PM replaced it on 2026-10-29 with the list the request itself keeps | obj-lb-request.follow.r.one-mark-for-everybody-today | no |

## 8. Open questions

```question
id: q.obj-lb-request-follow-per-person
blocks: [obj-lb-request.follow.r.marks-it-followed, obj-lb-request.follow.r.the-same-control-stops-following, obj-lb-request.follow.r.one-mark-for-everybody-today, obj-lb-request.follow.k.same-time, obj-lb-request.f.followed]
ask: Following has to be per person, and the request carries one true-or-false mark that cannot say who follows it. Where should a follower be stored? q.intake-stakeholder-store was the other one-way door on this thing, and its own recommended option minted the same shape of record, one row per person per request; one record with a column for the part a person plays could answer both doors at once, so the two were put to the PM together.
options: [a new record, one row per person per request, which also lets two people follow the same request at once and could carry a stakeholder's part in the same column; a list of member keys on the request itself; keep the single mark and read it as "somebody in legal is watching this", which is not what Follow means]
recommended: a new record, one row per person per request, which also lets two people follow the same request at once and could carry a stakeholder's part in the same column
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: a new record, one row per person per request, the same record that stores a stakeholder, with the part they play in a column (dec.2026-10-28.follower-is-a-person-row, pm:answers.md:10 "the same record that stores a stakeholder")
```

```question
id: q.obj-lb-request-person-rows-are-arrays
blocks: [obj-lb-request.follow.r.marks-it-followed, obj-lb-request.follow.r.one-mark-for-everybody-today, obj-lb-request.follow.t.row-item, obj-lb-request.follow.t.empty-view, obj-lb-request.f.followed, obj-lb-request.add-stakeholder.r.records-the-person-and-their-part, obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today, obj-lb-request.add-stakeholder.t.tab]
ask: dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row chose one shape between them: a record of its own, one row per person per request, with a column for the part the person plays. The code that landed afterwards does it the other way, and it does it for both. A follower is an entry in a list of platform user ids held on the request, which the Following view filters on. A deal-team member is an entry in a list of maps held on the request, each carrying the part they play, the side they are on, who added them and when, and removing the one who had the request unassigns it. Both were one-way doors, and neither one's may_change_if covers this: each named following turning out not to need a person at all, not a store that holds the person somewhere else. So which shape is the one that is built, now that there is working code for the shape nobody chose?
options: [the lists on the request are right and both decisions are replaced, so a follower and a deal-team member are fields of the request, a hard delete takes both away with it, and no record of its own is ever built; the record of its own is right and the lists are the gap, so the code is rewritten to the shape both decisions chose and the two lists are migrated into it; keep the lists for following, which needs only an id, and the record of its own for the deal team, which needs the part a person plays, splitting what the two decisions deliberately joined]
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the lists on the request are right and both decisions are replaced (pm:answers.md:28 "the code is right and the two decisions change"). A follower and a deal-team member are held as lists on the request itself, not as rows of a record of their own, and a hard delete then takes both lists with the request because they are fields of it. The decision page that records the replacing shape is owed by the re-point plan, which writes the legal-request pages those fields live on; until it lands this answer row is the authority, and both older decision pages point forward to it.
```

```question
id: q.obj-lb-request-follow-what-arrives
blocks: [obj-lb-request.follow.r.the-same-control-stops-following, obj-lb-request.follow.k.outside]
ask: What does a follower actually get, and where? The walkthrough says Follow is how you get updates on a request, and nothing says which updates or by what route.
options: [the same updates the person who asked gets: picked up, waiting on you, and done; every activity entry that is not an internal note; only a status move, and nothing about documents or messages]
recommended: the same updates the person who asked gets: picked up, waiting on you, and done
default_if_no_answer: the same updates the person who asked gets: picked up, waiting on you, and done
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the same updates the person who asked gets: picked up, waiting on you, and done (pm:answers.md:52 "picked up, waiting on you, and done")
```
