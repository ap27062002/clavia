---
id: book.answer-legal-activity-send-reply-to-channel
kind: generated
title: What happens when someone does this: Send legal's reply to the asker out to the joined channel thread or mail
status: generated
---

# What happens when: Send legal's reply to the asker out to the joined channel thread or mail

Action `legal-activity.send-reply-to-channel`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/send-reply-to-channel.md](../part-4-requests/legal-activity/send-reply-to-channel.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** the action Say something on a request: a reply the person who asked will read, or a note that stays inside legal.
- **Its own rules:** 5 (2 decided, 3 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). legal-activity.legal-intake-add-note writes legal's line on a
request. If the request came from a channel and the line is a reply to the asker, this run takes it
out: into the joined Slack or Teams thread, or as a reply in the mail thread. A note never goes out.
The warning about who is in the room comes first, on the composer
(legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room).

legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked already says a
reply is delivered and a note never is. This page is the delivery itself.

(from [part-4-requests/legal-activity/send-reply-to-channel.md](../part-4-requests/legal-activity/send-reply-to-channel.md))

## 2. Rules it follows

#### legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out · A reply addressed to the asker goes out to the joined thread
**When** a reply addressed to the asker is written on a request joined to a channel thread, **the system shall** post its words into that thread, or reply in that mail thread, under the name legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under gives.
- Status: decided.
- Example legal-activity.send-reply-to-channel.x.sam-asks-for-the-draft: Given RQ-2140 came from Priya's thread in #deal-acme and is assigned to Sam. When Sam posts "Message Priya: can you send Acme's draft?" on RQ-2140. Then the line is written on RQ-2140, and Clavia posts in Priya's thread "Sam (legal): can you send Acme's draft?"; read back: Priya's thread in #deal-acme shows Sam's words.

#### legal-activity.send-reply-to-channel.r.a-note-never-goes-out · A note stays inside the request
**When** a note is written on a request joined to a channel thread, **the system shall** send nothing out.
- Status: decided.
- Example legal-activity.send-reply-to-channel.x.a-note-stays-in: Given RQ-2140 came from Priya's thread in #deal-acme. When Sam posts a note "their cap is too low, push back" on RQ-2140. Then nothing is posted in #deal-acme; read back: Priya's thread holds no line from Sam's note.

#### legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under · The reply goes out under the app's name, with the lawyer's name in the words
**When** a reply goes out, **the system shall** post it as the app, starting with the name of the person in legal who wrote it.
- Status: unknown; open: q.legal-request-channel-whose-name-a-reply-goes-out-under.
- Example legal-activity.send-reply-to-channel.x.sam-asks-for-the-draft: Given RQ-2140 came from Priya's thread in #deal-acme and is assigned to Sam. When Sam posts "Message Priya: can you send Acme's draft?" on RQ-2140. Then the line is written on RQ-2140, and Clavia posts in Priya's thread "Sam (legal): can you send Acme's draft?"; read back: Priya's thread in #deal-acme shows Sam's words.

#### legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so · A reply that could not go out stays on the request, marked not sent
**When** the channel refuses the reply, does not answer, or is no longer connected, **the system shall** keep the line on the request, mark it as not sent to the channel, and let the person try again.
- Status: unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out.
- Example legal-activity.send-reply-to-channel.x.slack-is-down: Given Slack refuses every post for ten minutes. When Sam's reply to Priya is written on RQ-2140. Then the line stays on RQ-2140, marked Not sent to Slack, with Try again; Sam presses Try again once Slack is back, and the reply is posted once; read back: Priya's thread holds Sam's words once, and the line no longer reads Not sent.

#### legal-activity.send-reply-to-channel.r.a-reply-is-sent-once · A reply goes out once
**When** the same line is sent again, by a retry or two calls at once, **the system shall** post it into the thread only once.
- Status: unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out.
- Example legal-activity.send-reply-to-channel.x.slack-is-down: Given Slack refuses every post for ten minutes. When Sam's reply to Priya is written on RQ-2140. Then the line stays on RQ-2140, marked Not sent to Slack, with Try again; Sam presses Try again once Slack is back, and the reply is posted once; read back: Priya's thread holds Sam's words once, and the line no longer reads Not sent.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so](../part-4-requests/legal-activity/send-reply-to-channel.md) · A reply that could not go out stays on the request, marked not sent (unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out).
- **copy**: n/a, a line is never copied.
- **deleted-link**: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so](../part-4-requests/legal-activity/send-reply-to-channel.md) · A reply that could not go out stays on the request, marked not sent (unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out).
- **empty-input**: [legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file](../part-4-requests/legal-activity/legal-intake-add-note.md) · Nothing to say, nothing written (today).
- **outside**: [legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out](../part-4-requests/legal-activity/send-reply-to-channel.md) · A reply addressed to the asker goes out to the joined thread (decided).
- **outside-must-not-hold**: [legal-activity.send-reply-to-channel.r.a-note-never-goes-out](../part-4-requests/legal-activity/send-reply-to-channel.md) · A note stays inside the request (decided).
- **outside-value**: [legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under](../part-4-requests/legal-activity/send-reply-to-channel.md) · The reply goes out under the app's name, with the lawyer's name in the words (unknown; open: q.legal-request-channel-whose-name-a-reply-goes-out-under).
- **part-done**: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so](../part-4-requests/legal-activity/send-reply-to-channel.md) · A reply that could not go out stays on the request, marked not sent (unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out).
- **read-cap**: n/a, it reads one request's thread map.
- **same-time**: [legal-activity.send-reply-to-channel.r.a-reply-is-sent-once](../part-4-requests/legal-activity/send-reply-to-channel.md) · A reply goes out once (unknown; open: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out).
- **server-check**: [legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked](../part-4-requests/legal-activity/legal-intake-add-note.md) · Any signed-in user may post on any request; only a caller who is not signed in is turned away (today).
- **time**: n/a, a reply goes out when it is written.
- **who-may**: [legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked](../part-4-requests/legal-activity/legal-intake-add-note.md) · Any signed-in user may post on any request; only a caller who is not signed in is turned away (today).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file](../part-4-requests/legal-activity/legal-intake-add-note.md) · Nothing to say, nothing written (today).
- [legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked](../part-4-requests/legal-activity/legal-intake-add-note.md) · Any signed-in user may post on any request; only a caller who is not signed in is turned away (today).

## 10. Open questions on the way

- [q.legal-request-channel-a-reply-from-legal-that-did-not-go-out](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, open): Legal's reply is written on the request, and the channel refuses it or does not answer. What happens? A sent mark is a new value on the line. If no answer: wait.
- [q.legal-request-channel-whose-name-a-reply-goes-out-under](../part-4-requests/legal-activity/send-reply-to-channel.md) (one-way door, open): A reply from legal goes out into Slack, Teams or a mail. Under whose name? The app posts as itself; a lawyer's own name needs that lawyer's own connection. If no answer: wait.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
