---
id: legal-request.reply-to-mail-ask
kind: action
thing: legal-request
verb: domain
title: Reply to a mail ask first, by its kind, and raise it once the sender confirms
feature: feat.intake-channels.scope.mail-replies-before-it-raises
who_may: [actor.channel]
started_from: []
started_by: [legal-request.notice-channel-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook, obj-lb-playbook-clause, legal-template, legal-repository-document]
ours: no-code-yet
status: draft
old_ids: [legal-request.reply-to-mail-ask.r.the-reply-goes-to-the-sender-only -> legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail]
---

# Reply to a mail ask first, by its kind, and raise it once the sender confirms

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-reply-to-mail-ask.md](../../answers/legal-request-reply-to-mail-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Mail is the same shape as the channels. A mail to legal's
mailbox is read as in legal-request.read-channel-ask. A reply goes back first, in the same mail
thread, and what it says depends on the kind of ask. The request waits on the sender confirming by
a reply mail. Then legal-request.raise-from-mail raises it with source outlook or gmail, holding
the details of the kind it read.

**Two 2026-11-23 requests touch mail without changing this page's rules.** A tag of the requester by
legal goes out as a reply on this same mail thread, with the people tagged in CC; that send is
legal-activity.send-reply-to-channel, and it is reply-all, as this page's own reply is
(legal-activity.send-reply-to-channel.r.who-a-tagged-mail-reply-goes-to). What Clavia may say about a
request holds in a mail reply as in Slack (legal-request.answer-update-ask.r.the-same-in-teams-and-mail),
so a reply-all about a request holds only what its requester view shows.

**Mail asks first too.** Nishtha Sharma's choice of 2026-11-25 named Slack and Teams; on 2026-11-27
she added mail (dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm). See
legal-request.ask-for-missing-details.r.mail-asks-too.

**Aashima Chopra's request of 2026-11-24 keeps this page's rules.** It said a mail raises at once,
with no confirm, and that every mail asking for something raises a request. She answered in chat the
same day to keep both as they are here (q.legal-request-mail-raises-with-no-confirm,
q.legal-request-mail-a-question-is-raised-not-answered). What her request adds is what the raised
request holds (legal-request.raise-from-mail), an ask for details when a mail says nothing
(legal-request.ask-for-mail-details), the turn-away of a mail that is not a legal matter
(legal-request.turn-away-mail), and the "request created" mail
(legal-request.post-request-created-message).

## 2. Rules

#### legal-request.reply-to-mail-ask.r.replies-first-by-kind · A mail ask gets a reply first, and what it says depends on the kind of ask
**When** a mail ask arrives, **the system shall** read it as a channel ask is read, and reply first in the same mail thread, the reply decided by the kind of ask, before anything is raised.

```rule
id: legal-request.reply-to-mail-ask.r.replies-first-by-kind
ears: event
uses: [legal-request.f.type, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.reply-to-mail-ask.x.a-question-by-mail, legal-request.reply-to-mail-ask.x.an-msa-by-mail]
proofs: []
sources:
  - pm:answers.md "Email is the same shape, replying first basis the request type and confirmation"
  - pm:answers.md "Clavia says what it read and waits, everywhere, before anything is made - the same behaviour she had just given direct messages, now extended to mentions and to mail"
```

#### legal-request.reply-to-mail-ask.r.what-each-reply-says · A general ask gets the answer; an agreement gets the reading and a question
**When** Clavia replies to a mail ask, **the system shall** send a general ask the answer, leading with it, each of several questions under its own bold heading in the order asked, the source linked or attached when Clavia has it, with "Did this do? Reply no to raise it as a request.", and an agreement or a negotiation the reading, with "Reply yes to raise it as a request.", once it holds what a contract request needs; until then the reply is the ask for what is missing (legal-request.ask-for-missing-details.r.mail-asks-too, dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm).

```rule
id: legal-request.reply-to-mail-ask.r.what-each-reply-says
ears: event
uses: [legal-request.f.type]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm
questions: [q.legal-request-mail-a-question-is-raised-not-answered]
examples: [legal-request.reply-to-mail-ask.x.a-question-by-mail, legal-request.reply-to-mail-ask.x.an-msa-by-mail]
proofs: []
sources:
  - pm:answers.md "replying first basis the request type and confirmation"
  - pm:answers.md "the reply names which kind of ask it read, a general ask or an agreement negotiation, and then does what that kind calls for"
  - pm:answers.md "in general questions if clavia can answer no request will be raised"
  - pm:answers.md "yes: mail asks for what is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks"
  - pm:request-2026-12-01-plain-email-format.md "Lead with the answer, and link or attach the source if Clavia has it."
  - pm:request-2026-12-01-plain-email-format.md "answer each one under its own bold heading, in the order they were asked."
  - pm:request-2026-12-01-plain-email-format.md "Today's sources for now (Recommended)"
```

#### legal-request.reply-to-mail-ask.r.a-gap-or-a-judgement-is-offered-to-legal · A general question Clavia cannot fully answer, or that needs legal judgement on a case, is offered to legal, not guessed
**When** a general ask by mail asks something the playbooks, standard clauses and signed contracts do not cover, or cover only in part, **the system shall** say so in one line, with no guess, and offer to raise it with legal; and **when** it needs legal judgement on a specific case, such as whether a clause is acceptable, **shall** not answer it and offer to raise a request; in neither case **shall** it raise one unless the person asks.

```rule
id: legal-request.reply-to-mail-ask.r.a-gap-or-a-judgement-is-offered-to-legal
ears: event
uses: [legal-request.f.type]
cases: [outside, empty-input]
states: []
status: decided
decision: dec.2026-12-01.general-questions-keep-todays-sources
questions: []
feature: feat.intake-channels.scope.mail-replies-before-it-raises
examples: [legal-request.reply-to-mail-ask.x.is-this-clause-ok]
proofs: [proof.a-mailed-clause-question-is-offered-to-legal-not-answered]
sources:
  - pm:request-2026-12-01-plain-email-format.md "say so in one line without guessing, and offer to raise it with legal."
  - pm:request-2026-12-01-plain-email-format.md "**The question needs legal judgement on a specific case:** don't answer it. Offer to raise a request."
  - pm:request-2026-12-01-plain-email-format.md "**No request is created** for a general question unless the person asks for one."
  - pm:request-2026-12-01-plain-email-format.md "Today's sources for now (Recommended)"
```

The sources are today's (dec.2026-12-01.general-questions-keep-todays-sources): the playbooks, the
standard clauses and the signed contracts, as legal-request.answer-channel-ask.r.answers-only-from-the-companys-own-papers
says. Policies, checklists and FAQs come later (feat.intake-channels.scope.answer-sources-later).

#### legal-request.reply-to-mail-ask.r.the-sender-confirms-by-reply · The request is raised when the sender confirms in a reply mail
**When** the sender replies in the same mail thread confirming the ask, **the system shall** start legal-request.raise-from-mail, with the mail thread's handles as the thread.

```rule
id: legal-request.reply-to-mail-ask.r.the-sender-confirms-by-reply
ears: event
uses: [legal-request.f.thread, legal-request.f.source]
cases: [outside, who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-raises-with-no-confirm]
examples: [legal-request.reply-to-mail-ask.x.an-msa-by-mail]
proofs: []
sources:
  - pm:answers.md "Email is the same shape, replying first basis the request type and confirmation"
  - pm:answers.md "keep it as it is in PRD today"
```

Since 2026-12-01 a mail answer to the reading that changes the details is taken in and the reading is
sent again, and any other unclear answer is asked once more, as in Slack and Teams (legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no,
dec.2026-12-01.email-takes-four-slack-behaviours).

#### legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail · The reply goes to everyone on the mail, as reply-all
**When** Clavia replies to a mail ask, **the system shall** reply to everyone on the mail, as reply-all, so the people on To and Cc get Clavia's reading or answer too.

```rule
id: legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.a-mail-reply-goes-to-everyone-on-the-mail
questions: [q.legal-request-channel-who-the-mail-reply-goes-to]
examples: [legal-request.reply-to-mail-ask.x.a-supplier-on-copy]
proofs: []
sources:
  - pm:answers.md "Email is the same shape"
  - pm:answers.md "everyone on the mail, as reply-all"
```

## 3. Examples

```example
id: legal-request.reply-to-mail-ask.x.a-question-by-mail
rules: [legal-request.reply-to-mail-ask.r.replies-first-by-kind, legal-request.reply-to-mail-ask.r.what-each-reply-says]
case: outside
states: []
given:
  - legal@acme.example is legal's connected mailbox; the Sales MSA playbook says 30 days
when: Omar mails legal@acme.example "what is our standard payment term?"
then:
  - Omar gets a reply in the same mail thread "Our standard is 30 days (Sales MSA playbook). Did this do? Reply no to raise it as a request."
  - read back: the Intake list shows no new request
proof: none
```

```example
id: legal-request.reply-to-mail-ask.x.an-msa-by-mail
rules: [legal-request.reply-to-mail-ask.r.replies-first-by-kind, legal-request.reply-to-mail-ask.r.what-each-reply-says, legal-request.reply-to-mail-ask.r.the-sender-confirms-by-reply]
case: outside
states: []
given:
  - legal@acme.example is legal's connected mailbox, on Outlook
when: Omar mails "please review the attached Globex MSA, it is their paper, no due date", gets the reply "I read this as an agreement to review: the Globex MSA. Reply yes to raise it as a request.", and replies "yes"
then:
  - a request is raised with source outlook, where legal@acme.example, and Omar as the submitter
  - Omar gets a reply with the request's number and a link
  - read back: the Intake list shows the request with Source Outlook
proof: none
```

```example
id: legal-request.reply-to-mail-ask.x.a-supplier-on-copy
rules: [legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail]
case: outside
states: []
given:
  - Omar mails a supplier and copies legal@acme.example
when: Clavia replies to the ask
then:
  - the reply goes to Omar and to the supplier, as reply-all
  - read back: the supplier's mail thread holds Clavia's reply from legal@acme.example
proof: none
```

```example
id: legal-request.reply-to-mail-ask.x.is-this-clause-ok
rules: [legal-request.reply-to-mail-ask.r.a-gap-or-a-judgement-is-offered-to-legal]
case: outside
states: []
given:
  - Ken (ken@acme.example) is in the company
when: Ken mails legal@acme.example "Is clause 7 of the attached Northwind order form acceptable for us?"
then:
  - Clavia does not say whether clause 7 is acceptable; its plain email says this needs a lawyer to look at the case and offers to raise it with legal
  - read back: the Intake list shows no new request until Ken asks for one
proof: proof.a-mailed-clause-question-is-offered-to-legal-not-answered
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: a sender waiting on a confirmation is held by the mail thread, not by a state of this app.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.reply-to-mail-ask.k.same-time | same-time | legal-request.notice-channel-ask.r.a-second-delivery-does-nothing |
| legal-request.reply-to-mail-ask.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.reply-to-mail-ask.k.outside | outside | legal-request.reply-to-mail-ask.r.replies-first-by-kind |
| legal-request.reply-to-mail-ask.k.who-may | who-may | legal-request.match-channel-sender.r.the-asker-is-matched-by-address |
| legal-request.reply-to-mail-ask.k.server-check | server-check | n/a: no one is refused; an ask from any sender is taken, and the run is started only by the mailbox connection |
| legal-request.reply-to-mail-ask.k.time | time | legal-request.answer-channel-ask.r.a-few-days-then-cold |
| legal-request.reply-to-mail-ask.k.empty-input | empty-input | legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs |
| legal-request.reply-to-mail-ask.k.deleted-link | deleted-link | legal-request.answer-channel-ask.r.a-paper-that-is-gone-is-never-a-source |
| legal-request.reply-to-mail-ask.k.read-cap | read-cap | q.legal-request-channel-how-much-the-answer-reads |
| legal-request.reply-to-mail-ask.k.outside-value | outside-value | n/a: the reply goes to the sender's own address, read from the mail, and its words are read from the company's papers |
| legal-request.reply-to-mail-ask.k.outside-must-not-hold | outside-must-not-hold | legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail |
| legal-request.reply-to-mail-ask.k.part-done | part-done | n/a: it writes nothing in the app |
| legal-request.reply-to-mail-ask.k.call-fails | call-fails | q.legal-request-channel-a-reply-that-did-not-go-out |
| legal-request.reply-to-mail-ask.k.who-receives | who-receives | legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

```question
id: q.legal-request-channel-what-a-mail-reply-says
blocks: [legal-request.reply-to-mail-ask.r.what-each-reply-says]
ask: The PM said a mail reply depends on the request type. What does each reply say?
options: [a general ask gets the answer and "Did this do? Reply no to raise it as a request."; an agreement or a negotiation gets the reading and "Reply yes to raise it as a request." | both get only "We got your mail" and a request is raised on any reply | the first, and an agreement also gets the list of what legal will need, read from the request type]
recommended: a general ask gets the answer and "Did this do? Reply no to raise it as a request."; an agreement or a negotiation gets the reading and "Reply yes to raise it as a request."
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the reply names which kind of ask it read and then does what that kind calls for - pm:answers.md "the reply names which kind of ask it read, a general ask or an agreement negotiation, and then does what that kind calls for". Given on Atlas LB-943, and it matches the triage this part already carries
answer: none
```

```question
id: q.legal-request-channel-who-the-mail-reply-goes-to
blocks: [legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail]
ask: A mail ask often has other people on To and Cc, some outside the company. Who gets Clavia's reply?
options: [the sender only; everyone on the mail, as reply-all; the sender, and the others on the mail only when they are inside the company]
recommended: the sender only
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the second option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "everyone on the mail, as reply-all". Carried by dec.2026-11-21.a-mail-reply-goes-to-everyone-on-the-mail
```

```question
id: q.legal-request-mail-raises-with-no-confirm
blocks: [legal-request.reply-to-mail-ask.r.the-sender-confirms-by-reply, legal-request.raise-from-mail.r.raised-once-the-sender-confirms, legal-request.ask-for-mail-details.r.the-reply-is-the-request]
ask: Your request of 2026-11-24 says a mail that says what is needed raises the request straight away, and Clavia does not wait for the person to confirm. Today a mail gets a reply first, by the kind of ask, and the request is raised only when the sender confirms by reply (Apoorva Ankit). Which holds?
options: [the mail raises the request at once, with no confirm | keep it as today: a reply first, and the request raised when the sender confirms]
recommended: the mail raises the request at once, with no confirm
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: the second option, not the recommendation, Aashima Chopra on 2026-11-24 in chat - pm:answers.md "keep it as it is in PRD today". The rules of this page stand as written
```

```question
id: q.legal-request-mail-a-question-is-raised-not-answered
blocks: [legal-request.reply-to-mail-ask.r.what-each-reply-says]
ask: Your request says every mail that asks for something raises a request, so a question by mail would be raised, not answered. Today a general ask by mail is answered first, and raised only when the sender says the answer did not do. Which holds?
options: [every question by mail is raised as a request | keep it as today: Clavia answers a general question it can answer and raises nothing; a request is raised only when the answer did not do]
recommended: every question by mail is raised as a request
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: the second option, not the recommendation, Aashima Chopra on 2026-11-24 in chat - pm:answers.md "in general questions if clavia can answer no request will be raised"
```
