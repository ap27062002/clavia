---
id: legal-activity.notify-teams-activity-feed
kind: action
thing: legal-activity
verb: domain
title: Show what Clavia sends a person directly, and an @-mention of them, in their Teams Activity feed with a badge
feature: feat.intake-channels.scope.teams-activity-feed
who_may: [actor.channel]
started_from: [actor.channel]
started_by: [legal-request.post-request-created-message, legal-activity.post-update-to-channel, legal-activity.send-reply-to-channel, legal-request.answer-an-edited-post, legal-activity.tell-the-assignee, legal-request.send-daily-digest]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Show what Clavia sends a person directly, and an @-mention of them, in their Teams Activity feed with a badge

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-notify-teams-activity-feed.md](../../answers/legal-activity-notify-teams-activity-feed.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). In Teams, anything Clavia sends a person directly also appears
in that person's Activity feed, with a badge: the request-created card in their 1:1 chat, an update
or legal's message in that chat, the private note about an edited post, and since 2026-11-27 a
New assignment card (legal-activity.tell-the-assignee) and the daily digest
(legal-request.send-daily-digest). A person Clavia
@-mentions in a conversation, the requester or anybody tagged with them, also gets it in their
Activity feed. Nothing is written on the request.

## 2. Rules

#### legal-activity.notify-teams-activity-feed.r.a-direct-message-shows-in-the-feed · What Clavia sends a person directly appears in their Activity feed with a badge
**When** Clavia sends a person a message directly in Teams, **the system shall** also show it in that person's Teams Activity feed, with a badge.

```rule
id: legal-activity.notify-teams-activity-feed.r.a-direct-message-shows-in-the-feed
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.notify-teams-activity-feed.x.priya-gets-her-card]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Anything Clavia sends a person directly also appears in their Teams Activity feed, with a badge."
  - proto:teams-v1/teams.html "the Activity feed: what an app sends a person proactively, and @mentions, also show here with a badge"
```

How it looks: the Activity button on Teams' left rail shows a count, and the feed lists the item
with Clavia's icon, the name Clavia, the first line of the message and where it came from, Clavia
chat (proto:teams-v1/teams.html "the Activity feed: what an app sends a person proactively, and @mentions, also show here with a badge").

#### legal-activity.notify-teams-activity-feed.r.an-at-mention-shows-in-the-feed · A person Clavia @-mentions gets it in their Activity feed
**When** Clavia's message in a Teams conversation @-mentions a person, **the system shall** also show it in that person's Activity feed; a person found in Teams but not in the conversation is tagged anyway (legal-activity.send-reply-to-channel.r.a-tagged-person-outside-the-channel), and a person not found is a plain name and gets nothing (legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name).

```rule
id: legal-activity.notify-teams-activity-feed.r.an-at-mention-shows-in-the-feed
ears: event
uses: [legal-request.f.thread]
cases: [outside, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.notify-teams-activity-feed.x.lee-is-tagged, legal-activity.notify-teams-activity-feed.x.a-name-not-found]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "When someone @-mentions a person in a conversation, it also appears in that person's Activity feed."
  - pm:request-2026-11-25-teams-intake.md "If a tagged person can't be found in Teams, their name is written in the message without a tag."
  - proto:teams-v1/teams.html "mentioned you"
```

How it looks: the feed item reads that the sender mentioned you, with the first words of the
message and the channel's name (proto:teams-v1/teams.html "mentioned you"). An @-mention one person
writes of another in their own conversation is Teams' own and the app does nothing for it.

#### legal-activity.notify-teams-activity-feed.r.what-a-feed-item-says · The words of a feed item
**When** an item goes to a person's Activity feed, **the system shall** give it the first line of Clavia's message, with Clavia as the sender and where it came from, as the prototype shows.

```rule
id: legal-activity.notify-teams-activity-feed.r.what-a-feed-item-says
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-teams-what-a-feed-item-says]
level: edge
examples: [legal-activity.notify-teams-activity-feed.x.priya-gets-her-card]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Anything Clavia sends a person directly also appears in their Teams Activity feed, with a badge."
  - pm:answers.md "the first line of Clavia's message, with Clavia as the sender and where it came from, as the prototype shows"
```

#### legal-activity.notify-teams-activity-feed.r.a-reply-to-a-channel-post · An update posted as a reply to the requester's channel post
**When** Clavia posts an update or legal's message as a reply to the request's post in a channel, with no @-mention of the requester, **the system shall** send no Activity feed item of its own, and Teams' own setting for replies to the requester's post decides whether it shows in their feed.

```rule
id: legal-activity.notify-teams-activity-feed.r.a-reply-to-a-channel-post
ears: event
uses: [legal-request.f.thread]
cases: [outside, scope]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-activity-teams-a-channel-update-and-the-feed]
examples: [legal-activity.notify-teams-activity-feed.x.an-update-in-the-channel]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "in a channel, as a reply to the request's post;"
  - pm:request-2026-11-25-teams-intake.md "Anything Clavia sends a person directly also appears in their Teams Activity feed, with a badge."
  - pm:answers.md "no item from Clavia, and Teams' own setting for replies to their post decides"
```

#### legal-activity.notify-teams-activity-feed.r.one-item-per-message · One message gives each person one feed item
**When** the same message is sent again, by a second delivery or a retry, **the system shall** add no second feed item, since the message itself goes once (legal-activity.post-update-to-channel.r.legals-own-message-goes-once, legal-activity.send-reply-to-channel.r.a-reply-is-sent-once).

```rule
id: legal-activity.notify-teams-activity-feed.r.one-item-per-message
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
level: edge
remembers: the id of the Teams message the item was sent for, until the request is deleted
examples: [legal-activity.notify-teams-activity-feed.x.priya-gets-her-card]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Anything Clavia sends a person directly also appears in their Teams Activity feed, with a badge."
```

## 3. Examples

```example
id: legal-activity.notify-teams-activity-feed.x.priya-gets-her-card
rules: [legal-activity.notify-teams-activity-feed.r.a-direct-message-shows-in-the-feed, legal-activity.notify-teams-activity-feed.r.what-a-feed-item-says, legal-activity.notify-teams-activity-feed.r.one-item-per-message]
case: outside
states: []
given:
  - Priya submits the form in Teams, and RQ-2301 is raised
when: Clavia posts RQ-2301's request-created card in Priya's 1:1 chat with Clavia
then:
  - Priya's Activity feed shows one new item from Clavia, with a badge on Activity
  - the item shows Clavia as the sender, the first line of the card, RQ-2301 created, and where it came from, Clavia chat
  - read back: opening the item opens her 1:1 chat at the card; a retry of the same card adds no second item
proof: none
```

```example
id: legal-activity.notify-teams-activity-feed.x.lee-is-tagged
rules: [legal-activity.notify-teams-activity-feed.r.an-at-mention-shows-in-the-feed]
case: outside
states: []
given:
  - RQ-2171 came from Omar's post in Partnerships; Lee Wong is in Teams with lee@ourco.com and is not in Partnerships
when: Sam tags @Requester and Lee Wong in a comment, and Clavia posts it as a reply to Omar's post
then:
  - Omar's and Lee's Activity feeds each show an item that Clavia mentioned them
  - read back: Lee, opening the item, is taken to the reply in Partnerships, and Teams decides what he may see there
proof: none
```

```example
id: legal-activity.notify-teams-activity-feed.x.a-name-not-found
rules: [legal-activity.notify-teams-activity-feed.r.an-at-mention-shows-in-the-feed]
case: deleted-link
states: []
given:
  - Sam tags @Requester and Ana, whose login email Teams has no user for
when: Clavia posts the message
then:
  - Ana's name is written plainly, and no Activity item goes to anybody for her
  - read back: the requester's feed shows one item; nobody else's does
proof: none
```

```example
id: legal-activity.notify-teams-activity-feed.x.an-update-in-the-channel
rules: [legal-activity.notify-teams-activity-feed.r.a-reply-to-a-channel-post]
case: scope
states: []
given:
  - RQ-2302 came from Priya's post in Sales deals
when: Sam picks it up, and Clavia posts "Sam has picked this up" as a reply to Priya's post
then:
  - the reply is in the channel, with no @-mention of Priya
  - Clavia sends Priya no Activity feed item for it; whether it shows in her feed is Teams' own setting for replies to her post
  - read back: the reply shows under Priya's post for everyone in Sales deals
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: a feed item is sent once and holds no state a person is inside.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.notify-teams-activity-feed.k.same-time | same-time | legal-activity.notify-teams-activity-feed.r.one-item-per-message |
| legal-activity.notify-teams-activity-feed.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-activity.notify-teams-activity-feed.k.outside | outside | legal-activity.notify-teams-activity-feed.r.a-direct-message-shows-in-the-feed |
| legal-activity.notify-teams-activity-feed.k.who-may | who-may | n/a: only Clavia sends a feed item, and only for a message it already sends that person |
| legal-activity.notify-teams-activity-feed.k.time | time | n/a: the item goes when the message goes; nothing waits |
| legal-activity.notify-teams-activity-feed.k.empty-input | empty-input | n/a: a feed item is sent only for a message that was sent, so it always has words |
| legal-activity.notify-teams-activity-feed.k.deleted-link | deleted-link | legal-activity.notify-teams-activity-feed.x.a-name-not-found |
| legal-activity.notify-teams-activity-feed.k.read-cap | read-cap | n/a: it reads nothing; it goes with one message to the people that message names |
| legal-activity.notify-teams-activity-feed.k.outside-value | outside-value | legal-activity.notify-teams-activity-feed.r.what-a-feed-item-says |
| legal-activity.notify-teams-activity-feed.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-activity.notify-teams-activity-feed.k.part-done | part-done | n/a: it writes nothing; a feed item Teams refuses leaves the message itself sent |
| legal-activity.notify-teams-activity-feed.k.call-fails | call-fails | n/a: it writes nothing; a feed item that fails is not sent again, and the message stays in the chat |

## 7. Screen text that must match
None: the Activity feed is drawn by Teams, not by the app.

## 8. Open questions

```question
id: q.legal-activity-teams-what-a-feed-item-says
blocks: [legal-activity.notify-teams-activity-feed.r.what-a-feed-item-says]
ask: A message Clavia sends a person directly also shows in their Teams Activity feed. What does the feed item say?
options: [the first line of Clavia's message, with Clavia as the sender and where it came from, as the prototype shows; a fixed line per kind, such as "Update on RQ-2301"; the request's number and title only]
recommended: the first line of Clavia's message, with Clavia as the sender and where it came from, as the prototype shows
default_if_no_answer: the first line of Clavia's message, with Clavia as the sender and where it came from, as the prototype shows
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-25 - pm:answers.md "the first line of Clavia's message, with Clavia as the sender and where it came from, as the prototype shows"
```

```question
id: q.legal-activity-teams-a-channel-update-and-the-feed
blocks: [legal-activity.notify-teams-activity-feed.r.a-reply-to-a-channel-post]
ask: An update in a channel goes as a reply to the requester's post, which is not sent to them directly and does not @-mention them. Does it show in their Activity feed?
options: [no item from Clavia, and Teams' own setting for replies to their post decides; Clavia @-mentions the requester in each update, so it shows in their feed; Clavia also sends an Activity feed item to the requester for each update]
recommended: no item from Clavia, and Teams' own setting for replies to their post decides
default_if_no_answer: no item from Clavia, and Teams' own setting for replies to their post decides
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-25 - pm:answers.md "no item from Clavia, and Teams' own setting for replies to their post decides"
```
