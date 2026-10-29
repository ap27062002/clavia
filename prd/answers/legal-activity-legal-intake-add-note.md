---
id: book.answer-legal-activity-legal-intake-add-note
kind: generated
title: What happens when someone does this: Post a note inside legal or a reply to the person who asked
status: generated
---

# What happens when: Post a note inside legal or a reply to the person who asked

Action `legal-activity.legal-intake-add-note`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/legal-intake-add-note.md](../part-4-requests/legal-activity/legal-intake-add-note.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "the chosen kind's placeholder, for example Write a reply the requester will see…" on Request page (the composer, under the Activity tab); "Send the reply, or Post it (aria-label)" on Request page (the composer's send button); "Send Answer, and Sending… while it runs" on Requester view (under the answer box).
- **Where the code starts it:** `screen.request-page.say-send`, `screen.request-page.say-box`, `screen.requester-portal.send-answer`.
- **Its own rules:** 3 (1 decided, 2 today).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

`Legal Intake | Add Note` writes one line on a request's thread: an internal note, which stays inside legal and may mention people, or a reply, which goes to the person who asked. The composer on the request page and the answer box on the requester view call it. The composer's kind is a switch above a one-line box, Reply to <first name> or Internal note; no control on it names people, because the @mention picker PR #50 tried was taken out before merge while q.obj-lb-request-activity-mentions is open. It replaced the retired post-activity page under chg.2026-10-29.intake-moves-to-legal-objects.

(from [part-4-requests/legal-activity/legal-intake-add-note.md](../part-4-requests/legal-activity/legal-intake-add-note.md))

## 2. Rules it follows

#### legal-activity.legal-intake-add-note.r.a-note-or-a-reply · A post is a note inside legal or a reply that is not
**When** somebody posts, **the system shall** write one line that is a reply when the post is a reply and a note for anything else, mark a note internal and a reply not, keep who a reply is to and where it goes, and keep the people a note mentions; **if** the post has no words and no attachment, **then it shall** refuse.
- Status: today.
- Example legal-activity.legal-intake-add-note.x.a-reply-to-roger: Given Priya is a lawyer and RQ-1052 was asked for by Roger. When Priya sends a reply to Roger, and then posts a note mentioning Dev. Then the reply is one line, not internal, addressed to Roger; the note is one line, internal, carrying Dev as a mention; an empty post with no attachment is refused.

#### legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked · Legal may post on any request; a requester only on their own
**If** whoever posts has no member row, or is a requester on a request somebody else submitted, or has a role other than admin, lawyer or requester, **then the system shall** turn the post away and store no line.
- Status: today.
- Example legal-activity.legal-intake-add-note.x.only-people-on-the-request: Given RQ-1052 was asked for by Roger, is assigned to Ana, and has Dev on its deal team; Mia is in sales and is none of those. When Mia, and then Dev, post a note on RQ-1052. Then Mia is refused and nothing is written; Dev should be allowed, because he is on the deal team; today he is refused, because the run allows only legal and the requester who submitted it.

#### legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post · Only the people on a request may post to it
**If** somebody who is not the person who asked, the assignee, on the deal team, or in legal posts on a request, **then the system shall** turn the post away and store nothing. The code tests legal and the person who asked, and not the deal team, so this rule is what the app must do.
- Status: decided.
- Example legal-activity.legal-intake-add-note.x.only-people-on-the-request: Given RQ-1052 was asked for by Roger, is assigned to Ana, and has Dev on its deal team; Mia is in sales and is none of those. When Mia, and then Dev, post a note on RQ-1052. Then Mia is refused and nothing is written; Dev should be allowed, because he is on the deal team; today he is refused, because the run allows only legal and the requester who submitted it.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The request keeps its thread and gains one line.
  - Rule [legal-activity.legal-intake-add-note.r.a-note-or-a-reply](../part-4-requests/legal-activity/legal-intake-add-note.md) · A post is a note inside legal or a reply that is not (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Note (kind.legal-activity-ev.note). Triggers that listen: none.
- Reply (kind.legal-activity-ev.reply). Triggers that listen: none.

## 6. History rows it writes

- [legal-activity.history.itself](../part-4-requests/legal-activity/00-about.md): the line itself: this thing is the request's history. Copies: legal-activity.f.who · legal-activity.f.what · legal-activity.f.to · legal-activity.f.msg · legal-activity.f.rule · legal-activity.f.mentions · dec.2026-10-29.kept-for-ever-and-only-free-text-masked. Name readable after the target is deleted: yes, for ever: the line keeps the person map, the sentence and the words it was written with. Under dec.2026-10-29.kept-for-ever-and-only-free-text-masked a member's name stays and only free text is masked once the request is done. Kept for: for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked.
- A person's history row of type Note (kind.legal-activity-ev.note); see [kind.legal-activity-ev.note](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Reply (kind.legal-activity-ev.reply); see [kind.legal-activity-ev.reply](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **changed-while-open**: [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md). Open question: A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:202 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:206 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (`fe:clavia/intake/common.tsx:159 "if (statusOf(r) === status) return false"`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it?
- **copy**: n/a, no automation copies a line.
- **input-while-busy**: [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md). Open question: Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:235 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:524 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:114 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running?
- **outside**: [legal-activity.legal-intake-add-note.x.a-reply-to-roger](../part-4-requests/legal-activity/legal-intake-add-note.md). Given Priya is a lawyer and RQ-1052 was asked for by Roger. When Priya sends a reply to Roger, and then posts a note mentioning Dev. Then the reply is one line, not internal, addressed to Roger; the note is one line, internal, carrying Dev as a mention; an empty post with no attachment is refused.
- **part-done**: [q.legal-activity-add-note-half-done](../part-4-requests/legal-activity/legal-intake-add-note.md). Open question: `Legal Intake | Add Note` writes the thread line and then moves the request's last activity time, as two writes. If the second fails, the line stands and the list does not move the request up. What should happen?
- **same-time**: [legal-activity.r.ordered-by-time-then-row-id](../part-4-requests/legal-activity/00-about.md) · A thread is ordered by the clock, then by the row id (decided).
- **time**: n/a, a post is written at once and nothing about it falls due later.
- **who-may**: [legal-activity.legal-intake-add-note.r.only-people-on-the-request-may-post](../part-4-requests/legal-activity/legal-intake-add-note.md) · Only the people on a request may post to it (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-activity.r.ordered-by-time-then-row-id](../part-4-requests/legal-activity/00-about.md) · A thread is ordered by the clock, then by the row id (decided).

## 10. Open questions on the way

- [q.legal-activity-add-note-half-done](../part-4-requests/legal-activity/legal-intake-add-note.md) (two-way door, open): `Legal Intake | Add Note` writes the thread line and then moves the request's last activity time, as two writes. If the second fails, the line stands and the list does not move the request up. What should happen? If no answer: the line stands, and the last activity time is written again until it lands.
- [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:202 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:206 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (`fe:clavia/intake/common.tsx:159 "if (statusOf(r) === status) return false"`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it? If no answer: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, open): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:235 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:524 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:114 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
