---
id: legal-request.post-request-created-message
kind: action
thing: legal-request
verb: domain
title: Post the one standard "request created" message, in the thread or in the form's direct message
feature: feat.intake-channels.scope.the-request-created-message
who_may: [actor.channel]
started_from: []
started_by: [legal-request.raise-from-channel, legal-request.submit-slack-form, legal-request.raise-from-mail]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Post the one standard "request created" message, in the thread or in the form's direct message

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-post-request-created-message.md](../../answers/legal-request-post-request-created-message.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Once a request is made from Slack, Clavia posts one standard
"request created" message: in the thread the ask came from, also when a person started in a channel thread and finished on the
form, or, for a request made straight from the Slack form, in the person's
direct message with Clavia (dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread). It shows the request's number and key details and links to the
request's requester view. The thread stays joined to the request
(legal-request.save-channel-thread). It is the message legal-request.raise-from-channel.r.replies-with-the-number-and-a-link
names, given one standard shape by Nishtha Sharma's request of 2026-11-21, section 4.

**By mail, the same message is a "request created" mail** (Aashima Chopra's request of 2026-11-24,
section 3). Clavia sends it in the same mail thread, to everyone on the mail. It names the number in
its body, gives the key details and View Request ↗, and lists every request when one mail raised
several. It asks for nothing (see legal-request.ask-for-missing-details.r.mail-asks-too).

**Since 2026-12-01 every mail Clavia sends is a plain email, written freely** (Nishtha Sharma's doc,
pm:request-2026-12-01-plain-email-format.md, which wins over the 2026-11-24 email rules). There are
no templates: kinds-intake-mail-template.md lists only the situations Clavia writes for. The format,
the shape and what an email never holds are this page's rules for every mail
(dec.2026-12-01.emails-are-plain-and-written-freely). The subject is the requester's own
(dec.2026-12-01.the-email-subject-is-left-as-sent), and every email about a request links to it
(dec.2026-12-01.every-email-about-a-request-links-to-it).

## 2. Rules

#### legal-request.post-request-created-message.r.one-standard-message · Every request made from Slack gets one standard request-created message
**When** a request is made from a Slack ask or from the Slack form, **the system shall** post one standard "request created" message, the same in shape whichever way the request was raised.

```rule
id: legal-request.post-request-created-message.r.one-standard-message
ears: event
uses: [legal-request.f.number]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.post-request-created-message.x.rq-2140-in-the-thread, legal-request.post-request-created-message.x.rq-2160-in-the-dm]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Clavia replies with a standard"
  - pm:request-2026-11-21-slack-form-and-updates.md "4. Request created"
```

#### legal-request.post-request-created-message.r.where-it-goes · In the thread the ask came from, or in the direct message for a form with no channel message
**When** the request-created message is posted, **the system shall** post it in the same thread the ask came from, also when the person started in a channel thread and then filled in the Slack form from Clavia's two options; only for a request made straight from the Slack form, with no channel message to start from, **shall** it post it in the person's direct message with Clavia.

```rule
id: legal-request.post-request-created-message.r.where-it-goes
ears: event
uses: [legal-request.f.thread, legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread
questions: []
examples: [legal-request.post-request-created-message.x.rq-2140-in-the-thread, legal-request.post-request-created-message.x.rq-2160-in-the-dm]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "in the same thread;"
  - pm:request-2026-11-21-slack-form-and-updates.md "or, for the form, in the person's direct message with Clavia."
  - pm:request-2026-11-25-form-from-a-channel.md "If a request is started in a channel and the person then fills in the form"
  - pm:request-2026-11-25-form-from-a-channel.md "only a request made straight from the form, with no channel message to start from, gets it in the person's direct message with Clavia."
```

#### legal-request.post-request-created-message.r.number-key-details-and-a-link · It shows the number and the key details, and links to the requester view
**When** the request-created message is posted, **the system shall** show the request's number and its key details, and **shall** link to the request's requester view.

```rule
id: legal-request.post-request-created-message.r.number-key-details-and-a-link
ears: event
uses: [legal-request.f.number, legal-request.f.title]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.post-request-created-message.x.rq-2140-in-the-thread]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The message shows the request number and its key details."
  - pm:request-2026-11-21-slack-form-and-updates.md "It links to the request's requester view."
  - proto:slack-v2/slack.html "created*"
  - proto:slack-v2/slack.html "View in Clavia"
  - pm:request-2026-11-28-slack-message-formats.md "5. The request-created card has no"
```

How it looks in Slack: a box, as it has fields and a button
(legal-request.read-channel-ask.r.which-replies-go-in-a-box), titled with the number and the word
created (RQ-2140 created); the key details one per line as Field: value; and one button, View, that opens the requester view; the button's name follows
legal-request.read-channel-ask.r.which-replies-go-in-a-box. It has no small line at its foot, in a channel thread or in a
direct message: since 2026-11-28 the earlier Updates will follow in this thread. Reply here to add
anything. is gone (item 5 of Nishtha Sharma's list of that day). The Teams card keeps its own
(legal-request.post-request-created-message.r.the-teams-card).

#### legal-request.post-request-created-message.r.which-key-details · The key details are the title, the type, who has it, the status and the due date
**When** the request-created message shows the key details, **the system shall** show the title, the type, who in legal has it (or Not assigned yet), the status, and the due date when there is one.

```rule
id: legal-request.post-request-created-message.r.which-key-details
ears: event
uses: [legal-request.f.title, legal-request.f.type, legal-request.f.assignee-name, legal-request.f.status, legal-request.f.due]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-which-key-details-the-message-shows]
examples: [legal-request.post-request-created-message.x.rq-2140-in-the-thread, legal-request.post-request-created-message.x.rq-2160-in-the-dm]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The message shows the request number and its key details."
  - pm:answers.md "the title, the type, who in legal has it (or Not assigned yet), the status, and the due date when there is one"
  - proto:slack-v2/slack.html "Assigned to"
  - proto:slack-v2/slack.html "Not assigned yet"
```

The fields are labelled Request (the title), Type, Status, Assigned to (the lawyer, or Not assigned
yet) and Due date, shown only when there is one. Her answer sets this list: the prototype's further
fields (counterparty, address, paper, template, the ask's words) are not shown, and its Needed by
label is not used.

#### legal-request.post-request-created-message.r.the-only-message-with-an-action · It is the only message in the thread with an action on it
**When** the request-created message is posted, **the system shall** put the one action of the thread on it, the link to the requester view, and **shall** put no action on any message Clavia posts in that thread after it; the two options and the confirm before it have no buttons, in Slack since 2026-11-28 and in Teams since 2026-11-30, offering the form as a link and asking for a typed yes or no (dec.2026-11-28.four-slack-messages-are-plain, dec.2026-11-30.teams-boxes-only-what-slack-boxes).

```rule
id: legal-request.post-request-created-message.r.the-only-message-with-an-action
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-the-only-message-with-an-action]
examples: [legal-request.post-request-created-message.x.rq-2140-in-the-thread]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "It's the only message in the thread with an action on it."
  - pm:answers.md "from the request-created message on, it is the only one with an action (its link to the requester view); the two options and the confirm before it keep their own buttons"
```

#### legal-request.post-request-created-message.r.a-link-the-asker-cannot-open · A sender with no user gets the message with no link
**When** the request's sender has no platform user, **the system shall** post the request-created message with no link for them, and the person keeps hearing of the request through the joined thread.

```rule
id: legal-request.post-request-created-message.r.a-link-the-asker-cannot-open
ears: event
uses: [legal-request.f.submitter]
cases: [deleted-link, who-may]
states: []
status: decided
decision: dec.2026-11-21.a-link-the-asker-cannot-open-is-left-out
questions: [q.legal-request-channel-a-link-the-asker-cannot-open]
examples: [legal-request.post-request-created-message.x.dan-has-no-user]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "It links to the request's requester view."
  - pm:answers.md "it routes on everything else about the ask, and the reply goes back down the channel it came from rather than to a user in the app"
  - pm:answers.md "the message with no link for them"
```

The thread staying joined is legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm for a request made straight from the form, and the thread map for every other doorway, a form started in a channel thread among them.

#### legal-request.post-request-created-message.r.holds-only-what-everyone-may-see · The request-created message holds only what everyone may see
**When** the request-created message is posted in Slack, **the system shall** hold in it what legal-request.post-request-created-message.r.which-key-details says and nothing more: the title and the type are the asker's own ask, and the rest is on the requester view, so it fits what everyone may see as it is.

```rule
id: legal-request.post-request-created-message.r.holds-only-what-everyone-may-see
ears: event
uses: [legal-request.f.title, legal-request.f.type, legal-request.f.assignee-name, legal-request.f.status, legal-request.f.due]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-11-23.the-request-created-message-fits-the-sharing-rule
questions: [q.legal-request-channel-does-the-created-message-fit-the-sharing-rule]
feature: feat.intake-channels.scope.what-clavia-shares-in-slack
examples: [legal-request.post-request-created-message.x.rq-2140-after-the-sharing-rule]
proofs: []
sources:
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "what’s on the request’s requester view;"
  - pm:answers.md "yes, it fits as it is: the title and the type are the asker's own ask, and the rest is on the requester view"
```

The requester view shows the number, the day it was sent, the due date, who in legal has it, and
whether legal is waiting on the requester (feat.intake-requester-view.scope.what-it-shows). The
message also shows the title and the type, which that row does not name; Nishtha Sharma said on
2026-11-23 that they are the asker's own ask, so the message fits as it is.

#### legal-request.post-request-created-message.r.by-mail-in-the-same-thread · A request raised from a mail gets a "request created" email in the same thread
**When** a request is raised from a mail, **the system shall** send the "request created" email as a reply in the same mail thread, naming the request's number in its body, usually in the opening sentence, giving the key details legal-request.post-request-created-message.r.which-key-details names as **Label:** value bullets, and View Request ↗ on its own line.

```rule
id: legal-request.post-request-created-message.r.by-mail-in-the-same-thread
ears: event
uses: [legal-request.f.number, legal-request.f.thread, legal-request.f.title, legal-request.f.status]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-01.every-email-about-a-request-links-to-it
questions: []
feature: feat.intake-channels.scope.mail-request-created-email
examples: [legal-request.post-request-created-message.x.rq-2202-by-mail]
proofs: [proof.the-request-created-mail-is-one-template-in-outlook-and-gmail]
sources:
  - pm:request-2026-11-24-intake-by-email.md "Clavia replies in the same email thread"
  - pm:request-2026-11-24-intake-by-email.md "shows the request number and its key details."
  - pm:request-2026-11-24-intake-by-email.md "a link to the request's requester view."
  - pm:request-2026-12-01-plain-email-format.md "If a request exists, mention its number in the body, usually here."
  - pm:request-2026-12-01-plain-email-format.md "a bullet list, one fact per line, written as **Label:** value."
```

#### legal-request.post-request-created-message.r.the-only-mail-with-the-link · Every email about an existing request ends with View Request ↗; other links say what they open
**When** Clavia sends an email about a request that exists, **the system shall** put View Request ↗, in those words with the arrow and nothing added, on its own line before the sign-off, linking to the request; **shall** give any other link words that say what it opens, never click here or a bare URL; and **shall** link only to a URL it actually has, naming a page it has no link for in plain text or leaving it out.

```rule
id: legal-request.post-request-created-message.r.the-only-mail-with-the-link
ears: event
uses: [legal-request.f.thread]
cases: [outside-value, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-01.every-email-about-a-request-links-to-it
questions: []
feature: feat.intake-channels.scope.mail-request-created-email
examples: [legal-request.post-request-created-message.x.rq-2202-by-mail]
proofs: [proof.the-request-created-mail-is-one-template-in-outlook-and-gmail]
sources:
  - pm:request-2026-12-01-plain-email-format.md "**Request link:** the text is exactly **View Request ↗**, with the arrow, and nothing added."
  - pm:request-2026-12-01-plain-email-format.md "or a bare URL."
  - pm:request-2026-12-01-plain-email-format.md "Never invent or guess a URL, and never link to other teams' tools unless Clavia has been given that link."
  - pm:request-2026-12-01-plain-email-format.md "Yes, my doc wins (Recommended)"
```

Until 2026-12-01 the request-created email was the only one in the thread with a link (Aashima
Chopra's request of 2026-11-24). Since then every email about the request has it
(dec.2026-12-01.every-email-about-a-request-links-to-it). The id keeps its old words. The email that
asks a person to view more in Clavia keeps its own link to the request
(legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link).

#### legal-request.post-request-created-message.r.the-subject-holds-the-number · Clavia keeps the requester's subject exactly as sent, and never adds the request number
**When** Clavia sends an email in a mail thread, **the system shall** keep the subject exactly as the requester sent it, with the mail client's usual RE:, and **shall not** add the request number or anything else to it; the number goes in the body.

```rule
id: legal-request.post-request-created-message.r.the-subject-holds-the-number
ears: event
uses: [legal-request.f.number, legal-request.f.thread]
cases: [outside-value, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-01.the-email-subject-is-left-as-sent
questions: []
feature: feat.intake-channels.scope.mail-request-created-email
examples: [legal-request.post-request-created-message.x.rq-2202-by-mail, legal-request.post-request-created-message.x.two-requests-one-mail]
proofs: [proof.the-request-created-mail-is-one-template-in-outlook-and-gmail]
sources:
  - pm:request-2026-12-01-plain-email-format.md "Clavia replies in the requester's own thread, so it keeps their subject exactly as sent, with the client's usual"
  - pm:request-2026-12-01-plain-email-format.md "Never add the request number or anything else, because changing the subject can split the conversation in Gmail and Outlook."
  - pm:request-2026-12-01-plain-email-format.md "Yes, my doc wins (Recommended)"
```

Until 2026-12-01 the number went in the subject (Aashima Chopra's request of 2026-11-24); the id keeps
its old words. Nothing joins by it: a later mail is joined by its mail thread
(legal-request.save-channel-thread.r.a-later-mail-is-joined-by-its-thread).

#### legal-request.post-request-created-message.r.the-mail-asks-for-what-is-missing · The "request created" mail asks for what the request is missing
**When** a request raised from a mail is missing something its kind needs (a file, or the counterparty's name), **the system shall** list each missing item in the "request created" mail and ask the requester to reply with it.

```rule
id: legal-request.post-request-created-message.r.the-mail-asks-for-what-is-missing
ears: event
uses: [legal-request.f.counterparty-name, legal-request.f.thread]
cases: [empty-input]
states: []
status: removed
decision: dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm
questions: []
feature: feat.intake-channels.scope.mail-what-a-request-holds
examples: [legal-request.post-request-created-message.x.rq-2203-is-missing-two-things]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "no file is attached or no counterparty is named"
  - pm:request-2026-11-24-intake-by-email.md "the requester's reply adds it to the request."
```

**Removed on 2026-11-27** by dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm. What holds now: legal-request.ask-for-missing-details.r.mail-asks-too and legal-request.raise-from-mail.r.what-is-missing-is-asked-before-the-confirm. The block stays so the old wording can be read.

#### legal-request.post-request-created-message.r.one-mail-for-several-requests · One mail that raised several requests gets one email, each request under its own bold heading
**When** one mail raised two requests or more, **the system shall** send one "request created" email in which each request has its own bold heading, its number and name, its own details and its own View Request ↗, never two requests under one heading.

```rule
id: legal-request.post-request-created-message.r.one-mail-for-several-requests
ears: event
uses: [legal-request.f.number, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-01.every-email-about-a-request-links-to-it
questions: []
feature: feat.intake-channels.scope.mail-request-created-email
examples: [legal-request.post-request-created-message.x.two-requests-one-mail]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "email lists all of them."
  - pm:request-2026-12-01-plain-email-format.md "Never combine two requests under one heading."
```

#### legal-request.post-request-created-message.r.a-mail-sender-with-no-account-gets-the-link · A mail sender with no account in the app gets the link too
**When** the requester of a request raised from a mail has no account in the app, **the system shall** still put View Request ↗ in every email about the request, and they sign in to open it.

```rule
id: legal-request.post-request-created-message.r.a-mail-sender-with-no-account-gets-the-link
ears: event
uses: [legal-request.f.submitter]
cases: [who-may, deleted-link]
states: []
status: decided
decision: dec.2026-11-24.a-mail-sender-with-no-account-gets-the-link
questions: [q.legal-request-mail-a-sender-with-no-account-gets-the-link]
feature: feat.intake-channels.scope.mail-request-created-email
examples: [legal-request.post-request-created-message.x.ken-has-no-account]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "a link to the request's requester view."
  - pm:answers.md "Yes; they sign in"
```

For a request raised from a mail this holds instead of
legal-request.post-request-created-message.r.a-link-the-asker-cannot-open, which still holds in Slack
and Teams and is not changed. A sender outside the company, kept as a name and an address, gets the
link too and signs in.

#### legal-request.post-request-created-message.r.every-mail-is-made-from-a-template · Every email Clavia sends is written freely to fit the situation, in one plain format, with no fixed template
**When** Clavia sends any email from legal's mailbox, **the system shall** write it for what was actually asked and what actually happened, in its own words, in the plain format of legal-request.post-request-created-message.r.the-same-templates-in-outlook-and-gmail, and **shall not** pick a fixed template or copy fixed wording; the kinds of kinds-intake-mail-template.md are only the situations it writes for.

```rule
id: legal-request.post-request-created-message.r.every-mail-is-made-from-a-template
ears: event
uses: [legal-request.f.number, legal-request.f.assignee-name, legal-request.f.status, legal-request.f.submitter]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: []
feature: feat.intake-channels.scope.mail-templates
examples: [legal-request.post-request-created-message.x.rq-2202-by-mail]
proofs: [proof.the-request-created-mail-is-one-template-in-outlook-and-gmail]
sources:
  - pm:request-2026-12-01-plain-email-format.md "Clavia should **write freely**."
  - pm:request-2026-12-01-plain-email-format.md "It is not a list of fixed email types or templates to pick from."
  - pm:request-2026-12-01-plain-email-format.md "The wording is written for this situation, not copied from the examples."
  - pm:request-2026-12-01-plain-email-format.md "Yes, my doc wins (Recommended)"
```

Until 2026-12-01 every mail was made from a fixed template (Aashima Chopra's request of 2026-11-24);
the id keeps its old words. The prototype her doc links is for format only, and its wording and
people are samples (pm:request-2026-12-01-plain-email-format.md "Everything in them is sample data").

#### legal-request.post-request-created-message.r.the-same-templates-in-outlook-and-gmail · Outlook and Gmail get the same plain format: a few tags only, no styling, and always a plain-text version
**When** Clavia sends an email from Outlook or from Gmail, **the system shall** use only the tags p, br, strong, ul, ol, li and a, with no CSS, tables, images (logos included), buttons, custom fonts or colours, and **shall** always send a plain-text version beside it, with numbered items as 1., 2., bullets as -, details as Label: value and links as their words followed by the address in brackets.

```rule
id: legal-request.post-request-created-message.r.the-same-templates-in-outlook-and-gmail
ears: event
uses: [legal-request.f.source]
cases: [outside-value, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: []
feature: feat.intake-channels.scope.mail-templates
examples: [legal-request.post-request-created-message.x.rq-2202-by-mail]
proofs: [proof.the-request-created-mail-is-one-template-in-outlook-and-gmail]
sources:
  - pm:request-2026-12-01-plain-email-format.md "**Allowed HTML:** only `<p>`, `<br>`, `<strong>`, `<ul>`, `<ol>`, `<li>` and `<a>`."
  - pm:request-2026-12-01-plain-email-format.md "**Not allowed:** CSS, tables, images (including logos), buttons, custom fonts or colours."
  - pm:request-2026-12-01-plain-email-format.md "**Plain-text version:** always include one."
  - pm:request-2026-12-01-plain-email-format.md "Yes, my doc wins (Recommended)"
```

#### legal-request.post-request-created-message.r.where-templates-live · Removed: the templates were to be fixed in the app, their wording taken from the prototype
**When** Clavia makes a mail from a template, **the system shall** read the template fixed in the app, its look and wording taken from the prototype once it is there, and **shall** offer no admin a way to edit it.

```rule
id: legal-request.post-request-created-message.r.where-templates-live
ears: event
uses: [legal-request.f.thread]
cases: [outside-value]
states: []
status: removed
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: [q.legal-request-mail-where-templates-live]
feature: feat.intake-channels.scope.mail-templates
examples: []
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "wording of each template will be added later."
```

Removed on 2026-12-01: there are no templates to keep (dec.2026-12-01.emails-are-plain-and-written-freely).

### Added on 2026-12-01: the shape of an email, its format, and what it never holds

Nishtha Sharma's doc of 2026-12-01 sets these for every email Clavia sends, in Outlook and Gmail.
They are the format; the words are Clavia's own for each situation.

#### legal-request.post-request-created-message.r.the-shape-of-an-email · An email opens with a greeting and the point, ends with View Request ↗ and a sign-off, and has nothing after it
**When** Clavia writes an email, **the system shall** use only the parts it needs, in this order: Hi and the first name on its own line, or Dear and the first name for somebody outside the company; one opening sentence with the answer, the outcome or the one thing needed; the body; the next step, when there is one; View Request ↗ when a request exists; then Kind regards, and the legal team's name, or, when a lawyer writes, their name and title; and **shall** put nothing after the sign-off, no footer, logo, disclosure or Sent by Clavia.

```rule
id: legal-request.post-request-created-message.r.the-shape-of-an-email
ears: event
uses: [legal-request.f.submitter, legal-intake-settings.f.email-team-name, legal-intake-settings.f.company]
cases: [outside-value, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: []
feature: feat.intake-channels.scope.mail-templates
examples: [legal-request.post-request-created-message.x.rq-2202-by-mail]
proofs: [proof.the-request-created-mail-is-one-template-in-outlook-and-gmail]
sources:
  - pm:request-2026-12-01-plain-email-format.md "on its own line. For someone outside the company, use"
  - pm:request-2026-12-01-plain-email-format.md "Dear {first name},"
  - pm:request-2026-12-01-plain-email-format.md "then the legal team's name on the next line"
  - pm:request-2026-12-01-plain-email-format.md "If a lawyer is writing, use their name and title instead."
  - pm:request-2026-12-01-plain-email-format.md "Nothing goes after the sign-off: no logo, footer, disclosure line or"
  - pm:request-2026-12-01-plain-email-format.md "Legal admin sets it (Recommended)"
```

The team name is legal-intake-settings.f.email-team-name, set by a legal admin on the mailbox
connection; until it is set, the company name plus Legal (dec.2026-12-01.legal-sets-the-email-team-name).
The Clavia logo is only the sending mailbox's profile picture, never inside the email; in Gmail that
needs a Google profile photo on the sending account, or BIMI for the domain. Gone from the old
template: the header bar, the big title, the status tracker, the grey details table, coloured
banners, quick-reply chips, the What happens next box, the View your request button, file cards
(now real attachments named in the body) and the footer.

#### legal-request.post-request-created-message.r.how-an-email-is-formatted · Questions are numbered, facts are Label: value bullets, and text stays short and plain
**When** Clavia writes an email, **the system shall** put two questions or more as a numbered list and one as a sentence; put questions about several requests under each request's bold name; ask only what is still missing, confirming answered ones in one line, and say when details may be skipped; give facts about a request as **Label:** value bullets, with Not given or Not assigned yet for an unknown, dates as Friday, 18 December and money as $50,000; give each request its own bold heading, details and View Request ↗; show a change as before → after; put parallel points as bullets and steps in order as a numbered list, keeping a list to about 7 items and putting a longer one in an attachment or behind a link; use bold only for labels and request names, with no colour, italics for meaning, capitals or emoji; and keep sentences short, paragraphs to 3 sentences at most, with a blank line between parts, in a plain, warm voice.

```rule
id: legal-request.post-request-created-message.r.how-an-email-is-formatted
ears: event
uses: [legal-request.f.number, legal-request.f.status, legal-request.f.assignee-name, legal-request.f.due]
cases: [outside-value, empty-input]
states: []
status: decided
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: []
feature: feat.intake-channels.scope.mail-templates
examples: [legal-request.post-request-created-message.x.rq-2202-by-mail, legal-request.post-request-created-message.x.two-requests-one-mail]
proofs: [proof.an-email-numbers-its-questions-and-bullets-its-details]
sources:
  - pm:request-2026-12-01-plain-email-format.md "**More than one question:** a numbered list, one question per line."
  - pm:request-2026-12-01-plain-email-format.md "**Only ask what's missing:** if some questions were already answered in the thread, confirm those in one line, then ask only the rest."
  - pm:request-2026-12-01-plain-email-format.md "Never leave a value blank or make one up."
  - pm:request-2026-12-01-plain-email-format.md "weekday and month name, e.g."
  - pm:request-2026-12-01-plain-email-format.md "**A change to a request:** show it as before → after"
  - pm:request-2026-12-01-plain-email-format.md "**Lists:** no more than about 7 items. Anything longer goes in an attachment or behind a link."
  - pm:request-2026-12-01-plain-email-format.md "**Bold:** only for labels and request names. No colours, italics for meaning, ALL CAPS or emoji."
  - pm:request-2026-12-01-plain-email-format.md "**Length:** short sentences, paragraphs of no more than 3 sentences, and a blank line between parts."
```

Which details may be skipped is unchanged: it is legal-request.ask-for-missing-details. The voice:
say what happened, and do not open with Happy to unless something is actually being done.

#### legal-request.post-request-created-message.r.what-an-email-never-holds · An email gives no legal advice, invents nothing and asks nothing already answered
**When** Clavia writes an email, **the system shall not** give legal advice or approve a specific clause, quote, logo or deviation; **shall not** invent a request number, lawyer, date, value, document or link; **shall not** ask again what the thread already answered; and **shall not** guess about things outside legal, such as IT, HR, facilities or finance.

```rule
id: legal-request.post-request-created-message.r.what-an-email-never-holds
ears: event
uses: [legal-request.f.thread]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-01.emails-are-plain-and-written-freely
questions: []
feature: feat.intake-channels.scope.mail-templates
examples: [legal-request.post-request-created-message.x.rq-2202-by-mail]
proofs: [proof.an-email-invents-nothing-and-approves-nothing]
sources:
  - pm:request-2026-12-01-plain-email-format.md "No legal advice. Never approve a specific clause, quote, logo or deviation."
  - pm:request-2026-12-01-plain-email-format.md "Never invent a request number, lawyer, date, value, document or link."
  - pm:request-2026-12-01-plain-email-format.md "Never re-ask a question that's already been answered."
  - pm:request-2026-12-01-plain-email-format.md "Don't guess about things outside legal, such as IT, HR, facilities or finance."
```

A mail about something outside legal is legal-request.turn-away-mail.r.who-to-ask-instead.

### Added on 2026-11-25: the request-created card in Teams

#### legal-request.post-request-created-message.r.where-the-teams-card-goes · In Teams, the card goes as a reply to the post, in the 1:1 chat, or for a form with no channel message in the person's 1:1 chat with Clavia
**When** a request is raised from Teams, **the system shall** post its request-created card as a reply to the post in a channel, also when the person started there and then filled in the form from Clavia's two options, and in the chat itself for a 1:1 chat, also when the person filled in the form from Clavia's two options there.

```rule
id: legal-request.post-request-created-message.r.where-the-teams-card-goes
ears: event
uses: [legal-request.f.thread, legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-25.a-form-started-in-a-channel-stays-in-that-thread
questions: []
feature: feat.intake-channels.scope.teams-request-created-card
examples: [legal-request.post-request-created-message.x.rq-2301-in-teams]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "in a channel, as a reply to the post;"
  - pm:request-2026-11-25-teams-intake.md "in a 1:1 chat, in the chat itself;"
  - pm:request-2026-11-25-teams-intake.md "from the form, in the person's 1:1 chat with Clavia."
  - pm:request-2026-11-25-form-from-a-channel.md "If a request is started in a channel and the person then fills in the form"
  - pm:request-2026-11-25-form-from-a-channel.md "only a request made straight from the form, with no channel message to start from, gets it in the person's direct message with Clavia."
```

#### legal-request.post-request-created-message.r.the-teams-card · The Teams card shows the number and key details, links to the requester view, and is the only card with an action
**When** the request-created card is posted in Teams, **the system shall** show the request's number and its key details (legal-request.post-request-created-message.r.which-key-details), Due date among them when the request has one, link to the request's requester view in Clavia, end with a short line saying to use Reply on it to add anything when it is posted in a 1:1 chat and with no such line when it is a reply to a channel post, and be the only card in the conversation with an action on it from then on; the link follows legal-request.post-request-created-message.r.a-link-the-asker-cannot-open as in Slack.

```rule
id: legal-request.post-request-created-message.r.the-teams-card
ears: event
uses: [legal-request.f.thread, legal-request.f.title, legal-request.f.type, legal-request.f.due]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.the-teams-card-says-to-use-reply-in-a-1-1-chat
questions: []
feature: feat.intake-channels.scope.teams-request-created-card
examples: [legal-request.post-request-created-message.x.rq-2301-in-teams, legal-request.post-request-created-message.x.rq-2302-in-teams-with-a-due-date, legal-request.post-request-created-message.x.a-channel-card-has-no-reply-line]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "The card shows the request number and its key details, and links to the request's requester view in Clavia."
  - pm:request-2026-11-25-teams-intake.md "It's the only card in the conversation with an action on it."
  - proto:teams-v1/teams.html "View in Clavia"
  - pm:request-2026-11-30-teams-message-boxes.md "also any thing that was changed in slack should be applied to teams too"
  - pm:request-2026-12-01-digest-and-assignment-by-email.md "Yes, add Due date (Recommended)"
  - pm:request-2026-12-02-teams-reply-hint.md "Hint back on the card"
```

How it looks: a card whose first line is the number and created, "RQ-2301 created", in bold; then
fields one per line, Request (the title), Type, Status, Assigned to, which reads Not assigned yet
until a lawyer has it, and, since 2026-12-01, Due date when the request has one, as in Slack
(dec.2026-12-01.the-teams-card-shows-the-due-date) (proto:teams-v1/teams.html "Assigned to"; proto:teams-v1/teams.html "Not assigned yet");
and one button, View, opening the requester view. From 2026-11-30 it had no small line at its
foot, as in Slack (dec.2026-11-30.teams-follows-every-slack-change). Since 2026-12-02, in a 1:1 chat
only, it ends again with one short line, in Clavia's own words, saying to use Reply on the card to
add anything, because a 1:1 chat has no thread and nothing else tells the person that Teams' Reply
sends their answer to this request (dec.2026-12-02.the-teams-card-says-to-use-reply-in-a-1-1-chat;
legal-request.route-teams-chat-reply). A card posted as a reply to a channel post has no such line:
the replies there are already the request's thread. The prototype's own words for the line are not
taken (proto:teams-v1/teams.html "Updates will follow in this thread. Reply here to add anything."). Since 2026-11-30 the two ways
to ask and the confirm before it are plain messages with no buttons, as in Slack. The prototype
redraws the card as the request moves; that is not taken.

## 3. Examples

```example
id: legal-request.post-request-created-message.x.a-channel-card-has-no-reply-line
rules: [legal-request.post-request-created-message.r.the-teams-card]
case: outside
states: []
given:
  - Omar posts an ask in the Teams channel Contracts desk and confirms with yes
when: RQ-2303 is raised
then:
  - the card RQ-2303 created goes as a reply to Omar's post, with its fields and the View button, and no line about Reply
  - read back: a reply Omar writes under his post goes to RQ-2303, as every reply in that thread does
proof: none
```


```example
id: legal-request.post-request-created-message.x.rq-2302-in-teams-with-a-due-date
rules: [legal-request.post-request-created-message.r.the-teams-card]
case: outside
states: []
given:
  - in her 1:1 chat with Clavia, Priya submits the request form asking for an NDA review due Friday, 18 December
when: RQ-2302 is raised
then:
  - Priya's 1:1 chat with Clavia gets one card, RQ-2302 created, with Request, Type, Status New, Assigned to Not assigned yet and Due date Friday, 18 December, and the View button
  - read back: View opens RQ-2302's requester view, which shows the same due date
proof: none
```


```example
id: legal-request.post-request-created-message.x.rq-2140-in-the-thread
rules: [legal-request.post-request-created-message.r.one-standard-message, legal-request.post-request-created-message.r.where-it-goes, legal-request.post-request-created-message.r.number-key-details-and-a-link, legal-request.post-request-created-message.r.which-key-details, legal-request.post-request-created-message.r.the-only-message-with-an-action]
case: outside
states: []
given:
  - Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November
when: the request-created message is posted
then:
  - Priya's thread shows a box titled RQ-2140 created, with one per line Request: NDA with Acme, Type: NDA, Status: New, Assigned to: Sam and Due date: 28 November, one View button to RQ-2140's requester view, and no line under it
  - read back: the link opens RQ-2140's requester view, and no later message from Clavia in the thread carries an action
proof: none
```

```example
id: legal-request.post-request-created-message.x.rq-2160-in-the-dm
rules: [legal-request.post-request-created-message.r.one-standard-message, legal-request.post-request-created-message.r.where-it-goes, legal-request.post-request-created-message.r.which-key-details]
case: outside
states: []
given:
  - Priya submitted the Slack form, Ask legal a question, and RQ-2160 was made with nobody assigned
when: the request-created message is posted
then:
  - Priya's direct message with Clavia shows "RQ-2160 created" in the same shape, with Assigned to Not assigned yet, and no Due date field
  - read back: the message is in Priya's direct message with Clavia and in no channel
proof: none
```

```example
id: legal-request.post-request-created-message.x.dan-has-no-user
rules: [legal-request.post-request-created-message.r.a-link-the-asker-cannot-open]
case: deleted-link
states: []
given:
  - Dan (dan@partner.example) has no platform user; RQ-2141 was raised from his thread
when: the request-created message is posted
then:
  - Dan's thread shows the message with the key details and no link
  - read back: Sam's later message to Dan reaches Dan's thread
proof: none
```

```example
id: legal-request.post-request-created-message.x.rq-2140-after-the-sharing-rule
rules: [legal-request.post-request-created-message.r.holds-only-what-everyone-may-see]
case: outside-must-not-hold
states: []
given:
  - RQ-2140, an NDA with Acme, was just raised from Priya's thread in #deal-acme
when: the request-created message is posted
then:
  - it shows Request, Type, Status, Assigned to and Due date, as before
  - read back: the message holds Priya's own title and type and nothing else that the requester view of RQ-2140 does not show
proof: none
```

```example
id: legal-request.post-request-created-message.x.rq-2202-by-mail
rules: [legal-request.post-request-created-message.r.by-mail-in-the-same-thread, legal-request.post-request-created-message.r.the-only-mail-with-the-link, legal-request.post-request-created-message.r.the-subject-holds-the-number, legal-request.post-request-created-message.r.every-mail-is-made-from-a-template, legal-request.post-request-created-message.r.the-same-templates-in-outlook-and-gmail, legal-request.post-request-created-message.r.the-shape-of-an-email, legal-request.post-request-created-message.r.how-an-email-is-formatted, legal-request.post-request-created-message.r.what-an-email-never-holds]
case: outside
states: []
given:
  - Omar mailed "Please review the attached Globex MSA" to legal@acme.example on Gmail, replied "yes", and RQ-2202 was raised, routed to Sam
when: the "request created" mail is sent
then:
  - Omar's mail thread gets a reply with the subject "RE: Please review the attached Globex MSA", as he sent it, with no request number
  - it is a plain email Clavia writes for this case: Hi Omar, an opening sentence naming RQ-2202, the details as **Request:**, **Type:**, **Status:** and **Assigned to:** bullets, View Request ↗ on its own line, and Kind regards, with the legal team's name; no table, no logo and no footer
  - Sam's later message to Omar in that thread keeps the same subject and also ends with View Request ↗
  - read back: View Request ↗ opens RQ-2202's requester view, and the plain-text version holds the same parts
proof: none
```

```example
id: legal-request.post-request-created-message.x.rq-2203-is-missing-two-things
rules: [legal-request.post-request-created-message.r.the-mail-asks-for-what-is-missing]
case: empty-input
states: []
given:
  - Lena's mail "Can legal review the reseller agreement?" had no file and named no counterparty, and RQ-2203 was raised
when: the "request created" mail is sent
then:
  - it lists two missing items, the agreement's file and the counterparty's name, and asks Lena to reply with them
  - read back: after Lena replies with Reseller.docx and "Northwind Traders", RQ-2203's page shows the document and the counterparty Northwind Traders
proof: none
```

```example
id: legal-request.post-request-created-message.x.two-requests-one-mail
rules: [legal-request.post-request-created-message.r.one-mail-for-several-requests, legal-request.post-request-created-message.r.the-subject-holds-the-number, legal-request.post-request-created-message.r.how-an-email-is-formatted]
case: outside
states: []
given:
  - one mail of Omar's raised RQ-2205 (the Globex NDA) and RQ-2206 (the Initech logo question)
when: the "request created" mail is sent
then:
  - one email goes, with RQ-2205 and RQ-2206 each under its own bold heading with its key details and its own View Request ↗, and the subject as Omar sent it
  - read back: Omar's thread holds one "request created" mail, not two
proof: none
```

```example
id: legal-request.post-request-created-message.x.ken-has-no-account
rules: [legal-request.post-request-created-message.r.a-mail-sender-with-no-account-gets-the-link]
case: who-may
states: []
given:
  - Ken (ken@acme.example) is in the company and has no account in the app; RQ-2208 was raised from his mail
when: the "request created" mail is sent
then:
  - it holds View Request ↗, linking to RQ-2208's requester view, as every later email about RQ-2208 does
  - read back: Ken opens the link, signs in, and sees what he is permitted to see of RQ-2208
proof: none
```

```example
id: legal-request.post-request-created-message.x.rq-2301-in-teams
rules: [legal-request.post-request-created-message.r.where-the-teams-card-goes, legal-request.post-request-created-message.r.the-teams-card]
case: outside
states: []
given:
  - in her 1:1 chat with Clavia, Priya opens the request form from Clavia's option and submits it, asking legal a question with no due date
when: RQ-2301 is raised
then:
  - Priya's 1:1 chat with Clavia gets one card, RQ-2301 created, with Request, Type, Status New and Assigned to Not assigned yet, no Due date as the request has none, the View button, and a last short line saying to use Reply on the card to add anything
  - no Teams channel gets anything
  - read back: View opens RQ-2301's requester view; the card is the only message in her chat with a button on it
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: the request has just been made, so nobody is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.post-request-created-message.k.same-time | same-time | legal-request.raise-from-channel.r.a-second-yes-raises-nothing-more |
| legal-request.post-request-created-message.k.copy | copy | n/a: a message is posted once per request; nothing is copied |
| legal-request.post-request-created-message.k.outside | outside | legal-request.post-request-created-message.r.one-standard-message |
| legal-request.post-request-created-message.k.who-may | who-may | legal-request.post-request-created-message.r.a-link-the-asker-cannot-open |
| legal-request.post-request-created-message.k.server-check | server-check | n/a: started only by the raising runs inside the channel connection; nobody calls it from a browser |
| legal-request.post-request-created-message.k.time | time | n/a: posted when the request is made |
| legal-request.post-request-created-message.k.empty-input | empty-input | legal-request.post-request-created-message.r.which-key-details |
| legal-request.post-request-created-message.k.deleted-link | deleted-link | legal-request.post-request-created-message.r.a-link-the-asker-cannot-open |
| legal-request.post-request-created-message.k.read-cap | read-cap | n/a: it reads the one request just made |
| legal-request.post-request-created-message.k.outside-value | outside-value | legal-request.post-request-created-message.r.number-key-details-and-a-link |
| legal-request.post-request-created-message.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.post-request-created-message.k.message-that-cannot-be-posted | message-that-cannot-be-posted | legal-request.raise-from-channel.r.a-made-request-whose-reply-fails |
| legal-request.post-request-created-message.k.who-receives | who-receives | legal-request.reply-to-mail-ask.r.the-reply-goes-to-everyone-on-the-mail |

## 7. Screen text that must match
None: the message is drawn in Slack or in the mail reader. The link opens screen.requester-portal, whose words are on feat.intake-requester-view.

## 8. Open questions

```question
id: q.legal-request-channel-which-key-details-the-message-shows
blocks: [legal-request.post-request-created-message.r.which-key-details]
ask: The request-created message shows the request number and its key details. Which details?
options: [the title, the type, who in legal has it (or Not assigned yet), the status, and the due date when there is one; the title and the type only; everything the requester view's header shows]
recommended: the title, the type, who in legal has it (or Not assigned yet), the status, and the due date when there is one
default_if_no_answer: the title, the type, who in legal has it (or Not assigned yet), the status, and the due date when there is one
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the title, the type, who in legal has it (or Not assigned yet), the status, and the due date when there is one"
```

```question
id: q.legal-request-channel-the-only-message-with-an-action
blocks: [legal-request.post-request-created-message.r.the-only-message-with-an-action]
ask: The request-created message is to be the only message in the thread with an action on it. Before the request exists, the same thread may already hold Clavia's two options (one of which, Fill in the request form, has to be a button, since Slack opens a form only from a press) and the confirm before raising. Which messages may carry an action?
options: [from the request-created message on, it is the only one with an action (its link to the requester view); the two options and the confirm before it keep their own buttons | no message but this one ever carries an action, so the confirm is answered by typing and the form option is a link | every message may carry actions, and this one carries the link]
recommended: from the request-created message on, it is the only one with an action (its link to the requester view); the two options and the confirm before it keep their own buttons
default_if_no_answer: from the request-created message on, it is the only one with an action (its link to the requester view); the two options and the confirm before it keep their own buttons
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "from the request-created message on, it is the only one with an action (its link to the requester view); the two options and the confirm before it keep their own buttons". The button under a general answer for saying it did not do (legal-request.answer-channel-ask.r.what-counts-as-a-no) comes before any request, so it keeps its button too
```

```question
id: q.legal-request-channel-a-link-the-asker-cannot-open
blocks: [legal-request.post-request-created-message.r.a-link-the-asker-cannot-open]
ask: The message links to the requester view, and that page lets in only the people its own who-may rule names. A sender the workspace has no user for (Apoorva Ankit ruled such asks are taken) cannot open it. What does that sender get?
options: [the same message with the link; the page refuses them as it refuses anybody it does not let in, and every update reaches them in the thread; the message with no link for them; a link that opens a read-only page for that sender alone]
recommended: the same message with the link; the page refuses them as it refuses anybody it does not let in, and every update reaches them in the thread
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the second option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "the message with no link for them". Carried by dec.2026-11-21.a-link-the-asker-cannot-open-is-left-out
```

```question
id: q.legal-request-channel-does-the-created-message-fit-the-sharing-rule
blocks: [legal-request.post-request-created-message.r.holds-only-what-everyone-may-see]
ask: Your 2026-11-23 words let Clavia share in Slack what is on the request's requester view. The request-created message shows the title, the type, who in legal has it, the status and the due date. The requester view names the number, the date sent, the due date, who has it and whether legal waits on the requester; the title and the type are not in that list. Does the message already fit your words?
options: [yes, it fits as it is: the title and the type are the asker's own ask, and the rest is on the requester view | it drops the title and the type in a channel, and keeps them in a direct message | in a channel, it shows only the number, the status and the link]
recommended: yes, it fits as it is: the title and the type are the asker's own ask, and the rest is on the requester view
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-23 - pm:answers.md "yes, it fits as it is: the title and the type are the asker's own ask, and the rest is on the requester view". Carried by dec.2026-11-23.the-request-created-message-fits-the-sharing-rule
```

```question
id: q.legal-request-mail-where-templates-live
blocks: [legal-request.post-request-created-message.r.where-templates-live]
ask: Every mail Clavia sends is made from a template, one per kind of mail, and their look and wording will be added later. Where are the templates kept: fixed in the app, or stored so a legal admin can change their wording later?
options: [fixed in the app, wording from the prototype, no admin editing | stored as rows a legal admin edits in Settings, starting from the prototype's wording | fixed in the app now, with admin editing added later]
recommended: fixed in the app, wording from the prototype, no admin editing
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
seen: chat 2026-11-24, Aashima Chopra "they would be added in prototype later"
seen: chat 2026-11-24, Aashima Chopra "will confirm this later"
seen: chat 2026-11-24, Aashima Chopra "will be added in the prototype later"
answer: overtaken by Nishtha Sharma's doc of 2026-12-01 - pm:request-2026-12-01-plain-email-format.md "Yes, my doc wins (Recommended)": every email is written freely in one plain format, so there are no templates to keep. Carried by dec.2026-12-01.emails-are-plain-and-written-freely
```

```question
id: q.legal-request-mail-a-sender-with-no-account-gets-the-link
blocks: [legal-request.post-request-created-message.r.a-mail-sender-with-no-account-gets-the-link]
ask: Your words say the "request created" mail has a link to the request's requester view. Nishtha Sharma ruled on 2026-11-21 that a sender with no user in the app gets the request-created message with no link, and on 2026-11-23 that the message to view more in Clavia carries its link for every asker, who signs in. A mail sender in the company with no account: does their "request created" mail have the link?
options: [yes: the link goes to every requester, and one with no account signs in and sees what they are permitted | no: no link for a sender with no user, as ruled on 2026-11-21]
recommended: yes: the link goes to every requester, and one with no account signs in and sees what they are permitted
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: the first option, the recommended one, Aashima Chopra on 2026-11-24 - pm:answers.md "Yes; they sign in". Carried by dec.2026-11-24.a-mail-sender-with-no-account-gets-the-link
```
