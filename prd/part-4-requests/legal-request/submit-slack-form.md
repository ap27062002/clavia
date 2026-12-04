---
id: legal-request.submit-slack-form
kind: action
thing: legal-request
verb: domain
title: Submit the Slack or Teams request form and raise the request from it
feature: feat.intake-channels.scope.the-slack-form
who_may: [actor.channel]
started_from: [actor.channel]
started_by: [legal-request.open-slack-form, legal-request.open-teams-form]
touches: [legal-request.l.submitter, legal-request.l.templates, legal-document.l.request]
writes_fields: [legal-request.f.source, legal-request.f.where, legal-request.f.thread, legal-request.f.submitter, legal-request.f.title, legal-request.f.detail, legal-request.f.summary, legal-request.f.type, legal-request.f.template-ids, legal-request.f.paper, legal-request.f.counterparty-name, legal-request.f.counterparty, legal-request.f.due, legal-request.f.needed-by, legal-document.f.request-id, legal-document.f.title, legal-document.f.versions, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.at]
writes_history: [kind.legal-activity-ev.submit, kind.legal-activity-ev.clavia, kind.legal-activity-ev.version]
edits_kinds: []
reads: [legal-template, legal-intake-settings]
ours: no-code-yet
status: draft
old_ids: []
---

# Submit the Slack or Teams request form and raise the request from it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-submit-slack-form.md](../../answers/legal-request-submit-slack-form.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). The person submits the Slack request form
(legal-request.open-slack-form). The request is made by the one create run, as for every channel
ask, with source Slack. Uploaded files become the request's documents, and a chosen template becomes
its first draft. Then Clavia posts the request-created message in the channel thread the form was opened from, when
the person started there, or else in the person's direct message with Clavia
(legal-request.post-request-created-message), and that thread or direct message is the request's thread
(legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm,
dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread).

Two of Nishtha Sharma's words met a decision of Apoorva Ankit's, and she answered both on cards on
2026-11-21. The form raises at once, with no reading shown and no confirm, because the fields are the
person's own words (dec.2026-11-21.the-slack-form-raises-at-once); every other doorway still says what
it read and waits. A form with no due date makes a request with no due date, and legal sets one later
(dec.2026-11-21.a-form-with-no-due-date-has-none); a channel ask or a mail raised with none has none too
(dec.2026-11-27.a-channel-ask-with-no-due-date-has-none, legal-request.raise-from-mail.r.a-mail-with-no-due-date).

## 2. Rules

#### legal-request.submit-slack-form.r.submitting-raises-the-request · Submitting the form raises the request, with no reading shown
**When** the person submits the Slack request form, **the system shall** raise the request at once, with no reading shown and no confirm asked, because the fields are the person's own words.

```rule
id: legal-request.submit-slack-form.r.submitting-raises-the-request
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.the-slack-form-raises-at-once
questions: [q.legal-request-channel-the-form-raises-without-a-reading]
examples: [legal-request.submit-slack-form.x.priya-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Submitting raises the request."
  - pm:answers.md "yes: submitting the form raises the request at once, with no reading shown and no confirm, because the fields are the person's own words"
```

#### legal-request.submit-slack-form.r.goes-through-the-one-create-run · The form's request is made by the one create run, as the channel
**When** the form's request is raised, **the system shall** make it through legal-intake-settings.legal-intake-create-request called as actor.channel, with source slack, so it takes a number, a type, routing and an opening thread like any request.

```rule
id: legal-request.submit-slack-form.r.goes-through-the-one-create-run
ears: event
uses: [legal-request.f.source, legal-request.f.where, legal-activity.f.ev, legal-activity.f.request-id]
cases: [outside-value]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-which-run-makes-the-request]
level: edge
examples: [legal-request.submit-slack-form.x.priya-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Submitting raises the request."
```

#### legal-request.submit-slack-form.r.a-question-gets-a-title-from-its-details · Ask legal a question gets a title made from its details
**When** an Ask legal a question form is submitted, **the system shall** generate the request's title from the details.

```rule
id: legal-request.submit-slack-form.r.a-question-gets-a-title-from-its-details
ears: event
uses: [legal-request.f.title, legal-request.f.detail]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.submit-slack-form.x.priya-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The title is generated from the details."
```

#### legal-request.submit-slack-form.r.a-questions-details-are-its-detail-and-summary · Ask legal a question keeps its full details as the request's details and its AI summary
**When** an Ask legal a question form is submitted, **the system shall** store the full details as the request's details and as its AI summary.

```rule
id: legal-request.submit-slack-form.r.a-questions-details-are-its-detail-and-summary
ears: event
uses: [legal-request.f.detail, legal-request.f.summary]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.submit-slack-form.x.priya-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The full details become the request's details and its AI summary."
```

#### legal-request.submit-slack-form.r.a-contract-form-is-stored-like-new-request · Get a contract drafted or reviewed is stored as New Request in the app stores it
**When** a Get a contract drafted or reviewed form is submitted, **the system shall** store its title, its template or paper, its counterparty's name, and the counterparty's address and details when given, in the same fields New Request in the app writes.

```rule
id: legal-request.submit-slack-form.r.a-contract-form-is-stored-like-new-request
ears: event
uses: [legal-request.f.title, legal-request.f.template-ids, legal-request.f.paper, legal-request.f.counterparty-name, legal-request.f.counterparty, legal-request.f.detail]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.submit-slack-form.x.priya-asks-for-an-nda]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The same fields as New Request in the app:"
```

#### legal-request.submit-slack-form.r.uploaded-files-become-documents · Files uploaded on the form become the request's documents
**When** the form is submitted with uploaded files, an attachment or their paper, **the system shall** add each file to the request as one of its documents.

```rule
id: legal-request.submit-slack-form.r.uploaded-files-become-documents
ears: event
uses: [legal-document.f.request-id, legal-document.f.title, legal-document.f.versions]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.submit-slack-form.x.priya-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Uploaded files become the request's documents."
```

Each file is its own call, as legal-intake-settings.legal-intake-create-request.r.each-document-is-its-own-call says.

#### legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft · A chosen template becomes the request's first draft
**When** the form is submitted with one of our templates chosen, **the system shall** make the request's first draft from that template's last published version (legal-template.r.drafts-come-from-the-published-version).

```rule
id: legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft
ears: event
uses: [legal-request.f.template-ids, legal-template-version.c.is-the-last-published]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.submit-slack-form.x.priya-asks-for-an-nda]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "A chosen template becomes the request's first draft."
  - pm:request-2026-11-26-templates.md "Intake always uses the published version."
```

#### legal-request.submit-slack-form.r.no-due-date-means-none · A form with no due date makes a request with no due date
**When** the form is submitted with no due date, **the system shall** make the request with no due date, stamping none in the create run and flooring none in routing, and legal sets one later.

```rule
id: legal-request.submit-slack-form.r.no-due-date-means-none
ears: event
uses: [legal-request.f.due]
cases: [time, empty-input]
states: []
status: decided
decision: dec.2026-11-21.a-form-with-no-due-date-has-none
questions: [q.legal-request-channel-a-form-with-no-due-date]
examples: [legal-request.submit-slack-form.x.priya-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If no due date is given, the request has none, and legal sets it later."
  - pm:answers.md "a form with no due date makes a request with no due date, and legal sets one later"
```

#### legal-request.submit-slack-form.r.no-due-date-on-the-list · A request with no due date shows No due date, sorts last, and is never overdue
**While** a request has no due date, **the system shall** show No due date in the Due column of legal's list, sort it after every dated request when the list is sorted by due date, and never count it as overdue until legal sets a date.

```rule
id: legal-request.submit-slack-form.r.no-due-date-on-the-list
ears: state
uses: [legal-request.f.due]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-a-request-with-no-due-date-on-the-list]
level: edge
examples: [legal-request.submit-slack-form.x.priya-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If no due date is given, the request has none, and legal sets it later."
  - pm:answers.md "the Due column shows No due date, it sorts after every dated request, and it is never overdue until legal sets a date"
```

#### legal-request.submit-slack-form.r.a-given-due-date-is-the-date-asked-for · A due date given on the form is the date the person asked for
**When** the form is submitted with a due date, **the system shall** keep it as the date the person asked for, as needed-by, and the due date is the later of it and the rule's floor, as for every request (legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored).

```rule
id: legal-request.submit-slack-form.r.a-given-due-date-is-the-date-asked-for
ears: event
uses: [legal-request.f.needed-by, legal-request.f.due]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-where-the-forms-due-date-goes]
examples: [legal-request.submit-slack-form.x.priya-asks-for-an-nda]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Due date: optional."
  - pm:answers.md "the date the person asked for, kept as needed-by, and the due date is the later of it and the rule's floor, as for every request"
```

#### legal-request.submit-slack-form.r.what-type-each-kind-gets · Ask legal a question is Advice; a contract form's type is read off its fields
**When** the form is submitted, **the system shall** give an Ask legal a question form the type Advice, and give a Get a contract drafted or reviewed form the type the create run reads off its fields, as it does for New Request.

```rule
id: legal-request.submit-slack-form.r.what-type-each-kind-gets
ears: event
uses: [legal-request.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-what-type-a-form-gets]
examples: [legal-request.submit-slack-form.x.priya-asks-a-question, legal-request.submit-slack-form.x.priya-asks-for-an-nda]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "It starts by asking what the person needs. There are two choices."
  - pm:answers.md "Ask legal a question is Advice; a contract form's type is read off its fields by the create run, as New Request's is"
```

The type is Advice, her answer; the Slack prototype's own type name for a question is not taken.

#### legal-request.submit-slack-form.r.a-question-with-no-details-is-refused · Ask legal a question with no details is not submitted
**If** an Ask legal a question form is submitted with Details empty or blank, **then the system shall** keep the form open, mark Details as required, and raise nothing.

```rule
id: legal-request.submit-slack-form.r.a-question-with-no-details-is-refused
ears: unwanted
uses: [legal-request.f.detail]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.submit-slack-form.x.no-details, legal-request.submit-slack-form.x.priya-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Details: required."
```

How it looks: Details says Tell legal what you need. under the box (proto:slack-v2/slack.html "Tell legal what you need.").

#### legal-request.submit-slack-form.r.a-file-the-request-cannot-hold · A file a document cannot be made from is named back to the person
**If** a file on the form is not one a request's document can be made from, **then the system shall** raise the request without it and say in the request-created message which file did not come in.

```rule
id: legal-request.submit-slack-form.r.a-file-the-request-cannot-hold
ears: unwanted
uses: [legal-document.f.title]
cases: [empty-input, part-done]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-a-form-file-the-request-cannot-hold]
level: edge
examples: [legal-request.submit-slack-form.x.a-pdf-of-their-paper]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Uploaded files become the request's documents."
  - pm:answers.md "the request is raised without it, and the request-created message names the file that did not come in"
```

#### legal-request.submit-slack-form.r.a-template-gone-by-submit · A template archived or deleted while the form was open is named back to the person
**If** the template the person chose is Archived or deleted by the time the form is submitted, **then the system shall** keep the form open, say the template is no longer available, and raise nothing. The New Request form in the app does the same (legal-request.r.a-picked-template-that-is-gone).

```rule
id: legal-request.submit-slack-form.r.a-template-gone-by-submit
ears: unwanted
uses: [legal-request.f.template-ids]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-a-form-template-that-is-gone]
level: edge
examples: [legal-request.submit-slack-form.x.the-template-is-gone, legal-request.submit-slack-form.x.the-template-is-archived, legal-request.submit-slack-form.x.priya-asks-for-an-nda]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "A chosen template becomes the request's first draft."
  - pm:answers.md "the form stays open, says the template is no longer there, and raises nothing"
  - pm:request-2026-11-26-templates.md "Archived and deleted templates are no longer offered; a form where one was picked says it is no longer available (Intake's rule)."
  - pm:request-2026-11-26-templates.md "changed to the Templates request's"
```

#### legal-request.submit-slack-form.r.one-submission-makes-one-request · One submission makes one request, however often it is pressed or delivered
**When** the same form submission reaches the app twice, by a double press or a second delivery, **the system shall** make one request and post one request-created message.

```rule
id: legal-request.submit-slack-form.r.one-submission-makes-one-request
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-form-submitted-twice]
level: edge
remembers: Slack's own id for the form view, kept with the request's thread map, until the request is deleted
examples: [legal-request.submit-slack-form.x.pressed-twice]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Submitting raises the request."
```

#### legal-request.submit-slack-form.r.a-failed-submit-says-so · A submit whose create run fails says so, and leaves nothing
**When** the create run fails or does not answer, **the system shall** leave no request, as legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind says, and **shall** tell the person in their direct message with Clavia that the request was not raised, with the form's words so they can submit again.

```rule
id: legal-request.submit-slack-form.r.a-failed-submit-says-so
ears: event
uses: [legal-request.f.thread]
cases: [call-fails, part-done]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-form-that-fails]
level: edge
examples: [legal-request.submit-slack-form.x.the-create-run-fails]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Submitting raises the request."
```

#### legal-request.submit-slack-form.r.the-submitter-is-who-submitted · The request's submitter is the person who submitted the form
**When** the form is submitted, **the system shall** set the request's submitter, and the person its opening line is written as, to the person who submitted it, matched to a user by address as on every doorway, and kept as a name and an address when no user has it.

```rule
id: legal-request.submit-slack-form.r.the-submitter-is-who-submitted
ears: event
uses: [legal-request.f.submitter, legal-activity.f.who]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-21.anybody-in-the-workspace-may-use-the-form
questions: [q.legal-request-channel-who-may-use-the-form]
examples: [legal-request.submit-slack-form.x.priya-asks-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Submitting raises the request."
  - pm:answers.md "anybody in the connected workspace, matched to a user by address as on every doorway, and kept as a name and an address when no user has it"
```

### Added on 2026-11-25: the request form inside Teams

#### legal-request.submit-slack-form.r.the-teams-form-submits-the-same-way · The Teams form is submitted as the Slack form is: it raises at once, with no confirm card
**When** a person submits Clavia's request form inside Teams, **the system shall** raise the request straight away by the rules of this page, with no confirm card: its uploaded files become its documents, a chosen template becomes its first draft, and with no due date it has none, which legal sets later; its source is Teams, and its request-created card goes where legal-request.post-request-created-message.r.where-the-teams-card-goes says: in the post or chat the form was opened from.

```rule
id: legal-request.submit-slack-form.r.the-teams-form-submits-the-same-way
ears: event
uses: [legal-request.f.source, legal-request.f.due, legal-request.f.thread, legal-request.f.template-ids]
cases: [outside, empty-input]
states: []
status: decided
decision: dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread
questions: []
feature: feat.intake-channels.scope.teams-form
examples: [legal-request.submit-slack-form.x.priya-submits-in-teams]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Submitting raises the request straight away. The form doesn't need the confirm card in section 5."
  - pm:request-2026-11-25-teams-intake.md "Uploaded files become the request's documents."
  - pm:request-2026-11-25-teams-intake.md "A chosen template becomes the request's first draft."
  - pm:request-2026-11-25-teams-intake.md "If no due date is given, the request has none, and legal sets it later."
  - pm:request-2026-11-25-teams-intake.md "from the form, in the person's 1:1 chat with Clavia."
  - pm:request-2026-11-25-form-from-a-channel.md "If a request is started in a channel and the person then fills in the form"
  - pm:request-2026-11-25-form-from-a-channel.md "only a request made straight from the form, with no channel message to start from, gets it in the person's direct message with Clavia."
```

Her Teams words say for Teams what dec.2026-11-21.the-slack-form-raises-at-once and
dec.2026-11-21.a-form-with-no-due-date-has-none say for Slack. The prototype fills in a due date
five days on when none is given; that is not taken.

## 3. Examples

```example
id: legal-request.submit-slack-form.x.priya-asks-a-question
rules: [legal-request.submit-slack-form.r.the-submitter-is-who-submitted, legal-request.submit-slack-form.r.submitting-raises-the-request, legal-request.submit-slack-form.r.goes-through-the-one-create-run, legal-request.submit-slack-form.r.a-question-gets-a-title-from-its-details, legal-request.submit-slack-form.r.a-questions-details-are-its-detail-and-summary, legal-request.submit-slack-form.r.uploaded-files-become-documents, legal-request.submit-slack-form.r.no-due-date-means-none, legal-request.submit-slack-form.r.no-due-date-on-the-list, legal-request.submit-slack-form.r.what-type-each-kind-gets, legal-request.submit-slack-form.r.a-question-with-no-details-is-refused]
case: outside
states: []
given:
  - Priya (priya@acme.example, a platform user) opened the Slack form and picked Ask legal a question
when: she writes "Can we share the Acme pricing sheet with their auditor under our current NDA?", attaches acme-nda.docx, leaves Due date empty and submits
then:
  - RQ-2160 is made with source Slack, Priya as the submitter, a title made from her words, her full words as the details and as the AI summary, and acme-nda.docx as its one document
  - RQ-2160 has no due date
  - Clavia posts the request-created message for RQ-2160 in Priya's direct message with Clavia
  - read back: the Intake list shows RQ-2160 with Source Slack and No due date in its Due column, after every dated request when sorted by due date and never overdue, and its Documents tab shows acme-nda.docx
proof: none
```

```example
id: legal-request.submit-slack-form.x.priya-asks-for-an-nda
rules: [legal-request.submit-slack-form.r.a-contract-form-is-stored-like-new-request, legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft, legal-request.submit-slack-form.r.a-given-due-date-is-the-date-asked-for, legal-request.submit-slack-form.r.what-type-each-kind-gets, legal-request.submit-slack-form.r.a-template-gone-by-submit]
case: outside
states: []
given:
  - Priya opened the Slack form and picked Get a contract drafted or reviewed; the workspace has the template Mutual NDA
when: she fills Title "NDA with Acme", chooses Mutual NDA, writes Acme Ltd as the counterparty name, sets a due date of 28 November, and submits
then:
  - RQ-2161 is made with the title NDA with Acme, counterparty Acme Ltd, our paper, and a first draft from Mutual NDA
  - 28 November is kept as the date Priya asked for
  - read back: RQ-2161's page shows the counterparty Acme Ltd and the first draft from Mutual NDA on its Documents tab
proof: none
```

```example
id: legal-request.submit-slack-form.x.no-details
rules: [legal-request.submit-slack-form.r.a-question-with-no-details-is-refused]
case: empty-input
states: []
given:
  - Priya picked Ask legal a question
when: she presses Submit with Details holding only spaces
then:
  - the form stays open and Details is marked as required
  - read back: the Intake list shows no new request
proof: none
```

```example
id: legal-request.submit-slack-form.x.a-pdf-of-their-paper
rules: [legal-request.submit-slack-form.r.a-file-the-request-cannot-hold]
case: empty-input
states: []
given:
  - Priya picked Get a contract drafted or reviewed and uploaded their paper as a PDF of the Globex MSA
when: she submits, and a document cannot be made from the PDF
then:
  - RQ-2162 is made without the file, and the request-created message says the Globex MSA PDF did not come in
  - read back: RQ-2162's Documents tab is empty
proof: none
```

```example
id: legal-request.submit-slack-form.x.the-template-is-gone
rules: [legal-request.submit-slack-form.r.a-template-gone-by-submit]
case: deleted-link
states: []
given:
  - Priya chose MSA on the open form, and Sam then deleted the MSA template
when: Priya submits
then:
  - the form stays open and says MSA is no longer available
  - read back: the Intake list shows no new request
proof: none
```

```example
id: legal-request.submit-slack-form.x.the-template-is-archived
rules: [legal-request.submit-slack-form.r.a-template-gone-by-submit]
case: deleted-link
states: [legal-template.s.archived]
given:
  - Priya chose Mutual NDA on the open Teams form, and Roger then archived Mutual NDA
when: Priya submits
then:
  - the form stays open and says Mutual NDA is no longer available
  - read back: the Intake list shows no new request, and Mutual NDA is no longer in the form's template list when Priya opens it again
proof: none
```

```example
id: legal-request.submit-slack-form.x.pressed-twice
rules: [legal-request.submit-slack-form.r.one-submission-makes-one-request]
case: same-time
states: []
given:
  - Priya filled in Ask legal a question
when: Slack delivers her submission twice
then:
  - one request, RQ-2163, is made, and one request-created message is posted
  - read back: the Intake list shows RQ-2163 once
proof: none
```

```example
id: legal-request.submit-slack-form.x.the-create-run-fails
rules: [legal-request.submit-slack-form.r.a-failed-submit-says-so]
case: call-fails
states: []
given:
  - Priya filled in Ask legal a question, and the create run times out
when: the submission ends with no answer from the run
then:
  - Clavia tells Priya in her direct message that the request was not raised, with her words, and she may submit again
  - read back: the Intake list shows no half-made request
proof: none
```

```example
id: legal-request.submit-slack-form.x.priya-submits-in-teams
rules: [legal-request.submit-slack-form.r.the-teams-form-submits-the-same-way]
case: outside
states: []
given:
  - Priya opened the form from Clavia's option in her 1:1 chat with Clavia and picked Get a contract drafted or reviewed
when: she submits the title "Northwind order form", Their paper with Northwind-order-form.docx, the counterparty Northwind, and no due date
then:
  - RQ-2303 is raised at once, with no confirm card, Source Teams, Northwind-order-form.docx as its document and no due date
  - read back: the Intake list shows RQ-2303 with No due date, and Priya's 1:1 chat with Clavia holds its request-created card
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-request.submit-slack-form~legal-request.l.submitter | legal-request.l.submitter | keep | a matched sender's platform user is pointed at and never written; a sender no user has is kept as a name and an address, and nothing is pointed at (dec.2026-11-21.anybody-in-the-workspace-may-use-the-form) | legal-request.open-slack-form.r.who-may-use-the-form | decided | see legal-request.open-slack-form.r.who-may-use-the-form |
| legal-request.submit-slack-form~legal-request.l.templates | legal-request.l.templates | keep | the chosen template is pointed at and never written; its last published version becomes the first draft | legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft | decided | see legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft |
| legal-request.submit-slack-form~legal-document.l.request | legal-document.l.request | keep | each new document points at the new request; no other document is touched | legal-request.submit-slack-form.r.uploaded-files-become-documents | decided | see legal-request.submit-slack-form.r.uploaded-files-become-documents |

## 5. People part way through
None: a request is made here, so nobody is yet part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.submit-slack-form.k.same-time | same-time | legal-request.submit-slack-form.r.one-submission-makes-one-request |
| legal-request.submit-slack-form.k.copy | copy | n/a: a request is never copied |
| legal-request.submit-slack-form.k.outside | outside | legal-request.submit-slack-form.r.submitting-raises-the-request |
| legal-request.submit-slack-form.k.who-may | who-may | legal-request.open-slack-form.r.who-may-use-the-form |
| legal-request.submit-slack-form.k.server-check | server-check | q.legal-request-channel-how-the-run-knows-the-channel-called |
| legal-request.submit-slack-form.k.time | time | legal-request.submit-slack-form.r.no-due-date-means-none |
| legal-request.submit-slack-form.k.empty-input | empty-input | legal-request.submit-slack-form.r.a-question-with-no-details-is-refused |
| legal-request.submit-slack-form.k.deleted-link | deleted-link | legal-request.submit-slack-form.r.a-template-gone-by-submit |
| legal-request.submit-slack-form.k.read-cap | read-cap | n/a: it reads the one settings row and the one chosen template, by key |
| legal-request.submit-slack-form.k.outside-value | outside-value | legal-request.submit-slack-form.r.goes-through-the-one-create-run |
| legal-request.submit-slack-form.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.submit-slack-form.k.part-done | part-done | legal-request.submit-slack-form.r.a-file-the-request-cannot-hold |
| legal-request.submit-slack-form.k.call-fails | call-fails | legal-request.submit-slack-form.r.a-failed-submit-says-so |
| legal-request.submit-slack-form.k.lands-where | lands-where | n/a: a request is filed in no folder; it lands in the Intake list and routing picks its owner |

## 7. Screen text that must match
None: the form is drawn by Slack, and the request it makes shows its source as Slack, as kinds-legal-request-source.md says.

## 8. Open questions

```question
id: q.legal-request-channel-the-form-raises-without-a-reading
blocks: [legal-request.submit-slack-form.r.submitting-raises-the-request]
ask: The Slack form is a sixth way in beside the five doorways settled on 2026-11-20, and on every one of those Clavia says what it read and waits for the person to let it stand (Apoorva Ankit's ruling). Nishtha Sharma's request says submitting the form raises the request. A submitted form is the person's own words, field by field, so a reading has nothing to show. Does the form raise at once?
options: [yes: submitting the form raises the request at once, with no reading shown and no confirm, because the fields are the person's own words (Nishtha Sharma's words of 2026-11-21) | no: the form too says what it will raise and waits for the person to confirm, as every doorway does (Apoorva Ankit's ruling of 2026-11-19) | the form is not a way in at all, and asks stay on the five doorways]
recommended: yes: submitting the form raises the request at once, with no reading shown and no confirm, because the fields are the person's own words (Nishtha Sharma's words of 2026-11-21)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "yes: submitting the form raises the request at once, with no reading shown and no confirm, because the fields are the person's own words". Carried by dec.2026-11-21.the-slack-form-raises-at-once
```

```question
id: q.legal-request-channel-a-form-with-no-due-date
blocks: [legal-request.submit-slack-form.r.no-due-date-means-none]
ask: Every request today gets a due date when it is made - the create run stamps it as so many working days after the ask arrived, and routing makes it the later of that and the date asked for (legal-request.f.due, feat.intake-triage.scope.due-date). Nishtha Sharma's request says a form with no due date makes a request with none, and legal sets it later. That would be the one kind of request with no due date, on the list, in sorting and in overdue. Which holds?
options: [a form with no due date makes a request with no due date, and legal sets one later (Nishtha Sharma's words of 2026-11-21) | the create run stamps the working-days due date as it does for every request, and legal may change it (today's rule) | the request shows no due date to the person, and the create run's date is still kept for legal's list]
recommended: a form with no due date makes a request with no due date, and legal sets one later (Nishtha Sharma's words of 2026-11-21)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "a form with no due date makes a request with no due date, and legal sets one later". Carried by dec.2026-11-21.a-form-with-no-due-date-has-none
```

```question
id: q.legal-request-channel-where-the-forms-due-date-goes
blocks: [legal-request.submit-slack-form.r.a-given-due-date-is-the-date-asked-for]
ask: A person sets a due date on the Slack form. Is that the date they asked for, which routing then floors as it does today, or the request's due date as given?
options: [the date the person asked for, kept as needed-by, and the due date is the later of it and the rule's floor, as for every request; the request's due date exactly as given, with no floor]
recommended: the date the person asked for, kept as needed-by, and the due date is the later of it and the rule's floor, as for every request
default_if_no_answer: the date the person asked for, kept as needed-by, and the due date is the later of it and the rule's floor, as for every request
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the date the person asked for, kept as needed-by, and the due date is the later of it and the rule's floor, as for every request"
```

```question
id: q.legal-request-channel-what-type-a-form-gets
blocks: [legal-request.submit-slack-form.r.what-type-each-kind-gets]
ask: Which request type does each of the form's two kinds get?
options: [Ask legal a question is Advice; a contract form's type is read off its fields by the create run, as New Request's is; Ask legal a question is read by the create run too; the person picks the type on the form]
recommended: Ask legal a question is Advice; a contract form's type is read off its fields by the create run, as New Request's is
default_if_no_answer: Ask legal a question is Advice; a contract form's type is read off its fields by the create run, as New Request's is
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "Ask legal a question is Advice; a contract form's type is read off its fields by the create run, as New Request's is"
```

```question
id: q.legal-request-channel-a-form-file-the-request-cannot-hold
blocks: [legal-request.submit-slack-form.r.a-file-the-request-cannot-hold]
ask: A request's documents are Word files today (legal-document.add takes only a .docx). The Slack form takes an attachment, or their paper, of any kind. What happens to a PDF or an image?
options: [the request is raised without it, and the request-created message names the file that did not come in; the form takes only Word files and says so before submit; any file is kept as a document, Word or not]
recommended: the request is raised without it, and the request-created message names the file that did not come in
default_if_no_answer: the request is raised without it, and the request-created message names the file that did not come in
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the request is raised without it, and the request-created message names the file that did not come in"
```

```question
id: q.legal-request-channel-a-form-template-that-is-gone
blocks: [legal-request.submit-slack-form.r.a-template-gone-by-submit]
ask: The person chose a template on the open form, and it was deleted before they submitted. What happens?
options: [the form stays open, says the template is no longer there, and raises nothing; the request is raised with no first draft, and legal picks a template; the request is raised from the deleted template's last copy]
recommended: the form stays open, says the template is no longer there, and raises nothing
default_if_no_answer: the form stays open, says the template is no longer there, and raises nothing
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the form stays open, says the template is no longer there, and raises nothing"
```

```question
id: q.legal-request-channel-a-form-submitted-twice
blocks: [legal-request.submit-slack-form.r.one-submission-makes-one-request]
ask: Slack can deliver one form submission twice, and a person can press twice. How is the second known?
options: [by Slack's own id for the form view, kept with the request's thread map and checked before the create run is called; by the words, the sender and the minute; it is not known, and a second request may be made]
recommended: by Slack's own id for the form view, kept with the request's thread map and checked before the create run is called
default_if_no_answer: wait
door: one-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-a-form-that-fails
blocks: [legal-request.submit-slack-form.r.a-failed-submit-says-so]
ask: The create run fails or times out on a form submission. What does the person see?
options: [a direct message from Clavia that the request was not raised, with their words, so they can submit again; the form stays open with an error, if Slack still holds it; nothing, and the run tries again by itself]
recommended: a direct message from Clavia that the request was not raised, with their words, so they can submit again
default_if_no_answer: a direct message from Clavia that the request was not raised, with their words, so they can submit again
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-a-request-with-no-due-date-on-the-list
blocks: [legal-request.submit-slack-form.r.no-due-date-means-none, legal-request.submit-slack-form.r.no-due-date-on-the-list]
ask: You answered that a Slack form with no due date makes a request with no due date, and legal sets one later. It is the one kind of request with none. How does legal's list show it, where does it sort when sorted by due date, and can it be overdue?
options: [the Due column shows No due date, it sorts after every dated request, and it is never overdue until legal sets a date; it sorts first, so legal sees it needs a date; a mark on the row says Set a due date, and it sorts after every dated request]
recommended: the Due column shows No due date, it sorts after every dated request, and it is never overdue until legal sets a date
default_if_no_answer: the Due column shows No due date, it sorts after every dated request, and it is never overdue until legal sets a date
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the Due column shows No due date, it sorts after every dated request, and it is never overdue until legal sets a date"
```
