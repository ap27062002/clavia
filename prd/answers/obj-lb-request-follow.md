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
- **Started from:** "Follow" on Intake list (target, no code yet: inside screen.intake-list.row-more, the row kebab, under dec.2026-10-28.prototype-is-the-target. The row menu holds two items today, Open and Mark as Completed, and neither follows. **What is built is on the request page, not here**: LB-90 put the button at screen.request-page.follow, so following can be turned on and off, but only with the request open. The PM settled on 2026-10-29 that a follower is a list held on the request and not a person row of its own, replacing dec.2026-10-28.follower-is-a-person-row); "Follow, and Following once it is on" on Request page (the header, beside screen.request-page.assignee-button, which is deliberate: the two answer neighbouring questions, who owns this and who is watching it. Pressing it adds the signed-in person to the request's list of followers, or takes them off it. **It is not rendered at all** for somebody whose member row carries no platform user id, because there would be nothing to write and nothing the Following view could match — a button that could only refuse is worse than none).
- **Where the code starts it:** `screen.request-page.follow`, `screen.intake-list.row-follow`.
- **Its own rules:** 3 (1 decided, 1 today, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

The stored shape is still a target. dec.2026-10-28.follower-is-a-person-row settles where a follower is stored: a row of its own, one
per person per request, in the same record that holds a deal-team stakeholder, with a column for the part the
person plays. dec.2026-10-28.stakeholder-is-a-person-row is the other half of that one shape. The single
boolean on the request is superseded.

Following a request is how somebody gets told what happens to it without owning it. The record this page is written about carries a mark titled Following, and nothing ever wrote it. The request the app keeps today carries a list of people instead, and since LB-90 a Follow button on the request page writes it, so the Following view the list has always offered now fills. This page says what Follow must do, says what the button does today, and names the one question that is still open about it: what a follower actually gets.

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

#### obj-lb-request.follow.r.one-mark-for-everybody-today · Following is a list of people kept on the request, and one button on the request page writes it
**While** Intake reads the request the app writes today rather than this object, **the system shall** offer a Follow button on the request page, beside who owns it, which adds the signed-in person to a list of platform user ids kept on the request and takes them off it again when it is pressed a second time, and **shall** show each person only the requests their own id is in — so the mark is per person and not the single true-or-false this object declares. The button writes the whole list back each time, since the run that writes it replaces the list rather than adding to it, and is offered to nobody whose member row carries no platform user id, because there would be no value to write and none for the view to match. The list is still kept on the request and is not the row per person dec.2026-10-28.follower-is-a-person-row chose, and q.obj-lb-request-person-rows-are-arrays settled that: the PM took the code on 2026-10-29, so both that decision and dec.2026-10-28.stakeholder-is-a-person-row are replaced, and a hard delete takes the list with the request because it is a field of it.
- Status: today.
- Example obj-lb-request.follow.x.one-mark-shared: Given RQ-1052's list of followers holds Tom's platform user id and nobody else's; Mia's member row carries no platform user id. When Tom, Priya and Mia each open RQ-1052 and then their own Following view. Then Tom's button reads Following and Priya's reads Follow, and pressing Priya's adds her id beside Tom's rather than replacing it; Tom sees RQ-1052 in his view and Priya did not until she pressed it, so the two views can be told apart; Mia is shown no button at all, and her view stays empty whatever she does, because the list is searched for an empty id; the view is filtered on that id alone and asks nothing about whether the person may read the request, so it would work the same for actor.link-guesser.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md). Open question: A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:202 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:211 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (`fe:clavia/intake/common.tsx:164 "if (statusOf(r) === status) return false"`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it?
- **copy**: n/a, a request is never copied, so a follower list is never copied either.
- **input-while-busy**: [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md). Open question: Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:240 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:382 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:132 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running?
- **outside**: [q.obj-lb-request-follow-what-arrives](../part-4-requests/obj-lb-request/follow.md). Open question: What does a follower actually get, and where? The walkthrough says Follow is how you get updates on a request, and nothing says which updates or by what route.
- **same-time**: [obj-lb-request.follow.r.marks-it-followed](../part-4-requests/obj-lb-request/follow.md) · Follow marks the request and the Following view shows it (decided).
- **time**: n/a, following takes effect at once, and nothing about it is timed.
- **who-may**: [obj-lb-request.follow.x.one-mark-shared](../part-4-requests/obj-lb-request/follow.md). Given RQ-1052's list of followers holds Tom's platform user id and nobody else's; Mia's member row carries no platform user id. When Tom, Priya and Mia each open RQ-1052 and then their own Following view. Then Tom's button reads Following and Priya's reads Follow, and pressing Priya's adds her id beside Tom's rather than replacing it; Tom sees RQ-1052 in his view and Priya did not until she pressed it, so the two views can be told apart; Mia is shown no button at all, and her view stays empty whatever she does, because the list is searched for an empty id; the view is filtered on that id alone and asks nothing about whether the person may read the request, so it would work the same for actor.link-guesser.

## 8. Where the screen says something else

- screen.intake-list.row-follow shows: Follow. What really happens: still a target on the row menu, which holds Open and one status item and nothing else. Following can be turned on and off since LB-90, but only from the request page — obj-lb-request.follow.t.button — so it cannot be done without opening the request, which is what this item was for. The list it would write is not the row per person dec.2026-10-28.follower-is-a-person-row chose, which the PM replaced on 2026-10-29 in favour of the list (rule [obj-lb-request.follow.r.marks-it-followed](../part-4-requests/obj-lb-request/follow.md)).
- screen.intake-list.view-following shows: Following, and when it is empty, You are not following any request. What really happens: true now of a person who follows nothing, which is what the sentence says. It is also what somebody with no platform user id sees whatever they do, and for them it reads as a choice they have made rather than a record they cannot be part of; the Follow button is simply absent for them, which is the only thing that says so. dec.2026-10-28.follower-is-a-person-row is the shape that was to fill this view, and the PM replaced it on 2026-10-29 with the list the request itself keeps (rule [obj-lb-request.follow.r.one-mark-for-everybody-today](../part-4-requests/obj-lb-request/follow.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-request-follow-per-person](../part-4-requests/obj-lb-request/follow.md) (one-way door, answered): Following has to be per person, and the request carries one true-or-false mark that cannot say who follows it. Where should a follower be stored? q.intake-stakeholder-store was the other one-way door on this thing, and its own recommended option minted the same shape of record, one row per person per request; one record with a column for the part a person plays could answer both doors at once, so the two were put to the PM together. If no answer: wait.
- [q.obj-lb-request-person-rows-are-arrays](../part-4-requests/obj-lb-request/follow.md) (one-way door, answered): dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row chose one shape between them: a record of its own, one row per person per request, with a column for the part the person plays. The code that landed afterwards does it the other way, and it does it for both. A follower is an entry in a list of platform user ids held on the request, which the Following view filters on. A deal-team member is an entry in a list of maps held on the request, each carrying the part they play, the side they are on, who added them and when, and removing the one who had the request unassigns it. Both were one-way doors, and neither one's may_change_if covers this: each named following turning out not to need a person at all, not a store that holds the person somewhere else. So which shape is the one that is built, now that there is working code for the shape nobody chose? If no answer: wait.
- [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:202 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:211 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (`fe:clavia/intake/common.tsx:164 "if (statusOf(r) === status) return false"`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it? If no answer: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes.
- [q.obj-lb-request-follow-what-arrives](../part-4-requests/obj-lb-request/follow.md) (two-way door, open): What does a follower actually get, and where? The walkthrough says Follow is how you get updates on a request, and nothing says which updates or by what route. If no answer: the same updates the person who asked gets: picked up, waiting on you, and done.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:240 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:382 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:132 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
