---
id: book.answer-legal-activity-notify-teams-activity-feed
kind: generated
title: What happens when someone does this: Show what Clavia sends a person directly, and an @-mention of them, in their Teams Activity feed with a badge
status: generated
---

# What happens when: Show what Clavia sends a person directly, and an @-mention of them, in their Teams Activity feed with a badge

Action `legal-activity.notify-teams-activity-feed`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-activity/notify-teams-activity-feed.md](../part-4-requests/legal-activity/notify-teams-activity-feed.md).

## In short

- **Who may:** Channel (`actor.channel`).
- **Started from:** Channel (outside); the action Post the one standard "request created" message, in the thread or in the form's direct message; the action Post each update the requester view shows into the request's joined Slack thread or Teams conversation, or email it in the request's mail thread; the action Send legal's reply to the asker out to the joined channel thread or mail; the action Answer an edit of the Teams post or Slack message that raised a request with a private note, and change nothing; the action Tell a person in Slack, Teams and by email that a request has been assigned to them; the action Send each person a daily digest of the work assigned to them, every working day at their time, in Slack, Teams and by email.
- **Where the code starts it:** `actor.channel`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). In Teams, anything Clavia sends a person directly also appears
in that person's Activity feed, with a badge: the request-created card in their 1:1 chat, an update
or legal's message in that chat, the private note about an edited post, and since 2026-11-27 a
New assignment card (legal-activity.tell-the-assignee) and the daily digest
(legal-request.send-daily-digest). A person Clavia
@-mentions in a conversation, the requester or anybody tagged with them, also gets it in their
Activity feed. Nothing is written on the request.

(from [part-4-requests/legal-activity/notify-teams-activity-feed.md](../part-4-requests/legal-activity/notify-teams-activity-feed.md))

## 2. Rules it follows

#### legal-activity.notify-teams-activity-feed.r.a-direct-message-shows-in-the-feed · What Clavia sends a person directly appears in their Activity feed with a badge
**When** Clavia sends a person a message directly in Teams, **the system shall** also show it in that person's Teams Activity feed, with a badge.
- Status: decided.
- Example legal-activity.notify-teams-activity-feed.x.priya-gets-her-card: Given Priya submits the form in Teams, and RQ-2301 is raised. When Clavia posts RQ-2301's request-created card in Priya's 1:1 chat with Clavia. Then Priya's Activity feed shows one new item from Clavia, with a badge on Activity; the item shows Clavia as the sender, the first line of the card, RQ-2301 created, and where it came from, Clavia chat; read back: opening the item opens her 1:1 chat at the card; a retry of the same card adds no second item.

#### legal-activity.notify-teams-activity-feed.r.an-at-mention-shows-in-the-feed · A person Clavia @-mentions gets it in their Activity feed
**When** Clavia's message in a Teams conversation @-mentions a person, **the system shall** also show it in that person's Activity feed; a person found in Teams but not in the conversation is tagged anyway (legal-activity.send-reply-to-channel.r.a-tagged-person-outside-the-channel), and a person not found is a plain name and gets nothing (legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name).
- Status: decided.
- Example legal-activity.notify-teams-activity-feed.x.lee-is-tagged: Given RQ-2171 came from Omar's post in Partnerships; Lee Wong is in Teams with lee@ourco.com and is not in Partnerships. When Sam tags @Requester and Lee Wong in a comment, and Clavia posts it as a reply to Omar's post. Then Omar's and Lee's Activity feeds each show an item that Clavia mentioned them; read back: Lee, opening the item, is taken to the reply in Partnerships, and Teams decides what he may see there.
- Example legal-activity.notify-teams-activity-feed.x.a-name-not-found: Given Sam tags @Requester and Ana, whose login email Teams has no user for. When Clavia posts the message. Then Ana's name is written plainly, and no Activity item goes to anybody for her; read back: the requester's feed shows one item; nobody else's does.

#### legal-activity.notify-teams-activity-feed.r.what-a-feed-item-says · The words of a feed item
**When** an item goes to a person's Activity feed, **the system shall** give it the first line of Clavia's message, with Clavia as the sender and where it came from, as the prototype shows.
- Status: decided; answered: q.legal-activity-teams-what-a-feed-item-says.
- Example legal-activity.notify-teams-activity-feed.x.priya-gets-her-card: Given Priya submits the form in Teams, and RQ-2301 is raised. When Clavia posts RQ-2301's request-created card in Priya's 1:1 chat with Clavia. Then Priya's Activity feed shows one new item from Clavia, with a badge on Activity; the item shows Clavia as the sender, the first line of the card, RQ-2301 created, and where it came from, Clavia chat; read back: opening the item opens her 1:1 chat at the card; a retry of the same card adds no second item.

#### legal-activity.notify-teams-activity-feed.r.a-reply-to-a-channel-post · An update posted as a reply to the requester's channel post
**When** Clavia posts an update or legal's message as a reply to the request's post in a channel, with no @-mention of the requester, **the system shall** send no Activity feed item of its own, and Teams' own setting for replies to the requester's post decides whether it shows in their feed.
- Status: decided; answered: q.legal-activity-teams-a-channel-update-and-the-feed.
- Example legal-activity.notify-teams-activity-feed.x.an-update-in-the-channel: Given RQ-2302 came from Priya's post in Sales deals. When Sam picks it up, and Clavia posts "Sam has picked this up" as a reply to Priya's post. Then the reply is in the channel, with no @-mention of Priya; Clavia sends Priya no Activity feed item for it; whether it shows in her feed is Teams' own setting for replies to her post; read back: the reply shows under Priya's post for everyone in Sales deals.

#### legal-activity.notify-teams-activity-feed.r.one-item-per-message · One message gives each person one feed item
**When** the same message is sent again, by a second delivery or a retry, **the system shall** add no second feed item, since the message itself goes once (legal-activity.post-update-to-channel.r.legals-own-message-goes-once, legal-activity.send-reply-to-channel.r.a-reply-is-sent-once).
- Status: decided.
- Example legal-activity.notify-teams-activity-feed.x.priya-gets-her-card: Given Priya submits the form in Teams, and RQ-2301 is raised. When Clavia posts RQ-2301's request-created card in Priya's 1:1 chat with Clavia. Then Priya's Activity feed shows one new item from Clavia, with a badge on Activity; the item shows Clavia as the sender, the first line of the card, RQ-2301 created, and where it came from, Clavia chat; read back: opening the item opens her 1:1 chat at the card; a retry of the same card adds no second item.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: n/a, it writes nothing; a feed item that fails is not sent again, and the message stays in the chat.
- **copy**: n/a, nothing is stored, so nothing can be copied.
- **deleted-link**: [legal-activity.notify-teams-activity-feed.x.a-name-not-found](../part-4-requests/legal-activity/notify-teams-activity-feed.md). Given Sam tags @Requester and Ana, whose login email Teams has no user for. When Clavia posts the message. Then Ana's name is written plainly, and no Activity item goes to anybody for her; read back: the requester's feed shows one item; nobody else's does.
- **empty-input**: n/a, a feed item is sent only for a message that was sent, so it always has words.
- **outside**: [legal-activity.notify-teams-activity-feed.r.a-direct-message-shows-in-the-feed](../part-4-requests/legal-activity/notify-teams-activity-feed.md) · What Clavia sends a person directly appears in their Activity feed with a badge (decided).
- **outside-must-not-hold**: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).
- **outside-value**: [legal-activity.notify-teams-activity-feed.r.what-a-feed-item-says](../part-4-requests/legal-activity/notify-teams-activity-feed.md) · The words of a feed item (decided; answered: q.legal-activity-teams-what-a-feed-item-says).
- **part-done**: n/a, it writes nothing; a feed item Teams refuses leaves the message itself sent.
- **read-cap**: n/a, it reads nothing; it goes with one message to the people that message names.
- **same-time**: [legal-activity.notify-teams-activity-feed.r.one-item-per-message](../part-4-requests/legal-activity/notify-teams-activity-feed.md) · One message gives each person one feed item (decided).
- **time**: n/a, the item goes when the message goes; nothing waits.
- **who-may**: n/a, only Clavia sends a feed item, and only for a message it already sends that person.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-request.read-channel-ask.r.what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) · What a reply Clavia posts must never hold (decided; answered: q.legal-request-channel-what-a-reply-must-not-hold).

## 10. Open questions on the way

- [q.legal-request-channel-what-a-reply-must-not-hold](../part-4-requests/legal-request/read-channel-ask.md) (one-way door, answered): Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold? If no answer: wait.
- [q.legal-activity-teams-a-channel-update-and-the-feed](../part-4-requests/legal-activity/notify-teams-activity-feed.md) (two-way door, answered): An update in a channel goes as a reply to the requester's post, which is not sent to them directly and does not @-mention them. Does it show in their Activity feed? If no answer: no item from Clavia, and Teams' own setting for replies to their post decides.
- [q.legal-activity-teams-what-a-feed-item-says](../part-4-requests/legal-activity/notify-teams-activity-feed.md) (two-way door, answered): A message Clavia sends a person directly also shows in their Teams Activity feed. What does the feed item say? If no answer: the first line of Clavia's message, with Clavia as the sender and where it came from, as the prototype shows.

See also: [the legal-activity page](../part-4-requests/legal-activity/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
