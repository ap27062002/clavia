---
id: legal-activity.send-reply-to-channel
kind: action
thing: legal-activity
verb: domain
title: Send legal's reply to the asker out to the joined channel thread or mail
feature: feat.intake-channels.scope.which-replies-go-out
who_may: [actor.lawyer, actor.legal-admin]
started_from: []
started_by: [legal-activity.legal-intake-add-note]
touches: []
writes_fields: [legal-activity.f.via]
writes_history: []
edits_kinds: []
reads: [legal-request]
ours: no-code-yet
status: draft
old_ids: []
---

# Send legal's reply to the asker out to the joined channel thread or mail

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-send-reply-to-channel.md](../../answers/legal-activity-send-reply-to-channel.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). legal-activity.legal-intake-add-note writes legal's line on a
request. If the request came from a channel and the line is a reply to the asker, this run takes it
out: into the joined Slack or Teams thread, or as a reply in the mail thread. A note never goes out.
The warning about who is in the room comes first, on the composer
(legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room).

legal-activity.legal-intake-add-note.r.a-reply-is-delivered-where-the-person-asked already says a
reply is delivered and a note never is. This page is the delivery itself.

## 2. Rules

#### legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out · A reply addressed to the asker goes out to the joined thread
**When** a reply addressed to the asker is written on a request joined to a channel thread, **the system shall** post its words into that thread, or reply in that mail thread, under the name legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under gives.

```rule
id: legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out
ears: event
uses: [legal-activity.f.ev, legal-activity.f.to, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.send-reply-to-channel.x.sam-asks-for-the-draft]
proofs: []
sources:
  - pm:answers.md "only a reply somebody addresses to the asker travels out to the channel"
  - pm:answers.md "legal's replies on the request reach the asker where they asked"
```

#### legal-activity.send-reply-to-channel.r.a-note-never-goes-out · A note stays inside the request
**When** a note is written on a request joined to a channel thread, **the system shall** send nothing out.

```rule
id: legal-activity.send-reply-to-channel.r.a-note-never-goes-out
ears: event
uses: [legal-activity.f.ev, legal-activity.f.internal]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.send-reply-to-channel.x.a-note-stays-in]
proofs: []
sources:
  - pm:answers.md "a note stays inside the request and never leaves it"
```

#### legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under · The reply goes out under the app's name, with the lawyer's name in the words
**When** a reply goes out, **the system shall** post it as the app, starting with the name of the person in legal who wrote it.

```rule
id: legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under
ears: event
uses: [legal-activity.f.who]
cases: [outside-value]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-whose-name-a-reply-goes-out-under]
examples: [legal-activity.send-reply-to-channel.x.sam-asks-for-the-draft]
proofs: []
sources:
  - pm:answers.md "legal's replies on the request reach the asker where they asked"
```

#### legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so · A reply that could not go out stays on the request, marked not sent
**When** the channel refuses the reply, does not answer, or is no longer connected, **the system shall** keep the line on the request, mark it as not sent to the channel, and let the person try again.

```rule
id: legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so
ears: event
uses: [legal-activity.f.via]
cases: [call-fails, part-done]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-reply-from-legal-that-did-not-go-out]
level: edge
examples: [legal-activity.send-reply-to-channel.x.slack-is-down]
proofs: []
sources:
  - pm:answers.md "legal's replies on the request reach the asker where they asked"
```

#### legal-activity.send-reply-to-channel.r.a-reply-is-sent-once · A reply goes out once
**When** the same line is sent again, by a retry or two calls at once, **the system shall** post it into the thread only once.

```rule
id: legal-activity.send-reply-to-channel.r.a-reply-is-sent-once
ears: event
uses: [legal-activity.f.via]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-reply-from-legal-that-did-not-go-out]
level: edge
remembers: the sent mark on the line, until the line is deleted
examples: [legal-activity.send-reply-to-channel.x.slack-is-down]
proofs: []
sources:
  - pm:answers.md "only a reply somebody addresses to the asker travels out to the channel"
```

## 3. Examples

```example
id: legal-activity.send-reply-to-channel.x.sam-asks-for-the-draft
rules: [legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out, legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme and is assigned to Sam
when: Sam posts "Message Priya: can you send Acme's draft?" on RQ-2140
then:
  - the line is written on RQ-2140, and Clavia posts in Priya's thread "Sam (legal): can you send Acme's draft?"
  - read back: Priya's thread in #deal-acme shows Sam's words
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.a-note-stays-in
rules: [legal-activity.send-reply-to-channel.r.a-note-never-goes-out]
case: outside-must-not-hold
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Sam posts a note "their cap is too low, push back" on RQ-2140
then:
  - nothing is posted in #deal-acme
  - read back: Priya's thread holds no line from Sam's note
proof: none
```

```example
id: legal-activity.send-reply-to-channel.x.slack-is-down
rules: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so, legal-activity.send-reply-to-channel.r.a-reply-is-sent-once]
case: call-fails
states: []
given:
  - Slack refuses every post for ten minutes
when: Sam's reply to Priya is written on RQ-2140
then:
  - the line stays on RQ-2140, marked Not sent to Slack, with Try again
  - Sam presses Try again once Slack is back, and the reply is posted once
  - read back: Priya's thread holds Sam's words once, and the line no longer reads Not sent
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: sending a line out moves nothing on the request.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.send-reply-to-channel.k.same-time | same-time | legal-activity.send-reply-to-channel.r.a-reply-is-sent-once |
| legal-activity.send-reply-to-channel.k.copy | copy | n/a: a line is never copied |
| legal-activity.send-reply-to-channel.k.outside | outside | legal-activity.send-reply-to-channel.r.a-reply-to-the-asker-goes-out |
| legal-activity.send-reply-to-channel.k.who-may | who-may | legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked |
| legal-activity.send-reply-to-channel.k.server-check | server-check | legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked |
| legal-activity.send-reply-to-channel.k.time | time | n/a: a reply goes out when it is written |
| legal-activity.send-reply-to-channel.k.empty-input | empty-input | legal-activity.legal-intake-add-note.r.refuses-a-post-with-no-words-and-no-file |
| legal-activity.send-reply-to-channel.k.deleted-link | deleted-link | legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so |
| legal-activity.send-reply-to-channel.k.read-cap | read-cap | n/a: it reads one request's thread map |
| legal-activity.send-reply-to-channel.k.outside-value | outside-value | legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under |
| legal-activity.send-reply-to-channel.k.outside-must-not-hold | outside-must-not-hold | legal-activity.send-reply-to-channel.r.a-note-never-goes-out |
| legal-activity.send-reply-to-channel.k.part-done | part-done | legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so |
| legal-activity.send-reply-to-channel.k.call-fails | call-fails | legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so |

## 7. Screen text that must match
None: the composer's words are on legal-activity.legal-intake-add-note.

## 8. Open questions

```question
id: q.legal-request-channel-whose-name-a-reply-goes-out-under
blocks: [legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under]
ask: A reply from legal goes out into Slack, Teams or a mail. Under whose name? The app posts as itself; a lawyer's own name needs that lawyer's own connection.
options: [as the app, starting with the lawyer's name, such as "Sam (legal): ..."; as the app, with no name; as the lawyer, through their own connection]
recommended: as the app, starting with the lawyer's name, such as "Sam (legal): ..."
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-request-channel-a-reply-from-legal-that-did-not-go-out
blocks: [legal-activity.send-reply-to-channel.r.a-reply-that-did-not-go-out-says-so, legal-activity.send-reply-to-channel.r.a-reply-is-sent-once]
ask: Legal's reply is written on the request, and the channel refuses it or does not answer. What happens? A sent mark is a new value on the line.
options: [the line stays, marked Not sent with Try again, and a sent mark on the line stops it going twice; the line is taken back and the person is told to post again; the run tries again by itself for an hour, and says nothing]
recommended: the line stays, marked Not sent with Try again, and a sent mark on the line stops it going twice
default_if_no_answer: wait
door: one-way
level: edge
who: engineering
status: open
answer: none
```
