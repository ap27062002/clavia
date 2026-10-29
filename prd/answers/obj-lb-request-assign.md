---
id: book.answer-obj-lb-request-assign
kind: generated
title: What happens when someone does this: Give a request to a lawyer
status: generated
---

# What happens when: Give a request to a lawyer

Action `obj-lb-request.assign`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/obj-lb-request/assign.md](../part-4-requests/obj-lb-request/assign.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "one legal member's full name, or their member key when the row carries no name" on Intake list (the assignee menu, one item per member on the legal side, the one who has it already greyed out, and an Unassign item under them which is this same control choosing nobody (obj-lb-request.assign.r.unassign-is-the-same-control). **This has code now and is no longer a target**: LB-72 put the person picker in, where the menu used to offer re-routing and no person list, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. There is no (You) mark and no search box; the picker does not search, so the walkthrough's searching picker is still a target of its own on the action page); "one legal member's full name, or their member key when the row carries no name" on Request page (the same assignee menu, reached from screen.request-page.assignee-button. **This has code now and is no longer a target**, on the same LB-72 change as screen.intake-list.assignee-option, so the row no longer rests on dec.2026-10-28.prototype-is-the-target. Picking a person calls `Legal Intake | Update Field` on the `assignee` field, which is the write the named action page describes being done by a retired automation).
- **Where the code starts it:** `screen.intake-list.assignee-option`, `screen.request-page.assignee-option`.
- **Its own rules:** 3 (3 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-request.l.assignee → new-for-all. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A target. The walkthrough showed a picker that searches the legal team and marks the signed-in person as You. The live app has no such picker: the assignee is shown and not picked, and the only item in the menu runs the routing rules again, which is the one way a request changes hands today. This page says what picking a person must do, and keeps it apart from obj-lb-request.lb-intake-route-request, which is how the rules decide an owner.

(from [part-4-requests/obj-lb-request/assign.md](../part-4-requests/obj-lb-request/assign.md))

## 2. Rules it follows

#### obj-lb-request.assign.r.points-it-at-the-person-picked · Picking a person points the request at them and logs it
**When** somebody picks a member of the legal team for a request, **the system shall** point the request at that member, stamp the time of the write, and put one entry on the activity thread naming who gave it to whom.
- Status: unknown; open: q.obj-lb-request-assign-beats-the-rules.
- Example obj-lb-request.assign.x.picked-from-the-menu: Given RQ-1052 is owned by nobody, and its handling is a lawyer; Priya is a lawyer on the legal side. When Tom picks Priya in the assignee menu on RQ-1052. Then RQ-1052 is owned by Priya, and her name is shown in place of Unassigned; RQ-1052 appears in Priya's Assigned to Me view; the activity thread names Tom as the one who gave it to her.

#### obj-lb-request.assign.r.only-the-legal-side-may-be-picked · Only somebody on the legal side may be given a request
**If** the member picked is not on the legal side of the team, **then the system shall** refuse and leave the request where it was, so a request never sits with somebody who cannot work it; no code refuses this today, and the member record's own side column is the only thing that could be tested.
- Status: unknown; open: q.obj-lb-request-assign-who-may-be-picked.
- Uses the test [obj-lb-request.c.may-touch](../part-4-requests/obj-lb-request/00-about.md) (the caller may touch this request): the signed-in platform user matches a member row by platform user id, or failing that by the address on it; an admin or a lawyer may touch any request; a requester may touch only a request whose submitter is their own member row; anybody else, and anybody with no member row at all, may not. **This test was read off the retired layer, and one run on the new layer applies it.** It was read off the actor-resolving automation that the six `LB | intake.*` runs called, and the app no longer calls any of them. `Legal Intake | Add Note` has since been given the same test in its own words, under LB-84: it reads the request and the team, and refuses without writing when the signed-in person has no member row, or is a requester who did not submit the request. The run that changes a field still carries no role test of any kind. **One read has a test of its own since LB-85, and it is the only read that has.** The requester view asks who is looking before it draws anything, by this same shape of question but a narrower one: legal or the submitter and nobody else, with the submitter matched on platform user id **or** on the address, because on this tenant one person legitimately holds two ids — see obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking. Every other read, and every lawyer-facing screen, still goes straight to the stored object asking nothing. So everywhere but posting and that one screen the test is what the app must do rather than what any code does, and the missing test is a gap for the developers
- Example obj-lb-request.assign.x.a-requester-cannot-be-given-it: Given Ana is a requester, not on the legal side; actor.link-guesser is signed in as a requester who did not submit RQ-1052. When either of them is picked for RQ-1052, or tries to pick somebody. Then the request is refused and RQ-1052 keeps the owner it had; the picker never offers a requester as somebody a request can be given to.

#### obj-lb-request.assign.r.unassign-is-the-same-control · The same picker takes a request off somebody
**When** somebody chooses nobody in the picker, **the system shall** empty the owner, leave the handling and the rule as they are, and log that the request was put back for anybody to pick up.
- Status: unknown; open: q.obj-lb-request-assign-beats-the-rules.
- Example obj-lb-request.assign.x.put-back-to-nobody: Given RQ-1052 is owned by Priya, who is away. When Tom chooses nobody in the picker. Then RQ-1052 has no owner and shows as Unassigned; RQ-1052 appears in the Unassigned view for anybody to pick up; the rule it was routed by, and its handling, are unchanged.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-request.l.assignee** (obj-lb-request → n/a: a member of the team, stored in `OBJ_lb_member`, whose thing page is not written this run): **new-for-all**. The request is pointed at the member picked, or at nobody; the member row is read to show their name and is never written; whether a hand-picked owner survives the next routing run is q.obj-lb-request-assign-beats-the-rules.
  - Rule [obj-lb-request.assign.r.points-it-at-the-person-picked](../part-4-requests/obj-lb-request/assign.md) · Picking a person points the request at them and logs it (its words are above).
  - Not decided: [q.obj-lb-request-assign-beats-the-rules](../part-4-requests/obj-lb-request/assign.md). Open question: The routing rules decide who owns a request, and a picker lets a person decide instead. When somebody picks an owner by hand and the routing rules are then run again, which wins? Today the routing run always wins: obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee answers new-for-all with status today, under obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins. Options 1 and 3 both overturn that row, so answering this question changes the route page as well as this one.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Assignment (kind.obj-lb-request-activity-kind.assign). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Assignment (kind.obj-lb-request-activity-kind.assign); see [kind.obj-lb-request-activity-kind.assign](../part-4-requests/kinds-request-activity-kind.md).

## 7. Other cases

- **changed-while-open**: [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md). Open question: A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:202 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:211 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (`fe:clavia/intake/common.tsx:164 "if (statusOf(r) === status) return false"`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it?
- **copy**: n/a, a request is never copied, so an owner is never copied either.
- **input-while-busy**: [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md). Open question: Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:240 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:382 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:132 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running?
- **outside**: [obj-lb-request.assign.x.picked-from-the-menu](../part-4-requests/obj-lb-request/assign.md). Given RQ-1052 is owned by nobody, and its handling is a lawyer; Priya is a lawyer on the legal side. When Tom picks Priya in the assignee menu on RQ-1052. Then RQ-1052 is owned by Priya, and her name is shown in place of Unassigned; RQ-1052 appears in Priya's Assigned to Me view; the activity thread names Tom as the one who gave it to her.
- **same-time**: [q.obj-lb-request-assign-beats-the-rules](../part-4-requests/obj-lb-request/assign.md). Open question: The routing rules decide who owns a request, and a picker lets a person decide instead. When somebody picks an owner by hand and the routing rules are then run again, which wins? Today the routing run always wins: obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee answers new-for-all with status today, under obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins. Options 1 and 3 both overturn that row, so answering this question changes the route page as well as this one.
- **time**: n/a, picking an owner takes effect at once and moves no date.
- **who-may**: [obj-lb-request.assign.r.only-the-legal-side-may-be-picked](../part-4-requests/obj-lb-request/assign.md) · Only somebody on the legal side may be given a request (unknown; open: q.obj-lb-request-assign-who-may-be-picked).

## 8. Where the screen says something else

- screen.request-page.assignee-option shows: the member's name, with You beside the signed-in person. What really happens: a target: the menu holds no person list and no search today (rule [obj-lb-request.assign.r.points-it-at-the-person-picked](../part-4-requests/obj-lb-request/assign.md)).
- screen.intake-list.assignee-option shows: the member's name. What really happens: a target: on the list the same menu holds one item, which runs the routing rules again (rule [obj-lb-request.assign.r.points-it-at-the-person-picked](../part-4-requests/obj-lb-request/assign.md)).
- screen.request-page.assignee-button shows: Priya has it, or Nobody has it yet. What really happens: true today, and the menu under it offers no way to change who has it, so the label reads like a picker that is not there (rule [obj-lb-request.assign.r.points-it-at-the-person-picked](../part-4-requests/obj-lb-request/assign.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:202 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:211 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (`fe:clavia/intake/common.tsx:164 "if (statusOf(r) === status) return false"`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it? If no answer: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes.
- [q.obj-lb-request-assign-beats-the-rules](../part-4-requests/obj-lb-request/assign.md) (two-way door, open): The routing rules decide who owns a request, and a picker lets a person decide instead. When somebody picks an owner by hand and the routing rules are then run again, which wins? Today the routing run always wins: obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee answers new-for-all with status today, under obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins. Options 1 and 3 both overturn that row, so answering this question changes the route page as well as this one. If no answer: a hand-picked owner is kept and the rules may still change the handling and the due date.
- [q.obj-lb-request-assign-who-may-be-picked](../part-4-requests/obj-lb-request/assign.md) (two-way door, open): Who may a request be given to? The walkthrough says the picker searches the legal team and says nothing about who else might appear in it. The member record carries a side, so the side is testable; nothing tests it today, because nothing picks an owner at all. Who may do the picking is settled by this page's who_may and by obj-lb-request.r.who-may, not here. If no answer: any member on the legal side, and the picker offers nobody else.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:240 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:382 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:132 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the obj-lb-request page](../part-4-requests/obj-lb-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
