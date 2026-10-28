---
id: book.answer-obj-lb-request-follow
kind: generated
title: What happens when someone does this: Follow a request
status: generated
---

# What happens when: Follow a request

Action `obj-lb-request.follow`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/obj-lb-request/follow.md](../part-4-requests/obj-lb-request/follow.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Follow" on Intake list (target, no code yet: inside screen.intake-list.row-more, the row kebab, under dec.2026-10-28.prototype-is-the-target. Nothing on any screen writes the stored Following flag today).
- **Where the code starts it:** `screen.intake-list.row-follow`.
- **Its own rules:** 3 (1 decided, 1 today, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A target. dec.2026-10-28.follower-is-a-person-row settles where a follower is stored: a row of its own, one
per person per request, in the same record that holds a deal-team stakeholder, with a column for the part the
person plays. dec.2026-10-28.stakeholder-is-a-person-row is the other half of that one shape. The single
boolean on the request is superseded.

Following a request is how somebody gets told what happens to it without owning it. The record already carries a mark titled Following, and the list already offers a Following view that filters on that mark, but nothing on any screen or in any automation writes it, so the view can only ever be empty. This page says what Follow must do, and names the one question the stored shape cannot answer as it stands.

(from [part-4-requests/obj-lb-request/follow.md](../part-4-requests/obj-lb-request/follow.md))

## 2. Rules it follows

#### obj-lb-request.follow.r.marks-it-followed · Follow marks the request and the Following view shows it
**When** somebody chooses Follow on a request, **the system shall** write a row naming that person and this request, with their part recorded as following, so the request appears in their Following view and in nobody else's until they stop.
- Status: decided.
- Example obj-lb-request.follow.x.follow-from-the-row-menu: Given Tom is a lawyer and RQ-1052 is owned by Priya. When Tom chooses Follow on the RQ-1052 row. Then one row is written naming Tom and RQ-1052, with his part recorded as following; RQ-1052 appears in Tom's Following view and in nobody else's; Priya still owns RQ-1052, and nothing about who owns it changes.

#### obj-lb-request.follow.r.the-same-control-stops-following · The same item takes the mark off again
**When** somebody who already follows a request chooses the item again, **the system shall** take their own row off the request, so it leaves their Following view and nothing further is sent to them about it, and anybody else following it is untouched; what is sent while they do follow it is not settled.
- Status: unknown; open: q.obj-lb-request-follow-what-arrives.
- Example obj-lb-request.follow.x.stop-following: Given Tom follows RQ-1052. When Tom chooses the same item again. Then RQ-1052 leaves Tom's Following view; Tom is told nothing further about RQ-1052.

#### obj-lb-request.follow.r.one-mark-for-everybody-today · One true-or-false on the request cannot say who follows it
**While** the mark is a single true-or-false stored on the request itself, **the system shall** show the same requests in everybody's Following view, because nothing in the stored shape says which person follows which request; dec.2026-10-28.follower-is-a-person-row replaces that mark with a row per person, and until it is built this is what the store can do.
- Status: today.
- Example obj-lb-request.follow.x.one-mark-shared: Given the stored mark on RQ-1052 is set to true by any means at all. When Tom and Priya each open their own Following view. Then both see RQ-1052, although only one of them asked to follow it; neither view can be told apart from the other; the view works the same for actor.link-guesser, who may not read the request at all but could read its number from a list they are shown.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a request is never copied, so a follower list is never copied either.
- **outside**: [q.obj-lb-request-follow-what-arrives](../part-4-requests/obj-lb-request/follow.md). Open question: What does a follower actually get, and where? The walkthrough says Follow is how you get updates on a request, and nothing says which updates or by what route.
- **same-time**: [obj-lb-request.follow.r.marks-it-followed](../part-4-requests/obj-lb-request/follow.md) · Follow marks the request and the Following view shows it (decided).
- **time**: n/a, following takes effect at once, and nothing about it is timed.
- **who-may**: [obj-lb-request.follow.x.one-mark-shared](../part-4-requests/obj-lb-request/follow.md). Given the stored mark on RQ-1052 is set to true by any means at all. When Tom and Priya each open their own Following view. Then both see RQ-1052, although only one of them asked to follow it; neither view can be told apart from the other; the view works the same for actor.link-guesser, who may not read the request at all but could read its number from a list they are shown.

## 8. Where the screen says something else

- screen.intake-list.row-follow shows: Follow. What really happens: a target: no such item is on the row menu today (rule [obj-lb-request.follow.r.marks-it-followed](../part-4-requests/obj-lb-request/follow.md)).
- screen.intake-list.view-following shows: Following, and when it is empty, You are not following any request. What really happens: true of every person today, because nothing writes the mark, so the view reads as a choice nobody has made rather than a feature that is not built; dec.2026-10-28.follower-is-a-person-row is the shape that fills it (rule [obj-lb-request.follow.r.one-mark-for-everybody-today](../part-4-requests/obj-lb-request/follow.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-request-follow-per-person](../part-4-requests/obj-lb-request/follow.md) (one-way door, answered): Following has to be per person, and the request carries one true-or-false mark that cannot say who follows it. Where should a follower be stored? q.intake-stakeholder-store was the other one-way door on this thing, and its own recommended option minted the same shape of record, one row per person per request; one record with a column for the part a person plays could answer both doors at once, so the two were put to the PM together. If no answer: wait.
- [q.obj-lb-request-follow-what-arrives](../part-4-requests/obj-lb-request/follow.md) (two-way door, open): What does a follower actually get, and where? The walkthrough says Follow is how you get updates on a request, and nothing says which updates or by what route. If no answer: the same updates the person who asked gets: picked up, waiting on you, and done.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
