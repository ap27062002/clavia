---
id: legal-request.listen-to-teams
kind: action
thing: legal-request
verb: domain
title: Hear each new message on Teams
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

# Hear each new message on Teams

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-listen-to-teams.md](../../answers/legal-request-listen-to-teams.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Teams' listener, set up once Teams is connected (legal-intake-settings.connect-teams). Graph tells it a message exists; it fetches that message, then gives it to legal-request.notice-channel-ask.

## 2. Rules

#### legal-request.listen-to-teams.r.hears-each-new-message · Each new message on Teams is heard and handed to the doorway test
**When** the Teams notice, which holds only ids, so the message is fetched first: team, channel or chat, message id and sender arrives, **the system shall** pass it on to legal-request.notice-channel-ask.

```rule
id: legal-request.listen-to-teams.r.hears-each-new-message
ears: event
uses: [legal-request.f.source, legal-request.f.thread]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-how-a-mention-is-noticed]
examples: [legal-request.listen-to-teams.x.a-new-message]
proofs: []
sources:
  - pm:answers.md "a message becomes an ask when legal is mentioned in it or the app is tagged - anywhere, in any channel or thread or mail"
```

#### legal-request.listen-to-teams.r.hears-nothing-twice · A message Teams sends twice is handed on once
**When** Graph tells of a Teams message id already fetched, **the system shall** fetch nothing more.

```rule
id: legal-request.listen-to-teams.r.hears-nothing-twice
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-second-delivery]
level: edge
remembers: the message's own id, until its reading has ended
examples: [legal-request.listen-to-teams.x.sent-twice]
proofs: []
sources:
  - pm:answers.md "Clavia says what it read and waits, everywhere, before anything is made"
```

## 3. Examples

```example
id: legal-request.listen-to-teams.x.a-new-message
rules: [legal-request.listen-to-teams.r.hears-each-new-message]
case: outside
states: []
given:
  - Teams is connected (legal-intake-settings.connect-teams)
when: Priya sends a message on Teams that tags the app or reaches legal's mailbox
then:
  - it is handed to the doorway test with its handles
  - read back: one reply from Clavia comes back in the same thread
proof: none
```

```example
id: legal-request.listen-to-teams.x.sent-twice
rules: [legal-request.listen-to-teams.r.hears-nothing-twice]
case: same-time
states: []
given:
  - Priya's message on Teams was handed on
when: Teams delivers the same message again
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
| legal-request.listen-to-teams.k.same-time | same-time | legal-request.listen-to-teams.r.hears-nothing-twice |
| legal-request.listen-to-teams.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.listen-to-teams.k.outside | outside | legal-request.listen-to-teams.r.hears-each-new-message |
| legal-request.listen-to-teams.k.who-may | who-may | n/a: Teams starts this run, never a person |
| legal-request.listen-to-teams.k.time | time | q.legal-request-channel-how-a-mention-is-noticed |
| legal-request.listen-to-teams.k.empty-input | empty-input | legal-request.notice-channel-ask.r.what-counts-as-naming-legal |
| legal-request.listen-to-teams.k.deleted-link | deleted-link | legal-intake-settings.connect-teams.r.listens-only-where-connected |
| legal-request.listen-to-teams.k.read-cap | read-cap | n/a: each run reads one message |
| legal-request.listen-to-teams.k.outside-value | outside-value | legal-request.listen-to-teams.r.hears-each-new-message |
| legal-request.listen-to-teams.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing out |
| legal-request.listen-to-teams.k.part-done | part-done | n/a: it writes nothing; it hands one message on |
| legal-request.listen-to-teams.k.call-fails | call-fails | q.legal-request-channel-a-second-delivery |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

