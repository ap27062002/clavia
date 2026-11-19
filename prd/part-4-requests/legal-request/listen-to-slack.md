---
id: legal-request.listen-to-slack
kind: action
thing: legal-request
verb: domain
title: Hear each new message on Slack
feature: feat.intake-channels.scope.what-makes-an-ask
who_may: [actor.channel]
started_from: [actor.channel]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Hear each new message on Slack

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-listen-to-slack.md](../../answers/legal-request-listen-to-slack.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Slack's listener, set up when Slack is connected (legal-intake-settings.connect-slack). It takes every message event the workspace sends and passes it to the doorway test, legal-request.notice-channel-ask.

## 2. Rules

#### legal-request.listen-to-slack.r.hears-each-new-message · Each new message on Slack is heard and handed to the doorway test
**When** the event Slack sends for each message: its team, channel, message time, thread time and the sender's Slack id arrives, **the system shall** pass it on to legal-request.notice-channel-ask.

```rule
id: legal-request.listen-to-slack.r.hears-each-new-message
ears: event
uses: [legal-request.f.source, legal-request.f.thread]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-how-a-mention-is-noticed]
examples: [legal-request.listen-to-slack.x.a-new-message]
proofs: []
sources:
  - pm:answers.md "a message becomes an ask when legal is mentioned in it or the app is tagged - anywhere, in any channel or thread or mail"
```

#### legal-request.listen-to-slack.r.hears-nothing-twice · A message Slack sends twice is handed on once
**When** Slack retries an event whose event id was already taken, **the system shall** drop the retry.

```rule
id: legal-request.listen-to-slack.r.hears-nothing-twice
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-second-delivery]
level: edge
remembers: the message's own id, until its reading has ended
examples: [legal-request.listen-to-slack.x.sent-twice]
proofs: []
sources:
  - pm:answers.md "Clavia says what it read and waits, everywhere, before anything is made"
```

## 3. Examples

```example
id: legal-request.listen-to-slack.x.a-new-message
rules: [legal-request.listen-to-slack.r.hears-each-new-message]
case: outside
states: []
given:
  - Slack is connected (legal-intake-settings.connect-slack)
when: Priya sends a message on Slack that tags the app or reaches legal's mailbox
then:
  - it is handed to the doorway test with its handles
  - read back: one reply from Clavia comes back in the same thread
proof: none
```

```example
id: legal-request.listen-to-slack.x.sent-twice
rules: [legal-request.listen-to-slack.r.hears-nothing-twice]
case: same-time
states: []
given:
  - Priya's message on Slack was handed on
when: Slack delivers the same message again
then:
  - it is not handed on again
  - read back: Priya's thread holds one reply from Clavia
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through anything when a message is heard.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.listen-to-slack.k.same-time | same-time | legal-request.listen-to-slack.r.hears-nothing-twice |
| legal-request.listen-to-slack.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.listen-to-slack.k.outside | outside | legal-request.listen-to-slack.r.hears-each-new-message |
| legal-request.listen-to-slack.k.who-may | who-may | n/a: Slack starts this run, never a person |
| legal-request.listen-to-slack.k.time | time | q.legal-request-channel-how-a-mention-is-noticed |
| legal-request.listen-to-slack.k.empty-input | empty-input | legal-request.notice-channel-ask.r.what-counts-as-naming-legal |
| legal-request.listen-to-slack.k.deleted-link | deleted-link | legal-intake-settings.connect-slack.r.listens-only-where-connected |
| legal-request.listen-to-slack.k.read-cap | read-cap | n/a: each run reads one message |
| legal-request.listen-to-slack.k.outside-value | outside-value | legal-request.listen-to-slack.r.hears-each-new-message |
| legal-request.listen-to-slack.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing out |
| legal-request.listen-to-slack.k.part-done | part-done | n/a: it writes nothing; it hands one message on |
| legal-request.listen-to-slack.k.call-fails | call-fails | q.legal-request-channel-a-second-delivery |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

