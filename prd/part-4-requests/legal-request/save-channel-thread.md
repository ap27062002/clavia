---
id: legal-request.save-channel-thread
kind: action
thing: legal-request
verb: domain
title: Keep the channel thread on the request, so replies reach the asker
feature: feat.intake-channels.scope.what-goes-back
who_may: [actor.channel]
started_from: []
started_by: [legal-request.raise-from-channel, legal-request.join-channel-ask, legal-request.submit-slack-form, legal-request.raise-from-mail]
touches: []
writes_fields: [legal-request.f.thread]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-request.raise-from-channel.r.the-thread-holds-what-a-reply-needs -> legal-request.save-channel-thread.r.the-thread-holds-what-a-reply-needs, legal-request.raise-from-channel.x.the-map-for-priyas-thread -> legal-request.save-channel-thread.x.the-map-for-priyas-thread]
---

# Keep the channel thread on the request, so replies reach the asker

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-save-channel-thread.md](../../answers/legal-request-save-channel-thread.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). When a channel ask is raised or joined, this run builds the thread map the request keeps in `thread`: what a later reply into the same thread needs, per channel. legal-activity.send-reply-to-channel reads it to send, and legal-activity.take-channel-reply reads it to find the request.

For a mail, the request keeps its mail thread, and a later mail is joined by that thread, never by
the request number Clavia puts in the subject line, as Aashima Chopra answered in chat on
2026-11-24.

## 2. Rules

#### legal-request.save-channel-thread.r.the-thread-holds-what-a-reply-needs · The thread map holds the handles a reply needs, per channel
**When** a channel ask is raised, **the system shall** keep in `thread` what a later reply into the same thread needs: for Slack the team, the channel and the thread's time; for Teams the team, the channel or chat, and the message id; for mail the mailbox, the conversation or thread id, and the message id.

```rule
id: legal-request.save-channel-thread.r.the-thread-holds-what-a-reply-needs
ears: event
uses: [legal-request.f.thread]
cases: [outside-value]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-what-the-thread-link-holds]
level: edge
examples: [legal-request.save-channel-thread.x.the-map-for-priyas-thread]
proofs: []
sources:
  - pm:answers.md "the thread stays joined: legal's replies on the request reach the asker where they asked"
```

#### legal-request.save-channel-thread.r.a-joined-second-thread-is-kept-too · A second thread joined to a request is kept beside the first
**When** a second ask joins a request, **the system shall** keep its thread in the request's thread map, which holds a list of threads, so the asker's answer from any of them comes in and legal's reply goes to the one the asker last wrote in.

```rule
id: legal-request.save-channel-thread.r.a-joined-second-thread-is-kept-too
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.the-thread-map-holds-a-list-of-threads
questions: [q.legal-request-channel-where-a-second-thread-is-kept]
level: edge
examples: [legal-request.save-channel-thread.x.two-threads]
proofs: []
sources:
  - pm:answers.md "joins the first and adds a line to its thread"
  - pm:answers.md "the thread map holds a list of threads; the asker's answer from any of them comes in; legal's reply goes to the one the asker last wrote in"
```

#### legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm · A request made straight from the Slack form is joined to the person's direct message with Clavia; one started in a channel thread stays joined to that thread
**When** a request is raised from the Slack request form opened straight from Slack's create shortcut, with no channel message to start from, **the system shall** keep the person's direct message with Clavia as the request's thread, so the request-created message, legal's messages and the person's answers all pass through that direct message; a form opened from Clavia's two options in a channel thread keeps that channel thread as the request's thread instead, for the request-created message, every update, legal's messages and the person's replies.

```rule
id: legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread
questions: []
feature: feat.intake-channels.scope.the-request-created-message
examples: [legal-request.save-channel-thread.x.the-form-thread-is-the-dm]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "or, for the form, in the person's direct message with Clavia."
  - pm:request-2026-11-21-slack-form-and-updates.md "The thread stays joined to the request."
  - pm:request-2026-11-25-form-from-a-channel.md "If a request is started in a channel and the person then fills in the form"
  - pm:request-2026-11-25-form-from-a-channel.md "only a request made straight from the form, with no channel message to start from, gets it in the person's direct message with Clavia."
  - pm:request-2026-11-25-form-from-a-channel.md "Channel thread too"
```

#### legal-request.save-channel-thread.r.a-mail-request-keeps-its-mail-thread · A request raised from a mail keeps that mail thread
**When** a request is raised from a mail, **the system shall** keep the mail thread as the request's thread, so the "request created" mail, legal's updates and messages, and the requester's replies all pass through that one thread.

```rule
id: legal-request.save-channel-thread.r.a-mail-request-keeps-its-mail-thread
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.mail-request-created-email
examples: [legal-request.save-channel-thread.x.omars-later-mail]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Clavia replies in the same email thread"
  - pm:request-2026-11-24-intake-by-email.md "added to the same request."
```

#### legal-request.save-channel-thread.r.a-later-mail-is-joined-by-its-thread · A later mail is joined to the request by its mail thread, not by the number in its subject
**When** a mail arrives in legal's shared address, **the system shall** join it to the request whose mail thread it belongs to, by the mail's own thread id, and **shall not** join it to a request only because that request's number is in its subject line.

```rule
id: legal-request.save-channel-thread.r.a-later-mail-is-joined-by-its-thread
ears: event
uses: [legal-request.f.thread, legal-request.f.number]
cases: [outside, empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-thread-id-or-number]
feature: feat.intake-channels.scope.mail-request-created-email
examples: [legal-request.save-channel-thread.x.omars-later-mail, legal-request.save-channel-thread.x.a-new-mail-with-the-number]
proofs: []
sources:
  - pm:answers.md "thread id"
  - pm:request-2026-11-24-intake-by-email.md "The request number goes in the subject line"
```

#### legal-request.save-channel-thread.r.one-mail-thread-on-several-requests · One mail thread kept on each of the requests it raised
**When** one mail raised two requests or more, **the system shall** keep its mail thread on each of them, and add a later mail in that thread to the request it names by number or is plainly about, asking the sender which one when Clavia cannot tell.

```rule
id: legal-request.save-channel-thread.r.one-mail-thread-on-several-requests
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.a-later-mail-goes-to-the-request-it-names
questions: [q.legal-request-mail-a-thread-with-two-requests]
level: edge
feature: feat.intake-channels.scope.mail-request-created-email
examples: [legal-request.save-channel-thread.x.one-thread-two-requests]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "two requests, each with its own details"
  - pm:answers.md "the one it names by number or is plainly about; Clavia asks the sender which one when it cannot tell"
```

### Added on 2026-11-25: a Teams request's post or 1:1 chat

#### legal-request.save-channel-thread.r.a-teams-request-is-joined-to-its-post-or-chat · A Teams request is joined to its post's replies, or to the person's 1:1 chat with Clavia
**When** a request is raised from Teams, **the system shall** keep as its thread the replies to the post it came from in a channel, also when the person then filled in the form from Clavia's two options there, or the person's 1:1 chat with Clavia when it came from that chat, also when the person filled in the form from Clavia's two options there, so the card, every update, legal's messages and any reply to them stay joined to the request.

```rule
id: legal-request.save-channel-thread.r.a-teams-request-is-joined-to-its-post-or-chat
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread
questions: []
feature: feat.intake-channels.scope.teams-the-requester-answers
examples: [legal-request.save-channel-thread.x.priya-teams-form-request]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "In a 1:1 chat, the card and any reply to it stay joined to the request."
  - pm:request-2026-11-25-teams-intake.md "the replies to the request's post;"
  - pm:request-2026-11-25-teams-intake.md "or, for a 1:1 chat, the requester's chat with Clavia."
  - pm:request-2026-11-25-teams-intake.md "from the form, in the person's 1:1 chat with Clavia."
  - pm:request-2026-11-25-form-from-a-channel.md "If a request is started in a channel and the person then fills in the form"
  - pm:request-2026-11-25-form-from-a-channel.md "Channel thread too"
```

#### legal-request.save-channel-thread.r.what-a-1-1-chat-join-keeps · What the thread map keeps for a request joined to a 1:1 chat
**When** a request is joined to a 1:1 chat, which has no threads, **the system shall** keep in its thread map what the open question decides, so a Teams Reply on any of Clavia's messages about the request finds it (legal-request.route-teams-chat-reply).

```rule
id: legal-request.save-channel-thread.r.what-a-1-1-chat-join-keeps
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat]
feature: feat.intake-channels.scope.teams-the-requester-answers
examples: [legal-request.save-channel-thread.x.priya-teams-form-request]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "In a 1:1 chat there are no threads, so the requester uses Teams' Reply on one of Clavia's messages about the request."
```

## 3. Examples

```example
id: legal-request.save-channel-thread.x.the-form-thread-is-the-dm
rules: [legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm]
case: outside
states: []
given:
  - Priya opens the Slack request form from the create shortcut, submits Ask legal a question, and RQ-2160 is made
when: the request-created message is posted in Priya's direct message with Clavia
then:
  - RQ-2160's thread map names that direct message
  - read back: Sam's message to Priya on RQ-2160 lands in Priya's direct message with Clavia
proof: none
```

```example
id: legal-request.save-channel-thread.x.the-map-for-priyas-thread
rules: [legal-request.save-channel-thread.r.the-thread-holds-what-a-reply-needs]
case: outside-value
states: []
given:
  - Priya's ask was in #deal-acme, team T1, channel C9, thread time 1731.22
when: her ask is raised as RQ-2140
then:
  - RQ-2140's thread map holds slack, T1, C9 and 1731.22
  - read back: Sam's reply on RQ-2140 lands in that same Slack thread
proof: none
```

```example
id: legal-request.save-channel-thread.x.two-threads
rules: [legal-request.save-channel-thread.r.a-joined-second-thread-is-kept-too]
case: outside
states: []
given:
  - RQ-2150 came from Omar's mail, and his Slack ask joined it
when: Omar writes in the Slack thread, and Sam replies on RQ-2150
then:
  - Omar's line comes into RQ-2150
  - Sam's reply goes to the Slack thread, where Omar last wrote
  - read back: the Slack thread shows Sam's reply
proof: none
```

```example
id: legal-request.save-channel-thread.x.omars-later-mail
rules: [legal-request.save-channel-thread.r.a-mail-request-keeps-its-mail-thread, legal-request.save-channel-thread.r.a-later-mail-is-joined-by-its-thread]
case: outside
states: []
given:
  - RQ-2202 was raised from Omar's mail thread to legal@acme.example
when: Omar replies in that thread, with a changed subject "Globex MSA - new version"
then:
  - his reply is added to RQ-2202, found by the mail's thread id
  - read back: RQ-2202's Activity shows Omar's reply marked Gmail
proof: none
```

```example
id: legal-request.save-channel-thread.x.a-new-mail-with-the-number
rules: [legal-request.save-channel-thread.r.a-later-mail-is-joined-by-its-thread]
case: empty-input
states: []
given:
  - RQ-2202 is open, joined to Omar's mail thread
when: Lena starts a new mail, not a reply, with the subject "About RQ-2202"
then:
  - it is not joined to RQ-2202; it is read as a new mail ask and gets Clavia's reading
  - read back: RQ-2202's Activity shows no line from Lena
proof: none
```

```example
id: legal-request.save-channel-thread.x.one-thread-two-requests
rules: [legal-request.save-channel-thread.r.one-mail-thread-on-several-requests]
case: outside
states: []
given:
  - one mail thread of Omar's raised RQ-2205 (the Globex NDA) and RQ-2206 (the Initech logo question)
when: Omar replies in the thread "For the logo question, it is for the January deck"
then:
  - his reply is added to RQ-2206 only
  - read back: RQ-2206's Activity shows the line, and RQ-2205's does not
proof: none
```

```example
id: legal-request.save-channel-thread.x.priya-teams-form-request
rules: [legal-request.save-channel-thread.r.a-teams-request-is-joined-to-its-post-or-chat, legal-request.save-channel-thread.r.what-a-1-1-chat-join-keeps]
case: outside
states: []
given:
  - in her 1:1 chat with Clavia, Priya submits the Teams request form she opened from Clavia's option, and RQ-2301 is raised
when: its request-created card is posted in her 1:1 chat with Clavia
then:
  - RQ-2301's thread map names Priya's 1:1 chat with Clavia, and what it keeps of the card follows q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat (recommended - the chat and the id of each message Clavia sends about RQ-2301)
  - read back: a Teams Reply by Priya on the card a day later lands on RQ-2301's Activity
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through anything when the thread is kept.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.save-channel-thread.k.same-time | same-time | legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more |
| legal-request.save-channel-thread.k.copy | copy | n/a: a request is never copied |
| legal-request.save-channel-thread.k.outside | outside | legal-request.save-channel-thread.r.the-thread-holds-what-a-reply-needs |
| legal-request.save-channel-thread.k.who-may | who-may | n/a: started only by the raising |
| legal-request.save-channel-thread.k.time | time | n/a: the map is kept for as long as the request |
| legal-request.save-channel-thread.k.empty-input | empty-input | q.legal-request-channel-what-the-thread-link-holds |
| legal-request.save-channel-thread.k.deleted-link | deleted-link | legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing |
| legal-request.save-channel-thread.k.read-cap | read-cap | n/a: it reads nothing |
| legal-request.save-channel-thread.k.outside-value | outside-value | legal-request.save-channel-thread.r.the-thread-holds-what-a-reply-needs |
| legal-request.save-channel-thread.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing out |
| legal-request.save-channel-thread.k.part-done | part-done | legal-request.raise-from-channel.r.a-failed-raise-says-so |
| legal-request.save-channel-thread.k.call-fails | call-fails | legal-request.raise-from-channel.r.a-failed-raise-says-so |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

```question
id: q.legal-request-channel-what-the-thread-link-holds
blocks: [legal-request.save-channel-thread.r.the-thread-holds-what-a-reply-needs]
ask: Which keys does the request's thread map hold for each channel? The store declares none (q.legal-request-undeclared-json-shapes was left to the developers). A reply needs, on Slack, the team, the channel and the thread's time; on Teams, the team, the channel or chat and the message id; on mail, the mailbox, the conversation or thread id and the message id.
options: [those keys per channel, declared on the object, with the channel's own sender id and the ids of messages already brought in beside them; the whole event the channel sent, kept as it came; only a link to the thread]
recommended: those keys per channel, declared on the object, with the channel's own sender id and the ids of messages already brought in beside them
default_if_no_answer: wait
door: one-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-where-a-second-thread-is-kept
blocks: [legal-request.save-channel-thread.r.a-joined-second-thread-is-kept-too]
ask: A request keeps one thread map. When a second ask from another thread joins it, where is the second thread kept, and where does legal's reply go?
options: [the thread map holds a list of threads; the asker's answer from any of them comes in; legal's reply goes to the one the asker last wrote in | only the first thread is kept, and the second thread is told it was joined and nothing more | every reply goes to every joined thread]
recommended: the thread map holds a list of threads; the asker's answer from any of them comes in; legal's reply goes to the one the asker last wrote in
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the thread map holds a list of threads; the asker's answer from any of them comes in; legal's reply goes to the one the asker last wrote in". Carried by dec.2026-11-21.the-thread-map-holds-a-list-of-threads
```

```question
id: q.legal-request-mail-thread-id-or-number
blocks: [legal-request.save-channel-thread.r.a-later-mail-is-joined-by-its-thread]
ask: Clavia puts the request number in the subject line of its mails, so later mail in the thread is added to the same request. Somebody changes the subject, or starts a new mail with the number in its subject. Which joins the mail to a request: the mail's thread id or the number?
options: [the thread id, and the number in the subject is only shown | the number in the subject, when the thread id does not match | either one]
recommended: the thread id, and the number in the subject is only shown
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Aashima Chopra
status: answered
answer: the first option, Aashima Chopra on 2026-11-24 in chat - pm:answers.md "thread id"
```

```question
id: q.legal-request-mail-a-thread-with-two-requests
blocks: [legal-request.save-channel-thread.r.one-mail-thread-on-several-requests]
ask: One mail raised two requests, so one mail thread is joined to both. A later reply in that thread: which request does it go to?
options: [the one it names by number or is plainly about; Clavia asks the sender which one when it cannot tell | both requests | the first request only]
recommended: the one it names by number or is plainly about; Clavia asks the sender which one when it cannot tell
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Aashima Chopra
status: answered
seen: chat 2026-11-24, Aashima Chopra "if two requests are given with different details two different requests will be raised"
answer: pm:answers.md "the one it names by number or is plainly about; Clavia asks the sender which one when it cannot tell"
```

```question
id: q.legal-request-teams-what-the-thread-map-keeps-for-a-1-1-chat
blocks: [legal-request.save-channel-thread.r.what-a-1-1-chat-join-keeps]
ask: A Teams 1:1 chat has no threads, and one chat may hold several requests. To send a Reply on one of Clavia's messages to its request, what does the request's thread map keep?
options: [the chat and the id of every message Clavia sends about the request, added as each is sent; the chat and the card's id only, with each later message carrying the request's number in data Teams hands back on Reply; the chat only, with the request found from the number written in the replied-to message]
recommended: the chat and the id of every message Clavia sends about the request, added as each is sent
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
answer: none
```
