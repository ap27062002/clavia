---
id: legal-request.listen-to-gmail
kind: action
thing: legal-request
verb: domain
title: Hear each new message on Gmail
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

# Hear each new message on Gmail

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-listen-to-gmail.md](../../answers/legal-request-listen-to-gmail.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Gmail's listener, set up with legal-intake-settings.connect-gmail-mailbox. Gmail is looked at on a timer or pushes a history id; each new mail found there goes on to legal-request.notice-channel-ask.

On Gmail as on Outlook, the 2026-11-24 request of Aashima Chopra repeats it: an out-of-office, a bounce or a mail of Clavia's own is let go, and one mail is dealt with only one time (pm:request-2026-11-24-intake-by-email.md "The same email is only handled once"). How a machine mail is known is still q.legal-request-channel-a-mail-that-is-a-machine.

## 2. Rules

#### legal-request.listen-to-gmail.r.hears-each-new-message · Each new message on Gmail is heard and handed to the doorway test
**When** a mail landing in legal's Gmail mailbox, with its thread id, message id and From address arrives, **the system shall** pass it on to legal-request.notice-channel-ask.

```rule
id: legal-request.listen-to-gmail.r.hears-each-new-message
ears: event
uses: [legal-request.f.source, legal-request.f.thread]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-how-mail-arrives]
examples: [legal-request.listen-to-gmail.x.a-new-message]
proofs: []
sources:
  - pm:answers.md "a message becomes an ask when legal is mentioned in it or the app is tagged - anywhere, in any channel or thread or mail"
```

#### legal-request.listen-to-gmail.r.hears-nothing-twice · A message Gmail sends twice is handed on once
**When** a Gmail look finds a message id the last look already found, **the system shall** skip it.

```rule
id: legal-request.listen-to-gmail.r.hears-nothing-twice
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-second-delivery]
level: edge
remembers: the message's own id, until its reading has ended
examples: [legal-request.listen-to-gmail.x.sent-twice]
proofs: []
sources:
  - pm:answers.md "Clavia says what it read and waits, everywhere, before anything is made"
```

#### legal-request.listen-to-gmail.r.a-machine-mail-is-no-ask · An auto-reply, a bounce, or a mail from legal's own mailbox is never an ask
**When** Gmail shows a vacation reply, a delivery failure, or a mail from legal's own Gmail address, **the system shall** drop it before any reading.

```rule
id: legal-request.listen-to-gmail.r.a-machine-mail-is-no-ask
ears: event
uses: [legal-request.f.source]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-mail-that-is-a-machine]
level: edge
examples: [legal-request.listen-to-gmail.x.an-out-of-office]
proofs: []
sources:
  - pm:answers.md "Email is the same shape"
```

## 3. Examples

```example
id: legal-request.listen-to-gmail.x.a-new-message
rules: [legal-request.listen-to-gmail.r.hears-each-new-message]
case: outside
states: []
given:
  - Gmail is connected (legal-intake-settings.connect-gmail-mailbox)
when: Priya sends a message on Gmail that tags the app or reaches legal's mailbox
then:
  - it is handed to the doorway test with its handles
  - read back: one reply from Clavia comes back in the same thread
proof: none
```

```example
id: legal-request.listen-to-gmail.x.sent-twice
rules: [legal-request.listen-to-gmail.r.hears-nothing-twice]
case: same-time
states: []
given:
  - Priya's message on Gmail was handed on
when: Gmail delivers the same message again
then:
  - it is not handed on again
  - read back: Priya's thread holds one reply from Clavia
proof: none
```

```example
id: legal-request.listen-to-gmail.x.an-out-of-office
rules: [legal-request.listen-to-gmail.r.a-machine-mail-is-no-ask]
case: same-time
states: []
given:
  - Clavia replied to Omar's mail
when: Omar's out-of-office reply lands in legal's mailbox
then:
  - it is passed by; Clavia sends nothing
  - read back: Omar's mail thread holds one reply from Clavia
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through anything when a message is heard.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.listen-to-gmail.k.same-time | same-time | legal-request.listen-to-gmail.r.hears-nothing-twice |
| legal-request.listen-to-gmail.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.listen-to-gmail.k.outside | outside | legal-request.listen-to-gmail.r.hears-each-new-message |
| legal-request.listen-to-gmail.k.who-may | who-may | n/a: Gmail starts this run, never a person |
| legal-request.listen-to-gmail.k.time | time | q.legal-request-channel-how-mail-arrives |
| legal-request.listen-to-gmail.k.empty-input | empty-input | legal-request.notice-channel-ask.r.what-counts-as-naming-legal |
| legal-request.listen-to-gmail.k.deleted-link | deleted-link | legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected |
| legal-request.listen-to-gmail.k.read-cap | read-cap | n/a: each run reads one message |
| legal-request.listen-to-gmail.k.outside-value | outside-value | legal-request.listen-to-gmail.r.hears-each-new-message |
| legal-request.listen-to-gmail.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing out |
| legal-request.listen-to-gmail.k.part-done | part-done | n/a: it writes nothing; it hands one message on |
| legal-request.listen-to-gmail.k.call-fails | call-fails | q.legal-request-channel-a-second-delivery |
| legal-request.listen-to-gmail.k.mail-loop | mail-loop | legal-request.listen-to-gmail.r.a-machine-mail-is-no-ask |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

