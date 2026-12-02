---
id: legal-activity.post-update-to-channel
kind: action
thing: legal-activity
verb: domain
title: Post each update the requester view shows into the request's joined Slack thread or Teams conversation, or email it in the request's mail thread
feature: feat.intake-channels.scope.what-goes-back
who_may: [actor.channel]
started_from: [actor.channel]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-request, legal-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Post each update the requester view shows into the request's joined Slack thread or Teams conversation, or email it in the request's mail thread

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-post-update-to-channel.md](../../answers/legal-activity-post-update-to-channel.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). As section 5 of the 2026-11-21 request puts it, every update
that appears on a request's requester view is posted in the request's joined Slack thread, and
nothing else is. Each update is one plain line, with no bold, since 2026-11-28 (item 6 of Nishtha
Sharma's list); before, it was one line plus at most one plain sentence. A
document or a new version legal shares posts no update at all, since 2026-11-23
(dec.2026-11-23.a-shared-document-posts-no-update).

Nishtha Sharma settled it on 2026-11-21 (dec.2026-11-21.every-requester-view-update-goes-to-the-thread):
every update the requester view shows is posted, one line and at most one sentence, with no
confirm. That changes Apoorva Ankit's ruling that only a reply addressed to the asker travels out
(feat.intake-channels.scope.which-replies-go-out) for the updates the system posts. A message from
legal still goes out through legal-activity.send-reply-to-channel after the room is shown, and is
not posted again here. On 2026-11-23 she took documents out of the updates: the requester view
lists a document legal shares and the requester cannot open it, so no file leaves the app, in a
direct message or a channel, and no update is posted for a document being shared or changed
(dec.2026-11-23.a-shared-document-posts-no-update, which replaces her 2026-11-21 answer that the
file went into a direct message and a line and a link into a channel).

Since 2026-11-24 the same updates are emailed for a request raised from a mail to legal's Outlook
or Gmail mailbox (pm:request-2026-11-24-intake-by-email.md, section 4, asked by Aashima Chopra as
PM). Each email is a reply in the request's mail thread, to everyone on the mail, a plain email
Clavia writes since 2026-12-01 (dec.2026-12-01.emails-are-plain-and-written-freely). Her words also email a shared document with its
file, to everyone on the mail. That changes Nishtha Sharma's 2026-11-23 ruling, so that one rule
waits on a one-way question, and until it is answered no update and no file goes for a shared
document; Slack and Teams keep that ruling either way
(legal-activity.post-update-to-channel.r.a-shared-document-is-emailed-with-its-file).

## 2. Rules

#### legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted · Every update the requester view shows is posted in the joined thread
**When** a line is written on a request joined to a Slack thread, and the requester view shows that line to the person who asked, **the system shall** post it in that thread, with no confirm: the request being picked up, moving forward, a message or question from legal, the request being completed or cancelled, and anything else the requester view shows now or later, except a document or version legal shares, which posts nothing (legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either).

```rule
id: legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted
ears: event
uses: [legal-activity.f.ev, legal-activity.f.internal, legal-activity.c.requester-may-see, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-23.a-shared-document-posts-no-update
questions: [q.legal-activity-channel-every-requester-view-update-goes-out, q.legal-activity-channel-a-shared-file-in-a-direct-message-now]
examples: [legal-activity.post-update-to-channel.x.sam-picks-up-rq-2140]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Every update that appears on the request's requester view in Intake is posted in the thread."
  - pm:request-2026-11-21-slack-form-and-updates.md "Examples of updates. This list isn't complete: anything else that appears on the requester view, now or later, is posted here as well."
  - pm:answers.md "every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm"
  - pm:answers.md "So no update required for change in request"
```

Every update the requester view shows goes out under dec.2026-11-21.every-requester-view-update-goes-to-the-thread;
documents were taken out of that list on 2026-11-23 by dec.2026-11-23.a-shared-document-posts-no-update.

A message or question from legal reaches the thread through legal-activity.send-reply-to-channel, after the room is shown, and is posted once (legal-activity.post-update-to-channel.r.legals-own-message-goes-once).

#### legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-posted · Nothing the requester view does not show is posted
**When** a line is written on a request joined to a Slack thread and the requester view does not show it to the person who asked, **the system shall** post nothing, so internal notes and internal steps stay in the app.

```rule
id: legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-posted
ears: event
uses: [legal-activity.f.internal, legal-activity.c.requester-may-see]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.post-update-to-channel.x.a-routing-line-stays-in]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Nothing that isn't on the requester view is posted. Internal notes and internal steps stay in the app."
  - pm:answers.md "a note stays inside the request and never leaves it"
```

#### legal-activity.post-update-to-channel.r.one-line-and-one-sentence · Each update is one plain line, with no bold
**When** a step of the request is to reach the requester's Slack thread or Teams conversation, **the system shall** post one plain line for it, bold-free, one sentence long and naming no request number in that thread, whose words Clavia picks: a lawyer taking it on reads as that lawyer, by first name, having picked it up; any working stage as them working on it; Signed, Answered, Sent or Notice Sent as the request being done; and a cancel as it being cancelled. For example: Grace has picked this up.; Grace is working on it now.; Good news, this is done.; This has been cancelled.

```rule
id: legal-activity.post-update-to-channel.r.one-line-and-one-sentence
ears: event
uses: [legal-activity.f.what, legal-request.f.status, legal-request.f.assignee-name]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-11-28.plain-chat-messages-read-like-a-person
questions: [q.legal-activity-channel-every-requester-view-update-goes-out]
examples: [legal-activity.post-update-to-channel.x.sam-picks-up-rq-2140]
proofs: [proof.a-slack-update-is-one-plain-line]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "6. Status updates are one plain line with no bold (LB-1096, reported live):"
  - pm:request-2026-11-28-slack-message-formats.md "Signed, Answered, Sent or Notice Sent:"
  - pm:request-2026-11-28-slack-message-formats.md "Grace has picked this up."
  - pm:request-2026-11-28-slack-message-formats.md "Grace is working on it now."
  - pm:request-2026-11-28-slack-message-formats.md "Good news, this is done."
  - pm:request-2026-11-28-slack-message-formats.md "This has been cancelled."
  - pm:answers.md "All 13, in a natural, human tone, and the request number is dropped inside the request's own thread"
  - pm:answers.md "every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm"
  - proto:slack-v3/message-formats.md "Status changes are one plain line, with no bold."
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
  - pm:request-2026-11-30-teams-message-boxes.md "also any thing that was changed in slack should be applied to teams too"
```

How it looks in Slack and Teams: a plain message, with no box and no button. Her list and her rewrite of
2026-11-28 (dec.2026-11-28.plain-chat-messages-read-like-a-person) replace, in turn, the bold line
and sentence of her 2026-11-21 words and then lines naming the request number, such as RQ-2140 is now
with Sam. A move back to New or Intake is
legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason. Teams follows it since
2026-11-30 (dec.2026-11-30.teams-follows-every-slack-change), sent where
legal-activity.post-update-to-channel.r.every-requester-view-update-goes-to-teams says; mail keeps
its own (legal-activity.post-update-to-channel.r.an-update-email-is-one-line-and-one-sentence).

#### legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason · A move back to New or Intake posts its line, and a reason given with any move goes on the same line
**When** a request joined to a Slack thread, a Teams conversation or a mail thread is moved back to New or Intake, **the system shall** post one short line in the thread, or by mail a short plain email, saying it has gone back to the legal queue, with the reason on the same line when one is given; and **when** a reason is given with any other move, **shall** put the reason on the same line, in an email too. For example: This has gone back to the legal queue, as it needs a senior lawyer.

```rule
id: legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason
ears: event
uses: [legal-request.f.status, legal-request.f.thread]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-11-28.a-move-back-to-the-queue-is-posted-with-its-reason
questions: []
feature: feat.intake-channels.scope.every-requester-view-update-goes-to-the-thread
examples: [legal-activity.post-update-to-channel.x.rq-2140-goes-back-to-the-queue, legal-activity.post-update-to-channel.x.kims-request-goes-back-to-the-queue]
proofs: [proof.a-move-back-to-the-queue-is-posted-with-its-reason, proof.a-move-back-to-the-queue-is-emailed-with-its-reason]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "RQ-123 is back in the queue."
  - pm:request-2026-11-28-slack-message-formats.md "This has gone back to the legal queue, as <reason>."
  - pm:request-2026-11-28-slack-message-formats.md "A reason given with the move goes on the same line. This is new."
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
  - pm:request-2026-11-30-teams-message-boxes.md "also any thing that was changed in slack should be applied to teams too"
  - pm:request-2026-12-01-plain-email-format.md "Anyone gets status, Move-back with reason, Unclear yes asked again"
```

Both are new on 2026-11-28 (dec.2026-11-28.a-move-back-to-the-queue-is-posted-with-its-reason). The
book does not say the requester view shows a move back to New or Intake; this line is posted by her
item 6 either way.

#### legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file · Removed: a document or version legal shared was posted with its file in a direct message, and as a line and a link in a channel
**When** legal shares a document or a new version on a request joined to a Slack thread, **the system shall** post the update with the file attached only when the thread is the asker's direct message with Clavia, and **shall** post a line and a link to the requester view, with no file, when the thread is in a channel.

```rule
id: legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file
ears: event
uses: [legal-activity.f.ref, legal-activity.f.attachments]
cases: [outside]
states: []
status: removed
decision: dec.2026-11-23.a-shared-document-posts-no-update
questions: [q.legal-activity-channel-every-requester-view-update-goes-out, q.legal-activity-channel-a-shared-file-posted-into-a-channel, q.legal-activity-channel-a-shared-file-in-a-direct-message-now]
examples: []
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "documents and new versions legal shares, with the file attached;"
  - pm:answers.md "the file is attached only when the thread is the asker's direct message with Clavia; in a channel, a line and a link"
  - proto:slack-v2/slack.html "shared version"
```

Removed on 2026-11-23: no update is posted for a document legal shares, so there is no line, no
link and no file (dec.2026-11-23.a-shared-document-posts-no-update). What holds now is
legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either. The prototype's
"shared version" line, with the file in every thread, is not taken. With no line there is no link,
so q.legal-activity-channel-is-the-update-link-an-action, which asked whether that link is a plain
link or a button, no longer has a message to ask about.

#### legal-activity.post-update-to-channel.r.legals-own-message-goes-once · A message legal sends the asker goes out once, not again as an update
**When** a message from legal to the person who asked is posted in the thread by legal-activity.send-reply-to-channel, **the system shall** not post it again as an update.

```rule
id: legal-activity.post-update-to-channel.r.legals-own-message-goes-once
ears: event
uses: [legal-activity.f.ev, legal-activity.f.via]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-activity-channel-an-update-posted-once]
level: edge
remembers: the sent mark on the line that legal-activity.send-reply-to-channel.r.a-reply-is-sent-once keeps, until the line is deleted
examples: [legal-activity.post-update-to-channel.x.sams-question-goes-once]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "messages and questions from legal;"
```

#### legal-activity.post-update-to-channel.r.an-update-that-cannot-be-posted · An update the channel refuses stays on the request and is tried again
**When** the channel refuses an update, does not answer, or is no longer connected, **the system shall** keep the line on the request as it is, try the post again, and post it once.

```rule
id: legal-activity.post-update-to-channel.r.an-update-that-cannot-be-posted
ears: event
uses: [legal-activity.f.via]
cases: [call-fails, deleted-link]
states: []
status: unknown
decision: none
questions: [q.legal-activity-channel-an-update-posted-once]
level: edge
examples: [legal-activity.post-update-to-channel.x.slack-is-down-for-an-update]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Every update that appears on the request's requester view in Intake is posted in the thread."
```

#### legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either · A document legal shares posts no update and no file, in a direct message or a channel
**When** legal shares a document or a new version on a request joined to a thread, whether the asker's direct message with Clavia or a channel, **the system shall** post no update and no file, so no file leaves the app; the requester view lists the document, and the requester cannot open it.

```rule
id: legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either
ears: event
uses: [legal-activity.f.ref, legal-activity.f.attachments]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-11-23.a-shared-document-posts-no-update
questions: [q.legal-activity-channel-a-shared-file-in-a-direct-message-now]
feature: feat.intake-channels.scope.what-clavia-shares-in-slack
examples: [legal-activity.post-update-to-channel.x.version-3-in-priyas-dm-after-the-sharing-rule, legal-activity.post-update-to-channel.x.sam-shares-version-2]
proofs: []
sources:
  - pm:request-2026-11-23-what-clavia-shares-in-slack.md "Confidential information for a intake request never leaves the app. This applies in channels and in direct messages with Clavia."
  - pm:answers.md "in requester view even if the user see the document they cannot open it. So no update required for change in request"
```

Nishtha Sharma's 2026-11-23 answer ends her 2026-11-21 one, which attached the file in a direct
message and posted a line and a link in a channel. The requester view already lists every document
with no download (feat.intake-requester-view.scope.shared-documents). The other updates, picked up,
moving forward, messages and questions from legal, completed and cancelled, still go
(legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted).

### Added on 2026-11-24: updates by email, in Outlook and Gmail

Aashima Chopra, as PM, asked on 2026-11-24 that every update the requester view shows is emailed in
the request's mail thread, the same as Slack (pm:request-2026-11-24-intake-by-email.md). What her
words plainly say, and changes no earlier ruling, is `decided`. Outlook and Gmail work the same way.
Her one line that changes an earlier ruling, a shared document emailed with its file, is `unknown`
and waits on a one-way question.

#### legal-activity.post-update-to-channel.r.every-requester-view-update-is-emailed · Every update the requester view shows is emailed in the request's mail thread
**When** a line is written on a request raised from a mail to legal's Outlook or Gmail mailbox, and the requester view shows that line to the person who asked, **the system shall** email it as a reply in that request's mail thread, a plain email Clavia writes for it (legal-request.post-request-created-message.r.every-mail-is-made-from-a-template), with no confirm: the request being picked up, moving forward, being completed or cancelled, and anything else the requester view shows now or later; a message from legal goes by legal-activity.send-reply-to-channel, and a shared document by legal-activity.post-update-to-channel.r.a-shared-document-is-emailed-with-its-file.

```rule
id: legal-activity.post-update-to-channel.r.every-requester-view-update-is-emailed
ears: event
uses: [legal-activity.f.ev, legal-activity.f.internal, legal-activity.c.requester-may-see, legal-request.f.thread, legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.every-requester-view-update-goes-to-the-thread
questions: []
feature: feat.intake-channels.scope.mail-updates-to-the-requester
examples: [legal-activity.post-update-to-channel.x.sam-picks-up-kims-request]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Every update that appears on the request's requester view in Intake is emailed in the thread."
  - pm:request-2026-11-24-intake-by-email.md "anything else that appears on the requester view, now or later, is emailed here as well."
  - pm:request-2026-12-01-plain-email-format.md "Clavia should **write freely**."
```

This adds the mail thread to dec.2026-11-21.every-requester-view-update-goes-to-the-thread, which
already sends every requester-view update out with no confirm. Her words say mail works the same way
as Slack, so no earlier ruling changes here.

#### legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-emailed · Nothing the requester view does not show is emailed
**When** a line is written on a request raised from a mail and the requester view does not show it to the person who asked, **the system shall** send no email, so internal notes and internal steps stay in the app.

```rule
id: legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-emailed
ears: event
uses: [legal-activity.f.internal, legal-activity.c.requester-may-see]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.mail-updates-to-the-requester
examples: [legal-activity.post-update-to-channel.x.sams-note-on-kims-request-stays-in]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Nothing that isn't on the requester view is emailed."
  - pm:request-2026-11-24-intake-by-email.md "Internal notes and internal steps stay in the app."
```

#### legal-activity.post-update-to-channel.r.an-update-email-is-one-line-and-one-sentence · An update email says briefly what happened, keeps the subject as sent, and ends with View Request ↗
**When** an update is emailed in a request's mail thread, **the system shall** write a short plain email saying what happened, naming the request's number in its body, showing a change as before → after where something changed, keeping the subject as the requester sent it, and ending with View Request ↗ and the sign-off.

```rule
id: legal-activity.post-update-to-channel.r.an-update-email-is-one-line-and-one-sentence
ears: event
uses: [legal-activity.f.what, legal-request.f.thread]
cases: [outside-value, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-01.every-email-about-a-request-links-to-it
questions: []
feature: feat.intake-channels.scope.mail-updates-to-the-requester
examples: [legal-activity.post-update-to-channel.x.sam-picks-up-kims-request]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Each update is one line saying what happened, plus at most one plain sentence."
  - pm:request-2026-12-01-plain-email-format.md "**A change to a request:** show it as before → after"
  - pm:request-2026-12-01-plain-email-format.md "If a request exists, **View Request ↗** on its own line."
  - pm:request-2026-12-01-plain-email-format.md "Never add the request number or anything else, because changing the subject can split the conversation in Gmail and Outlook."
  - pm:request-2026-12-01-plain-email-format.md "Yes, my doc wins (Recommended)"
```

How it looks since 2026-12-01: a plain email in Clavia's words, in the format of
legal-request.post-request-created-message.r.how-an-email-is-formatted. Until then it was a fixed
template, one line with no link and the number in the subject (Aashima Chopra's request of
2026-11-24); her doc wins over that (dec.2026-12-01.emails-are-plain-and-written-freely, dec.2026-12-01.every-email-about-a-request-links-to-it, dec.2026-12-01.the-email-subject-is-left-as-sent).
The id keeps its old words.

#### legal-activity.post-update-to-channel.r.an-update-email-goes-to-everyone-on-the-mail · An update email goes to everyone on the mail, as reply-all
**When** an update is emailed in a request's mail thread, **the system shall** send it reply-all, to everyone on the mail the request came from, as Clavia's other replies on a mail are.

```rule
id: legal-activity.post-update-to-channel.r.an-update-email-goes-to-everyone-on-the-mail
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.a-mail-reply-goes-to-everyone-on-the-mail
questions: []
feature: feat.intake-channels.scope.mail-updates-to-the-requester
examples: [legal-activity.post-update-to-channel.x.sam-picks-up-kims-request]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Clavia replies to everyone on the email;"
  - pm:answers.md "everyone on the mail, as reply-all"
```

People on the mail can be outside the company, a supplier on Cc among them, and they get every update
too. For a forwarded mail the original sender is the requester and the forwarder is added in CC, so
updates go to the original sender with the forwarder in CC (pm:answers.md
"the orginal sender is the requester and forwarder is added in CC"; the rule is on
legal-request.match-channel-sender). What an update may hold is the requester view, so nothing internal reaches them
(legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-emailed).

#### legal-activity.post-update-to-channel.r.an-update-is-emailed-once · The same update is never emailed twice
**When** the same update would be emailed again, by a retry, two runs at once, or a message from legal that legal-activity.send-reply-to-channel already emailed, **the system shall** send no second email.

```rule
id: legal-activity.post-update-to-channel.r.an-update-is-emailed-once
ears: event
uses: [legal-activity.f.ev, legal-activity.f.via]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
level: edge
remembers: a sent mark on the line, as q.legal-activity-channel-an-update-posted-once recommends, until the line is deleted
feature: feat.intake-channels.scope.mail-updates-to-the-requester
examples: [legal-activity.post-update-to-channel.x.a-retried-update-email-goes-once]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "The same update is never emailed twice."
```

Her words settle that it is sent once. How the run knows it was sent is still
q.legal-activity-channel-an-update-posted-once, which engineering answers for Slack and mail alike.

#### legal-activity.post-update-to-channel.r.a-shared-document-is-emailed-with-its-file · A document or version legal shares is emailed with its file attached
**When** legal shares a document or a new version on a request raised from a mail to legal's Outlook or Gmail mailbox, **the system shall** email the update in the request's mail thread, a plain email naming the file, with the file attached, reply-all, so everyone on the mail gets the file, people outside the company included; this rule is for mail only, and Slack and Teams keep dec.2026-11-23.a-shared-document-posts-no-update.

```rule
id: legal-activity.post-update-to-channel.r.a-shared-document-is-emailed-with-its-file
ears: event
uses: [legal-activity.f.ref, legal-activity.f.attachments]
cases: [outside, outside-must-not-hold]
states: []
status: unknown
decision: none
questions: [q.legal-activity-mail-a-shared-document-is-emailed-with-its-file]
feature: feat.intake-channels.scope.mail-updates-to-the-requester
examples: [legal-activity.post-update-to-channel.x.sam-shares-version-2-on-kims-request]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "documents and new versions legal shares, with the file attached;"
```

This meets Nishtha Sharma's 2026-11-23 ruling that a document legal shares posts no update and no
file, since the requester view lists it and the requester cannot open it
(dec.2026-11-23.a-shared-document-posts-no-update). That ruling stands, for mail too, until the
question is answered: legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either is
not changed. Aashima Chopra first answered in chat that the file goes by her rule, to everyone on the
mail, and then said she will confirm it later, so the question stays open.

### Added on 2026-11-25: updates in Teams

#### legal-activity.post-update-to-channel.r.every-requester-view-update-goes-to-teams · In Teams, every requester-view update is sent as a reply to the request's post, or in the 1:1 chat naming the request
**When** an update appears on the requester view of a request raised from Teams, **the system shall** send it to the requester in Teams, as a reply to the request's post in a channel, or in the 1:1 chat itself, naming the request; as one plain line with no bold, as legal-activity.post-update-to-channel.r.one-line-and-one-sentence says since 2026-11-30, with a move back to the queue and its reason as legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason says; with nothing that is not on the requester view; and, as in Slack, with no update and no file for a document legal shares (legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either).

```rule
id: legal-activity.post-update-to-channel.r.every-requester-view-update-goes-to-teams
ears: event
uses: [legal-request.f.thread, legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-30.teams-follows-every-slack-change
questions: []
feature: feat.intake-channels.scope.teams-updates-to-the-requester
examples: [legal-activity.post-update-to-channel.x.sam-picks-up-two-teams-requests]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Every update that appears on the request's requester view in Clavia is sent to the requester in Teams:"
  - pm:request-2026-11-25-teams-intake.md "in a channel, as a reply to the request's post;"
  - pm:request-2026-11-25-teams-intake.md "in a 1:1 chat, in the chat itself, naming the request."
  - pm:request-2026-11-25-teams-intake.md "Nothing that isn't on the requester view is sent."
  - pm:request-2026-11-25-teams-intake.md "Each update is one line saying what happened, plus at most one plain sentence."
  - proto:teams-v1/teams.html "is working on it."
  - pm:request-2026-11-30-teams-message-boxes.md "also any thing that was changed in slack should be applied to teams too"
```

Since 2026-11-28 Teams posts the Slack lines, in a person's words
(dec.2026-11-28.plain-chat-messages-read-like-a-person, legal-activity.post-update-to-channel.r.one-line-and-one-sentence).
In a 1:1 chat the line also names the request's number, such as RQ-2302: Sam is working on it now.
Until then it was a short message whose first words were in bold, from the Teams prototype
(proto:teams-v1/teams.html "has picked this up*"; proto:teams-v1/teams.html "has closed this in Clavia."). Her Teams request also listed documents and new versions legal shares, with
the file attached; that line is not taken, as she ruled on 2026-11-25, and a shared document posts no
update and no file (dec.2026-11-23.a-shared-document-posts-no-update). An update sent in a 1:1 chat
also shows in the requester's Activity feed (legal-activity.notify-teams-activity-feed).

## 3. Examples

```example
id: legal-activity.post-update-to-channel.x.rq-2140-goes-back-to-the-queue
rules: [legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason]
case: outside-value
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme and is In progress with Sam
when: Sam moves RQ-2140 back to New, giving the reason "needs a senior lawyer"
then:
  - Priya's thread gets one plain line saying the request has gone back to the legal queue, with the reason, needs a senior lawyer, on the same line; for example: This has gone back to the legal queue, as it needs a senior lawyer.
  - read back: the thread holds that line once, with no bold
proof: proof.a-move-back-to-the-queue-is-posted-with-its-reason
```

```example
id: legal-activity.post-update-to-channel.x.sam-picks-up-rq-2140
rules: [legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted, legal-activity.post-update-to-channel.r.one-line-and-one-sentence]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Sam assigns RQ-2140 to himself and moves it to Drafting
then:
  - Priya's thread shows one plain line saying Sam has picked it up, then one saying Sam is working on it, each with no bold and no request number; for example: Sam has picked this up., then Sam is working on it now.
  - read back: Priya's requester view shows the same two steps
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.a-routing-line-stays-in
rules: [legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-posted]
case: outside-must-not-hold
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Sam writes an internal note "their cap is too low" on RQ-2140, and the routing step writes its kept line
then:
  - nothing is posted in Priya's thread
  - read back: Priya's thread and her requester view hold neither line
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.sam-shares-version-2
rules: [legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme, where Ken, a consultant, also sits
when: Sam adds version 2 of the Acme NDA
then:
  - nothing is posted in Priya's thread; her requester view lists version 2, and she cannot open it there
  - read back: #deal-acme holds no line, no link and no Word file for version 2
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.sams-question-goes-once
rules: [legal-activity.post-update-to-channel.r.legals-own-message-goes-once]
case: same-time
states: []
given:
  - RQ-2140 came from Priya's thread
when: Sam sends Priya "Can you send Acme's draft?" with Message Priya
then:
  - Priya's thread shows Sam's question once
  - read back: the thread holds one copy of the question, not two
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.slack-is-down-for-an-update
rules: [legal-activity.post-update-to-channel.r.an-update-that-cannot-be-posted]
case: call-fails
states: []
given:
  - Slack refuses every post for ten minutes
when: Sam marks RQ-2140 completed
then:
  - the status line stays on RQ-2140, and the update is posted once Slack takes posts again
  - read back: Priya's thread shows one short line saying the request is done, once
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.version-3-in-priyas-dm-after-the-sharing-rule
rules: [legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either]
case: outside-must-not-hold
states: []
given:
  - RQ-2160 was raised from the Slack form opened from the create shortcut, so its thread is Priya's direct message with Clavia
when: Sam shares version 3 of the Acme NDA on RQ-2160
then:
  - nothing is posted in Priya's direct message, and no file goes
  - read back: the direct message holds no line and no file for version 3; Priya's requester view lists version 3, with no way to open it
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.sam-picks-up-kims-request
rules: [legal-activity.post-update-to-channel.r.every-requester-view-update-is-emailed, legal-activity.post-update-to-channel.r.an-update-email-is-one-line-and-one-sentence, legal-activity.post-update-to-channel.r.an-update-email-goes-to-everyone-on-the-mail]
case: outside
states: []
given:
  - RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with her colleague Joe on Cc
when: Sam assigns RQ-2190 to himself
then:
  - one plain email goes as a reply-all in Kim's mail thread, to Kim and Joe, with the subject as Kim sent it, Re: NDA for Kestrel
  - the email says briefly, in Clavia's words, that Sam has picked up RQ-2190, with **Assigned to:** not assigned yet → Sam, View Request ↗ and the sign-off
  - read back: the mail thread holds that one email, and Kim's requester view shows the same step
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.sams-note-on-kims-request-stays-in
rules: [legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-emailed]
case: outside-must-not-hold
states: []
given:
  - RQ-2190 was raised from Kim's mail to legal's Gmail mailbox
when: Sam writes an internal note "Kestrel's cap is too low" on RQ-2190, and the routing step writes its kept line
then:
  - no email is sent
  - read back: Kim's mail thread holds no new email, and her requester view shows neither line
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.a-retried-update-email-goes-once
rules: [legal-activity.post-update-to-channel.r.an-update-is-emailed-once]
case: same-time
states: []
given:
  - RQ-2190 was raised from Kim's mail; the mailbox did not answer the first send of the update "RQ-2190 is completed."
when: the send is tried again, and the app is restarted while the second try runs
then:
  - Kim gets "RQ-2190 is completed." once
  - read back: after the restart the mail thread holds one email for that update, and no third one goes
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.sam-shares-version-2-on-kims-request
rules: [legal-activity.post-update-to-channel.r.a-shared-document-is-emailed-with-its-file]
case: outside
states: []
given:
  - RQ-2190 was raised from Kim's mail to legal's Outlook mailbox, with Joe on Cc
when: Sam shares version 2 of the Kestrel NDA on RQ-2190
then:
  - with the recommended answer, one update email goes reply-all in the thread to Kim and Joe with the Word file of version 2 attached
  - until q.legal-activity-mail-a-shared-document-is-emailed-with-its-file is answered, nothing is emailed, as dec.2026-11-23.a-shared-document-posts-no-update says
  - read back: the mail thread holds one email with the file, or, until the answer, none
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.sam-picks-up-two-teams-requests
rules: [legal-activity.post-update-to-channel.r.every-requester-view-update-goes-to-teams]
case: outside
states: []
given:
  - RQ-2302 came from Priya's post in the Teams channel Sales deals; RQ-2301 came from her Teams form
when: Sam assigns both to himself, writes an internal note on RQ-2302, and shares a draft on RQ-2301
then:
  - a reply to Priya's post in Sales deals says, in one plain line, that Sam has picked it up
  - Priya's 1:1 chat with Clavia gets one plain line naming RQ-2301 and saying Sam has picked it up
  - neither Sam's note nor the draft is sent, and no file leaves the app
  - read back: RQ-2301's requester view lists the draft; Priya's chat holds no file
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.kims-request-goes-back-to-the-queue
rules: [legal-activity.post-update-to-channel.r.back-in-the-queue-with-its-reason]
case: outside-value
states: []
given:
  - RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Outlook mailbox, with Joe on Cc, and is In progress with Sam
when: Sam moves RQ-2190 back to New, giving the reason "needs a senior lawyer"
then:
  - one plain email goes reply-all to Kim and Joe, with the subject as Kim sent it, saying RQ-2190 has gone back to the legal queue, with the reason on the same line, and View Request ↗
  - read back: the thread holds that one email
proof: proof.a-move-back-to-the-queue-is-emailed-with-its-reason
```

## 4. Ripple
None: posting an update changes no link.

## 5. People part way through
None: posting moves nothing on the request.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.post-update-to-channel.k.same-time | same-time | legal-activity.post-update-to-channel.r.legals-own-message-goes-once |
| legal-activity.post-update-to-channel.k.copy | copy | n/a: a line is never copied |
| legal-activity.post-update-to-channel.k.outside | outside | legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted |
| legal-activity.post-update-to-channel.k.who-may | who-may | n/a: no person starts it; the channel connection posts what the requester view already shows |
| legal-activity.post-update-to-channel.k.server-check | server-check | n/a: started only inside the channel connection; nobody calls it from a browser |
| legal-activity.post-update-to-channel.k.time | time | n/a: an update is posted when its line is written |
| legal-activity.post-update-to-channel.k.empty-input | empty-input | legal-activity.post-update-to-channel.r.one-line-and-one-sentence |
| legal-activity.post-update-to-channel.k.deleted-link | deleted-link | legal-activity.post-update-to-channel.r.an-update-that-cannot-be-posted |
| legal-activity.post-update-to-channel.k.read-cap | read-cap | n/a: it reads the one line written and its request's thread map |
| legal-activity.post-update-to-channel.k.outside-value | outside-value | legal-activity.post-update-to-channel.r.one-line-and-one-sentence |
| legal-activity.post-update-to-channel.k.outside-must-not-hold | outside-must-not-hold | legal-activity.post-update-to-channel.r.nothing-off-the-requester-view-is-posted |
| legal-activity.post-update-to-channel.k.who-receives | who-receives | legal-activity.post-update-to-channel.r.an-update-email-goes-to-everyone-on-the-mail |

## 7. Screen text that must match
None: the updates are drawn in Slack or in the mail. What the requester view shows is on feat.intake-requester-view.

## 8. Open questions

```question
id: q.legal-activity-channel-every-requester-view-update-goes-out
blocks: [legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted, legal-activity.post-update-to-channel.r.one-line-and-one-sentence, legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file]
ask: Apoorva Ankit ruled on 2026-11-19 that only a reply somebody addresses to the asker travels out to the channel, and that legal is shown who is in the room and confirms before it goes. Nishtha Sharma's request says every update the requester view shows is posted in the thread - picked up, moving forward, messages from legal, shared documents with their files, completed or cancelled - each as one line and at most one sentence. A status line posted by the system has nobody in front of it to see the room. Which holds?
options: [every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm (Nishtha Sharma's words of 2026-11-21) | only a reply legal addresses to the asker goes out, after legal sees the room and confirms; status steps stay on the requester view (Apoorva Ankit's ruling of 2026-11-19) | every update is posted in a direct message to the asker, never in a shared channel]
recommended: every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm (Nishtha Sharma's words of 2026-11-21)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm". Carried by dec.2026-11-21.every-requester-view-update-goes-to-the-thread
```

```question
id: q.legal-activity-channel-a-shared-file-posted-into-a-channel
blocks: [legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file]
ask: A document or version legal shares is posted with its file attached. When the joined thread is in a deal channel, everybody in that channel can then open the file, including people outside the deal team, and nobody in legal is shown the room first. Is the file posted?
options: [yes: the file is attached, wherever the thread is (Nishtha Sharma's words of 2026-11-21) | only a line and a link to the requester view, so the file is opened only by people the page lets in | the file is attached only when the thread is the asker's direct message with Clavia; in a channel, a line and a link]
recommended: yes: the file is attached, wherever the thread is (Nishtha Sharma's words of 2026-11-21)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the third option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "the file is attached only when the thread is the asker's direct message with Clavia; in a channel, a line and a link". Ended on 2026-11-23 by dec.2026-11-23.a-shared-document-posts-no-update: no update and no file is posted for a shared document
```

```question
id: q.legal-activity-channel-an-update-posted-once
blocks: [legal-activity.post-update-to-channel.r.legals-own-message-goes-once, legal-activity.post-update-to-channel.r.an-update-that-cannot-be-posted]
ask: An update must reach the thread once: not twice for a message the reply send already posted, not with no room shown, and not lost when Slack is down. How?
options: [one sent mark on the line, shared by the reply send and the update run and set under the run's claim; the update run never posts a line that holds the mark or is marked not sent; a failed update is marked not sent with Try again and the assignee is told | a sent mark on the line, set by whichever run posts it first, and a retry until the post lands | no mark, and a lost post is lost | a queue of its own per request]
recommended: one sent mark on the line, shared by the reply send and the update run and set under the run's claim; the update run never posts a line that holds the mark or is marked not sent; a failed update is marked not sent with Try again and the assignee is told
default_if_no_answer: wait
door: one-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-activity-channel-is-the-update-link-an-action
blocks: [legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file]
ask: Nothing to act on since dec.2026-11-23.a-shared-document-posts-no-update: no update, line or link is posted for a shared document, so this can be dropped. In a channel, a document legal shares is posted as a line and a link (your answer of 2026-11-21). You also said that from the request-created message on, it is the only message in the thread with an action, its link to the requester view. Is the shared document's link a plain link in the words of the line, so the request-created message keeps the only button, or a button of its own?
options: [a plain link in the words of the line, and the request-created message keeps the only button; a button like the request-created message's, so the thread has more than one message with an action]
recommended: a plain link in the words of the line, and the request-created message keeps the only button
default_if_no_answer: a plain link in the words of the line, and the request-created message keeps the only button
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: open
answer: none
```

```question
id: q.legal-activity-channel-a-shared-file-in-a-direct-message-now
blocks: [legal-activity.post-update-to-channel.r.no-file-in-a-direct-message-either]
ask: On 2026-11-21 you chose that a shared document's file is attached when the thread is the asker's direct message with Clavia, and in a channel is a line and a link. On 2026-11-23 you said confidential information for an intake request never leaves the app, in direct messages with Clavia too. A shared document is on the requester view, but its file may be a draft or a signed contract. Does a shared document count as confidential, and does its file still go into a direct message?
options: [no: a shared document's file is confidential, so a direct message gets the line and a link to the requester view too, and no file leaves the app (your 2026-11-23 words) | yes: the file is still attached in a direct message, as you chose on 2026-11-21 | the file goes into a direct message only when legal marks the document as fine to share]
recommended: no: a shared document's file is confidential, so a direct message gets the line and a link to the requester view too, and no file leaves the app (your 2026-11-23 words)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: her own words, Nishtha Sharma on 2026-11-23 - pm:answers.md "in requester view even if the user see the document they cannot open it. So no update required for change in request", said of a document legal shares: no file leaves the app, in a direct message or a channel, and no thread update is posted for a document being shared or changed. Carried by dec.2026-11-23.a-shared-document-posts-no-update
```

```question
id: q.legal-activity-mail-a-shared-document-is-emailed-with-its-file
blocks: [legal-activity.post-update-to-channel.r.a-shared-document-is-emailed-with-its-file]
ask: Aashima Chopra's 2026-11-24 request says documents and new versions legal shares are emailed in the request's mail thread with the file attached. Clavia's mail replies go to everyone on the mail, so everyone copied gets the contract, people outside the company included. Nishtha Sharma ruled on 2026-11-23 that a document legal shares posts no update and no file (dec.2026-11-23.a-shared-document-posts-no-update), which stays as it is for Slack and Teams. Which holds for mail?
options: [the update is emailed with the file attached, reply-all, so everyone on the mail gets the file, people outside the company included (Aashima Chopra's words of 2026-11-24) | no update and no file, for mail too (Nishtha Sharma's ruling of 2026-11-23) | the file is attached only for people inside the company; the others get the line with no file]
recommended: the update is emailed with the file attached, reply-all, so everyone on the mail gets the file, people outside the company included (Aashima Chopra's words of 2026-11-24)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: open
seen: chat 2026-11-24, Aashima Chopra "In email if there is update it would be sent acc to my rule"
seen: chat 2026-11-24, Aashima Chopra "ask me later again"
answer: none
```

