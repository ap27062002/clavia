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
  - pm:request-2026-10-28.md:38 "Follow (get updates on it)"
```

#### obj-lb-request.follow.r.the-same-control-stops-following · The same item takes the mark off again
**When** somebody who already follows a request chooses the item again, **the system shall** take their own row off the request, so it leaves their Following view and nothing further is sent to them about it, and anybody else following it is untouched; what is sent while they do follow it is not settled.

```rule
id: obj-lb-request.follow.r.the-same-control-stops-following
ears: event
uses: [obj-lb-request.f.followed]
cases: []
states: []
status: unknown
decision: dec.2026-10-28.follower-is-a-person-row
questions: [q.obj-lb-request-follow-what-arrives]
examples: [obj-lb-request.follow.x.stop-following]
proofs: []
sources:
  - pm:request-2026-10-28.md:38 "Follow (get updates on it)"
```

#### obj-lb-request.follow.r.one-mark-for-everybody-today · One true-or-false on the request cannot say who follows it
**While** the mark is a single true-or-false stored on the request itself, **the system shall** show the same requests in everybody's Following view, because nothing in the stored shape says which person follows which request; dec.2026-10-28.follower-is-a-person-row replaces that mark with a row per person, and until it is built this is what the store can do.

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
  - fe:data/intakeRecords.ts:455 "property: 'properties.followed'"
  - fe:clavia/intake/IntakeListScreen.tsx:44 "k: 'following', label: 'Following'"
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
proof: none
```

```example
id: obj-lb-request.follow.x.one-mark-shared
rules: [obj-lb-request.follow.r.one-mark-for-everybody-today]
case: who-may
states: []
given:
  - the stored mark on RQ-1052 is set to true by any means at all
when: Tom and Priya each open their own Following view
then:
  - both see RQ-1052, although only one of them asked to follow it
  - neither view can be told apart from the other
  - the view works the same for actor.link-guesser, who may not read the request at all but could read its number from a list they are shown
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
| obj-lb-request.follow.k.outside | outside | q.obj-lb-request-follow-what-arrives |
| obj-lb-request.follow.k.who-may | who-may | obj-lb-request.follow.x.one-mark-shared |
| obj-lb-request.follow.k.time | time | n/a: following takes effect at once, and nothing about it is timed |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-request.follow.t.row-item | screen.intake-list.row-follow | Follow | a target: no such item is on the row menu today | obj-lb-request.follow.r.marks-it-followed | no |
| obj-lb-request.follow.t.empty-view | screen.intake-list.view-following | Following, and when it is empty, You are not following any request | true of every person today, because nothing writes the mark, so the view reads as a choice nobody has made rather than a feature that is not built; dec.2026-10-28.follower-is-a-person-row is the shape that fills it | obj-lb-request.follow.r.one-mark-for-everybody-today | no |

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
id: q.obj-lb-request-follow-what-arrives
blocks: [obj-lb-request.follow.r.the-same-control-stops-following, obj-lb-request.follow.k.outside]
ask: What does a follower actually get, and where? The walkthrough says Follow is how you get updates on a request, and nothing says which updates or by what route.
options: [the same updates the person who asked gets: picked up, waiting on you, and done; every activity entry that is not an internal note; only a status move, and nothing about documents or messages]
recommended: the same updates the person who asked gets: picked up, waiting on you, and done
default_if_no_answer: the same updates the person who asked gets: picked up, waiting on you, and done
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```
