---
id: book.answer-legal-request-lift-out-joined-ask
kind: generated
title: What happens when someone does this: Lift a wrongly joined ask out into a request of its own
status: generated
---

# What happens when: Lift a wrongly joined ask out into a request of its own

Action `legal-request.lift-out-joined-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/lift-out-joined-ask.md](../part-4-requests/legal-request/lift-out-joined-ask.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Lift out into its own request" on Request page (**not built**: on a line of the Activity tab that Clavia joined from a second channel ask (legal-request.join-channel-ask), for the lawyer the request is assigned to and a legal admin (dec.2026-11-21.the-assignee-or-a-legal-admin-lifts-out); gone from a line once it is lifted out; a press first asks "Lift this ask out into its own request?" with "This makes it its own request and tells the asker in their thread.", Cancel and Lift out, and Cancel changes nothing (legal-request.lift-out-joined-ask.r.asks-first)).
- **Where the code starts it:** `screen.request-page.lift-out-joined-ask`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). Clavia joined a second ask to a request, and it was a different
piece of work. Somebody in legal presses Lift out on the joined line, on the request page's
Activity tab. The line becomes a request of its own, made by the one create run with the second
ask's words, sender and thread. Both threads say it was joined and then split.

(from [part-4-requests/legal-request/lift-out-joined-ask.md](../part-4-requests/legal-request/lift-out-joined-ask.md))

## 2. Rules it follows

#### legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request · A joined line can be lifted out into a request of its own
**When** somebody lifts a joined line out, **the system shall** make a new request from it through legal-intake-settings.legal-intake-create-request, with the line's words, its sender and its thread, and **shall** write on both requests a line saying it was joined and then split.
- Status: decided.
- Example legal-request.lift-out-joined-ask.x.sam-lifts-out-the-globex-ask: Given RQ-2140 (Acme NDA) is assigned to Sam; Priya's later ask "Globex SOW" was joined to it by mistake. When Sam presses Lift out on the joined line. Then RQ-2145 is made from the Globex line, with Priya as the submitter and her second thread; RQ-2140 and RQ-2145 each get a line "Joined, then split"; Priya's second thread gets "Moved to RQ-2145" with its link; read back: the Intake list shows RQ-2145, and RQ-2140's Activity shows the split line.

#### legal-request.lift-out-joined-ask.r.who-may-lift-out · Only the request's assignee or a legal admin may lift a line out, checked on the server
**If** anybody other than the lawyer the request is assigned to, or a legal admin, asks to lift a line out, **then the system shall** refuse on the server and change nothing; the screen **shall** not offer Lift out to them.
- Status: decided; answered: q.legal-request-channel-who-may-lift-out.
- Example legal-request.lift-out-joined-ask.x.a-requester-cannot-lift-out: Given Priya, a requester, opens RQ-2140 in her own view. When her browser calls the lift-out with the joined line's id. Then the server refuses and nothing changes; read back: RQ-2140 still holds the joined line, and no new request exists.
- Example legal-request.lift-out-joined-ask.x.sam-lifts-out-the-globex-ask: Given RQ-2140 (Acme NDA) is assigned to Sam; Priya's later ask "Globex SOW" was joined to it by mistake. When Sam presses Lift out on the joined line. Then RQ-2145 is made from the Globex line, with Priya as the submitter and her second thread; RQ-2140 and RQ-2145 each get a line "Joined, then split"; Priya's second thread gets "Moved to RQ-2145" with its link; read back: the Intake list shows RQ-2145, and RQ-2140's Activity shows the split line.

#### legal-request.lift-out-joined-ask.r.the-joined-thread-follows-the-new-request · The second thread is joined to the new request and told so
**When** a line is lifted out, **the system shall** join the second ask's channel thread to the new request, and reply in it with the new request's number and link.
- Status: decided; answered: q.legal-request-channel-is-the-asker-told-of-a-join.
- Example legal-request.lift-out-joined-ask.x.sam-lifts-out-the-globex-ask: Given RQ-2140 (Acme NDA) is assigned to Sam; Priya's later ask "Globex SOW" was joined to it by mistake. When Sam presses Lift out on the joined line. Then RQ-2145 is made from the Globex line, with Priya as the submitter and her second thread; RQ-2140 and RQ-2145 each get a line "Joined, then split"; Priya's second thread gets "Moved to RQ-2145" with its link; read back: the Intake list shows RQ-2145, and RQ-2140's Activity shows the split line.

#### legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once · A line already lifted out cannot be lifted out again
**When** a joined line has already been lifted out, **the system shall** offer Lift out on it no more, and a second call **shall** change nothing and say which request it became.
- Status: decided; answered: q.legal-request-channel-what-kind-a-joined-line-is.
- Example legal-request.lift-out-joined-ask.x.two-presses: Given Sam and Lena both have RQ-2140 open. When both press Lift out on the same joined line. Then one new request is made; the second call says "Already moved to RQ-2145"; read back: the Intake list shows one new request.

#### legal-request.lift-out-joined-ask.r.what-the-new-request-gets · The new request keeps the asker as its submitter and is routed like a channel ask
**When** a line is lifted out, **the system shall** make the new request with the asker of that line as its submitter, called as actor.channel, and route it like any channel ask, not as a request somebody in legal raised.
- Status: decided; answered: q.legal-request-channel-what-a-lifted-out-request-gets.
- Example legal-request.lift-out-joined-ask.x.sam-lifts-out-the-globex-ask: Given RQ-2140 (Acme NDA) is assigned to Sam; Priya's later ask "Globex SOW" was joined to it by mistake. When Sam presses Lift out on the joined line. Then RQ-2145 is made from the Globex line, with Priya as the submitter and her second thread; RQ-2140 and RQ-2145 each get a line "Joined, then split"; Priya's second thread gets "Moved to RQ-2145" with its link; read back: the Intake list shows RQ-2145, and RQ-2140's Activity shows the split line.

#### legal-request.lift-out-joined-ask.r.asks-first · Lift out asks first, and Cancel changes nothing
**When** somebody presses Lift out on a joined line, **the system shall** first ask "Lift this ask out into its own request?", with "This makes it its own request and tells the asker in their thread." and the buttons Cancel and Lift out; only Lift out in that dialog lifts the line out, and Cancel **shall** close it with nothing changed.
- Status: decided; answered: q.legal-request-lift-out-confirm-first.
- Example legal-request.lift-out-joined-ask.x.sam-cancels-the-lift-out: Given RQ-2140 (Acme NDA) is assigned to Sam; Priya's later ask "Globex SOW" was joined to it by mistake. When Sam presses Lift out on the joined line, reads the dialog, and presses Cancel. Then the dialog read "Lift this ask out into its own request?" and "This makes it its own request and tells the asker in their thread.", with Cancel and Lift out; the dialog closes; no request is made and Priya's second thread gets nothing; read back: RQ-2140 still holds the joined line with Lift out on it, and the Intake list shows no new request.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The joined line stays on the first request, so its history reads right; the new request gets its own opening lines from the create run.
  - Rule [legal-request.lift-out-joined-ask.r.a-joined-line-becomes-its-own-request](../part-4-requests/legal-request/lift-out-joined-ask.md) · A joined line can be lifted out into a request of its own (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Event (kind.legal-activity-ev.event). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Event (kind.legal-activity-ev.event); see [kind.legal-activity-ev.event](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · A submission that cannot finish is undone and the person is told it failed (decided).
- **changed-while-open**: [legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once](../part-4-requests/legal-request/lift-out-joined-ask.md) · A line already lifted out cannot be lifted out again (decided; answered: q.legal-request-channel-what-kind-a-joined-line-is).
- **confirm-first**: [legal-request.lift-out-joined-ask.r.asks-first](../part-4-requests/legal-request/lift-out-joined-ask.md) · Lift out asks first, and Cancel changes nothing (decided; answered: q.legal-request-lift-out-confirm-first).
- **copy**: n/a, the line's words are carried to the new request once; nothing else is copied.
- **deleted-link**: [legal-request.join-channel-ask.r.what-the-joined-line-is](../part-4-requests/legal-request/join-channel-ask.md) · The second ask is written as the asker's line, and the join as one event line (decided; answered: q.legal-request-channel-what-kind-a-joined-line-is).
- **empty-input**: n/a, it takes no input; it acts on the joined line pressed.
- **input-while-busy**: n/a, settled by dec.2026-10-29.one-call-at-a-time-per-control.
- **outside**: [legal-request.lift-out-joined-ask.r.the-joined-thread-follows-the-new-request](../part-4-requests/legal-request/lift-out-joined-ask.md) · The second thread is joined to the new request and told so (decided; answered: q.legal-request-channel-is-the-asker-told-of-a-join).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: n/a, the reply holds the new request's own number and link.
- **part-done**: [legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · A submission that cannot finish is undone and the person is told it failed (decided).
- **read-cap**: n/a, it reads one line.
- **same-time**: [legal-request.lift-out-joined-ask.r.a-line-is-lifted-out-once](../part-4-requests/legal-request/lift-out-joined-ask.md) · A line already lifted out cannot be lifted out again (decided; answered: q.legal-request-channel-what-kind-a-joined-line-is).
- **server-check**: [legal-request.lift-out-joined-ask.r.who-may-lift-out](../part-4-requests/legal-request/lift-out-joined-ask.md) · Only the request's assignee or a legal admin may lift a line out, checked on the server (decided; answered: q.legal-request-channel-who-may-lift-out).
- **time**: n/a, a joined line can be lifted out at any time while the request exists.
- **who-may**: [legal-request.lift-out-joined-ask.r.who-may-lift-out](../part-4-requests/legal-request/lift-out-joined-ask.md) · Only the request's assignee or a legal admin may lift a line out, checked on the server (decided; answered: q.legal-request-channel-who-may-lift-out).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind](../part-9-settings/legal-intake-settings/legal-intake-create-request.md) · A submission that cannot finish is undone and the person is told it failed (decided).
- [legal-request.join-channel-ask.r.what-the-joined-line-is](../part-4-requests/legal-request/join-channel-ask.md) · The second ask is written as the asker's line, and the join as one event line (decided; answered: q.legal-request-channel-what-kind-a-joined-line-is).
- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).

## 10. Open questions on the way

- [q.legal-request-channel-is-the-asker-told-of-a-join](../part-4-requests/legal-request/join-channel-ask.md) (one-way door, answered): When a second ask is joined, is the asker told in the second thread, and does that thread stay joined too? Telling them sends a message to a real person. If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-what-kind-a-joined-line-is](../part-4-requests/legal-request/join-channel-ask.md) (one-way door, answered): Which kind of thread line holds a joined ask, and the join itself? A new kind would change the stored list. If no answer: wait.
- [q.legal-request-channel-who-may-lift-out](../part-4-requests/legal-request/lift-out-joined-ask.md) (one-way door, answered): Who may lift a joined line out into its own request? If no answer: wait.
- [q.legal-request-channel-what-a-lifted-out-request-gets](../part-4-requests/legal-request/lift-out-joined-ask.md) (two-way door, answered): Sam lifts a line out. The create run gives a request somebody in legal raises to that person and skips routing, and refuses filing for somebody else from a browser. Who is the new request's submitter, and is it routed? If no answer: the asker of the line is the submitter, the call is made as actor.channel, and it is routed like any channel ask.
- [q.legal-request-lift-out-confirm-first](../part-4-requests/legal-request/lift-out-joined-ask.md) (two-way door, answered): Should Lift out ask 'Lift this ask out into its own request?' before it runs? A lift-out cannot be undone and writes to the asker's channel thread. Asked on Atlas LB-1034 by Vinay Khatri on 2026-11-26 (finding F-2026-11-26-763667). If no answer: keep the confirm: Lift out first asks 'Lift this ask out into its own request?' with 'This makes it its own request and tells the asker in their thread.', and Cancel and Lift out, and Cancel changes nothing.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
