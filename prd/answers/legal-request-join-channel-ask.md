---
id: book.answer-legal-request-join-channel-ask
kind: generated
title: What happens when someone does this: Join a second ask from the same person about the same thing to the first request
status: generated
---

# What happens when: Join a second ask from the same person about the same thing to the first request

Action `legal-request.join-channel-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-request/join-channel-ask.md](../part-4-requests/legal-request/join-channel-ask.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** the action Raise a request from a channel ask, and reply in the thread with its number and link.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Not built yet (`ours: no-code-yet`). Before a channel ask is raised, the raising looks for an open
request from the same person about the same thing, which Clavia judges from the words alone; the
window lasts as long as that request is open. When it finds one,
no second request is made. The second ask is added as a line on the first request's thread instead.
This is the one place where Clavia judges something nobody confirms, so a wrong join can be undone
(legal-request.lift-out-joined-ask).

(from [part-4-requests/legal-request/join-channel-ask.md](../part-4-requests/legal-request/join-channel-ask.md))

## 2. Rules it follows

#### legal-request.join-channel-ask.r.the-same-ask-joins-the-first · A second ask from the same person about the same thing, within a short window, joins the first request
**When** a channel ask is about to be raised, and the same person raised a request about the same thing within the window, **the system shall** add the second ask as a line on that request's thread, and **shall not** make a second request.
- Status: decided.
- Example legal-request.join-channel-ask.x.slack-then-mail: Given at 10:00 Priya's Slack ask "NDA with Acme" became RQ-2140, which is open. When at 11:00 Priya mails legal@acme.example "Acme NDA, their draft attached" and confirms it. Then no second request is made; RQ-2140's thread gets Priya's mail words as her line, via Outlook, and a line "Joined from a mail"; Priya gets a mail reply "Added to RQ-2140" with its link; read back: the Intake list shows one request for Acme, and RQ-2140's Activity shows both asks.

#### legal-request.join-channel-ask.r.how-short-the-window-is · The window is for as long as the first request is open
**When** the raising looks for a request to join, **the system shall** look at the asker's requests that are still open, however long ago they arrived, and **shall** join none that is closed or deleted.
- Status: decided; answered: q.legal-request-channel-how-short-the-window-is.
- Example legal-request.join-channel-ask.x.too-late-to-join: Given Priya's ask "NDA with Acme" became RQ-2140 on 1 March, and Sam completed RQ-2140 on 8 March. When Priya asks the same on 10 March. Then a new request is raised; nothing is joined; read back: the Intake list shows two Acme requests.

#### legal-request.join-channel-ask.r.what-is-the-same-person-and-thing · Clavia judges from the words alone whether two asks are the same person and the same thing
**When** the raising compares two asks, **the system shall** let Clavia judge from the words alone whether they are the same person and the same thing, whichever channel each came on.
- Status: decided; answered: q.legal-request-channel-what-is-the-same-thing.
- Example legal-request.join-channel-ask.x.slack-then-mail: Given at 10:00 Priya's Slack ask "NDA with Acme" became RQ-2140, which is open. When at 11:00 Priya mails legal@acme.example "Acme NDA, their draft attached" and confirms it. Then no second request is made; RQ-2140's thread gets Priya's mail words as her line, via Outlook, and a line "Joined from a mail"; Priya gets a mail reply "Added to RQ-2140" with its link; read back: the Intake list shows one request for Acme, and RQ-2140's Activity shows both asks.
- Example legal-request.join-channel-ask.x.another-counterparty: Given Priya's ask "NDA with Acme" became RQ-2140 an hour ago. When Priya asks for "an NDA with Globex". Then a new request is raised for Globex; nothing is joined; read back: the Intake list shows RQ-2140 for Acme and a new one for Globex.

#### legal-request.join-channel-ask.r.what-the-joined-line-is · The second ask is written as the asker's line, and the join as one event line
**When** a second ask joins a request, **the system shall** write the ask's words as a reply line from the asker on the request's thread, marked with the channel it came on, and the join as one event line, both in one call, so neither is left without the other.
- Status: decided; answered: q.legal-request-channel-what-kind-a-joined-line-is.
- Example legal-request.join-channel-ask.x.slack-then-mail: Given at 10:00 Priya's Slack ask "NDA with Acme" became RQ-2140, which is open. When at 11:00 Priya mails legal@acme.example "Acme NDA, their draft attached" and confirms it. Then no second request is made; RQ-2140's thread gets Priya's mail words as her line, via Outlook, and a line "Joined from a mail"; Priya gets a mail reply "Added to RQ-2140" with its link; read back: the Intake list shows one request for Acme, and RQ-2140's Activity shows both asks.

#### legal-request.join-channel-ask.r.the-asker-is-told-of-the-join · The second thread is told which request it joined
**When** a second ask joins a request, **the system shall** post one reply in the second thread, "Added to RQ-n" with the request's link, and **shall** keep that thread joined to the request too.
- Status: decided; answered: q.legal-request-channel-is-the-asker-told-of-a-join.
- Example legal-request.join-channel-ask.x.slack-then-mail: Given at 10:00 Priya's Slack ask "NDA with Acme" became RQ-2140, which is open. When at 11:00 Priya mails legal@acme.example "Acme NDA, their draft attached" and confirms it. Then no second request is made; RQ-2140's thread gets Priya's mail words as her line, via Outlook, and a line "Joined from a mail"; Priya gets a mail reply "Added to RQ-2140" with its link; read back: the Intake list shows one request for Acme, and RQ-2140's Activity shows both asks.

#### legal-request.join-channel-ask.r.two-asks-at-once-make-one-request · Two asks from one person at the same moment may make two requests, and legal cancels the extra one
**When** two asks from the same person about the same thing are raised at the same moment, and neither finds the other to join, **the system shall** let both become requests, with nothing stopping the second, and legal cancels the extra one by hand.
- Status: decided; answered: q.legal-request-channel-two-asks-at-once.
- Example legal-request.join-channel-ask.x.two-at-once: Given Priya says yes in Slack and confirms her mail about the same Acme NDA in the same second. When both raisings run. Then each raising may find nothing to join, so two Acme requests may be made; nothing stops the second; read back: the Intake list may show two Acme requests, and legal cancels the extra one by hand.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The joined lines point at the first request; the request row gains only a newer last activity time.
  - Rule [legal-request.join-channel-ask.r.the-same-ask-joins-the-first](../part-4-requests/legal-request/join-channel-ask.md) · A second ask from the same person about the same thing, within a short window, joins the first request (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Reply (kind.legal-activity-ev.reply). Triggers that listen: none.
- Event (kind.legal-activity-ev.event). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Reply (kind.legal-activity-ev.reply); see [kind.legal-activity-ev.reply](../part-4-requests/kinds-legal-activity-ev.md).
- A person's history row of type Event (kind.legal-activity-ev.event); see [kind.legal-activity-ev.event](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md). Open question: Clavia's reply into a channel or a mail fails or times out. What happens?
- **copy**: n/a, nothing here is copied; the second ask's words are written once, as a line.
- **deleted-link**: [legal-request.join-channel-ask.r.how-short-the-window-is](../part-4-requests/legal-request/join-channel-ask.md) · The window is for as long as the first request is open (decided; answered: q.legal-request-channel-how-short-the-window-is).
- **empty-input**: [legal-request.join-channel-ask.r.what-is-the-same-person-and-thing](../part-4-requests/legal-request/join-channel-ask.md) · Clavia judges from the words alone whether two asks are the same person and the same thing (decided; answered: q.legal-request-channel-what-is-the-same-thing).
- **outside**: [legal-request.join-channel-ask.r.the-asker-is-told-of-the-join](../part-4-requests/legal-request/join-channel-ask.md) · The second thread is told which request it joined (decided; answered: q.legal-request-channel-is-the-asker-told-of-a-join).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: n/a, the reply holds the request's own number and link, read from the request.
- **part-done**: [legal-request.join-channel-ask.r.what-the-joined-line-is](../part-4-requests/legal-request/join-channel-ask.md) · The second ask is written as the asker's line, and the join as one event line (decided; answered: q.legal-request-channel-what-kind-a-joined-line-is).
- **read-cap**: n/a, it reads only the open requests of one sender inside the window, which are few.
- **same-time**: [legal-request.join-channel-ask.r.two-asks-at-once-make-one-request](../part-4-requests/legal-request/join-channel-ask.md) · Two asks from one person at the same moment may make two requests, and legal cancels the extra one (decided; answered: q.legal-request-channel-two-asks-at-once).
- **time**: [legal-request.join-channel-ask.r.how-short-the-window-is](../part-4-requests/legal-request/join-channel-ask.md) · The window is for as long as the first request is open (decided; answered: q.legal-request-channel-how-short-the-window-is).
- **who-may**: n/a, started only by the raising, never by a person.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).

## 10. Open questions on the way

- [q.legal-request-channel-a-reply-that-did-not-go-out](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, open): Clavia's reply into a channel or a mail fails or times out. What happens? If no answer: wait.
- [q.legal-request-channel-is-the-asker-told-of-a-join](../part-4-requests/legal-request/join-channel-ask.md) (one-way door, answered): When a second ask is joined, is the asker told in the second thread, and does that thread stay joined too? Telling them sends a message to a real person. If no answer: wait.
- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-request-channel-what-kind-a-joined-line-is](../part-4-requests/legal-request/join-channel-ask.md) (one-way door, answered): Which kind of thread line holds a joined ask, and the join itself? A new kind would change the stored list. If no answer: wait.
- [q.legal-request-channel-how-short-the-window-is](../part-4-requests/legal-request/join-channel-ask.md) (two-way door, answered): A second ask joins the first only within a short window. How short, and does a closed request still take a join? If no answer: 48 hours from the first ask, and only while the first request is open.
- [q.legal-request-channel-two-asks-at-once](../part-4-requests/legal-request/join-channel-ask.md) (two-way door, answered): Two asks from the same person are raised at the same moment, and each finds no request to join. How is a second request stopped? If no answer: the raising runs one at a time per sender address, so the second sees the first.
- [q.legal-request-channel-what-is-the-same-thing](../part-4-requests/legal-request/join-channel-ask.md) (two-way door, answered): How does Clavia know two asks are the same person and the same thing? One may come from Slack and one by mail, and the sender may have no user. And what if the first request was deleted? If no answer: same person is the same sender address; same thing is Clavia's reading naming the same counterparty and the same kind of work; a deleted request takes no join.

See also: [the legal-request page](../part-4-requests/legal-request/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
