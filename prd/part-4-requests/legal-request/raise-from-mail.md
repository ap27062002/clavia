---
id: legal-request.raise-from-mail
kind: action
thing: legal-request
verb: domain
title: Raise a request from a mail to legal's shared address once the sender confirms
feature: feat.intake-channels.scope.mail-what-a-request-holds
who_may: [actor.channel]
started_from: [actor.channel]
started_by: [legal-request.reply-to-mail-ask]
touches: [legal-request.l.submitter, legal-document.l.request, legal-request.l.templates]
writes_fields: [legal-request.f.source, legal-request.f.where, legal-request.f.thread, legal-request.f.submitter, legal-request.f.title, legal-request.f.detail, legal-request.f.summary, legal-request.f.type, legal-request.f.counterparty-name, legal-request.f.counterparty, legal-request.f.paper, legal-request.f.template-ids, legal-request.f.due, legal-request.f.needed-by, legal-document.f.request-id, legal-document.f.title, legal-document.f.versions, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.submit, kind.legal-activity-ev.clavia, kind.legal-activity-ev.version]
edits_kinds: []
reads: [legal-intake-settings, legal-template]
ours: no-code-yet
status: draft
old_ids: [legal-request.raise-from-mail.r.no-template-even-for-a-self-serve-nda -> legal-request.raise-from-mail.r.a-self-serve-nda-is-drafted-as-for-every-request, legal-request.raise-from-mail.r.something-missing-still-raises -> legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm]
---

# Raise a request from a mail to legal's shared address once the sender confirms

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-raise-from-mail.md](../../answers/legal-request-raise-from-mail.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). This is the raising of a mail ask, in Outlook or Gmail
alike. Clavia first replies and waits, as legal-request.reply-to-mail-ask says, and a general
question Clavia can answer raises nothing. Once the sender confirms, this run raises the request
through the one create run, with source outlook or gmail. It reads which of two kinds the request
is, Ask legal a question or Get a contract drafted or reviewed, and fills that kind's details from
the mail. Only the mail's own files become documents, except that a self-serve NDA is drafted from
our template as for every other request (dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack),
and when the sender answers "our template", the create run drafts from the one picked, as in Slack
or Teams (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked). What a contract ask leaves out is
asked for first (see legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm).
One mail
asking for two different things raises two requests.

Aashima Chopra, a PM for this request, asked for it on 2026-11-24. Her words also had Clavia raise
with no wait for a yes, and raise a request for every question. In chat that day she chose the book
as it stands for both (q.legal-request-mail-raises-with-no-confirm and
q.legal-request-mail-a-question-is-raised-not-answered, on legal-request.reply-to-mail-ask). A file
the requester sends later in the thread comes in through legal-activity.take-channel-reply.

## 2. Rules

#### legal-request.raise-from-mail.r.raised-once-the-sender-confirms · A mail's request is raised only once the sender confirms
**When** the sender of a mail ask confirms in the mail thread, as legal-request.reply-to-mail-ask.r.the-sender-confirms-by-reply says, **the system shall** raise the request with what the mail gave, and **shall** raise nothing from a mail nobody confirmed.

```rule
id: legal-request.raise-from-mail.r.raised-once-the-sender-confirms
ears: event
uses: [legal-request.f.source, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-raises-with-no-confirm]
examples: [legal-request.raise-from-mail.x.omar-sends-the-globex-msa, legal-request.raise-from-mail.x.omar-asks-a-question]
proofs: []
sources:
  - pm:answers.md "keep it as it is in PRD today"
  - pm:answers.md "Email is the same shape, replying first basis the request type and confirmation"
```

#### legal-request.raise-from-mail.r.one-of-two-kinds · Clavia reads each mail as one of two kinds of request
**When** a mail is raised, **the system shall** read it as one of two kinds: Ask legal a question, or Get a contract drafted or reviewed.

```rule
id: legal-request.raise-from-mail.r.one-of-two-kinds
ears: event
uses: [legal-request.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-mail.x.omar-asks-a-question, legal-request.raise-from-mail.x.omar-sends-the-globex-msa]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "which of two kinds of request"
```

#### legal-request.raise-from-mail.r.what-type-each-kind-gets · Ask legal a question is Advice; a contract's type is read off what the mail gives
**When** a mail is raised, **the system shall** give an Ask legal a question request the type Advice, and give a Get a contract drafted or reviewed request the type the create run reads off its details, as the Slack form does (legal-request.submit-slack-form.r.what-type-each-kind-gets).

```rule
id: legal-request.raise-from-mail.r.what-type-each-kind-gets
ears: event
uses: [legal-request.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-what-type-each-kind-gets]
level: edge
examples: [legal-request.raise-from-mail.x.omar-asks-a-question, legal-request.raise-from-mail.x.omar-sends-the-globex-msa]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "the same way as the Slack workflow"
  - pm:answers.md "Ask legal a question is Advice; a contract ask's type is read off its details by the create run, as for the Slack form"
```

#### legal-request.raise-from-mail.r.a-questions-title-details-and-summary · A question's title is written from its details, which become its details and AI summary
**When** an Ask legal a question request is raised from a mail, **the system shall** take the details from the mail, write the title from them, and store the full details as the request's details and as its AI summary.

```rule
id: legal-request.raise-from-mail.r.a-questions-title-details-and-summary
ears: event
uses: [legal-request.f.title, legal-request.f.detail, legal-request.f.summary]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-mail.x.omar-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Details: required. Taken from the email."
  - pm:request-2026-11-24-intake-by-email.md "The title is written from the details."
  - pm:request-2026-11-24-intake-by-email.md "become the request's details and its AI summary."
```

#### legal-request.raise-from-mail.r.a-contract-holds-what-new-request-holds · A contract ask by mail holds the same details as Submit New Request
**When** a Get a contract drafted or reviewed request is raised from a mail, **the system shall** write its title from what the mail asks for, read the counterparty's name from the mail, and keep the counterparty's address when the mail gives one, in the same fields Submit New Request in the app writes.

```rule
id: legal-request.raise-from-mail.r.a-contract-holds-what-new-request-holds
ears: event
uses: [legal-request.f.title, legal-request.f.counterparty-name, legal-request.f.counterparty]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-mail.x.omar-sends-the-globex-msa]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "The same details as Submit New Request"
  - pm:request-2026-11-24-intake-by-email.md "written from what the email asks for;"
  - pm:request-2026-11-24-intake-by-email.md "counterparty name: read from the email;"
  - pm:request-2026-11-24-intake-by-email.md "counterparty address: optional, if the email gives one."
```

#### legal-request.raise-from-mail.r.only-the-mails-files-become-documents · Only the files attached to the mail become documents, beside a first draft from our template when the mail ask is on our template or a self-serve NDA
**When** a request is raised from a mail with files attached, **the system shall** add each attached file to the request as one of its documents, and **shall not** start a draft from one of our contract templates, except the first draft from the template picked when the mail ask is on our template (legal-request.ask-for-missing-details.r.our-template-by-mail) and the self-serve NDA draft of legal-request.raise-from-mail.r.a-self-serve-nda-is-drafted-as-for-every-request.

```rule
id: legal-request.raise-from-mail.r.only-the-mails-files-become-documents
ears: event
uses: [legal-document.f.request-id, legal-document.f.title, legal-document.f.versions, legal-request.f.template-ids]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked
questions: []
examples: [legal-request.raise-from-mail.x.omar-sends-the-globex-msa, legal-request.raise-from-mail.x.three-files-one-ask]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Attachment: optional. Any file attached to the email."
  - pm:request-2026-11-24-intake-by-email.md "documents: the files attached to the email;"
  - pm:request-2026-11-24-intake-by-email.md "Only the attached files become documents."
  - pm:request-2026-11-24-intake-by-email.md "doesn't start from one of our contract templates."
  - pm:answers.md "yes: the first draft is made from the template picked, as for a Slack or Teams ask"
```

Her request's words that a mail "doesn't start from one of our contract templates" held for every
mail but a self-serve NDA (dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack). Nishtha
Sharma widened them on 2026-11-27: a mail ask on our template is drafted from the template picked,
as for a Slack or Teams ask (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked). A mail on their paper still holds only its own files.

Each file is its own call, as legal-intake-settings.legal-intake-create-request.r.each-document-is-its-own-call says.

#### legal-request.raise-from-mail.r.a-self-serve-nda-is-drafted-as-for-every-request · A mail that meets the self-serve NDA test is drafted from our template, as in Slack
**When** a mail asks for a mutual NDA on our own paper with no file, and the create run's self-serve test passes, **the system shall** raise the request through the same create run as a Slack conversation's request, so the NDA is drafted from our template and left for a person to send, as for every other request.

```rule
id: legal-request.raise-from-mail.r.a-self-serve-nda-is-drafted-as-for-every-request
ears: event
uses: [legal-request.f.template-ids, legal-request.f.paper, legal-request.f.nda-kind]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack
questions: [q.legal-request-mail-no-template-for-a-self-serve-nda]
examples: [legal-request.raise-from-mail.x.ken-asks-for-an-initech-nda]
proofs: []
sources:
  - pm:answers.md "like it is done in slack flow"
```

The draft is made by the create run, as legal-intake-settings.legal-intake-create-request.r.a-self-serve-nda-is-drafted-and-a-person-presses-send says, and a person presses Send. Her request's words that a mail "doesn't start from one of our contract templates" no longer hold for this mail, nor for a mail ask on our template (legal-request.raise-from-mail.r.only-the-mails-files-become-documents).

#### legal-request.raise-from-mail.r.other-details-are-added · A due date or any other detail in the mail is added to the request
**When** a mail gives a due date or any other detail beyond the kind's own fields, **the system shall** add it to the request too: a due date as the date the person asked for, floored as for every request (legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored), and any other detail in the request's details.

```rule
id: legal-request.raise-from-mail.r.other-details-are-added
ears: event
uses: [legal-request.f.needed-by, legal-request.f.due, legal-request.f.detail]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-mail.x.omar-sends-the-globex-msa]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Due date: optional, if the email gives one."
  - pm:request-2026-11-24-intake-by-email.md "they are added to the request too."
```

#### legal-request.raise-from-mail.r.a-mail-with-no-due-date · A mail that gives no due date makes a request with none, and legal sets one later
**When** a mail's request is raised with no due date, **the system shall** make it with none, stamping none in the create run and flooring none in routing, show it as a request with no due date is shown (legal-request.submit-slack-form.r.no-due-date-on-the-list), and leave legal to set one later.

```rule
id: legal-request.raise-from-mail.r.a-mail-with-no-due-date
ears: event
uses: [legal-request.f.due]
cases: [time, empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-a-mail-with-no-due-date]
level: edge
examples: [legal-request.raise-from-mail.x.omar-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Due date: optional, if the email gives one."
  - pm:answers.md "no due date, as for the Slack form, and legal sets one later"
```

Nishtha Sharma picked this, not the recommended option. A contract mail is still asked whether
there is a due date before its confirm (legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm),
and one whose person says there is none already gets none
(legal-request.ask-for-missing-details.r.no-due-date-given). So this rule reaches a question mail that
gives no date, and any mail raised with none: the Due column shows No due date, it sorts after every
dated request, and it is never overdue until legal sets a date.

#### legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm · A contract ask that leaves out what is needed is asked for it before the confirm; one with no file is still raised
**When** a Get a contract drafted or reviewed mail names no counterparty, or does not say our template or their paper, or whether there is a due date, **the system shall** ask for it before the confirm (legal-request.ask-for-missing-details.r.mail-asks-too) and raise the request, with what the sender told Clavia, only once the sender confirms; and **when** it has no file attached, **the system shall** still raise it, with no document, and no mail asks for the file (dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm).

```rule
id: legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm
ears: event
uses: [legal-request.f.counterparty-name, legal-request.f.paper, legal-request.f.due, legal-document.f.request-id]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm
questions: []
remembers: Clavia's own ask in the mail thread and the time it was sent, read back from legal's mailbox, until the sender confirms or seven days have passed
examples: [legal-request.raise-from-mail.x.lena-sends-no-file]
proofs: []
sources:
  - pm:answers.md "yes: mail asks for what is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks"
  - pm:request-2026-11-24-intake-by-email.md "no file is attached or no counterparty is named"
  - pm:request-2026-11-24-intake-by-email.md "the request is still raised."
```

#### legal-request.raise-from-mail.r.one-thing-one-request · A mail asking for one thing raises one request with all its files
**When** a mail asks for one thing, with one file or with several, **the system shall** raise one request that holds every file of the mail.

```rule
id: legal-request.raise-from-mail.r.one-thing-one-request
ears: event
uses: [legal-document.f.request-id]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-mail.x.three-files-one-ask, legal-request.raise-from-mail.x.omar-sends-the-globex-msa]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "one request with that file."
  - pm:request-2026-11-24-intake-by-email.md "one request with all the files."
```

#### legal-request.raise-from-mail.r.two-things-two-requests · A mail asking for two different things raises two requests
**When** a mail asks for two different things, **the system shall** raise two requests, each with its own details and its own files.

```rule
id: legal-request.raise-from-mail.r.two-things-two-requests
ears: event
uses: [legal-request.f.detail, legal-document.f.request-id]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.raise-from-mail.x.two-asks-in-one-mail]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "two requests, each with its own details"
```

#### legal-request.raise-from-mail.r.which-file-goes-with-which-ask · In a mail with two asks and files, Clavia asks the sender which file goes with which ask before raising
**When** a mail asks for two things or more and has files, **the system shall** ask the sender which file goes with which ask, in the same plain email as its reading and confirm, and raise the requests, each with the files the sender gave it, only once the sender has said which file goes where and confirmed; when a confirm does not say where the files go, **shall** ask once more, and when the next answer still does not say, **shall** raise the requests with each file on the ask that names it and any other file on the first request, and say so in the "request created" email.

```rule
id: legal-request.raise-from-mail.r.which-file-goes-with-which-ask
ears: event
uses: [legal-document.f.request-id]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-which-file-goes-with-which-ask]
level: edge
remembers: Clavia's reading email in the mail thread and the sender's answer on where each file goes, read back from legal's mailbox, until the requests are raised or seven days have passed
examples: [legal-request.raise-from-mail.x.two-asks-in-one-mail]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "two requests, each with its own details"
  - pm:answers.md "Clavia asks the sender which file goes where before raising"
  - pm:request-2026-12-02-teams-reply-hint.md "Ask once more, then guess (Recommended)"
```

Nishtha Sharma picked this, not the recommended option. The question goes in the reading email that
already asks for the confirm (legal-request.reply-to-mail-ask), in the plain email format: each ask
under its own bold name, the files named, and one question, or a numbered list when there are more
(legal-request.post-request-created-message.r.how-an-email-is-formatted). A reply that confirms but
does not say where the files go is not yet a yes, and is asked again as any unclear reply to the
confirm is (legal-request.raise-from-channel.r.a-reply-that-is-neither-yes-nor-no). A mail with one
ask keeps every file on its one request (legal-request.raise-from-mail.r.one-thing-one-request).

#### legal-request.raise-from-mail.r.the-same-ask-twice-joins · A later mail about the same open ask joins the first request
**When** a later mail from the same sender asks about the same thing as one of their requests that is still open, and the sender confirms it, **the system shall** join it to that request as legal-request.join-channel-ask.r.the-same-ask-joins-the-first says, and **shall not** raise a second request.

```rule
id: legal-request.raise-from-mail.r.the-same-ask-twice-joins
ears: event
uses: [legal-request.f.thread, legal-request.f.submitter]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-mail-the-same-ask-twice]
level: edge
examples: [legal-request.raise-from-mail.x.omar-asks-about-the-msa-again]
proofs: []
sources:
  - pm:answers.md "a second ask from the same person about the same thing within a short window joins the first"
  - pm:answers.md "it should be split into two if two different reuqest details are given"
```

A mail that gives two different asks at once is not joined: legal-request.raise-from-mail.r.two-things-two-requests splits it.

#### legal-request.raise-from-mail.r.goes-through-the-one-create-run · A mail's request is made by the one create run, called as the channel
**When** a mail's request is raised, **the system shall** make it through legal-intake-settings.legal-intake-create-request called as actor.channel, with source outlook or gmail, legal's shared address as `where`, and the mail thread as `thread`, so it takes a number, routing and an opening line like any request.

```rule
id: legal-request.raise-from-mail.r.goes-through-the-one-create-run
ears: event
uses: [legal-request.f.source, legal-request.f.where, legal-request.f.thread, legal-activity.f.ev, legal-activity.f.request-id, legal-activity.f.who]
cases: [outside-value]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-which-run-makes-the-request]
level: edge
examples: [legal-request.raise-from-mail.x.omar-sends-the-globex-msa]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "work the same way in Outlook and Gmail"
```

That it shows Outlook or Gmail as its source is legal-request.raise-from-channel.r.says-where-it-came-from, which the request restates.

## 3. Examples

```example
id: legal-request.raise-from-mail.x.omar-asks-a-question
rules: [legal-request.raise-from-mail.r.raised-once-the-sender-confirms, legal-request.raise-from-mail.r.one-of-two-kinds, legal-request.raise-from-mail.r.what-type-each-kind-gets, legal-request.raise-from-mail.r.a-questions-title-details-and-summary, legal-request.raise-from-mail.r.a-mail-with-no-due-date]
case: outside
states: []
given:
  - legal@acme.example is legal's shared address, on Outlook; Omar (omar@acme.example) is in the company
when: Omar mails legal@acme.example "What notice do we have to give to end the Globex reseller deal?", with no file and no date; Clavia finds nothing that answers it and offers to raise it, and Omar replies "yes"
then:
  - RQ-2201 is raised as Ask legal a question, type Advice, titled "Notice to end the Globex reseller deal"
  - its details and its AI summary hold Omar's full words, and it has no due date: the Intake list shows No due date
  - nothing was raised before Omar's "yes"
  - read back: the Intake list shows RQ-2201 with Source Outlook and Omar as Submitted by
proof: none
```

```example
id: legal-request.raise-from-mail.x.omar-sends-the-globex-msa
rules: [legal-request.raise-from-mail.r.raised-once-the-sender-confirms, legal-request.raise-from-mail.r.one-of-two-kinds, legal-request.raise-from-mail.r.what-type-each-kind-gets, legal-request.raise-from-mail.r.a-contract-holds-what-new-request-holds, legal-request.raise-from-mail.r.only-the-mails-files-become-documents, legal-request.raise-from-mail.r.other-details-are-added, legal-request.raise-from-mail.r.one-thing-one-request, legal-request.raise-from-mail.r.goes-through-the-one-create-run]
case: outside
states: []
given:
  - legal@acme.example is legal's shared address, on Gmail
when: Omar mails "Please review the attached Globex MSA by 5 December. It is their paper. Globex Ltd, 1 Dock Road, Leeds." with Globex-MSA.docx attached, gets Clavia's reading, and replies "yes"
then:
  - RQ-2202 is raised as Get a contract drafted or reviewed, titled "Review of the Globex MSA"
  - its counterparty is Globex Ltd with the address 1 Dock Road, Leeds, and 5 December is the date Omar asked for
  - Globex-MSA.docx is its one document, and no draft is made from a template
  - read back: RQ-2202's page shows Source Gmail, one document Globex-MSA.docx, and Needed by 5 December
proof: none
```

```example
id: legal-request.raise-from-mail.x.ken-asks-for-an-initech-nda
rules: [legal-request.raise-from-mail.r.a-self-serve-nda-is-drafted-as-for-every-request]
case: outside
states: []
given:
  - Initech is on the counterparty register, and a mutual NDA on our paper meets the self-serve test
when: Ken (ken@acme.example) mails "We need a mutual NDA with Initech on our paper, no due date", with no file
then:
  - once Ken confirms, RQ-2208 is raised and the create run drafts the NDA from our template, as for a Slack request; a person presses Send
  - read back: RQ-2208's Documents tab shows the draft NDA, and its Activity shows the draft made by Clavia
proof: none
```

```example
id: legal-request.raise-from-mail.x.lena-sends-no-file
rules: [legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm]
case: empty-input
states: []
given:
  - Lena is in the company
when: Lena mails "Can legal review the reseller agreement?" with no file and no counterparty named, replies "Northwind Traders, their paper, no due date" to Clavia's ask, and replies "yes" to Clavia's reading
then:
  - Clavia's first reply asks in one message who it is with, whether it is our paper or theirs, and whether there is a due date, and nothing is raised
  - after her "yes", RQ-2203 is raised as Get a contract drafted or reviewed, with the counterparty Northwind Traders, no documents and no due date
  - read back: the Intake list shows no RQ-2203 before her "yes", and the "request created" mail in Lena's thread asks for nothing
proof: none
```

```example
id: legal-request.raise-from-mail.x.three-files-one-ask
rules: [legal-request.raise-from-mail.r.one-thing-one-request, legal-request.raise-from-mail.r.only-the-mails-files-become-documents]
case: outside
states: []
given:
  - Omar is in the company
when: Omar mails "Please review the Northwind supply deal, their paper, no due date" with three files, the agreement, its schedule and a price list
then:
  - one request, RQ-2204, is raised, holding all three files as documents
  - read back: RQ-2204's page lists three documents, and no other request was raised from the mail
proof: none
```

```example
id: legal-request.raise-from-mail.x.two-asks-in-one-mail
rules: [legal-request.raise-from-mail.r.two-things-two-requests, legal-request.raise-from-mail.r.which-file-goes-with-which-ask]
case: outside
states: []
given:
  - Omar is in the company
when: Omar mails "Please review the attached Globex NDA, their paper, no due date. Also, can we use the Initech logo in our sales deck?" with Globex-NDA.pdf; Clavia's reading email lists the two asks and asks which of them Globex-NDA.pdf goes with; Omar replies "yes, the file is for the NDA"
then:
  - nothing is raised before Omar's reply
  - RQ-2205, Get a contract drafted or reviewed, holds Globex-NDA.pdf and the NDA ask
  - RQ-2206, Ask legal a question, holds the logo question and no file
  - read back: the Intake list shows both, each with Source Outlook and Omar as Submitted by
proof: none
```

```example
id: legal-request.raise-from-mail.x.omar-asks-about-the-msa-again
rules: [legal-request.raise-from-mail.r.the-same-ask-twice-joins]
case: same-time
states: []
given:
  - RQ-2202, Omar's Globex MSA review, is still open
when: Omar sends a new mail, not a reply, "Please also check the liability cap in the Globex MSA", and replies "yes" to Clavia's reading
then:
  - no new request is raised; the mail is joined to RQ-2202 and Omar is told "Added to RQ-2202"
  - read back: the Intake list holds no new request, and RQ-2202's Activity shows Omar's line marked Outlook
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-request.raise-from-mail~legal-request.l.submitter | legal-request.l.submitter | keep | a sender matched to a platform user is pointed at and never written; a forwarded mail names its original sender | legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask | decided | see legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask |
| legal-request.raise-from-mail~legal-document.l.request | legal-document.l.request | keep | each new document points at the new request, a first draft from the template picked on a mail ask on our template and a self-serve NDA draft included (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked, dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack); no other document is touched | legal-request.raise-from-mail.r.only-the-mails-files-become-documents | decided | see legal-request.raise-from-mail.r.only-the-mails-files-become-documents |
| legal-request.raise-from-mail~legal-request.l.templates | legal-request.l.templates | keep | on a mail ask on our template, the Published template that fits the ask by type, side, jurisdiction and language (legal-request.ask-for-missing-details.r.which-template), or the one the sender named when several fit or none did (legal-request.ask-for-missing-details.r.no-template-or-several-match), is pointed at and never written (dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way); its copy becomes the first draft (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked), and a self-serve NDA's template is read the same way (dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack) | legal-request.raise-from-mail.r.only-the-mails-files-become-documents | decided | see legal-request.raise-from-mail.r.only-the-mails-files-become-documents |

## 5. People part way through
None: a request is made here, so nobody is yet part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.raise-from-mail.k.same-time | same-time | legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more |
| legal-request.raise-from-mail.k.copy | copy | n/a: a request is never copied |
| legal-request.raise-from-mail.k.outside | outside | legal-request.raise-from-mail.r.raised-once-the-sender-confirms |
| legal-request.raise-from-mail.k.who-may | who-may | legal-request.match-channel-sender.r.the-asker-is-matched-by-address |
| legal-request.raise-from-mail.k.server-check | server-check | legal-request.match-channel-sender.r.a-forged-sender-is-not-matched |
| legal-request.raise-from-mail.k.time | time | legal-request.raise-from-mail.r.a-mail-with-no-due-date |
| legal-request.raise-from-mail.k.empty-input | empty-input | legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm |
| legal-request.raise-from-mail.k.deleted-link | deleted-link | legal-request.join-channel-ask.r.how-short-the-window-is |
| legal-request.raise-from-mail.k.read-cap | read-cap | n/a: it reads the one mail and the one settings row, never a list |
| legal-request.raise-from-mail.k.outside-value | outside-value | legal-request.raise-from-mail.r.goes-through-the-one-create-run |
| legal-request.raise-from-mail.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.raise-from-mail.k.part-done | part-done | legal-request.raise-from-channel.r.a-failed-raise-says-so |
| legal-request.raise-from-mail.k.call-fails | call-fails | legal-request.raise-from-channel.r.a-failed-raise-says-so |
| legal-request.raise-from-mail.k.lands-where | lands-where | n/a: a request is filed in no folder; it lands in the Intake list and routing picks its owner |
| legal-request.raise-from-mail.k.forwarded-mail | forwarded-mail | legal-request.match-channel-sender.r.a-forward-is-the-original-senders-ask |

## 7. Screen text that must match
None: the mail is read in Outlook or Gmail, and the request it makes shows its source as Outlook or Gmail, as kinds-legal-request-source.md says.

## 8. Open questions

```question
id: q.legal-request-mail-what-type-each-kind-gets
blocks: [legal-request.raise-from-mail.r.what-type-each-kind-gets]
ask: Which request type does each of the two kinds get when it comes by mail?
options: [Ask legal a question is Advice; a contract ask's type is read off its details by the create run, as for the Slack form | both are read by the create run from the mail | Other, and legal picks the type at triage]
recommended: Ask legal a question is Advice; a contract ask's type is read off its details by the create run, as for the Slack form
default_if_no_answer: Ask legal a question is Advice; a contract ask's type is read off its details by the create run, as for the Slack form
door: two-way
level: edge
who: the PM, Aashima Chopra
status: answered
answer: pm:answers.md "Ask legal a question is Advice; a contract ask's type is read off its details by the create run, as for the Slack form"
```

```question
id: q.legal-request-mail-no-template-for-a-self-serve-nda
blocks: [legal-request.raise-from-mail.r.a-self-serve-nda-is-drafted-as-for-every-request]
ask: Your words say Clavia does not start a mail's request from one of our contract templates. The create run today drafts a self-serve NDA (mutual, on our paper, the other side on the register, no file of theirs) from our template and leaves it for a person to send. Does a mail that meets that test get the draft?
options: [no: a mail's request never starts from a template, even a self-serve NDA; legal starts the paper | yes: the self-serve NDA is drafted as for every other request | the draft is made only when the mail asks for one]
recommended: no: a mail's request never starts from a template, even a self-serve NDA; legal starts the paper
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: the second option, not the recommendation, Aashima Chopra on 2026-11-24 - pm:answers.md "like it is done in slack flow": a mail's request goes through the same create run as a Slack conversation's request, so a self-serve NDA is drafted from our template. Carried by dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack
```

```question
id: q.legal-request-mail-a-mail-with-no-due-date
blocks: [legal-request.raise-from-mail.r.a-mail-with-no-due-date]
ask: A mail gives no due date. A Slack form with no due date makes a request with none, and every other request gets one stamped by the create run. Which does a mail get?
options: [the due date the create run stamps on every request but the Slack form's; legal may change it | no due date, as for the Slack form, and legal sets one later]
recommended: the due date the create run stamps on every request but the Slack form's; legal may change it
default_if_no_answer: the due date the create run stamps on every request but the Slack form's; legal may change it
door: two-way
level: edge
who: the PM, Aashima Chopra
status: answered
answer: pm:answers.md "no due date, as for the Slack form, and legal sets one later"
```

```question
id: q.legal-request-mail-which-file-goes-with-which-ask
blocks: [legal-request.raise-from-mail.r.which-file-goes-with-which-ask]
ask: One mail asks for two things and has files. Each request gets its own files. How does Clavia tell which file belongs to which ask, and where does a file go that no ask names?
options: [each file goes with the ask that names it; a file no ask names goes on the first request, and the "request created" mail says so | every file goes on both requests | Clavia asks the sender which file goes where before raising]
recommended: each file goes with the ask that names it; a file no ask names goes on the first request, and the "request created" mail says so
default_if_no_answer: each file goes with the ask that names it; a file no ask names goes on the first request, and the "request created" mail says so
door: two-way
level: edge
who: the PM, Aashima Chopra
status: answered
answer: pm:answers.md "Clavia asks the sender which file goes where before raising"
```

```question
id: q.legal-request-mail-the-same-ask-twice
blocks: [legal-request.raise-from-mail.r.the-same-ask-twice-joins, legal-request.raise-from-mail.r.two-things-two-requests]
ask: Your request says one mail asking for two different things raises two requests. Apoorva Ankit ruled that a second ask from the same person about the same thing, while the first request is open, joins it instead of making a second one. How do the two fit?
options: [one mail with two different asks raises two requests; a later ask about the same thing as an open request still joins it | every mail raises its own request, and nothing is joined | one mail always raises one request]
recommended: one mail with two different asks raises two requests; a later ask about the same thing as an open request still joins it
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Aashima Chopra
status: answered
answer: the first option, Aashima Chopra on 2026-11-24 in chat - pm:answers.md "it should be split into two if two different reuqest details are given"; the join of a later ask about the same thing stands
```
