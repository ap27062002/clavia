---
id: legal-request.turn-away-mail
kind: action
thing: legal-request
verb: domain
title: Turn a mail away with one reply when it is not a legal matter
feature: feat.intake-channels.scope.mail-other-cases
who_may: [actor.channel]
started_from: []
started_by: [legal-request.reply-to-mail-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Turn a mail away with one reply when it is not a legal matter

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-turn-away-mail.md](../../answers/legal-request-turn-away-mail.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A mail to legal's shared address that is not a legal matter
raises nothing. It gets one reply saying who to ask instead. It works the same in Outlook and Gmail.
Aashima Chopra asked for it on 2026-11-24. It meets an earlier ruling: today a general ask Clavia
cannot answer gets an offer to raise a request. That stands until she answers on a card.

Her request also turned away a mail from somebody outside the company. On 2026-11-24 she answered
that mail works the same as Slack (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack).
So nobody is turned away for being outside the company: see
legal-request.match-channel-sender.r.the-asker-is-matched-by-address. The rules for that turn-away
are removed below.

## 2. Rules

#### legal-request.turn-away-mail.r.an-outside-sender-is-turned-away · Removed: a mail from outside the company got one reply and raised nothing
**If** a mail to legal's shared address comes from somebody outside the company, **then the system shall** reply once, saying the address is only for people in the company and asking them to go through their contact in the company, and **shall** raise no request, whatever the mail asks.

```rule
id: legal-request.turn-away-mail.r.an-outside-sender-is-turned-away
ears: unwanted
uses: [legal-request.f.submitter]
cases: [who-may, outside]
states: []
status: removed
decision: dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack
questions: [q.legal-request-mail-an-outside-sender-is-turned-away]
examples: []
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "only for people in the company"
  - pm:request-2026-11-24-intake-by-email.md "go through their contact in the company."
  - pm:request-2026-11-24-intake-by-email.md "No request is raised."
```

Removed on 2026-11-24: Aashima Chopra answered "same as slack" (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack). A mail from outside the company is taken, and legal-request.match-channel-sender.r.the-asker-is-matched-by-address keeps the sender as a name and an address.

#### legal-request.turn-away-mail.r.who-counts-as-in-the-company · Removed: who counted as somebody in the company
**When** Clavia decides whether a mail's sender is in the company, **the system shall** count them in when their address is on the same mail domain as legal's shared address, or belongs to a user of the app, and out otherwise.

```rule
id: legal-request.turn-away-mail.r.who-counts-as-in-the-company
ears: event
uses: [legal-request.f.submitter, legal-request.f.where]
cases: [who-may]
states: []
status: removed
decision: dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack
questions: [q.legal-request-mail-who-is-in-the-company]
examples: []
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Anyone in the company can email"
```

Removed on 2026-11-24: nothing turns a sender away for being outside the company any more (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack), so nothing needs to know who is in it.

#### legal-request.turn-away-mail.r.replies-once · Removed: an outside sender got one reply in a thread, not one per mail
**When** an outside sender mails again in a thread Clavia has already turned away, **the system shall** send nothing more; a new mail of theirs, in a new thread, gets one reply of its own.

```rule
id: legal-request.turn-away-mail.r.replies-once
ears: event
uses: [legal-request.f.thread]
cases: [same-time, time]
states: []
status: removed
decision: dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack
questions: [q.legal-request-mail-what-replies-once-means]
level: edge
remembers: nothing: the rule is removed
examples: []
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Clavia replies once"
```

Removed on 2026-11-24 with the outside-sender turn-away (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack).

#### legal-request.turn-away-mail.r.not-a-legal-matter · A mail that is not a legal matter gets one reply saying who to ask, and raises nothing
**When** a mail to legal's shared address asks for something that is not a legal matter, **the system shall** reply saying who to ask instead, and **shall** raise no request and offer none.

```rule
id: legal-request.turn-away-mail.r.not-a-legal-matter
ears: event
uses: [legal-request.f.type]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-mail-a-mail-that-is-not-for-legal]
examples: [legal-request.turn-away-mail.x.ken-asks-about-his-laptop, legal-request.turn-away-mail.x.omar-is-in-the-company]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Clavia replies saying who to ask instead."
  - pm:request-2026-11-24-intake-by-email.md "No request is raised."
```

Today such a mail is a general ask: Clavia finds nothing for it and offers to raise a request (feat.intake-channels.scope.when-clavia-cannot-answer). That stands until the question is answered.

#### legal-request.turn-away-mail.r.who-to-ask-instead · Who to ask instead: the team when the mail plainly says it, else the person's manager or the relevant team, never a guess
**When** Clavia replies that a mail is not a legal matter, **the system shall** say that legal does not handle it, name the team it belongs to (such as IT, HR, Finance or Facilities) only when the mail's words make it plain, and otherwise suggest the person checks with their manager or the relevant team; **shall** never guess, and **shall** give no person's name and no address it was not given.

```rule
id: legal-request.turn-away-mail.r.who-to-ask-instead
ears: event
uses: [legal-request.f.detail]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: [q.legal-request-mail-who-to-ask-instead]
level: edge
examples: [legal-request.turn-away-mail.x.ken-asks-about-his-laptop]
proofs: [proof.a-laptop-mail-is-turned-away-from-the-not-legal-template]
sources:
  - pm:request-2026-11-24-intake-by-email.md "Clavia replies saying who to ask instead."
  - pm:request-2026-12-01-plain-email-format.md "If Clavia doesn't know who handles something, say legal doesn't handle it and suggest the person checks with their manager or the relevant team."
```

#### legal-request.turn-away-mail.r.made-from-its-template · The turn-away reply is written by Clavia in the plain email format
**When** Clavia turns away a mail that is not a legal matter, **the system shall** write the one reply itself, in the plain email format (legal-request.post-request-created-message.r.every-mail-is-made-from-a-template), with no template.

```rule
id: legal-request.turn-away-mail.r.made-from-its-template
ears: event
uses: [legal-request.f.thread]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: []
feature: feat.intake-channels.scope.mail-templates
examples: [legal-request.turn-away-mail.x.ken-asks-about-his-laptop]
proofs: []
sources:
  - pm:request-2026-12-01-plain-email-format.md "It is not a list of fixed email types or templates to pick from."
  - pm:answers.md "same as slack"
```

The outside-sender situation is no longer used (kind.intake-mail-template.outside-sender, removed).

## 3. Examples

```example
id: legal-request.turn-away-mail.x.omar-is-in-the-company
rules: [legal-request.turn-away-mail.r.not-a-legal-matter]
case: outside
states: []
given:
  - Omar (omar@acme.example) mails legal@acme.example
when: Omar mails "Please review the attached Globex NDA" with Globex-NDA.pdf
then:
  - Omar is not turned away; the mail is a legal matter and gets Clavia's reading, as every mail ask does
  - read back: Omar's mail thread holds Clavia's reading and no turn-away reply
proof: none
```

```example
id: legal-request.turn-away-mail.x.ken-asks-about-his-laptop
rules: [legal-request.turn-away-mail.r.not-a-legal-matter, legal-request.turn-away-mail.r.who-to-ask-instead, legal-request.turn-away-mail.r.made-from-its-template]
case: outside
states: []
given:
  - Ken (ken@acme.example) is in the company
when: Ken mails legal@acme.example "My laptop will not start, who can fix it?"
then:
  - Ken gets one plain email, written by Clavia, saying legal does not handle this and it is one for IT, with no name or address
  - read back: the Intake list shows no new request, and Ken's thread holds no offer to raise one
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nothing is raised, so nobody is part way through anything.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.turn-away-mail.k.same-time | same-time | legal-request.turn-away-mail.r.not-a-legal-matter |
| legal-request.turn-away-mail.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.turn-away-mail.k.outside | outside | legal-request.turn-away-mail.r.not-a-legal-matter |
| legal-request.turn-away-mail.k.who-may | who-may | n/a: a sender is not turned away for who they are; one outside the company is taken as any sender (legal-request.match-channel-sender.r.the-asker-is-matched-by-address, dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack) |
| legal-request.turn-away-mail.k.server-check | server-check | legal-request.match-channel-sender.r.a-forged-sender-is-not-matched |
| legal-request.turn-away-mail.k.time | time | n/a: the reply is sent when the mail is read |
| legal-request.turn-away-mail.k.empty-input | empty-input | n/a: an empty mail is asked for the details (legal-request.ask-for-mail-details), whoever sent it |
| legal-request.turn-away-mail.k.deleted-link | deleted-link | legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected |
| legal-request.turn-away-mail.k.read-cap | read-cap | n/a: it reads one mail, never a list |
| legal-request.turn-away-mail.k.outside-value | outside-value | legal-request.turn-away-mail.r.who-to-ask-instead |
| legal-request.turn-away-mail.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.turn-away-mail.k.who-receives | who-receives | legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail |
| legal-request.turn-away-mail.k.call-fails | call-fails | q.legal-request-channel-a-reply-that-did-not-go-out |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

```question
id: q.legal-request-mail-an-outside-sender-is-turned-away
blocks: [legal-request.turn-away-mail.r.an-outside-sender-is-turned-away]
ask: Your words of 2026-11-24 turn away a mail from somebody outside the company with one reply, and raise nothing. Apoorva Ankit ruled on 2026-11-19 that an ask from an address the workspace has no user for is still taken, with the sender kept as a name and an address. Which holds for mail?
options: [a mail from outside the company gets one reply saying the address is only for people in the company and to go through their contact there, and nothing is raised | it is taken, as today, with the sender kept as a name and an address | it is taken only when somebody in the company is on the mail]
recommended: a mail from outside the company gets one reply saying the address is only for people in the company and to go through their contact there, and nothing is raised
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: the second option, not the recommendation, Aashima Chopra on 2026-11-24 - pm:answers.md "same as slack": a mail from outside the company is taken, as in Slack, with the sender kept as a name and an address. Carried by dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack
```

```question
id: q.legal-request-mail-who-is-in-the-company
blocks: [legal-request.turn-away-mail.r.who-counts-as-in-the-company]
ask: How does Clavia know a mail's sender is in the company?
options: [their address is on the same mail domain as legal's shared address, or belongs to a user of the app | only a user of the app counts | a list of the company's mail domains that a legal admin keeps in Settings]
recommended: their address is on the same mail domain as legal's shared address, or belongs to a user of the app
default_if_no_answer: their address is on the same mail domain as legal's shared address, or belongs to a user of the app
door: two-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: neither option: no sender is turned away for being outside the company any more (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack, pm:answers.md "same as slack"), so nothing needs to know who is in the company, and the rule it blocked is removed
```

```question
id: q.legal-request-mail-what-replies-once-means
blocks: [legal-request.turn-away-mail.r.replies-once]
ask: An outside sender is replied to once. Once per what?
options: [once per mail thread: a later mail in the same thread gets nothing, a new thread gets one reply | once ever per address | once per mail, every time]
recommended: once per mail thread: a later mail in the same thread gets nothing, a new thread gets one reply
default_if_no_answer: once per mail thread: a later mail in the same thread gets nothing, a new thread gets one reply
door: two-way
level: edge
who: the PM, Aashima Chopra
status: answered
answer: neither option: no outside sender is turned away any more (dec.2026-11-24.a-mail-from-outside-the-company-is-taken-as-in-slack, pm:answers.md "same as slack"), so there is no turn-away reply to count, and the rule it blocked is removed
```

```question
id: q.legal-request-mail-a-mail-that-is-not-for-legal
blocks: [legal-request.turn-away-mail.r.not-a-legal-matter]
ask: Your words say a mail that is not a legal matter gets a reply saying who to ask instead, and no request. Today it is a general ask: Clavia looks in the playbooks and signed contracts, finds nothing, says so, and offers to raise a request (Apoorva Ankit, LB-935). Which holds for mail?
options: [Clavia replies saying who to ask instead, and raises and offers nothing | it is a general ask, as today, with the offer to raise a request | Clavia says who to ask and still offers to raise a request]
recommended: Clavia replies saying who to ask instead, and raises and offers nothing
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: open
seen: chat 2026-11-24, Aashima Chopra "say who to ask ; offer nothing - ask me later again"
answer: none
```

```question
id: q.legal-request-mail-who-to-ask-instead
blocks: [legal-request.turn-away-mail.r.who-to-ask-instead]
ask: When a mail is not a legal matter, how does Clavia say who to ask instead?
options: [it names the team, such as IT, HR, Finance or Facilities, from the mail's words, with no person's name or address | a legal admin keeps a list of teams and their addresses in Settings, and Clavia names one | it says only that this address is for legal matters]
recommended: it names the team, such as IT, HR, Finance or Facilities, from the mail's words, with no person's name or address
default_if_no_answer: it names the team, such as IT, HR, Finance or Facilities, from the mail's words, with no person's name or address
door: two-way
level: edge
who: the PM, Aashima Chopra
status: answered
answer: settled by Nishtha Sharma's doc of 2026-12-01 - pm:request-2026-12-01-plain-email-format.md "Don't guess about things outside legal": the team when the mail plainly says it, else the manager or the relevant team. Carried by dec.2026-12-01.emails-are-plain-and-written-freely
```
