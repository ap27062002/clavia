---
id: legal-request.ask-for-mail-details
kind: action
thing: legal-request
verb: domain
title: Ask for the details when a mail to legal does not say what is needed
feature: feat.intake-channels.scope.mail-asks-for-the-details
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

# Ask for the details when a mail to legal does not say what is needed

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-ask-for-mail-details.md](../../answers/legal-request-ask-for-mail-details.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Somebody in the company mails legal's shared address and the
mail does not say what they need: "Hi legal, can you help?", a file with no words, or an empty mail.
Clavia replies in the same mail thread asking for the details, and raises nothing yet. Their reply
is taken as the ask, and from there it goes as every mail ask does: Clavia replies first and waits
on the sender's confirm (legal-request.reply-to-mail-ask), which Aashima Chopra kept in chat on
2026-11-24. It works the same in Outlook and Gmail. She asked for it on 2026-11-24.

## 2. Rules

#### legal-request.ask-for-mail-details.r.asks-for-the-details · A mail that does not say what is needed gets a reply asking for the details
**When** a mail to legal's shared address does not say what the sender needs, **the system shall** reply in the same mail thread asking for the details, and **shall** raise nothing yet.

```rule
id: legal-request.ask-for-mail-details.r.asks-for-the-details
ears: event
uses: [legal-request.f.thread]
cases: [outside, empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.ask-for-mail-details.x.omar-says-hi-legal]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Clavia replies asking for the details."
```

#### legal-request.ask-for-mail-details.r.what-says-nothing · What counts as a mail that does not say what is needed
**When** a mail names no question, no agreement, no counterparty and no task for legal, in its subject or its words, **the system shall** count it as not saying what is needed; a file sent with no words counts too, and that file goes on the request the reply raises.

```rule
id: legal-request.ask-for-mail-details.r.what-says-nothing
ears: event
uses: [legal-request.f.detail]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-what-says-what-they-need]
examples: [legal-request.ask-for-mail-details.x.a-file-with-no-words, legal-request.ask-for-mail-details.x.omar-says-hi-legal]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "If the email doesn't say what they need"
  - pm:answers.md "it names no question, no agreement, no counterparty and no task for legal in its subject or words; a file with no words counts too, and the file goes on the request the reply raises"
```

A mail that does say what is needed gets Clavia's reading at once, with no ask for details.

#### legal-request.ask-for-mail-details.r.the-reply-is-the-request · The reply with the details is taken as the ask, and goes on as any mail ask
**When** the sender replies in the thread with the details, **the system shall** take the reply as the ask and read it as any mail ask is read (legal-request.reply-to-mail-ask.r.replies-first-by-kind), so the request is raised once the sender confirms.

```rule
id: legal-request.ask-for-mail-details.r.the-reply-is-the-request
ears: event
uses: [legal-request.f.thread, legal-request.f.detail]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-raises-with-no-confirm]
examples: [legal-request.ask-for-mail-details.x.omar-says-hi-legal]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Their reply is taken as the request."
  - pm:answers.md "keep it as it is in PRD today"
```

#### legal-request.ask-for-mail-details.r.how-long-it-waits · The ask for details waits seven days
**While** Clavia's ask for details waits on a reply, **the system shall** take a reply in the thread as the details for seven days, and **shall** read a reply after that as a fresh mail.

```rule
id: legal-request.ask-for-mail-details.r.how-long-it-waits
ears: state
uses: [legal-request.f.thread]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-how-long-the-ask-for-details-waits]
level: edge
remembers: Clavia's own ask in the mail thread and the time it was sent, read back from legal's mailbox, until seven days have passed
examples: [legal-request.ask-for-mail-details.x.omar-replies-after-ten-days]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "the same way as the Slack workflow"
  - pm:answers.md "seven days, the same as an ask in Slack, after which a reply is read as a fresh mail"
```

#### legal-request.ask-for-mail-details.r.who-may-give-the-details · Somebody else in the company on the thread may give the details, and the sender stays the requester
**When** somebody in the company other than the sender, who is on the mail thread, replies with the details, **the system shall** take their reply as the ask and keep the sender as the requester, and **shall** write their reply on Activity under their own name without adding them to the request's deal team.

```rule
id: legal-request.ask-for-mail-details.r.who-may-give-the-details
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-12-02.mail-details-from-someone-else-keep-the-sender
questions: [q.legal-request-mail-who-may-give-the-details]
level: edge
examples: [legal-request.ask-for-mail-details.x.lena-answers-for-omar]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "the same way as the Slack workflow"
  - pm:answers.md "yes, and the sender stays the requester"
  - pm:request-2026-12-02-teams-reply-hint.md "No, words only (Recommended)"
```

This is not Slack's way, where whoever picks becomes the asker
(legal-request.offer-two-ways-to-ask.r.whoever-picks-becomes-the-asker): Nishtha Sharma picked, not
the recommended option, that by mail the person who wrote first stays the requester. The details and
the files of the reply go on the request as if the sender had given them.

#### legal-request.ask-for-mail-details.r.made-from-its-template · The ask for details is written by Clavia in the plain email format
**When** Clavia asks for the details by mail, **the system shall** write the ask itself, in the plain email format (legal-request.post-request-created-message.r.every-mail-is-made-from-a-template), as one question in a sentence, or two or more as a numbered list.

```rule
id: legal-request.ask-for-mail-details.r.made-from-its-template
ears: event
uses: [legal-request.f.thread]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: []
feature: feat.intake-channels.scope.mail-templates
examples: [legal-request.ask-for-mail-details.x.omar-says-hi-legal]
proofs: [proof.an-email-numbers-its-questions-and-bullets-its-details]
sources:
  - pm:request-2026-12-01-plain-email-format.md "**One question:** a plain sentence."
  - pm:request-2026-12-01-plain-email-format.md "**More than one question:** a numbered list, one question per line."
```

## 3. Examples

```example
id: legal-request.ask-for-mail-details.x.omar-says-hi-legal
rules: [legal-request.ask-for-mail-details.r.asks-for-the-details, legal-request.ask-for-mail-details.r.what-says-nothing, legal-request.ask-for-mail-details.r.the-reply-is-the-request, legal-request.ask-for-mail-details.r.made-from-its-template]
case: empty-input
states: []
given:
  - legal@acme.example is legal's shared address; Omar (omar@acme.example) is in the company
when: Omar mails "Hi legal, can you help me with something?", gets Clavia's reply asking for the details, replies "Please review the attached Globex MSA, their paper, no due date" with Globex-MSA.docx, and replies "yes" to Clavia's reading
then:
  - Clavia's first reply, a plain email it writes itself, asks for the details, and no request is raised
  - Omar's reply with the details gets the reading "I read this as an agreement to review: the Globex MSA. Reply yes to raise it as a request."
  - his "yes" raises RQ-2210, with Globex-MSA.docx as its document
  - read back: the Intake list shows no request until Omar's "yes", and shows RQ-2210 after it
proof: none
```

```example
id: legal-request.ask-for-mail-details.x.a-file-with-no-words
rules: [legal-request.ask-for-mail-details.r.what-says-nothing]
case: empty-input
states: []
given:
  - Lena is in the company
when: Lena mails legal@acme.example with Northwind.pdf and no subject or words, then replies "Please review this, it's the Northwind supply deal, their paper, no due date", then "yes"
then:
  - her first mail gets the ask for details, and nothing is raised
  - her reply gets Clavia's reading, and her "yes" raises RQ-2211, with Northwind.pdf from the first mail as its document
  - read back: RQ-2211's page lists Northwind.pdf
proof: none
```

```example
id: legal-request.ask-for-mail-details.x.omar-replies-after-ten-days
rules: [legal-request.ask-for-mail-details.r.how-long-it-waits]
case: time
states: []
given:
  - Clavia asked Omar for the details on 1 December
when: Omar replies in the same thread on 11 December "Please review the Globex MSA"
then:
  - his reply is read as a fresh mail ask, and gets Clavia's reading, since it says what he needs
  - read back: the Intake list shows no request until Omar replies "yes" to that reading
proof: none
```

```example
id: legal-request.ask-for-mail-details.x.lena-answers-for-omar
rules: [legal-request.ask-for-mail-details.r.who-may-give-the-details]
case: who-may
states: []
given:
  - Omar mailed "Hi legal" with Lena (lena@acme.example) on copy, and Clavia asked for the details
when: Lena replies to everyone "We need the Globex NDA reviewed" with Globex-NDA.pdf, and then "yes" to Clavia's reading
then:
  - RQ-2213 is raised with Lena's details and Globex-NDA.pdf, and Omar stays the requester
  - read back: RQ-2213's Submitted by shows Omar, not Lena
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: a sender waiting to give the details is held by the mail thread, not by a state of this app.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.ask-for-mail-details.k.same-time | same-time | legal-request.listen-to-outlook.r.hears-nothing-twice |
| legal-request.ask-for-mail-details.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.ask-for-mail-details.k.outside | outside | legal-request.ask-for-mail-details.r.asks-for-the-details |
| legal-request.ask-for-mail-details.k.who-may | who-may | legal-request.ask-for-mail-details.r.who-may-give-the-details |
| legal-request.ask-for-mail-details.k.server-check | server-check | n/a: started only by the mailbox listener inside the mail connection; nobody calls it from a browser |
| legal-request.ask-for-mail-details.k.time | time | legal-request.ask-for-mail-details.r.how-long-it-waits |
| legal-request.ask-for-mail-details.k.empty-input | empty-input | legal-request.ask-for-mail-details.r.what-says-nothing |
| legal-request.ask-for-mail-details.k.deleted-link | deleted-link | legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected |
| legal-request.ask-for-mail-details.k.read-cap | read-cap | n/a: it reads one mail, never a list |
| legal-request.ask-for-mail-details.k.outside-value | outside-value | legal-request.ask-for-mail-details.r.made-from-its-template |
| legal-request.ask-for-mail-details.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.ask-for-mail-details.k.who-receives | who-receives | legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail |
| legal-request.ask-for-mail-details.k.call-fails | call-fails | q.legal-request-channel-a-reply-that-did-not-go-out |

## 7. Screen text that must match
None: this run draws nothing in the app.

## 8. Open questions

```question
id: q.legal-request-mail-what-says-what-they-need
blocks: [legal-request.ask-for-mail-details.r.what-says-nothing]
ask: When does a mail count as not saying what the sender needs, so Clavia asks for the details instead of raising a request?
options: [it names no question, no agreement, no counterparty and no task for legal in its subject or words; a file with no words counts too, and the file goes on the request the reply raises | only an empty mail or one with no words at all | Clavia always raises, and asks for details only in the "request created" mail]
recommended: it names no question, no agreement, no counterparty and no task for legal in its subject or words; a file with no words counts too, and the file goes on the request the reply raises
default_if_no_answer: it names no question, no agreement, no counterparty and no task for legal in its subject or words; a file with no words counts too, and the file goes on the request the reply raises
door: two-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: pm:answers.md "it names no question, no agreement, no counterparty and no task for legal in its subject or words; a file with no words counts too, and the file goes on the request the reply raises"
```

```question
id: q.legal-request-mail-how-long-the-ask-for-details-waits
blocks: [legal-request.ask-for-mail-details.r.how-long-it-waits]
ask: Clavia asks a sender for the details. For how long is their reply taken as the details?
options: [seven days, the same as an ask in Slack, after which a reply is read as a fresh mail; for as long as the thread exists; until the next mail in the thread]
recommended: seven days, the same as an ask in Slack, after which a reply is read as a fresh mail
default_if_no_answer: seven days, the same as an ask in Slack, after which a reply is read as a fresh mail
door: two-way
level: edge
who: the PM, Aashima Chopra
status: answered
answer: pm:answers.md "seven days, the same as an ask in Slack, after which a reply is read as a fresh mail"
```

```question
id: q.legal-request-mail-who-may-give-the-details
blocks: [legal-request.ask-for-mail-details.r.who-may-give-the-details]
ask: Clavia's ask for details goes to everyone on the mail. Somebody else in the company on the thread replies with the details. Is their reply taken, and who is the requester?
options: [yes, and whoever gives the details becomes the requester, as in Slack; only the sender's reply is taken, and anybody else is told so; yes, and the sender stays the requester]
recommended: yes, and whoever gives the details becomes the requester, as in Slack
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Aashima Chopra
status: answered
answer: pm:answers.md "yes, and the sender stays the requester"
```
