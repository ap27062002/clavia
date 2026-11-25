---
id: legal-request.listen-to-outlook
kind: action
thing: legal-request
verb: domain
title: Hear each new message on Outlook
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

# Hear each new message on Outlook

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-listen-to-outlook.md](../../answers/legal-request-listen-to-outlook.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). The Outlook mailbox listener, set up with legal-intake-settings.connect-outlook-mailbox. Every mail that lands in legal's Outlook mailbox goes to legal-request.notice-channel-ask, unless a machine sent it.

Aashima Chopra's request of 2026-11-24 says this is already in the book and holds for Gmail as for Outlook: automatic replies, mails that could not be delivered and Clavia's own mails are passed by, and the same mail is handled once (pm:request-2026-11-24-intake-by-email.md "The same email is only handled once"). How a machine mail is known is still q.legal-request-channel-a-mail-that-is-a-machine.

## 2. Rules

#### legal-request.listen-to-outlook.r.hears-each-new-message · Each new message on Outlook is heard and handed to the doorway test
**When** a mail landing in legal's Outlook mailbox, with its conversation id, message id and From address arrives, **the system shall** pass it on to legal-request.notice-channel-ask.

```rule
id: legal-request.listen-to-outlook.r.hears-each-new-message
ears: event
uses: [legal-request.f.source, legal-request.f.thread]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-how-mail-arrives]
examples: [legal-request.listen-to-outlook.x.a-new-message]
proofs: []
sources:
  - pm:answers.md "a message becomes an ask when legal is mentioned in it or the app is tagged - anywhere, in any channel or thread or mail"
```

#### legal-request.listen-to-outlook.r.hears-nothing-twice · A message Outlook sends twice is handed on once
**When** Outlook's push and the catch-up look both bring one message id, **the system shall** pass on only the first.

```rule
id: legal-request.listen-to-outlook.r.hears-nothing-twice
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-second-delivery]
level: edge
remembers: the message's own id, until its reading has ended
examples: [legal-request.listen-to-outlook.x.sent-twice]
proofs: []
sources:
  - pm:answers.md "Clavia says what it read and waits, everywhere, before anything is made"
```

#### legal-request.listen-to-outlook.r.a-machine-mail-is-no-ask · An auto-reply, a bounce, or a mail from legal's own mailbox is never an ask
**When** a mail is an automatic reply, a bounce, or was sent by legal's own mailbox, **the system shall** pass it by, so Clavia never answers a machine or itself.

```rule
id: legal-request.listen-to-outlook.r.a-machine-mail-is-no-ask
ears: event
uses: [legal-request.f.source]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-mail-that-is-a-machine]
level: edge
examples: [legal-request.listen-to-outlook.x.an-out-of-office]
proofs: []
sources:
  - pm:answers.md "Email is the same shape"
```

## 3. Examples

```example
id: legal-request.listen-to-outlook.x.a-new-message
rules: [legal-request.listen-to-outlook.r.hears-each-new-message]
case: outside
states: []
given:
  - Outlook is connected (legal-intake-settings.connect-outlook-mailbox)
when: Priya sends a message on Outlook that tags the app or reaches legal's mailbox
then:
  - it is handed to the doorway test with its handles
  - read back: one reply from Clavia comes back in the same thread
proof: none
```

```example
id: legal-request.listen-to-outlook.x.sent-twice
rules: [legal-request.listen-to-outlook.r.hears-nothing-twice]
case: same-time
states: []
given:
  - Priya's message on Outlook was handed on
when: Outlook delivers the same message again
then:
  - it is not handed on again
  - read back: Priya's thread holds one reply from Clavia
proof: none
```

```example
id: legal-request.listen-to-outlook.x.an-out-of-office
rules: [legal-request.listen-to-outlook.r.a-machine-mail-is-no-ask]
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
| legal-request.listen-to-outlook.k.same-time | same-time | legal-request.listen-to-outlook.r.hears-nothing-twice |
| legal-request.listen-to-outlook.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.listen-to-outlook.k.outside | outside | legal-request.listen-to-outlook.r.hears-each-new-message |
| legal-request.listen-to-outlook.k.who-may | who-may | n/a: Outlook starts this run, never a person |
| legal-request.listen-to-outlook.k.time | time | q.legal-request-channel-how-mail-arrives |
| legal-request.listen-to-outlook.k.empty-input | empty-input | legal-request.notice-channel-ask.r.what-counts-as-naming-legal |
| legal-request.listen-to-outlook.k.deleted-link | deleted-link | legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected |
| legal-request.listen-to-outlook.k.read-cap | read-cap | n/a: each run reads one message |
| legal-request.listen-to-outlook.k.outside-value | outside-value | legal-request.listen-to-outlook.r.hears-each-new-message |
| legal-request.listen-to-outlook.k.outside-must-not-hold | outside-must-not-hold | n/a: it sends nothing out |
| legal-request.listen-to-outlook.k.part-done | part-done | n/a: it writes nothing; it hands one message on |
| legal-request.listen-to-outlook.k.call-fails | call-fails | q.legal-request-channel-a-second-delivery |
| legal-request.listen-to-outlook.k.mail-loop | mail-loop | legal-request.listen-to-outlook.r.a-machine-mail-is-no-ask |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

```question
id: q.legal-request-channel-how-mail-arrives
blocks: [legal-request.listen-to-outlook.r.hears-each-new-message, legal-request.listen-to-gmail.r.hears-each-new-message]
ask: How does a new mail reach the run? The platform can push a notice for a new Outlook mail, with a subscription that must be renewed, or look every few minutes. For Gmail it looks every few minutes, or takes a push that names only the mailbox and a history id.
options: [a push where the platform has one, with its subscription renewed before it ends and a catch-up look when a notice was missed; else a look every 5 minutes | a look every 5 minutes for both | a look every minute for both]
recommended: a push where the platform has one, with its subscription renewed before it ends and a catch-up look when a notice was missed; else a look every 5 minutes
default_if_no_answer: a push where the platform has one, with its subscription renewed before it ends and a catch-up look when a notice was missed; else a look every 5 minutes
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-a-mail-that-is-a-machine
blocks: [legal-request.listen-to-outlook.r.a-machine-mail-is-no-ask, legal-request.listen-to-gmail.r.a-machine-mail-is-no-ask]
ask: A mail that a machine sent (an out-of-office, a bounce, a list mail, or Clavia's own reply) lands in legal's mailbox. How is it known, so Clavia does not answer it and start a loop?
options: [by the mail's own auto-reply and bounce headers, and by a sender that is legal's own mailbox; such a mail is passed by | by the words of the subject | it is not known, and Clavia answers it]
recommended: by the mail's own auto-reply and bounce headers, and by a sender that is legal's own mailbox; such a mail is passed by
default_if_no_answer: by the mail's own auto-reply and bounce headers, and by a sender that is legal's own mailbox; such a mail is passed by
door: two-way
level: edge
who: engineering
status: open
answer: none
```

