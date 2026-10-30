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
- **Started from:** "Follow" on Intake list (target, no code yet: inside screen.intake-list.row-more, the row kebab, under dec.2026-10-28.prototype-is-the-target. The row menu holds three items today, Open, Mark as Completed and Reopen, and none of them follows. **The write exists and the control does not**: `Legal Intake | Update Field` takes a `followers` field — **the one field this control would set** — and the PM settled on 2026-10-29 that a follower is a list held on the request and not a person row of its own, replacing dec.2026-10-28.follower-is-a-person-row. Still nothing on any screen writes it, so the cell names the book's Follow action, which the open change note keeps live).
- **Where the code starts it:** `screen.intake-list.row-follow`.
- **Its own rules:** 3 (2 decided, 1 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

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

(from [part-4-requests/obj-lb-request/follow.md](../part-4-requests/obj-lb-request/follow.md))

## 2. Rules it follows

#### obj-lb-request.follow.r.marks-it-followed · Follow marks the request and the Following view shows it
**When** somebody chooses Follow on a request, **the system shall** write a row naming that person and this request, with their part recorded as following, so the request appears in their Following view and in nobody else's until they stop.
- Status: decided.
- Example obj-lb-request.follow.x.follow-from-the-row-menu: Given Tom is a lawyer and RQ-1052 is owned by Priya. When Tom chooses Follow on the RQ-1052 row. Then one row is written naming Tom and RQ-1052, with his part recorded as following; RQ-1052 appears in Tom's Following view and in nobody else's; Priya still owns RQ-1052, and nothing about who owns it changes.

#### obj-lb-request.follow.r.the-same-control-stops-following · The same item takes the mark off again
**When** somebody who already follows a request chooses the item again, **the system shall** take their own row off the request, so it leaves their Following view and nothing further is sent to them about it, and anybody else following it is untouched. While they do follow it, what reaches them is the three updates the person who asked gets: that it has been picked up, that it is waiting on them, and that it is done.
- Status: decided.
- Example obj-lb-request.follow.x.stop-following: Given Tom follows RQ-1052. When Tom chooses the same item again. Then RQ-1052 leaves Tom's Following view; Tom is told nothing further about RQ-1052; while he did follow it he was told three things and no more: that it had been picked up, that it was waiting on him, and that it was done.

#### obj-lb-request.follow.r.one-mark-for-everybody-today · Following is a list of people kept on the request, not the one true-or-false this object declares
**While** Intake reads the request the app writes today rather than this object, **the system shall** show each person only the requests they themselves follow, because the Following view filters on a list of platform user ids held on the request, and not on the single true-or-false this object declares; a member the tenant has no platform user for matches nothing and so follows nothing. The list is still kept on the request and is not the row per person dec.2026-10-28.follower-is-a-person-row chose, and q.obj-lb-request-person-rows-are-arrays settled that: the PM took the code on 2026-10-29, so both that decision and dec.2026-10-28.stakeholder-is-a-person-row are replaced, and a hard delete takes the list with the request because it is a field of it.
- Status: today.
- Example obj-lb-request.follow.x.one-mark-shared: Given RQ-1052's list of followers holds Tom's platform user id and nobody else's. When Tom and Priya each open their own Following view. Then Tom sees RQ-1052 and Priya does not, so the two views can be told apart; a member the tenant has no platform user for sees nothing at all in the view, because the list is searched for an empty id; the view is filtered on that id alone and asks nothing about whether the person may read the request, so it would work the same for actor.link-guesser.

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
- **outside**: [obj-lb-request.follow.r.the-same-control-stops-following](../part-4-requests/obj-lb-request/follow.md) · The same item takes the mark off again (decided).
- **same-time**: [obj-lb-request.follow.r.marks-it-followed](../part-4-requests/obj-lb-request/follow.md) · Follow marks the request and the Following view shows it (decided).
- **time**: n/a, following takes effect at once, and nothing about it is timed.
- **who-may**: [obj-lb-request.follow.x.one-mark-shared](../part-4-requests/obj-lb-request/follow.md). Given RQ-1052's list of followers holds Tom's platform user id and nobody else's. When Tom and Priya each open their own Following view. Then Tom sees RQ-1052 and Priya does not, so the two views can be told apart; a member the tenant has no platform user for sees nothing at all in the view, because the list is searched for an empty id; the view is filtered on that id alone and asks nothing about whether the person may read the request, so it would work the same for actor.link-guesser.

## 8. Where the screen says something else

- screen.intake-list.row-follow shows: Follow. What really happens: a target: no such item is on the row menu today, which holds Open and one status item and nothing else. A run that writes a follower does now exist — it takes the whole list of people and replaces it — but no control on any screen calls it, and the list it writes is not the row per person dec.2026-10-28.follower-is-a-person-row chose, which the PM replaced on 2026-10-29 in favour of the list (rule [obj-lb-request.follow.r.marks-it-followed](../part-4-requests/obj-lb-request/follow.md)).
- screen.intake-list.view-following shows: Following, and when it is empty, You are not following any request. What really happens: true of every person today, because no screen writes the list the view filters on, so the view reads as a choice nobody has made rather than a feature that is not built; dec.2026-10-28.follower-is-a-person-row is the shape that was to fill it, and the PM replaced it on 2026-10-29 with the list the request itself keeps (rule [obj-lb-request.follow.r.one-mark-for-everybody-today](../part-4-requests/obj-lb-request/follow.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-request-follow-per-person](../part-4-requests/obj-lb-request/follow.md) (one-way door, answered): Following has to be per person, and the request carries one true-or-false mark that cannot say who follows it. Where should a follower be stored? q.intake-stakeholder-store was the other one-way door on this thing, and its own recommended option minted the same shape of record, one row per person per request; one record with a column for the part a person plays could answer both doors at once, so the two were put to the PM together. If no answer: wait.
- [q.obj-lb-request-person-rows-are-arrays](../part-4-requests/obj-lb-request/follow.md) (one-way door, answered): dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row chose one shape between them: a record of its own, one row per person per request, with a column for the part the person plays. The code that landed afterwards does it the other way, and it does it for both. A follower is an entry in a list of platform user ids held on the request, which the Following view filters on. A deal-team member is an entry in a list of maps held on the request, each carrying the part they play, the side they are on, who added them and when, and removing the one who had the request unassigns it. Both were one-way doors, and neither one's may_change_if covers this: each named following turning out not to need a person at all, not a store that holds the person somewhere else. So which shape is the one that is built, now that there is working code for the shape nobody chose? If no answer: wait.
- [q.obj-lb-request-follow-what-arrives](../part-4-requests/obj-lb-request/follow.md) (two-way door, answered): What does a follower actually get, and where? The walkthrough says Follow is how you get updates on a request, and nothing says which updates or by what route. If no answer: the same updates the person who asked gets: picked up, waiting on you, and done.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
