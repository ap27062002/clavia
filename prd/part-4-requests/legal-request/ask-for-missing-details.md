---
id: legal-request.ask-for-missing-details
kind: action
thing: legal-request
verb: domain
title: Ask in the thread for what a contract request is missing, before the confirm
feature: feat.intake-channels.scope.ask-for-what-is-missing
who_may: [actor.channel]
started_from: []
started_by: [legal-request.read-channel-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: [legal-request.ask-for-missing-details.r.a-file-is-their-paper -> legal-request.ask-for-missing-details.r.a-file-is-asked-about, legal-request.ask-for-missing-details.r.mail-keeps-its-own-way -> legal-request.ask-for-missing-details.r.mail-asks-too]
---

# Ask in the thread for what a contract request is missing, before the confirm

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-ask-for-missing-details.md](../../answers/legal-request-ask-for-missing-details.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A typed ask in Slack or Teams, by a mention, in legal's own
channel or in a direct message or 1:1 chat, is read as an agreement or a negotiation
(legal-request.read-channel-ask). A mail ask is asked too, in its mail thread, since Nishtha Sharma
chose on 2026-11-27 that mail asks as Slack and Teams do
(dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm). When it leaves out what a contract request needs, Clavia asks for
it in the thread before it shows the confirm: the counterparty's name, our template or their paper,
and whether there is a due date. Once it has them, it shows the confirm with what it was told filled
in (legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details), and the request is
raised only on the person's yes, as before: a typed yes, in Slack since 2026-11-28
(dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no) and in Teams since 2026-11-30
(dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no). Nothing is raised or
written in the app here. In Slack and Teams the ask is one plain message, with the form as a link in
its sentence (dec.2026-11-28.four-slack-messages-are-plain).

Nishtha Sharma chose this on a card on 2026-11-25, after asking what Clavia does with "I want to
create an NDA". So naming a kind of agreement is a subject: "I want to create an NDA" is read as an
agreement and asked for what is missing, and the two options stay for asks that name nothing
(legal-request.offer-two-ways-to-ask.r.what-counts-as-asking-to-create).

Asking whose paper it is settles no term of the deal, so an agreement is still never answered first
(feat.intake-channels.scope.a-negotiation-is-never-answered-first).

She answered the page's eight questions on cards on 2026-11-27, and each rule below holds her
answer. Three were one-way doors and have decision pages:
dec.2026-11-27.a-file-before-the-raise-is-asked-about,
dec.2026-11-27.a-channel-ask-with-no-due-date-has-none and
dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm.

She answered the two questions those answers raised on cards on 2026-11-27, both two-way: when no
template or more than one matches, Clavia names them and asks which one; and a mail ask on our
template gets its first draft from the template picked, which widens the mail rule of 2026-11-24
(dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked).

The Templates book then took away the map of request types to template keys those two answers
leaned on. Nishtha Sharma chose on a card on 2026-11-27 that a thread picks its template the
Templates book's way: the Published template that fits by type, side, jurisdiction and language,
named on the confirm, with several that fit named and asked about, and every Published template
named and asked about when none fits
(dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way).

## 2. Rules

#### legal-request.ask-for-missing-details.r.asks-for-what-is-missing · An agreement ask that leaves out what a contract request needs is asked for it before the confirm
**When** a typed ask in Slack or Teams, by a mention, in legal's own channel or in a direct message or 1:1 chat, is read as an agreement or a negotiation and leaves out any of what a contract request needs (legal-request.ask-for-missing-details.r.what-a-contract-request-needs), **the system shall** ask for what is missing in the thread before it shows the confirm, and **shall** raise nothing yet.

```rule
id: legal-request.ask-for-missing-details.r.asks-for-what-is-missing
ears: event
uses: [legal-request.f.type, legal-request.f.thread]
cases: [outside, empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda, legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once]
proofs: []
sources:
  - pm:request-2026-11-25-ask-for-missing-details.md "Before the confirm, Clavia asks in the thread for what a contract request needs (counterparty, our template or their paper, due date if any), then shows the confirm with everything filled in"
  - pm:request-2026-11-25-ask-for-missing-details.md "(a mention, legal's own channel, a direct message or 1:1 chat; Slack and Teams)"
  - pm:request-2026-11-25-ask-for-missing-details.md "reads as an agreement or a negotiation but leaves out what a contract request needs, Clavia asks"
  - proto:slack-v2/slack.html "Before this goes to legal:"
  - proto:teams-v1/teams.html "Before this goes to legal:"
```

How it looks, in both Slack and Teams, since 2026-11-28: one plain message in the thread, a reply to
the post in a Teams channel, or in the chat itself in a direct message or 1:1 chat, with no box, no
title, no bold lead line and no button, in the words a colleague would use
(dec.2026-11-28.four-slack-messages-are-plain). It says what Clavia read and asks, in its sentences,
for the missing items, who is it with, is it our paper or theirs, and the due date
(proto:slack-v2/slack.html "who is it with"; proto:slack-v2/slack.html "is it our paper or theirs"),
with the form as a link in the sentence (legal-request.ask-for-missing-details.r.the-form-instead).
An example only: Happy to raise an NDA for you. Who is it with, is it on our paper or theirs, and is
there a due date? You can also fill in the form, with only the word "form" as the link.
Where the counterparty is known, the prototype names it in the paper question
(proto:teams-v1/teams.html "is it our paper or"). The prototype asks "when do you need it"; her
words ask whether there is a due date at all, so the question leaves room for none
(legal-request.ask-for-missing-details.r.no-due-date-given). The prototype's other items for some
types, the deal's value and the personal data involved, are not taken: her list is the form's.

#### legal-request.ask-for-missing-details.r.what-a-contract-request-needs · What a contract request needs is what the form requires for a contract, and whether there is a due date
**When** Clavia checks an agreement ask for what is missing, **the system shall** look for what the form requires for Get a contract drafted or reviewed, the counterparty's name, and our template or their paper (legal-request.open-slack-form.r.what-the-contract-kind-requires), and for whether there is a due date; **shall** not ask for the title, which it writes from the ask as the confirm shows it; and **shall** not ask for the form's optional counterparty address or details.

```rule
id: legal-request.ask-for-missing-details.r.what-a-contract-request-needs
ears: event
uses: [legal-request.f.counterparty-name, legal-request.f.paper, legal-request.f.template-ids, legal-request.f.due, legal-request.f.title]
cases: [empty-input, outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda, legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once]
proofs: []
sources:
  - pm:request-2026-11-25-ask-for-missing-details.md "What a contract request needs is what the form requires for"
  - pm:request-2026-11-25-ask-for-missing-details.md "the counterparty's name, and our template or their paper; and it asks whether there is a due date."
```

The form requires a title too. Her list leaves it out, and the confirm already shows a title Clavia
wrote from what it read (legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details),
so the title is never asked.

#### legal-request.ask-for-missing-details.r.the-confirm-follows-with-what-it-was-told · Once it has what is needed, Clavia shows the confirm with what it was told
**When** the thread holds every item of legal-request.ask-for-missing-details.r.what-a-contract-request-needs, in the first ask or in the replies to Clavia's ask, **the system shall** show the confirm with what it was told filled in, as legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details describes, and **shall** raise the request only when the person who asked says yes, typed in Slack or Teams; an ask that holds every item from the start goes straight to the confirm with no ask.

```rule
id: legal-request.ask-for-missing-details.r.the-confirm-follows-with-what-it-was-told
ears: event
uses: [legal-request.f.counterparty-name, legal-request.f.paper, legal-request.f.template-ids, legal-request.f.due]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda, legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once]
proofs: []
sources:
  - pm:request-2026-11-25-ask-for-missing-details.md "Once it has them, it shows the confirm (title, type, details) with what it was told filled in,"
  - pm:request-2026-11-25-ask-for-missing-details.md "and the request is raised only on Raise request, as before."
```

#### legal-request.ask-for-missing-details.r.a-general-ask-is-not-asked · A general ask is never asked for a contract request's details
**If** an ask is read as a general ask, **then the system shall not** ask for a counterparty, a template or paper or a due date, and **shall** go on as a general ask does: answered first, and raised only after a confirm when Clavia cannot answer it (legal-request.raise-from-channel.r.an-unanswerable-question-waits-on-a-confirm).

```rule
id: legal-request.ask-for-missing-details.r.a-general-ask-is-not-asked
ears: unwanted
uses: [legal-request.f.type]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
level: edge
examples: [legal-request.ask-for-missing-details.x.a-question-is-not-asked-for-a-counterparty, legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda]
proofs: []
sources:
  - pm:request-2026-11-25-ask-for-missing-details.md "reads as an agreement or a negotiation but leaves out what a contract request needs, Clavia asks"
  - pm:request-2026-11-21-slack-form-and-updates.md "A question Clavia can't answer is also only raised after the person confirms."
```

#### legal-request.ask-for-missing-details.r.asked-in-one-message · Everything missing is asked in one message, and what is still missing after a reply in one more
**When** Clavia asks for what is missing, **the system shall** ask for every missing item in one message, and after each reply that leaves some still missing, ask for only those in one more message that thanks the person first.

```rule
id: legal-request.ask-for-missing-details.r.asked-in-one-message
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-missing-details-one-message-or-one-at-a-time]
level: edge
examples: [legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda]
proofs: []
sources:
  - pm:answers.md "every missing item in one message, and what is still missing after a reply in one more that thanks the person first, as the prototype does"
  - proto:slack-v2/slack.html "Before this goes to legal:"
  - proto:slack-v2/slack.html "Thanks. One more:"
  - proto:teams-v1/teams.html "Thanks, nearly there"
```

How it looks since 2026-11-28: the second message is plain too, with no box, no title and no button
(pm:request-2026-11-28-slack-message-formats.md "Thanks, nearly there"); it thanks the person in
its first words and asks only what is still open, with the form as a link. The prototype's bold lead
line, Thanks, nearly there, then One more detail before it goes to legal:
(proto:slack-v2/slack.html "One more detail"), is not taken.

#### legal-request.ask-for-missing-details.r.which-template · Our template: Clavia picks the Published template that fits the ask, and names it on the confirm
**When** the person says it is to be on our template and names none, **the system shall** work out from the ask and the replies its contract type, which side we are, its jurisdiction and its language, as Submit with AI does (legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits); **shall** pick, among the Published templates only, the one that fits on all four, with no map of request types to template keys; **shall** name it on the confirm; and **shall** take it as the template the first draft comes from, from its last published version, as the form does; it asks no question for it.

```rule
id: legal-request.ask-for-missing-details.r.which-template
ears: event
uses: [legal-request.f.template-ids, legal-request.f.paper, legal-request.f.type]
cases: [scope]
states: []
status: decided
decision: dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way
questions: [q.legal-request-channel-missing-details-which-template, q.legal-request-channel-missing-details-template-pick-after-the-templates-book]
level: edge
examples: [legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda]
proofs: []
sources:
  - pm:answers.md "the Templates book's way in the thread too: Clavia picks the Published template that fits by type, side, jurisdiction and language and names it on the confirm"
  - pm:request-2026-11-21-slack-form-and-updates.md "start from our template (choose one) or their paper (upload it);"
```

A person who names a template in the thread gets that one, as before. Her first answer of
2026-11-27 picked by the ask's type alone; she then chose the Templates book's way for a thread
too, so a template carries no request type and no map decides
(dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way,
dec.2026-11-26.clavia-offers-the-template-that-fits).

#### legal-request.ask-for-missing-details.r.no-template-or-several-match · Our template, and several Published templates fit the ask or none does
**When** the person says it is to be on our template, names none, and more than one Published template fits the ask's type, side, jurisdiction and language, or none does, **the system shall** name the ones that fit, or every Published template when none fits, in the thread and ask which one, and **shall** take the one named as the template the first draft comes from, from its last published version.

```rule
id: legal-request.ask-for-missing-details.r.no-template-or-several-match
ears: event
uses: [legal-request.f.template-ids, legal-request.f.paper, legal-request.f.type]
cases: [scope, empty-input]
states: []
status: decided
decision: dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way
questions: [q.legal-request-channel-missing-details-no-template-or-several-match, q.legal-request-channel-missing-details-template-pick-after-the-templates-book]
level: edge
examples: [legal-request.ask-for-missing-details.x.lena-wants-an-sow-on-our-template]
proofs: []
sources:
  - pm:answers.md "when several fit it names them and asks which, and when none fits it names every Published template and asks"
  - pm:answers.md "the one named becomes the first draft"
```

This differs from Submit with AI in the app by her choice: there several that fit are asked about
on a card and none that fits leaves the draft with none
(legal-request.legal-intake-update-draft.r.no-template-fits-says-so); in a thread both are asked
about in the thread.

The names come in the ask for what is missing, so a person who has other items to give answers
them all in one reply (legal-request.ask-for-missing-details.r.asked-in-one-message).

#### legal-request.ask-for-missing-details.r.a-file-is-asked-about · A file in the ask or a reply is not taken as their paper; Clavia asks whether to add it to the request
**When** an agreement ask in Slack or Teams, or a reply in its thread before the request is raised, holds a file, **the system shall** not take the file as their paper, since it may be a reference document; **shall** ask the person who asked whether they want to add the document to the request, before the confirm, in the ask for what is missing or on its own when nothing else is missing, as Clavia asks for a file in a joined thread (dec.2026-11-21.clavia-asks-before-adding-a-thread-file); **shall** send it with the request as one of its documents only on a yes (dec.2026-11-27.a-file-before-the-raise-is-asked-about); and **shall** still ask our template or their paper as a missing item unless the words say it.

```rule
id: legal-request.ask-for-missing-details.r.a-file-is-asked-about
ears: event
uses: [legal-request.f.paper, legal-document.f.request-id]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-27.a-file-before-the-raise-is-asked-about
questions: [q.legal-request-channel-missing-details-a-file-is-their-paper]
level: edge
examples: [legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once]
proofs: []
sources:
  - pm:answers.md "Just ask if they want to add document to the request. it might not necessarily their paper"
  - pm:request-2026-11-25-ask-for-missing-details.md "the counterparty's name, and our template or their paper; and it asks whether there is a due date."
```

A mail's own files keep their rule: they go on the mail's request as legal-request.raise-from-mail
says (legal-request.raise-from-mail.r.only-the-mails-files-become-documents).

#### legal-request.ask-for-missing-details.r.no-due-date-given · A person who says there is no due date gets a request with none
**When** the person answers that there is no due date, **the system shall** count the due date as answered and raise the request with no due date, which legal sets later, as a form with no due date does (dec.2026-11-21.a-form-with-no-due-date-has-none).

```rule
id: legal-request.ask-for-missing-details.r.no-due-date-given
ears: event
uses: [legal-request.f.due]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-27.a-channel-ask-with-no-due-date-has-none
questions: [q.legal-request-channel-missing-details-no-due-date]
examples: [legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once]
proofs: []
sources:
  - pm:answers.md "no due date, and legal sets one later, as for a form with none"
  - pm:request-2026-11-25-ask-for-missing-details.md "the counterparty's name, and our template or their paper; and it asks whether there is a due date."
```

#### legal-request.ask-for-missing-details.r.an-ask-nobody-answers · An ask for details nobody answers raises nothing
**While** Clavia's ask for details waits, **the system shall** raise nothing, **shall** take a reply in the thread within seven days as the details, and **shall** read a reply after that as a fresh ask, as for options nobody picks (legal-request.offer-two-ways-to-ask.r.options-nobody-picks).

```rule
id: legal-request.ask-for-missing-details.r.an-ask-nobody-answers
ears: state
uses: [legal-request.f.thread]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-missing-details-nobody-answers]
level: edge
remembers: Clavia's ask in the channel thread and its time, as legal-request.read-channel-ask.r.where-the-waiting-is-remembered keeps it, until seven days have passed or the channel deletes the thread
examples: [legal-request.ask-for-missing-details.x.priya-answers-after-ten-days]
proofs: []
sources:
  - pm:answers.md "nothing is raised; a reply within seven days is the details, and one after is a fresh ask, as for the two options"
  - pm:request-2026-11-25-ask-for-missing-details.md "Before the confirm, Clavia asks in the thread for what a contract request needs (counterparty, our template or their paper, due date if any), then shows the confirm with everything filled in"
  - pm:answers.md "seven, so a working week covers somebody who asked on a Friday and read it on the Monday"
```

#### legal-request.ask-for-missing-details.r.who-may-give-the-missing-details · A detail given by somebody else in the thread is taken, and the asker still confirms
**When** somebody in the thread other than the person who asked gives a missing detail, **the system shall** take it as given, and **shall** keep the person who asked as the only one who may let the request stand (legal-request.raise-from-channel.r.who-may-let-it-stand).

```rule
id: legal-request.ask-for-missing-details.r.who-may-give-the-missing-details
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-missing-details-who-may-answer]
level: edge
examples: [legal-request.ask-for-missing-details.x.ken-answers-for-priya]
proofs: []
sources:
  - pm:answers.md "yes, and the person who asked still is the only one who may raise it, as the prototype does"
  - pm:answers.md "a yes from somebody other than the person who asked does not raise the request. Only the asker may let a reading stand"
```

#### legal-request.ask-for-missing-details.r.the-form-instead · The ask offers the form as a link in its sentence
**When** Clavia asks for what is missing in Slack or Teams, **the system shall** offer the request form as a link in the ask's sentence, with no button, which opens the request form in that thread, as the form option of the two options does (legal-request.offer-two-ways-to-ask.r.the-form-option-opens-the-form).

```rule
id: legal-request.ask-for-missing-details.r.the-form-instead
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-28.four-slack-messages-are-plain
questions: [q.legal-request-channel-missing-details-the-form-instead]
level: edge
examples: [legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda]
proofs: [proof.the-missing-details-ask-is-plain-with-a-form-link]
sources:
  - pm:answers.md "yes: it opens the request form in that thread, as the form option of the two options does"
  - pm:request-2026-11-28-slack-message-formats.md "just give the hyperlink in the text for the from."
```

Until 2026-11-28 the form was a button under the ask, Fill in the form instead, from the prototype.
Teams follows Slack here, as this rule holds both; the link opens the Teams form there
(legal-request.open-teams-form).

#### legal-request.ask-for-missing-details.r.mail-asks-too · A mail ask is asked for what is missing before its confirm, and the request-created email no longer asks
**When** a mail ask is read as an agreement or a negotiation and leaves out what a contract request needs, **the system shall** ask for it before the confirm, as in Slack and Teams: as a reply-all (legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail), with every missing item in one message, and with no form button, since mail has no request form; **shall** send the reading with "Reply yes to raise it as a request." only once it has them; and **shall** not ask for anything in the "request created" email (dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm).

```rule
id: legal-request.ask-for-missing-details.r.mail-asks-too
ears: event
uses: [legal-request.f.source, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm
questions: [q.legal-request-channel-missing-details-in-mail]
level: edge
remembers: Clavia's own ask in the mail thread and the time it was sent, read back from legal's mailbox, until the sender confirms or seven days have passed
examples: [legal-request.ask-for-missing-details.x.omar-mails-for-an-nda]
proofs: []
sources:
  - pm:answers.md "yes: mail asks for what is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks"
```

The other rules of this page hold for a mail ask as they are written: what is asked, one message
and one more, the template picked, no due date, seven days, a detail from somebody else on the mail,
and the confirm, which in mail is the sender's "yes" (legal-request.reply-to-mail-ask.r.the-sender-confirms-by-reply).
The file rule does not, as a mail's files go on its request as raise-from-mail says.

#### legal-request.ask-for-missing-details.r.our-template-by-mail · A mail ask on our template gets a first draft from the template picked
**When** a mail ask is answered "our template", **the system shall** make the first draft from the template picked (legal-request.ask-for-missing-details.r.which-template, or the one named under legal-request.ask-for-missing-details.r.no-template-or-several-match), as for a Slack or Teams ask, so the mail's request holds that first draft beside the mail's own files (legal-request.raise-from-mail.r.only-the-mails-files-become-documents).

```rule
id: legal-request.ask-for-missing-details.r.our-template-by-mail
ears: event
uses: [legal-request.f.template-ids, legal-request.f.paper, legal-request.f.source]
cases: [scope]
states: []
status: decided
decision: dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked
questions: [q.legal-request-channel-missing-details-our-template-by-mail]
level: edge
examples: [legal-request.ask-for-missing-details.x.ken-mails-for-a-supply-agreement-on-our-template]
proofs: []
sources:
  - pm:answers.md "yes: the first draft is made from the template picked, as for a Slack or Teams ask"
  - pm:answers.md "yes: mail asks for what is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks"
```

This widens Aashima Chopra's mail rule of 2026-11-24, which made a first draft for a mail's request
only for a self-serve NDA (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked).

## 3. Examples

```example
id: legal-request.ask-for-missing-details.x.priya-wants-to-create-an-nda
rules: [legal-request.ask-for-missing-details.r.asks-for-what-is-missing, legal-request.ask-for-missing-details.r.what-a-contract-request-needs, legal-request.ask-for-missing-details.r.the-confirm-follows-with-what-it-was-told, legal-request.ask-for-missing-details.r.asked-in-one-message, legal-request.ask-for-missing-details.r.which-template, legal-request.ask-for-missing-details.r.the-form-instead, legal-request.ask-for-missing-details.r.a-general-ask-is-not-asked]
case: empty-input
states: []
given:
  - Slack is connected, the app is in #deal-acme, and Mutual NDA is the one Published template that fits an NDA on our side, under English law, in English
when: Priya writes "@Clavia I want to create an NDA", then replies "Acme, ours", then "by Friday", then replies yes
then:
  - Clavia offers no two options; it asks in one plain message who it is with, whether it is our paper or theirs, and whether there is a due date, with the form as a link in the sentence and no button
  - after "Acme, ours" it thanks her first and asks in one more plain message only whether there is a due date
  - after "by Friday" it says in one plain message that it will raise an NDA with Acme, type NDA, on our template Mutual NDA, due Friday, and asks her to reply yes or no; it asks no question for the template
  - nothing is raised until she replies yes; then RQ-2170 is raised with those values
  - read back: the Intake list shows no Acme request before her yes, and after it RQ-2170's page shows the counterparty Acme, a first draft from Mutual NDA and Friday's due date
proof: none
```

```example
id: legal-request.ask-for-missing-details.x.omar-gives-it-all-at-once
rules: [legal-request.ask-for-missing-details.r.asks-for-what-is-missing, legal-request.ask-for-missing-details.r.what-a-contract-request-needs, legal-request.ask-for-missing-details.r.the-confirm-follows-with-what-it-was-told, legal-request.ask-for-missing-details.r.a-file-is-asked-about, legal-request.ask-for-missing-details.r.no-due-date-given]
case: outside
states: []
given:
  - Teams is connected, and Omar is in the channel Partnerships
when: Omar tags Clavia with "Review the Globex MSA, it is their paper, no due date" and Globex-MSA.docx attached, and answers yes when Clavia asks whether to add Globex-MSA.docx to the request
then:
  - Clavia asks only whether he wants to add Globex-MSA.docx to the request; it asks nothing about the paper, as his words say it
  - after his yes Clavia's plain confirm says it will raise a Globex MSA review, a contract review, with Globex, on their paper and with no due date, and asks yes or no
  - read back: when Omar replies yes, the Intake list shows the new request with Globex-MSA.docx as its document and no due date; had he said no, the request would hold no document
proof: none
```

```example
id: legal-request.ask-for-missing-details.x.lena-wants-an-sow-on-our-template
rules: [legal-request.ask-for-missing-details.r.no-template-or-several-match]
case: scope
states: []
given:
  - Slack is connected, and no Published template fits a statement of work
when: Lena writes "@Clavia we need an SOW with Initech on our template, no due date"
then:
  - Clavia names every Published template, since none fits, and asks which one; it asks nothing about the counterparty or the due date, as her words say them
  - Lena replies "Services Agreement", and the confirm shows Our template Services Agreement
  - read back: the Intake list shows no Initech request until Lena replies yes, and then her request's page shows a first draft from Services Agreement
proof: none
```

```example
id: legal-request.ask-for-missing-details.x.a-question-is-not-asked-for-a-counterparty
rules: [legal-request.ask-for-missing-details.r.a-general-ask-is-not-asked]
case: outside
states: []
given:
  - Slack is connected
when: Priya writes "@Clavia what is our standard payment term?"
then:
  - Clavia answers it as a general ask and asks no counterparty, paper or due date
  - read back: the thread holds the answer and no ask for details, and the Intake list shows no new request
proof: none
```

```example
id: legal-request.ask-for-missing-details.x.priya-answers-after-ten-days
rules: [legal-request.ask-for-missing-details.r.an-ask-nobody-answers]
case: time
states: []
given:
  - Clavia asked Priya on 1 December who her NDA is with, whose paper and the due date, and nobody answered
when: Priya replies "Acme, their paper" in the same thread on 11 December
then:
  - her reply is read as a fresh ask, not as the details of 1 December
  - read back: the Intake list shows no request from the 1 December ask
proof: none
```

```example
id: legal-request.ask-for-missing-details.x.ken-answers-for-priya
rules: [legal-request.ask-for-missing-details.r.who-may-give-the-missing-details]
case: who-may
states: []
given:
  - Clavia asked Priya in #deal-acme who her NDA is with, whose paper and the due date
when: Ken replies "Acme, their paper, no due date", and then replies yes to the confirm
then:
  - the confirm says Acme, their paper and no due date; Ken's yes raises nothing, and Clavia says only Priya can raise it
  - read back: the Intake list shows no Acme request until Priya replies yes
proof: none
```

```example
id: legal-request.ask-for-missing-details.x.omar-mails-for-an-nda
rules: [legal-request.ask-for-missing-details.r.mail-asks-too]
case: outside
states: []
given:
  - legal@acme.example is legal's shared address
when: Omar mails "We need an NDA with Initech", replies "their paper, no due date" to Clavia's ask, and replies "yes" to Clavia's reading
then:
  - Clavia's first reply, to everyone on the mail, asks in one message whether it is our paper or Initech's and whether there is a due date, with no form button, and nothing is raised
  - after his answer Clavia sends its reading, an NDA with Initech on their paper with no due date, and "Reply yes to raise it as a request."
  - the request is raised on his yes, and the "request created" email asks for nothing
  - read back: the Intake list shows no Initech request until his yes, and then one with Counterparty Initech and no due date
proof: none
```

```example
id: legal-request.ask-for-missing-details.x.ken-mails-for-a-supply-agreement-on-our-template
rules: [legal-request.ask-for-missing-details.r.our-template-by-mail]
case: scope
states: []
given:
  - legal@acme.example is legal's shared address, and Supply Agreement is the one Published template that fits a supply agreement on our side, under English law, in English
when: Ken mails "We need a supply agreement with Initech", with no file, replies "ours, no due date" to Clavia's ask, and replies "yes" to Clavia's reading
then:
  - Clavia's reading names Our template Supply Agreement, and the request is raised on his yes
  - the create run makes the first draft from Supply Agreement, as for a Slack or Teams ask
  - read back: the request's Documents tab shows the first draft from Supply Agreement, and no other document
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: a person asked for details is held by the channel thread, not by a state of this app.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.ask-for-missing-details.k.same-time | same-time | legal-request.notice-channel-ask.r.a-second-delivery-does-nothing |
| legal-request.ask-for-missing-details.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.ask-for-missing-details.k.outside | outside | legal-request.ask-for-missing-details.r.asks-for-what-is-missing |
| legal-request.ask-for-missing-details.k.who-may | who-may | legal-request.ask-for-missing-details.r.who-may-give-the-missing-details |
| legal-request.ask-for-missing-details.k.server-check | server-check | n/a: started only by the reading inside the channel run; nobody calls it from a browser, and the raise it leads to keeps its own check (legal-request.raise-from-channel.r.who-may-let-it-stand) |
| legal-request.ask-for-missing-details.k.time | time | legal-request.ask-for-missing-details.r.an-ask-nobody-answers |
| legal-request.ask-for-missing-details.k.empty-input | empty-input | legal-request.ask-for-missing-details.r.what-a-contract-request-needs |
| legal-request.ask-for-missing-details.k.deleted-link | deleted-link | legal-request.read-channel-ask.r.where-the-waiting-is-remembered |
| legal-request.ask-for-missing-details.k.read-cap | read-cap | legal-request.open-slack-form.r.which-templates-are-offered |
| legal-request.ask-for-missing-details.k.outside-value | outside-value | legal-request.ask-for-missing-details.r.what-a-contract-request-needs |
| legal-request.ask-for-missing-details.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.ask-for-missing-details.k.call-fails | call-fails | q.legal-request-channel-a-reply-that-did-not-go-out |

## 7. Screen text that must match
None: this run draws nothing in the app. Its words are sent to the channel.

## 8. Open questions

```question
id: q.legal-request-channel-missing-details-one-message-or-one-at-a-time
blocks: [legal-request.ask-for-missing-details.r.asked-in-one-message]
ask: Clavia asks a typed agreement ask for what is missing. Does it ask everything missing in one message, or one thing at a time?
options: [every missing item in one message, and what is still missing after a reply in one more that thanks the person first, as the prototype does; one question at a time, each with suggested answers, as the in-app agent asks (feat.intake-submit.scope.one-question); every missing item in one message, and anything still missing after one reply is left for legal to ask]
recommended: every missing item in one message, and what is still missing after a reply in one more that thanks the person first, as the prototype does
default_if_no_answer: every missing item in one message, and what is still missing after a reply in one more that thanks the person first, as the prototype does
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the recommended option, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "every missing item in one message, and what is still missing after a reply in one more that thanks the person first, as the prototype does". Carried into legal-request.ask-for-missing-details.r.asked-in-one-message
```

```question
id: q.legal-request-channel-missing-details-template-pick-after-the-templates-book
blocks: [legal-request.ask-for-missing-details.r.which-template, legal-request.ask-for-missing-details.r.no-template-or-several-match]
ask: Two decided texts now disagree. This page says that in a Slack, Teams or mail thread Clavia picks the one template whose type matches the ask, from the create run's map of request types to template keys, and when none or several match it names the matching ones, or every template the form offers, and asks which. The Templates book (dec.2026-11-26.clavia-offers-the-template-that-fits, Hitansh Chandra) says the map goes, a template carries no request type, and Clavia offers the Published template that fits by type, side, jurisdiction and language, asking with a card when more than one could fit and saying so when none fits. Which holds for a typed thread?
options: [the Templates book's way in the thread too: Clavia picks the Published template that fits by type, side, jurisdiction and language and names it on the confirm; when several fit it names them and asks which, and when none fits it names every Published template and asks | this page's way: a match on the ask's type alone, with the matching templates or every offered template named when none or several match | the thread asks which template every time, from the templates the form offers]
recommended: the Templates book's way in the thread too: Clavia picks the Published template that fits by type, side, jurisdiction and language and names it on the confirm; when several fit it names them and asks which, and when none fits it names every Published template and asks
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the recommended option, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "the Templates book's way in the thread too: Clavia picks the Published template that fits by type, side, jurisdiction and language and names it on the confirm; when several fit it names them and asks which, and when none fits it names every Published template and asks". Carried by dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way into legal-request.ask-for-missing-details.r.which-template and legal-request.ask-for-missing-details.r.no-template-or-several-match
```

```question
id: q.legal-request-channel-missing-details-which-template
blocks: [legal-request.ask-for-missing-details.r.which-template]
ask: The person says the agreement is to be on our template. In a typed thread, how does Clavia learn which template?
options: [it names the templates the form offers and asks which one; the one named becomes the first draft, as on the form | "ours" is enough, and legal picks the template, as the prototype does | it picks the template whose type matches the ask and names it on the confirm]
recommended: it names the templates the form offers and asks which one; the one named becomes the first draft, as on the form
default_if_no_answer: it names the templates the form offers and asks which one; the one named becomes the first draft, as on the form
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the third option, not the recommended one, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "it picks the template whose type matches the ask and names it on the confirm". Carried into legal-request.ask-for-missing-details.r.which-template; no template or several matching is q.legal-request-channel-missing-details-no-template-or-several-match. The match on the type alone was then replaced by dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way
```

```question
id: q.legal-request-channel-missing-details-a-file-is-their-paper
blocks: [legal-request.ask-for-missing-details.r.a-file-is-asked-about]
ask: The ask, or a reply to Clavia's ask before anything is raised, holds a contract file. Is it taken as their paper, and does it go on the request without the question of dec.2026-11-21.clavia-asks-before-adding-a-thread-file?
options: [yes: a contract file before the raise is their paper and goes with the request as the message's files do; the add-a-file question is only for a file posted once a request exists, as the prototype does | Clavia still asks whether the file is their paper, and adds it only on a yes | the file is never taken as the paper; Clavia asks whose paper it is anyway]
recommended: yes: a contract file before the raise is their paper and goes with the request as the message's files do; the add-a-file question is only for a file posted once a request exists, as the prototype does
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: none of the three options, in her own words, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "it might also be some reference document. Just ask if they want to add document to the request. it might not necessarily their paper". Carried by dec.2026-11-27.a-file-before-the-raise-is-asked-about into legal-request.ask-for-missing-details.r.a-file-is-asked-about
```

```question
id: q.legal-request-channel-missing-details-no-due-date
blocks: [legal-request.ask-for-missing-details.r.no-due-date-given]
ask: Clavia asks whether there is a due date, and the person says there is none. Does the request have no due date, as a form with none does, or the create run's working-days date?
options: [no due date, and legal sets one later, as for a form with none (dec.2026-11-21.a-form-with-no-due-date-has-none) | the create run stamps its working-days date, as for every other request | the create run's date is kept for legal's list, and the person is shown none]
recommended: no due date, and legal sets one later, as for a form with none (dec.2026-11-21.a-form-with-no-due-date-has-none)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the recommended option, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "no due date, and legal sets one later, as for a form with none". Carried by dec.2026-11-27.a-channel-ask-with-no-due-date-has-none
```

```question
id: q.legal-request-channel-missing-details-nobody-answers
blocks: [legal-request.ask-for-missing-details.r.an-ask-nobody-answers]
ask: Clavia asks for what is missing and nobody answers. For how long is a reply taken as the details, and what is raised meanwhile?
options: [nothing is raised; a reply within seven days is the details, and one after is a fresh ask, as for the two options | nothing is raised, and a reply at any time is the details | after seven days Clavia raises it with what it has]
recommended: nothing is raised; a reply within seven days is the details, and one after is a fresh ask, as for the two options
default_if_no_answer: nothing is raised; a reply within seven days is the details, and one after is a fresh ask, as for the two options
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the recommended option, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "nothing is raised; a reply within seven days is the details, and one after is a fresh ask, as for the two options". The saved row runs on into the next option, since the options were split at a semicolon inside the first; the card showed the first option whole, and that is the pick. Carried into legal-request.ask-for-missing-details.r.an-ask-nobody-answers
```

```question
id: q.legal-request-channel-missing-details-who-may-answer
blocks: [legal-request.ask-for-missing-details.r.who-may-give-the-missing-details]
ask: Somebody in the thread other than the person who asked gives a missing detail. Is it taken?
options: [yes, and the person who asked still is the only one who may raise it, as the prototype does; no, only the asker's reply is taken, and anybody else is told so; yes, and whoever answers becomes the asker, as for the two options]
recommended: yes, and the person who asked still is the only one who may raise it, as the prototype does
default_if_no_answer: yes, and the person who asked still is the only one who may raise it, as the prototype does
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the recommended option, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "yes, and the person who asked still is the only one who may raise it, as the prototype does". Carried into legal-request.ask-for-missing-details.r.who-may-give-the-missing-details
```

```question
id: q.legal-request-channel-missing-details-the-form-instead
blocks: [legal-request.ask-for-missing-details.r.the-form-instead]
ask: The prototype puts a button, Fill in the form instead, under Clavia's ask for what is missing. Is it there, and what does it do?
options: [yes: it opens the request form in that thread, as the form option of the two options does; no button: the person answers in the thread; yes, and it opens the form with what was already given filled in]
recommended: yes: it opens the request form in that thread, as the form option of the two options does
default_if_no_answer: yes: it opens the request form in that thread, as the form option of the two options does
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the recommended option, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "yes: it opens the request form in that thread, as the form option of the two options does". Carried into legal-request.ask-for-missing-details.r.the-form-instead
```

```question
id: q.legal-request-channel-missing-details-in-mail
blocks: [legal-request.ask-for-missing-details.r.mail-asks-too]
ask: Her choice names Slack and Teams. A mail ask for an agreement that leaves out what a contract request needs is raised today on the sender's confirm, and the "request created" email asks for what is missing (Aashima Chopra, 2026-11-24). Does mail now ask before the confirm too?
options: [no: mail keeps its way, raised on the confirm and asked after in the request-created email | yes: mail asks for what is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks]
recommended: no: mail keeps its way, raised on the confirm and asked after in the request-created email
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the second option, not the recommended one, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "yes: mail asks for what is missing before its confirm, as in Slack and Teams, and the request-created email no longer asks". Carried by dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm into legal-request.ask-for-missing-details.r.mail-asks-too; a first draft from our template by mail is q.legal-request-channel-missing-details-our-template-by-mail
```

```question
id: q.legal-request-channel-missing-details-no-template-or-several-match
blocks: [legal-request.ask-for-missing-details.r.no-template-or-several-match]
ask: The person says "ours" and names no template, and Clavia picks the template whose type matches the ask (your answer of 2026-11-27). What does Clavia do when no template the form offers matches the ask's type, or more than one does?
options: [it names the matching templates, or every template the form offers when none matches, and asks which one; the one named becomes the first draft | none matching: "ours" is kept and legal picks the template later; several: it takes the first in the form's list and names it on the confirm | it shows the confirm with no template named, and legal picks one later in both cases]
recommended: it names the matching templates, or every template the form offers when none matches, and asks which one; the one named becomes the first draft
default_if_no_answer: it names the matching templates, or every template the form offers when none matches, and asks which one; the one named becomes the first draft
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the recommended option, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "it names the matching templates, or every template the form offers when none matches, and asks which one; the one named becomes the first draft". Carried into legal-request.ask-for-missing-details.r.no-template-or-several-match; matching by the type alone and "every template the form offers" were then replaced by dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way
```

```question
id: q.legal-request-channel-missing-details-our-template-by-mail
blocks: [legal-request.ask-for-missing-details.r.our-template-by-mail]
ask: Mail now asks for what is missing as Slack and Teams do (your answer of 2026-11-27), so a mail ask can be answered "our template". A mail's request today holds only the mail's own files as documents, with a first draft only for a self-serve NDA (Aashima Chopra, 2026-11-24). Does a mail ask on our template get a first draft from the template picked?
options: [yes: the first draft is made from the template picked, as for a Slack or Teams ask | no: the request records our template and no draft is made; legal makes the draft]
recommended: yes: the first draft is made from the template picked, as for a Slack or Teams ask
default_if_no_answer: yes: the first draft is made from the template picked, as for a Slack or Teams ask
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the recommended option, Nishtha Sharma on a card on 2026-11-27 — pm:answers.md "yes: the first draft is made from the template picked, as for a Slack or Teams ask". Carried by dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked into legal-request.ask-for-missing-details.r.our-template-by-mail and legal-request.raise-from-mail.r.only-the-mails-files-become-documents
```
