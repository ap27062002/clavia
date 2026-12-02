---
id: legal-request.answer-update-ask
kind: action
thing: legal-request
verb: read
title: Answer an ask for an update in the joined thread with who has the request and its status
feature: feat.intake-channels.scope.an-ask-for-an-update
who_may: [actor.channel]
started_from: []
started_by: [legal-request.notice-channel-ask, legal-request.route-teams-chat-reply]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-request.answer-update-ask.r.only-the-asker-is-answered -> legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered]
---

# Answer an ask for an update in the joined thread with who has the request and its status

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-answer-update-ask.md](../../answers/legal-request-answer-update-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). In the thread joined to their request, the person who asked
wants to know how it stands. Clavia replies in the thread with who has the request and its status.
Nothing is added to the request: the ask is not brought in as a reply line
(legal-activity.take-channel-reply). Section 7 of the 2026-11-21 request asks for this.

Since 2026-11-24 the same holds for a request raised from a mail: the requester replies in the mail
thread asking how it stands, and Clavia answers with one email, a plain email in its own words since
2026-12-01 (pm:request-2026-11-24-intake-by-email.md, section 6; dec.2026-12-01.emails-are-plain-and-written-freely).

Since 2026-12-01 a person who asks for their requests, by email, in Slack or in Teams, gets them
listed where they asked (dec.2026-12-01.all-my-requests-is-listed-where-asked,
legal-request.answer-update-ask.r.lists-a-persons-requests). The email that points to Clavia keeps its link,
which opens the request in Clavia and not the requester view (dec.2026-11-24.the-view-in-clavia-email-keeps-its-link,
legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link).

## 2. Rules

#### legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status · An ask for an update is answered with who has the request and its status
**When** the person who asked wants to know how their request stands, in its joined thread, **the system shall** answer there with who has the request and its status.

```rule
id: legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status
ears: event
uses: [legal-request.f.assignee-name, legal-request.f.status, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-28.plain-chat-messages-read-like-a-person
questions: []
examples: [legal-request.answer-update-ask.x.priya-asks-for-news]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status. Nothing is added to the request."
  - pm:request-2026-11-28-slack-message-formats.md "Sam has it, and it's in progress."
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
```

How it looks, since 2026-11-28: one plain sentence, as a person would say it, such as Sam has it, and
it's in progress., with no request number inside the request's own thread; with no lawyer on it,
It's with legal, but nobody has picked it up yet.
(legal-request.answer-update-ask.r.who-has-it-when-nobody-does,
dec.2026-11-28.plain-chat-messages-read-like-a-person). In a direct message or chat with several
requests, the sentence starts with the request number. Until then it was the line RQ-2140 · With
Sam · Negotiation, or Unassigned in the middle. In Slack it has no box, no title and no button, since the thread already is the request
(pm:request-2026-11-28-slack-message-formats.md "Inside the request's own thread: one plain line.").

#### legal-request.answer-update-ask.r.adds-nothing · An ask for an update adds nothing to the request
**When** the person who asked asks for an update in a joined thread, **the system shall** write nothing on the request, and **shall not** bring the ask in as a reply line.

```rule
id: legal-request.answer-update-ask.r.adds-nothing
ears: event
uses: [legal-activity.f.ev]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-update-ask.x.priya-asks-for-news]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status. Nothing is added to the request."
```

#### legal-request.answer-update-ask.r.reads-only-the-joined-request · It reads only the request joined to that thread
**When** an ask for an update is answered, **the system shall** read only the one request whose thread map names that thread, and **shall** say nothing of any other request.

```rule
id: legal-request.answer-update-ask.r.reads-only-the-joined-request
ears: event
uses: [legal-request.f.thread]
cases: [scope]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-update-ask.x.priya-asks-for-news]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status."
```

#### legal-request.answer-update-ask.r.what-counts-as-an-ask-for-an-update · An ask for an update is told from an answer for legal by Clavia's reading
**When** the person who asked writes in a joined thread, **the system shall** let Clavia's reading decide whether the line is an ask for an update, which it answers, or an answer for legal, which it passes on to legal-activity.take-channel-reply.

```rule
id: legal-request.answer-update-ask.r.what-counts-as-an-ask-for-an-update
ears: event
uses: [legal-request.f.thread]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-what-counts-as-an-ask-for-an-update]
level: edge
examples: [legal-request.answer-update-ask.x.an-answer-and-a-question]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status."
  - pm:answers.md "Clavia's reading decides"
```

#### legal-request.answer-update-ask.r.who-has-it-when-nobody-does · Who has it is the lawyer's first name, or that nobody has picked it up yet, with the status in plain words
**When** Clavia answers an ask for an update, **the system shall** say, in Clavia's own words, who has the request by the lawyer's first name, or, when no lawyer has it, that it is with legal but nobody has picked it up yet, and give its status in plain words from the word legal's list uses. For example: Sam has it, and it's in progress.; It's with legal, but nobody has picked it up yet.

```rule
id: legal-request.answer-update-ask.r.who-has-it-when-nobody-does
ears: event
uses: [legal-request.f.assignee, legal-request.f.delegated-to, legal-request.f.status]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-28.plain-chat-messages-read-like-a-person
questions: [q.legal-request-channel-who-has-it-when-nobody-does]
examples: [legal-request.answer-update-ask.x.nobody-has-it-yet]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status."
  - pm:answers.md "the lawyer's name or Unassigned, and the status as legal's list names it"
  - pm:request-2026-11-28-slack-message-formats.md "It's with legal, but nobody has picked it up yet."
  - pm:answers.md "All 13, in a natural, human tone, and the request number is dropped inside the request's own thread"
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
```

#### legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered · Anybody who asks in the request's thread gets the same status line
**When** an ask for an update in a joined Slack thread, in the replies to a request's Teams post, or in a request's mail thread, comes from anybody but its requester, **the system shall** give them the same one status line as the requester gets, on the deal team or not; no pop-up offers them to the deal team any more (legal-activity.take-channel-reply.r.someone-else-is-always-added).

```rule
id: legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-28.anybody-in-the-thread-gets-the-status-line
questions: [q.legal-request-channel-who-else-writes-in-the-thread, q.legal-request-channel-someone-else-asks-for-an-update]
level: edge
examples: [legal-request.answer-update-ask.x.ken-asks-for-news, legal-request.answer-update-ask.x.priya-asks-for-news, legal-request.answer-update-ask.x.joe-asks-how-it-stands-by-mail]
proofs: [proof.anybody-in-the-thread-gets-the-status-line]
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If the requester asks for an update, Clavia replies with who has the request and its status."
  - pm:answers.md "the reply is added to the request as coming from them, and they get the note only they see"
  - pm:answers.md "yes: anybody who asks in the request's thread gets the same one status line, as the Slack doc shows"
  - pm:request-2026-11-30-teams-message-boxes.md "also any thing that was changed in slack should be applied to teams too"
  - pm:request-2026-12-01-plain-email-format.md "Anyone gets status, Move-back with reason, Unclear yes asked again"
```

Until 2026-11-28 somebody off the deal team was offered to it and not answered. Nishtha Sharma
settled it on 2026-11-28 (dec.2026-11-28.anybody-in-the-thread-gets-the-status-line): anybody who
asks gets the line, and the ask adds nothing (legal-request.answer-update-ask.r.adds-nothing). What
the line may say is still held to the requester view
(legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request).

### Added on 2026-11-23: what Clavia says about a request in Slack

On 2026-11-23 the PM Nishtha Sharma said, in the revised version of her request,
what Clavia may say in Slack about an intake request (pm:request-2026-11-23-what-clavia-shares-in-slack.md).
It covers requests alone. Playbook questions, and questions on what a signed contract says, still get
their answer unchecked (legal-request.answer-channel-ask.r.no-check-on-who-hears). The two
rules her words plainly settle are `decided`. The words of the message, the channels it covers, and
how a request ask is told from a general one were asked, and she answered each on a card the same
day.

#### legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request · About a request, Clavia says in Slack only what its requester view shows
**When** Clavia replies in Slack, in a channel or in a direct message with Clavia, about an intake request, **the system shall** say only what that request's requester view shows, and **shall** keep everything else about the request inside the app.

```rule
id: legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request
ears: event
uses: [legal-request.f.assignee-name, legal-request.f.status]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.what-clavia-shares-in-slack
examples: [legal-request.answer-update-ask.x.priya-asks-what-legal-noted]
proofs: []
sources:
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "Confidential information for a intake request never leaves the app. This applies in channels and in direct messages with Clavia."
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "In Slack, Clavia replies with information only if it can be seen by everyone for a request:"
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "what’s on the request’s requester view;"
```

This changes none of the earlier rulings. Who has a request and its status are on the requester view
(feat.intake-requester-view.scope.what-it-shows), so the answer to an ask for an update fits it; the
updates posted to the thread already hold nothing the requester view does not show
(legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-posted). Where it met
an earlier ruling, she settled it on 2026-11-23: a document legal shares posts no update and no file
(legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either), legal's tagged message
goes as written (legal-activity.send-reply-to-channel.r.a-tagged-message-and-what-clavia-shares),
and the request-created message fits as it is (legal-request.post-request-created-message.r.holds-only-what-everyone-may-see).

#### legal-request.answer-update-ask.r.a-confidential-ask-is-pointed-to-clavia · An ask for what the requester view does not show gets a message to view it in Clavia
**If** an ask in Slack wants something of a request that is not on its requester view, **then the system shall** give none of it, and **shall** reply with a message to view it in Clavia instead.

```rule
id: legal-request.answer-update-ask.r.a-confidential-ask-is-pointed-to-clavia
ears: unwanted
uses: [legal-request.f.submitter]
cases: [outside-must-not-hold, who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.what-clavia-shares-in-slack
examples: [legal-request.answer-update-ask.x.priya-asks-what-legal-noted]
proofs: []
sources:
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "If someone asks for confidential info in intake then they will get a message to view in clavia"
```

Nothing is added to the request (legal-request.answer-update-ask.r.adds-nothing). What the message
says, and its link, is legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says.

#### legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says · What the message to view it in Clavia says, and where its link goes
**When** Clavia replies with the message to view it in Clavia, in Slack or Teams, **the system shall** say, in Clavia's own words, that it cannot share that there, giving as the reason, in a channel or a chat with others, that not everyone in it may see it, and that it can be viewed in Clavia, with the words for viewing it in Clavia as the link; for example: I can't share that here, as not everyone in this chat can see it. You can view it in Clavia., or in a direct message or 1:1 chat with Clavia, I can't share that here. You can view it in Clavia.; to the request in Clavia, where the person sees only what their permissions allow, and **shall** give the same link to an asker with no account, who signs in to see whatever they are permitted.

```rule
id: legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says
ears: event
uses: [legal-request.f.submitter]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-11-28.plain-chat-messages-read-like-a-person
questions: [q.legal-request-channel-what-the-view-in-clavia-message-says, q.legal-request-channel-the-view-in-clavia-link-for-a-sender-with-no-account]
feature: feat.intake-channels.scope.what-clavia-shares-in-slack
examples: [legal-request.answer-update-ask.x.priya-asks-what-legal-noted, legal-request.answer-update-ask.x.omar-with-no-account-asks-what-legal-noted]
proofs: []
sources:
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "If someone asks for confidential info in intake then they will get a message to view in clavia"
  - pm:answers.md "This includes information that not everyone has permission to see. Open it in Clavia. - with a link to the request in Clavia, where the person sees only what their permissions allow"
  - pm:answers.md "View in Clavia. Now if they need to create an account they will sign in and see the whatever they are permitted."
  - pm:request-2026-11-28-slack-message-formats.md "I can't share that here, as not everyone in this chat can see it. You can view it in Clavia."
  - pm:answers.md "Teams too, not email"
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
```

Until 2026-11-28 it read This includes information that not everyone has permission to see. Open it
in Clavia. (dec.2026-11-23.the-view-in-clavia-message-links-every-asker, worded anew by
dec.2026-11-28.plain-chat-messages-read-like-a-person). A direct message with Clavia has nobody else
in it, so there the words drop "as not everyone in this chat can see it". The email keeps the old
words (legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link).

The link is the same for everybody. This differs from the request-created message, which leaves the
link out for a sender with no user (dec.2026-11-21.a-link-the-asker-cannot-open-is-left-out); her
2026-11-23 words speak of the message to view it in Clavia only, so that ruling stands for the
request-created message.

#### legal-request.answer-update-ask.r.a-request-ask-is-told-from-a-general-one · How Clavia tells an ask about a request from a general question
**When** an ask in Slack could be about an intake request or a general question — a question about a playbook or a signed contract that names a request, or one asked in a request's joined thread — **the system shall** give none of a request's internal information, such as legal's internal comments or the request's documents as attachments, and reply with the message to view it in Clavia instead; and **shall** answer everything else, a general question about a playbook or a signed contract among it, wherever it is asked.

```rule
id: legal-request.answer-update-ask.r.a-request-ask-is-told-from-a-general-one
ears: event
uses: [legal-request.f.thread]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-11-23.internal-notes-and-documents-never-reach-the-asker
questions: [q.legal-request-channel-a-request-ask-or-a-general-one]
feature: feat.intake-channels.scope.what-clavia-shares-in-slack
examples: [legal-request.answer-update-ask.x.priya-asks-the-cap-in-rq-2140s-thread]
proofs: []
sources:
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "For any general query like playbook and other signed contracts user will get the reply. So nothing will be checked for that ."
  - pm:answers.md "Any question about about internal info for an intake like internal comments by legal teams or any documents as attachments does not reach the user. Else everything can be answered."
```

Her "internal info" is what the requester view does not show
(legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request); legal's internal
comments and the request's documents are her examples of it.

#### legal-request.answer-update-ask.r.the-same-in-teams-and-mail · The rule holds in Teams and in mail too
**When** Clavia replies about an intake request in Teams, or in a mail reply from Outlook or Gmail, **the system shall** hold to legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request as in Slack, with the same message to view it in Clavia.

```rule
id: legal-request.answer-update-ask.r.the-same-in-teams-and-mail
ears: event
uses: [legal-request.f.source]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-11-23.the-sharing-rule-covers-every-channel-and-mailbox
questions: [q.legal-request-channel-which-channels-the-sharing-rule-covers]
feature: feat.intake-channels.scope.what-clavia-shares-in-slack
examples: [legal-request.answer-update-ask.x.kim-asks-by-mail]
proofs: []
sources:
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "Confidential information for a intake request never leaves the app. This applies in channels and in direct messages with Clavia."
  - pm:answers.md "every channel and mailbox: Slack, Teams, Outlook and Gmail, with the same message to view it in Clavia"
```

### Added on 2026-11-24: an ask for an update by email

Aashima Chopra, as PM, said on 2026-11-24 that an ask for an update in a request's mail thread is
answered the same as in Slack, in Outlook and Gmail alike (pm:request-2026-11-24-intake-by-email.md).
Who has it and its status, adding nothing, is already
legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status and
legal-request.answer-update-ask.r.adds-nothing. Below is the email it goes out as.

#### legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email · An ask for an update by mail is answered with one plain email
**When** anybody on the mail, the person who asked or anybody else on it, asks for an update in the mail thread of a request, **the system shall** reply in that thread, to everyone on the mail, with one plain email Clavia writes, naming the request number in its body, with **Status:** and **Assigned to:** bullets, Not assigned yet when nobody has it, and View Request ↗, and **shall** send no passed-on email for it.

```rule
id: legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email
ears: event
uses: [legal-request.f.assignee-name, legal-request.f.status, legal-request.f.thread, legal-request.f.source]
cases: [outside, outside-value]
states: []
status: decided
decision: dec.2026-12-01.email-takes-four-slack-behaviours
questions: []
feature: feat.intake-channels.scope.mail-an-ask-for-an-update
examples: [legal-request.answer-update-ask.x.kim-asks-how-it-stands-by-mail, legal-request.answer-update-ask.x.joe-asks-how-it-stands-by-mail]
proofs: [proof.mail-update-ask-gets-one-email-to-everyone]
sources:
  - pm:request-2026-11-24-intake-by-email.md "If the requester asks for an update, Clavia replies with who has the request and its status."
  - pm:request-2026-11-24-intake-by-email.md "Nothing is added to the request."
  - pm:request-2026-11-24-intake-by-email.md "Clavia replies to everyone on the email;"
  - pm:answers.md "everyone on the mail, as reply-all"
  - pm:request-2026-12-01-plain-email-format.md "**When listing facts about a request**, such as status, lawyer or due date: a bullet list, one fact per line, written as **Label:** value."
  - pm:request-2026-12-01-plain-email-format.md "Anyone gets status, Move-back with reason, Unclear yes asked again"
```

Since 2026-12-01 anybody on the mail who asks gets the status email, as in Slack and Teams
(dec.2026-12-01.email-takes-four-slack-behaviours, legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered). Any
other reply-all from somebody copied still only lands on Activity under their own name
(legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name); copied people
are not added to anything.

#### legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link · The email that points to Clavia keeps its link to the request in Clavia
**If** an ask by mail wants something of a request that is not on its requester view, **then the system shall** reply with one plain email, in Clavia's own words, saying it cannot share that by email and that it can be seen in Clavia, with View Request ↗ linking to the request in Clavia, which opens the request in Clavia and not the requester view.

```rule
id: legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link
ears: unwanted
uses: [legal-request.f.submitter, legal-request.f.thread]
cases: [outside-must-not-hold, outside-value]
states: []
status: decided
decision: dec.2026-11-24.the-view-in-clavia-email-keeps-its-link
questions: [q.legal-request-mail-the-view-in-clavia-link-in-a-mail]
feature: feat.intake-channels.scope.mail-an-ask-for-an-update
examples: [legal-request.answer-update-ask.x.kim-asks-what-legal-noted-by-mail, legal-request.answer-update-ask.x.kim-asks-how-it-stands-by-mail]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "It's the only email in the thread with a link like this."
  - pm:request-2026-12-01-plain-email-format.md "Clavia should **write freely**."
  - pm:answers.md "Keep it, as a link to the request in Clavia"
```

The message and its link for every asker are dec.2026-11-23.the-view-in-clavia-message-links-every-asker,
and it holds in mail too (dec.2026-11-23.the-sharing-rule-covers-every-channel-and-mailbox). Since
2026-12-01 every email about a request ends with View Request ↗
(dec.2026-12-01.every-email-about-a-request-links-to-it); here it opens the request in Clavia, as
dec.2026-11-24.the-view-in-clavia-email-keeps-its-link says, and the words are Clavia's own.
legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says stands as it is.

### Added on 2026-12-01: a person's list of their requests, by email, in Slack and in Teams

Nishtha Sharma's doc of 2026-12-01 lists all of someone's requests when they ask, and on cards she
asked for it in Slack and Teams too, chosen from their words, and replied where asked (dec.2026-12-01.all-my-requests-is-listed-where-asked).
It is a different ask from an ask for an update about one request
(legal-request.answer-update-ask.r.reads-only-the-joined-request), which stays as it is.

#### legal-request.answer-update-ask.r.lists-a-persons-requests · A person who asks for their requests gets them listed, each with what the requester view shows
**When** a person asks Clavia for their requests, by email, in Slack or in Teams, **the system shall** list the requests they submitted, each with its number and title and, as its requester view shows them, its status, who has it (Not assigned yet when nobody does) and its due date (Not given when there is none), and nothing the requester view does not show.

```rule
id: legal-request.answer-update-ask.r.lists-a-persons-requests
ears: event
uses: [legal-request.f.submitter, legal-request.f.number, legal-request.f.title, legal-request.f.status, legal-request.f.assignee-name, legal-request.f.due]
cases: [outside, empty-input, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-01.all-my-requests-is-listed-where-asked
questions: []
feature: feat.intake-channels.scope.all-my-requests
examples: [legal-request.answer-update-ask.x.kim-asks-for-all-her-requests, legal-request.answer-update-ask.x.omar-has-none]
proofs: [proof.all-my-requests-by-email-lists-ten-and-links-the-rest]
sources:
  - pm:request-2026-12-01-plain-email-format.md "list them as in my doc and also apply this change for slack, teams"
  - pm:request-2026-12-01-plain-email-format.md "**Listing all of someone's requests:** sort them by due date, soonest first."
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "In Slack, Clavia replies with information only if it can be seen by every"
```

"Theirs" is the requests they submitted (legal-request.f.submitter). What each line holds is held to
the requester view (legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request).
A person with none gets one plain message or email saying they have no requests with legal yet.

#### legal-request.answer-update-ask.r.which-requests-are-listed · Which requests go in the list is read from the person's words
**When** a person asks for their requests, **the system shall** read from their words and the context which ones they mean: all of them when they say all, only the open ones when they say open, and so on, as Clavia judges from the message.

```rule
id: legal-request.answer-update-ask.r.which-requests-are-listed
ears: event
uses: [legal-request.f.status, legal-request.f.submitter]
cases: [scope]
states: []
status: decided
decision: dec.2026-12-01.all-my-requests-is-listed-where-asked
questions: []
level: edge
feature: feat.intake-channels.scope.all-my-requests
examples: [legal-request.answer-update-ask.x.kim-asks-for-all-her-requests]
proofs: [proof.all-my-requests-by-email-lists-ten-and-links-the-rest]
sources:
  - pm:request-2026-12-01-plain-email-format.md "depends on the message, if they say all list all, if they say open list only open. Understand the context from the message"
```

#### legal-request.answer-update-ask.r.the-list-is-sorted-and-capped · The list runs soonest due first, shows at most 10, says how many there are and which 10 these are, and ends with View All Requests ↗
**When** Clavia lists a person's requests, **the system shall** sort them by due date, soonest first, with those that have no due date last, and show the first 10; and, when there are more than 10, **shall** say before the list how many there are in all and that these are the 10 due soonest, and end with View All Requests ↗, which opens the Intake list showing the requests they raised, Submitted by them: a link in an email, a button in Slack and Teams.

```rule
id: legal-request.answer-update-ask.r.the-list-is-sorted-and-capped
ears: event
uses: [legal-request.f.due, legal-request.f.submitter]
cases: [read-cap, outside-value]
states: []
status: decided
decision: dec.2026-12-02.a-long-list-says-how-many-and-which-ten
questions: [q.legal-request-channel-which-page-view-all-requests-opens]
level: edge
feature: feat.intake-channels.scope.all-my-requests
examples: [legal-request.answer-update-ask.x.kim-asks-for-all-her-requests]
proofs: [proof.all-my-requests-by-email-lists-ten-and-links-the-rest]
sources:
  - pm:request-2026-12-01-plain-email-format.md "If there are more than 10, show the first 10 and end with **View All Requests ↗**."
  - pm:request-2026-12-01-plain-email-format.md "**All requests:** the text is exactly **View All Requests ↗**."
  - pm:request-2026-12-01-plain-email-format.md "they can view intake list. According to permissions in intake I think they should be able to view the intake they raise"
  - pm:request-2026-12-02-my-requests-count.md "when no of requets are more show 10 and also show how many are present and say something about which 10 are these"
  - pm:request-2026-12-02-my-requests-count.md "Due soonest (Recommended)"
```

How it looks, an example only, in Clavia's own words: You have 23 open requests. Here are the 10 due
soonest. Then the 10, then View All Requests ↗. With 10 or fewer, Clavia lists them all and says
nothing about which ones (dec.2026-12-02.a-long-list-says-how-many-and-which-ten).

View All Requests ↗ opens the Intake list filtered to Submitted by the person, as Nishtha Sharma
answered (dec.2026-12-01.view-all-requests-opens-the-intake-list). Whether a person who is not on the legal team may open the Intake list at
all was asked as q.feat-intake-list-a-requester-sees-their-own, and she answered yes, only their own
(dec.2026-12-01.a-requester-sees-their-own-on-the-intake-list).

#### legal-request.answer-update-ask.r.the-list-goes-where-it-was-asked · The list goes where it was asked, even in a Slack or Teams channel
**When** a person asks for their requests, **the system shall** reply where they asked: in the mail thread, in the direct message or 1:1 chat, or in the Slack or Teams channel or thread, where everybody there reads it; in an email each request has its own bold heading, details and View Request ↗; in Slack and Teams several requests go in a box titled Your requests, one in a box titled Your request, each line with its View button, and none in a plain message.

```rule
id: legal-request.answer-update-ask.r.the-list-goes-where-it-was-asked
ears: event
uses: [legal-request.f.thread, legal-request.f.source]
cases: [outside, who-receives]
states: []
status: decided
decision: dec.2026-12-01.all-my-requests-is-listed-where-asked
questions: []
feature: feat.intake-channels.scope.all-my-requests
examples: [legal-request.answer-update-ask.x.kim-asks-for-all-her-requests, legal-request.answer-update-ask.x.priya-asks-in-deal-acme]
proofs: [proof.all-my-requests-in-a-slack-channel-is-a-box-everyone-reads]
sources:
  - pm:request-2026-12-01-plain-email-format.md "Reply where asked"
  - pm:request-2026-11-28-slack-message-formats.md "13. Four cases:"
  - pm:request-2026-12-01-plain-email-format.md "each one gets its own bold heading (request number and name), its own details and its own View Request ↗."
```

This is a privacy door she decided: in a channel, everybody in it reads the titles, status, lawyer
and due dates of that person's requests (dec.2026-12-01.all-my-requests-is-listed-where-asked).

### Added on 2026-11-25: an ask for an update in Teams

#### legal-request.answer-update-ask.r.where-the-answer-goes-in-teams · In Teams, the answer goes as a reply to the request's post, or in the 1:1 chat naming the request
**When** the requester asks for an update on a request raised from Teams, by replying to the request's post in a channel or by Teams' Reply on one of Clavia's messages about it in a 1:1 chat (legal-request.route-teams-chat-reply), **the system shall** reply there with who has the request and its status, naming the request in a 1:1 chat, and add nothing to the request.

```rule
id: legal-request.answer-update-ask.r.where-the-answer-goes-in-teams
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.teams-the-requester-answers
examples: [legal-request.answer-update-ask.x.priya-asks-in-her-teams-chat]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Clavia replies with who has the request and its status. Nothing is added to the request."
  - pm:request-2026-11-25-teams-intake.md "in a 1:1 chat, in the chat itself, naming the request."
  - proto:teams-v1/teams.html "Not assigned yet"
```

How it looks, since 2026-11-28: the same plain sentence as in Slack
(dec.2026-11-28.plain-chat-messages-read-like-a-person); in a 1:1 chat, where the line names the
request, it starts with the request number, such as RQ-2302: Sam has it, and it's in progress. Until
then it was "RQ-2302 · With Sam · In progress" (proto:teams-v1/teams.html "Not assigned yet"). An ask for what the requester view does not show
gets the message to view it in Clavia, as in Slack
(legal-request.answer-update-ask.r.the-same-in-teams-and-mail). Anybody who asks in the replies to the
request's post gets the same line as the requester
(legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered); a 1:1 chat has only
the requester in it.

## 3. Examples

```example
id: legal-request.answer-update-ask.x.priya-asks-for-news
rules: [legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status, legal-request.answer-update-ask.r.adds-nothing, legal-request.answer-update-ask.r.reads-only-the-joined-request, legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme, is assigned to Sam and is in Negotiation; Priya also has RQ-2133
when: Priya writes "any update?" in the thread
then:
  - Clavia replies in one plain sentence that Sam has it and it is in negotiation, with no request number; for example: Sam has it, and it's in negotiation.
  - nothing is said of RQ-2133
  - read back: RQ-2140's Activity tab holds no new line
proof: none
```

```example
id: legal-request.answer-update-ask.x.an-answer-and-a-question
rules: [legal-request.answer-update-ask.r.what-counts-as-an-ask-for-an-update]
case: empty-input
states: []
given:
  - Sam asked Priya for Acme's draft on RQ-2140
when: Priya writes "attached - and where are we on this?" with the Word file of Acme's draft
then:
  - the line is passed on to legal-activity.take-channel-reply, so Sam sees it with the file
  - read back: RQ-2140's Activity tab holds Priya's line
proof: none
```

```example
id: legal-request.answer-update-ask.x.nobody-has-it-yet
rules: [legal-request.answer-update-ask.r.who-has-it-when-nobody-does]
case: empty-input
states: []
given:
  - RQ-2160 has no assignee and is New
when: Priya asks "any news?" in her direct message with Clavia
then:
  - Clavia replies, naming RQ-2160, that it is with legal but nobody has picked it up yet
  - read back: RQ-2160's Activity tab holds no new line
proof: none
```

```example
id: legal-request.answer-update-ask.x.ken-asks-for-news
rules: [legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered]
case: who-may
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Ken, who did not ask and is not on RQ-2140's deal team, writes "status?" in the thread
then:
  - Clavia replies with the same kind of sentence, that Sam has it and it is in progress
  - read back: RQ-2140's Activity tab gains no line from Ken's ask
proof: none
```

```example
id: legal-request.answer-update-ask.x.priya-asks-what-legal-noted
rules: [legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request, legal-request.answer-update-ask.r.a-confidential-ask-is-pointed-to-clavia, legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says]
case: outside-must-not-hold
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme; Sam wrote an internal note "their cap is too low, push back"
when: Priya writes "what does legal think of Acme's cap?" in the thread
then:
  - Clavia replies that it cannot share that in the channel, as not everyone there may see it, with a link to view RQ-2140 in Clavia, and no word of Sam's note
  - read back: #deal-acme holds nothing of the note, and RQ-2140's Activity holds no new line
proof: none
```

```example
id: legal-request.answer-update-ask.x.omar-with-no-account-asks-what-legal-noted
rules: [legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says]
case: outside-value
states: []
given:
  - RQ-2171's requester Omar has no account in the app
when: Omar asks in the request's thread what legal wrote about the start date
then:
  - Clavia replies with the message to view it in Clavia and its link to RQ-2171; Omar, with no account, is asked to sign in when he opens it, and then sees only what he is permitted
  - read back: the thread holds the link and nothing of legal's notes
proof: none
```

```example
id: legal-request.answer-update-ask.x.priya-asks-the-cap-in-rq-2140s-thread
rules: [legal-request.answer-update-ask.r.a-request-ask-is-told-from-a-general-one]
case: outside-must-not-hold
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme; the signed Acme MSA caps liability at 1x fees
when: Priya writes in RQ-2140's thread "what is the liability cap in our signed Acme MSA?"
then:
  - Clavia answers that the signed Acme MSA caps liability at 1x fees, since a question about a signed contract is no internal information of RQ-2140
  - read back: the reply holds no internal comment of legal's and no document of RQ-2140
proof: none
```

```example
id: legal-request.answer-update-ask.x.kim-asks-by-mail
rules: [legal-request.answer-update-ask.r.the-same-in-teams-and-mail]
case: outside-must-not-hold
states: []
given:
  - RQ-2175 came from Kim's mail to legal's Gmail mailbox
when: Kim replies on the thread "what did legal say about the notice address?"
then:
  - Clavia's reply holds only what RQ-2175's requester view shows, and gives the message to view it in Clavia for the rest
  - read back: the mail thread holds no internal note of legal's
proof: none
```

```example
id: legal-request.answer-update-ask.x.kim-asks-how-it-stands-by-mail
rules: [legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email, legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link]
case: outside
states: []
given:
  - RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with Joe on Cc; Sam has it and it is in Drafting
when: Kim replies in the thread "any news on this?"
then:
  - one plain email goes reply-all to Kim and Joe, with the subject as Kim sent it, Re: NDA for Kestrel, naming RQ-2190 and giving **Status:** Drafting and **Assigned to:** Sam, then View Request ↗
  - no passed-on email is sent
  - read back: RQ-2190's Activity tab holds no new line, and the mail thread holds the one answer
proof: none
```

```example
id: legal-request.answer-update-ask.x.kim-asks-what-legal-noted-by-mail
rules: [legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link]
case: outside-must-not-hold
states: []
given:
  - RQ-2190 was raised from Kim's mail to legal's Gmail mailbox; Sam wrote an internal note on it
when: Kim replies "what did legal say about the cap?"
then:
  - one plain email says, in Clavia's words, that it cannot share that by email and it can be seen in Clavia, with View Request ↗ linking to RQ-2190 in Clavia, and none of Sam's note
  - read back: the mail thread holds no words of Sam's note, and RQ-2190's Activity tab holds no new line
proof: none
```

```example
id: legal-request.answer-update-ask.x.priya-asks-in-her-teams-chat
rules: [legal-request.answer-update-ask.r.where-the-answer-goes-in-teams]
case: outside
states: []
given:
  - RQ-2302 came from Priya's 1:1 chat with Clavia; Sam has it, In progress
when: Priya uses Teams' Reply on RQ-2302's card and writes "any update?"
then:
  - Clavia replies in the chat, naming RQ-2302, that Sam has it and it is in progress
  - read back: RQ-2302's Activity holds no new line
proof: none
```

```example
id: legal-request.answer-update-ask.x.kim-asks-for-all-her-requests
rules: [legal-request.answer-update-ask.r.lists-a-persons-requests, legal-request.answer-update-ask.r.which-requests-are-listed, legal-request.answer-update-ask.r.the-list-is-sorted-and-capped, legal-request.answer-update-ask.r.the-list-goes-where-it-was-asked]
case: outside
states: []
given:
  - Kim submitted 13 requests, 9 open and 4 done, 2 of them with no due date
when: Kim mails legal's mailbox "what are all my requests?"
then:
  - one plain email says she has 13 requests and that these are the 10 due soonest, then lists those 10, soonest due first, each under its own bold heading with its number and title, **Status:**, **Assigned to:** and **Due:** bullets and View Request ↗, then View All Requests ↗
  - had she written "my open requests", only the 9 open ones would be listed, all of them
  - read back: the list holds no internal note, and no request of anybody else
proof: proof.all-my-requests-by-email-lists-ten-and-links-the-rest
```

```example
id: legal-request.answer-update-ask.x.priya-asks-in-deal-acme
rules: [legal-request.answer-update-ask.r.the-list-goes-where-it-was-asked]
case: outside
states: []
given:
  - Priya submitted RQ-2140 and RQ-2133, both open
when: Priya writes "@Clavia what are my open requests?" in #deal-acme
then:
  - Clavia replies in #deal-acme with a box titled Your requests, one line for each request with its status, lawyer and due date and a View button
  - read back: everybody in #deal-acme can read the box
proof: proof.all-my-requests-in-a-slack-channel-is-a-box-everyone-reads
```

```example
id: legal-request.answer-update-ask.x.omar-has-none
rules: [legal-request.answer-update-ask.r.lists-a-persons-requests]
case: empty-input
states: []
given:
  - Omar has submitted no request
when: Omar asks Clavia in his direct message "what are my requests?"
then:
  - Clavia replies with one plain message saying he has no requests with legal yet
  - read back: the Intake list is unchanged
proof: none
```

```example
id: legal-request.answer-update-ask.x.joe-asks-how-it-stands-by-mail
rules: [legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email, legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered]
case: who-may
states: []
given:
  - RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with Joe on Cc; Joe is not on its deal team; Sam has it and it is in Drafting
when: Joe replies to everyone "where is this at?"
then:
  - one plain email goes reply-all to Kim and Joe, naming RQ-2190 with its status and who has it, and View Request ↗
  - read back: RQ-2190's Activity tab holds no new line, and Joe is still not on its deal team
proof: proof.anybody-on-the-mail-gets-the-status-email
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: answering reads the request and moves nothing on it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.answer-update-ask.k.same-time | same-time | legal-request.notice-channel-ask.r.a-second-delivery-does-nothing |
| legal-request.answer-update-ask.k.copy | copy | n/a: nothing is written, so nothing can be copied |
| legal-request.answer-update-ask.k.outside | outside | legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status |
| legal-request.answer-update-ask.k.who-may | who-may | legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered |
| legal-request.answer-update-ask.k.server-check | server-check | n/a: started only inside the channel connection; nobody calls it from a browser |
| legal-request.answer-update-ask.k.time | time | n/a: it answers with the request as it stands when asked |
| legal-request.answer-update-ask.k.empty-input | empty-input | legal-request.answer-update-ask.r.who-has-it-when-nobody-does |
| legal-request.answer-update-ask.k.deleted-link | deleted-link | legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing |
| legal-request.answer-update-ask.k.scope | scope | legal-request.answer-update-ask.r.reads-only-the-joined-request |
| legal-request.answer-update-ask.k.read-cap | read-cap | legal-request.answer-update-ask.r.the-list-is-sorted-and-capped |
| legal-request.answer-update-ask.k.outside-value | outside-value | legal-request.answer-update-ask.r.who-has-it-when-nobody-does |
| legal-request.answer-update-ask.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.answer-update-ask.k.who-receives | who-receives | legal-request.answer-update-ask.r.a-mail-ask-is-answered-by-one-email |

## 7. Screen text that must match
None: the answer is drawn in Slack or in the mail, not in the app.

## 8. Open questions

```question
id: q.legal-request-channel-what-counts-as-an-ask-for-an-update
blocks: [legal-request.answer-update-ask.r.what-counts-as-an-ask-for-an-update]
ask: The person who asked writes in their joined thread. How is an ask for an update told from an answer for legal, which comes into the request?
options: [Clavia's reading decides; only words that plainly ask how the request stands are answered, and anything unsure or holding a file is passed on to legal as a reply; any line with a question mark is an ask for an update; the person presses a Status action, so nothing is read]
recommended: Clavia's reading decides; only words that plainly ask how the request stands are answered, and anything unsure or holding a file is passed on to legal as a reply
default_if_no_answer: Clavia's reading decides; only words that plainly ask how the request stands are answered, and anything unsure or holding a file is passed on to legal as a reply
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "Clavia's reading decides"
```

```question
id: q.legal-request-channel-who-has-it-when-nobody-does
blocks: [legal-request.answer-update-ask.r.who-has-it-when-nobody-does]
ask: Clavia answers an ask for an update with who has the request and its status. What does it say when nobody in legal has it, or Clavia has it, and in which words is the status given?
options: [nobody: that it is waiting for someone in legal to pick it up; Clavia: that Clavia is working on it; the status in the plain words the requester view uses | the lawyer's name or Unassigned, and the status as legal's list names it | the status only, and never a person's name]
recommended: nobody: that it is waiting for someone in legal to pick it up; Clavia: that Clavia is working on it; the status in the plain words the requester view uses
default_if_no_answer: nobody: that it is waiting for someone in legal to pick it up; Clavia: that Clavia is working on it; the status in the plain words the requester view uses
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the second option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "the lawyer's name or Unassigned, and the status as legal's list names it". A request Clavia is working on with no lawyer on it is Unassigned
```

```question
id: q.legal-request-channel-what-the-view-in-clavia-message-says
blocks: [legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says]
ask: When somebody asks in Slack for something about a request that its requester view does not show, they get "a message to view in clavia". What does it say, word for word, and what does its link open?
options: [This includes information that not everyone has permission to see. Open it in Clavia. - with a link to the request in Clavia, where the person sees only what their permissions allow (your first version's words) | You can see this in Clavia. - with a link to the request's requester view | the same words, with no link]
recommended: This includes information that not everyone has permission to see. Open it in Clavia. - with a link to the request in Clavia, where the person sees only what their permissions allow (your first version's words)
default_if_no_answer: This includes information that not everyone has permission to see. Open it in Clavia. - with a link to the request in Clavia, where the person sees only what their permissions allow (your first version's words)
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-23 - pm:answers.md "This includes information that not everyone has permission to see. Open it in Clavia. - with a link to the request in Clavia, where the person sees only what their permissions allow"
```

```question
id: q.legal-request-channel-the-view-in-clavia-link-for-a-sender-with-no-account
blocks: [legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says]
ask: A sender with no account in the app cannot open a link into Clavia. On 2026-11-21 you chose that such a sender gets the request-created message with no link. What does that sender get with the message to view it in Clavia?
options: [the message with no link, as for the request-created message | the message with a link to the request's requester view, which they reach by its own link | the message with a link to a sign-in page]
recommended: the message with no link, as for the request-created message
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: her own words, not the recommendation, Nishtha Sharma on 2026-11-23 - pm:answers.md "View in Clavia. Now if they need to create an account they will sign in and see the whatever they are permitted.": the message keeps its link for a sender with no account, who signs in to see what they are permitted. Carried by dec.2026-11-23.the-view-in-clavia-message-links-every-asker
```

```question
id: q.legal-request-channel-a-request-ask-or-a-general-one
blocks: [legal-request.answer-update-ask.r.a-request-ask-is-told-from-a-general-one]
ask: Your revised words keep general questions about playbooks and signed contracts unchecked, and hold questions about an intake request to what its requester view shows. How does Clavia tell them apart when a general question names a request, or is asked in a request's joined thread?
options: [Clavia's reading decides: a question about a playbook or a signed contract is general, wherever it is asked, and is answered with nothing checked; a question about the request itself - its notes, its drafts, legal's view - is a request ask | anything asked in a request's joined thread is a request ask, and gets the message to view it in Clavia when the requester view does not hold the answer | a question that names a request number is a request ask, wherever it is asked]
recommended: Clavia's reading decides: a question about a playbook or a signed contract is general, wherever it is asked, and is answered with nothing checked; a question about the request itself - its notes, its drafts, legal's view - is a request ask
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: her own words, Nishtha Sharma on 2026-11-23 - pm:answers.md "Any question about about internal info for an intake like internal comments by legal teams or any documents as attachments does not reach the user. Else everything can be answered.". Carried by dec.2026-11-23.internal-notes-and-documents-never-reach-the-asker
```

```question
id: q.legal-request-channel-which-channels-the-sharing-rule-covers
blocks: [legal-request.answer-update-ask.r.the-same-in-teams-and-mail]
ask: Your heading is "What Clavia shares in Slack", and your words say confidential information for an intake request "never leaves the app". Does the same rule hold when Clavia replies about a request in Teams, and in a mail reply from Outlook or Gmail, where a reply-all can reach people outside the company?
options: [every channel and mailbox: Slack, Teams, Outlook and Gmail, with the same message to view it in Clavia | Slack only; Teams and mail keep the earlier rulings | Slack and Teams; a mail reply about a request goes to the sender only]
recommended: every channel and mailbox: Slack, Teams, Outlook and Gmail, with the same message to view it in Clavia
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-23 - pm:answers.md "every channel and mailbox: Slack, Teams, Outlook and Gmail, with the same message to view it in Clavia". Carried by dec.2026-11-23.the-sharing-rule-covers-every-channel-and-mailbox
```

```question
id: q.legal-request-mail-the-view-in-clavia-link-in-a-mail
blocks: [legal-request.answer-update-ask.r.the-view-in-clavia-email-and-its-link]
ask: An ask by mail for something the requester view does not show gets the message to view it in Clavia, with a link to the request in Clavia for every asker (Nishtha Sharma, 2026-11-23). Aashima Chopra's 2026-11-24 request says the request-created email is the only email in the thread with a link to the requester view, and that every email is made from one of its templates. Does the email keep its link, and which template is it made from?
options: [it keeps its link, which opens the request in Clavia and not the requester view, and it is made from the update-answer template | it has no link, so the request-created email keeps the only link in the thread (Aashima Chopra's words of 2026-11-24, read strictly) | it keeps its link and has a template of its own]
recommended: it keeps its link, which opens the request in Clavia and not the requester view, and it is made from the update-answer template
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: the first option, the recommended one, Aashima Chopra on 2026-11-24 - pm:answers.md "Keep it, as a link to the request in Clavia". Carried by dec.2026-11-24.the-view-in-clavia-email-keeps-its-link
```

```question
id: q.legal-request-channel-someone-else-asks-for-an-update
blocks: [legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered]
ask: Since 2026-11-28 a reply from somebody other than the requester is always added to the request, and the deal-team pop-up is gone. Before, somebody off the deal team who asked for an update in the thread was not answered unless legal added them. Now, when somebody other than the requester asks "any update?" in the request's thread, are they told who has it and its status? The thread is in a channel they can already read.
options: [yes: anybody who asks in the request's thread gets the same one status line, as the Slack doc shows | only the requester and the deal team get it; anybody else gets nothing | anybody else is told to ask the requester]
recommended: yes: anybody who asks in the request's thread gets the same one status line, as the Slack doc shows
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-28 - pm:answers.md "yes: anybody who asks in the request's thread gets the same one status line, as the Slack doc shows". Carried by dec.2026-11-28.anybody-in-the-thread-gets-the-status-line
```

```question
id: q.legal-request-channel-which-page-view-all-requests-opens
blocks: [legal-request.answer-update-ask.r.the-list-is-sorted-and-capped]
ask: View All Requests ↗ opens a person's list of their requests in Clavia. The book has no page that lists a requester's own requests: the Intake list is legal's, and the requester view shows one request. Which page does the link open?
options: [the Intake list with Submitted by: the person, for somebody who may open it, and their requester view list once one exists | a new list of a requester's own requests, built for this | the Intake list unfiltered]
recommended: the Intake list with Submitted by: the person, for somebody who may open it, and their requester view list once one exists
default_if_no_answer: the Intake list with Submitted by: the person, for somebody who may open it, and their requester view list once one exists
door: two-way
level: edge
who: engineering
status: answered
answer: Nishtha Sharma on 2026-12-01, close to the first option - pm:request-2026-12-01-plain-email-format.md "they can view intake list. According to permissions in intake I think they should be able to view the intake they raise": the Intake list, showing the requests they raised. Carried by dec.2026-12-01.view-all-requests-opens-the-intake-list
```
