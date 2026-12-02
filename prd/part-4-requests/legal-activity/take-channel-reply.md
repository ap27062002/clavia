---
id: legal-activity.take-channel-reply
kind: action
thing: legal-activity
verb: domain
title: Bring the asker's answer in a joined thread back into the request
feature: feat.intake-channels.scope.what-goes-back
who_may: [actor.channel]
started_from: [actor.channel]
started_by: [legal-request.route-teams-chat-reply]
touches: [legal-activity.l.request, legal-document.l.request]
writes_fields: [legal-request.f.counterparty-name, legal-activity.f.request-id, legal-activity.f.who, legal-activity.f.ev, legal-activity.f.what, legal-activity.f.via, legal-activity.f.at, legal-request.f.last-activity-at, legal-document.f.request-id, legal-document.f.title, legal-document.f.versions]
writes_history: [kind.legal-activity-ev.reply, kind.legal-activity-ev.version]
edits_kinds: []
reads: [legal-request, legal-document]
ours: no-code-yet
status: draft
old_ids: [legal-activity.take-channel-reply.r.only-the-askers-lines-come-in -> legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it]
---

# Bring the asker's answer in a joined thread back into the request

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-take-channel-reply.md](../../answers/legal-activity-take-channel-reply.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A request raised from a channel stays joined to its thread.
When the person who asked writes in that thread, or replies to the mail, their words come into the
request as a reply line, marked with the channel. Legal reads it on the request page like any
other line. Since 2026-11-28 somebody else who writes in the thread is always added too, as a line
from them, and gets a note only they see that the requester has not changed
(dec.2026-11-28.someone-else-in-the-thread-is-always-added); there is no deal-team pop-up any more.
A file in the requester's reply is added to the request's documents only after Clavia asks them
(dec.2026-11-21.clavia-asks-before-adding-a-thread-file), and becomes the next version of a document
only after Clavia asks the person who posted it (dec.2026-11-21.clavia-asks-before-filing-a-next-version).
A file not added stays on the line only, and a no to the version question makes it a document of
its own (dec.2026-11-21.a-thread-file-not-added-stays-on-the-line). Anybody other than the requester
who posts a file is asked both questions (dec.2026-11-21.whoever-posts-a-thread-file-is-asked-about-it).
On a yes or a no, Clavia says what it did with the file
(legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request).

Since 2026-11-24 the requester's reply in a request's mail thread comes in the same way, marked as
from Outlook or Gmail, and Clavia confirms by email that it was passed on
(pm:request-2026-11-24-intake-by-email.md, section 6). A reply-all from somebody copied lands under
their own name, with no deal-team pop-up
(legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name). A file in a mail
reply is asked about first, as in Slack, in an email of its own, a plain email since 2026-12-01
(dec.2026-11-24.clavia-asks-before-adding-a-mail-file, dec.2026-12-01.emails-are-plain-and-written-freely). A file from somebody copied is asked about the same way
(dec.2026-11-24.a-copied-persons-mail-file-is-asked-about-too).

## 2. Rules

#### legal-activity.take-channel-reply.r.the-askers-answer-comes-in · What the asker says back in the joined thread comes into the request
**When** the person who asked writes in a thread joined to a request, **the system shall** write their words on the request's thread as a reply line from them, marked with the channel it came on.

```rule
id: legal-activity.take-channel-reply.r.the-askers-answer-comes-in
ears: event
uses: [legal-activity.f.ev, legal-activity.f.via, legal-activity.f.what, legal-activity.f.request-id, legal-activity.f.who, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-activity.take-channel-reply.x.priya-sends-their-draft]
proofs: []
sources:
  - pm:answers.md "what the asker says back comes into the request"
```

The line is a reply from the asker, so it adds a line and replaces none.

#### legal-activity.take-channel-reply.r.someone-else-is-always-added · Somebody other than the requester who writes in the thread is added to the request, and gets a note only they see
**When** somebody other than the person who asked writes in a thread joined to a request, **the system shall** write their words on the request as a reply line from them, marked with the channel, **shall** leave the request's requester as it is, and **shall** reply to them in the thread, in a message only they see and in Clavia's own words, that their reply was passed on to legal and that the requester is still the main contact, so legal's questions go to the requester; for example: "Thanks, I've passed this on to legal. <the requester's first name>'s still the main contact, so any questions from legal will go to <the requester's first name>."

```rule
id: legal-activity.take-channel-reply.r.someone-else-is-always-added
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-28.someone-else-in-the-thread-is-always-added
questions: [q.legal-activity-channel-someone-else-replies-in-the-thread]
feature: feat.intake-channels.scope.the-requester-answers-in-the-thread
examples: [legal-activity.take-channel-reply.x.omar-writes-in-the-thread]
proofs: [proof.someone-else-in-the-thread-is-added-and-told-privately]
sources:
  - pm:answers.md "the reply is added to the request as coming from them, and they get the note only they see"
  - pm:request-2026-11-28-slack-message-formats.md "Thanks, I've passed this on to legal."
  - pm:answers.md "All 13, in a natural, human tone, and the request number is dropped inside the request's own thread"
  - proto:slack-v3/message-formats.md "are shown only to the person they're for."
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
```

How it looks: a plain message, with no box and no button, that only the writer sees in Slack
(proto:slack-v3/message-formats.md "Only they see it"). Nobody is added to the deal team, and no
pop-up is shown to anybody. The writer is matched as any sender is
(legal-request.match-channel-sender), and the line names them, or their Slack name and address when
no app user has it. A file they post is asked about first
(legal-activity.take-channel-reply.r.a-file-from-somebody-else-is-asked-about). An ask for an update
from them is legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered. The note's
words are her rewrite of 2026-11-28 (dec.2026-11-28.plain-chat-messages-read-like-a-person); before,
it named the request number and called the requester the requester.

#### legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it · Removed: somebody off the deal team who wrote in the thread was offered to it, and their words did not count unless they were added
**When** somebody other than the person who asked writes in a joined thread, **the system shall** bring their words into the request only when they are on the request's deal team, and **shall** show a pop-up to add them to the deal team when they are not; if they are not added, their words **shall** not count.

```rule
id: legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: removed
decision: dec.2026-11-28.someone-else-in-the-thread-is-always-added
questions: [q.legal-request-channel-who-else-writes-in-the-thread, q.legal-activity-channel-someone-else-replies-in-the-thread]
examples: []
proofs: []
sources:
  - pm:answers.md "what the asker says back comes into the request"
  - pm:answers.md "show a pop up to add them to the deal team; if they are not added, their words do not count"
```

Removed on 2026-11-28, with the three rules after it: Nishtha Sharma chose the Slack doc's way
(dec.2026-11-28.someone-else-in-the-thread-is-always-added). What holds now is
legal-activity.take-channel-reply.r.someone-else-is-always-added.

#### legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up · Removed: the pop-up to add a writer to the deal team was shown only to legal
**When** somebody off the deal team writes in a joined thread, **the system shall** show the pop-up offering to add them to the request's deal team only to legal, the legal admin, the assignee and the legal members of the deal team, and **shall not** show it to a deal-team member who is not legal.

```rule
id: legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up
ears: event
uses: [legal-request.f.deal-team]
cases: [who-may]
states: []
status: removed
decision: dec.2026-11-28.someone-else-in-the-thread-is-always-added
questions: [q.legal-request-channel-who-sees-the-deal-team-pop-up, q.legal-request-channel-where-the-deal-team-pop-up-shows]
level: edge
examples: []
proofs: []
sources:
  - pm:answers.md "the pop-up is shown to the legal admin, the assignee and the deal team"
  - pm:answers.md "the scope stays the same: only legal can change the deal team. Only the legal people on the deal team can update the deal team"
```

#### legal-activity.take-channel-reply.r.where-the-pop-up-shows · Removed: the pop-up showed on the request page in the app, and only legal could add the writer from it
**When** somebody off the deal team writes in a joined thread, **the system shall** show the pop-up on the request page in the app, where legal changes a deal team, and **shall** let only legal add the writer from it.

```rule
id: legal-activity.take-channel-reply.r.where-the-pop-up-shows
ears: event
uses: [legal-request.f.deal-team]
cases: [who-may]
states: []
status: removed
decision: dec.2026-11-28.someone-else-in-the-thread-is-always-added
questions: [q.legal-request-channel-where-the-deal-team-pop-up-shows]
level: edge
examples: []
proofs: []
sources:
  - pm:answers.md "the scope stays the same: only legal can change the deal team. Only the legal people on the deal team can update the deal team"
```

#### legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added · Removed: whether the line that set the pop-up off came into the request once the writer was added
**When** legal adds a writer to the deal team from the pop-up, **the system shall** bring the line that set the pop-up off into the request as a line from them.

```rule
id: legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added
ears: event
uses: [legal-request.f.deal-team]
cases: [who-may]
states: []
status: removed
decision: dec.2026-11-28.someone-else-in-the-thread-is-always-added
questions: [q.legal-request-channel-a-writers-line-once-they-are-added]
level: edge
examples: []
proofs: []
sources:
  - pm:answers.md "the reply is added to the request as coming from them, and they get the note only they see"
```

With no pop-up, every line from the writer comes in when they write it
(legal-activity.take-channel-reply.r.someone-else-is-always-added).

#### legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line · A file not added stays on the line; a no to the version question makes it a document of its own; a file that cannot come in leaves a note
**When** a file on a line in a joined thread is not added to the request's documents, or cannot come in, **the system shall** keep the file on the reply line only, as a file sent on the requester view is kept, when the requester says no or does not answer; **shall** add it as a document of its own when the person who posted it says no to the version question; and **shall** leave the line with its words and a note that the file did not come when the file cannot be fetched or is not a Word file, and say in the thread, in Clavia's own words, that the message was passed to legal, that the named file was not added because only Word files can go in, and that a Word version can be sent there; for example: I've passed your message to legal, but I couldn't add <file name>, as only Word files can go in. If you have a Word version, send it here.

```rule
id: legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line
ears: event
uses: [legal-activity.f.attachments, legal-document.f.request-id, legal-document.f.title]
cases: [outside, empty-input, part-done]
states: []
status: decided
decision: dec.2026-11-21.a-thread-file-not-added-stays-on-the-line
questions: [q.legal-request-channel-a-thread-file-not-added]
level: edge
examples: [legal-activity.take-channel-reply.x.priya-sends-their-draft, legal-activity.take-channel-reply.x.priya-says-no-to-the-file, legal-activity.take-channel-reply.x.not-a-new-version, legal-activity.take-channel-reply.x.a-pdf-in-the-thread]
proofs: []
sources:
  - pm:answers.md "what the asker says back comes into the request"
  - pm:answers.md "the file stays on the reply line only, as a file sent on the requester view is kept; a no to the version question adds it as a document of its own; a file that cannot be fetched or is not Word leaves the line with its words and a note that the file did not come"
  - pm:request-2026-11-28-slack-message-formats.md "as only Word files can go in. If you have a Word version, send it here."
  - pm:answers.md "All 13, in a natural, human tone, and the request number is dropped inside the request's own thread"
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
```

#### legal-activity.take-channel-reply.r.a-line-comes-in-once · The same message delivered twice comes in once
**When** the channel delivers the asker's message again, **the system shall** write nothing the second time.

```rule
id: legal-activity.take-channel-reply.r.a-line-comes-in-once
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-second-delivery, q.legal-request-channel-what-the-thread-link-holds]
level: edge
remembers: the channel's message id, kept where q.legal-request-channel-what-the-thread-link-holds says, until the request is deleted
examples: [legal-activity.take-channel-reply.x.delivered-twice]
proofs: []
sources:
  - pm:answers.md "what the asker says back comes into the request"
```

#### legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing · A thread whose request is gone brings nothing in, and gets no reply
**When** the asker writes in a thread whose request was deleted, **the system shall** write nothing and **shall not** reply.

```rule
id: legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing
ears: event
uses: [legal-request.f.thread]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-21.a-gone-request-thread-gets-nothing
questions: [q.legal-request-channel-a-thread-whose-request-is-gone]
level: edge
examples: [legal-activity.take-channel-reply.x.the-request-was-deleted]
proofs: []
sources:
  - pm:answers.md "the thread stays joined"
  - pm:answers.md "nothing, with no reply"
```

#### legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on · Clavia says in the thread that the answer was passed on
**When** the asker's line in a joined thread has been written on the request, **the system shall** reply in the thread that it was passed on to legal, in one plain line, in Clavia's own words: that their answer was sent to the assignee, named by first name, when it answers a question from legal, and otherwise that it was passed on to the assignee, or to legal when nobody is assigned. For example: Thanks, I've sent your answer to Sam.; Thanks, I've passed this on to Sam.; Thanks, I've passed this on to legal.

```rule
id: legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-28.plain-chat-messages-read-like-a-person
questions: []
feature: feat.intake-channels.scope.the-requester-answers-in-the-thread
examples: [legal-activity.take-channel-reply.x.priya-sends-their-draft]
proofs: [proof.a-reply-in-the-thread-is-confirmed-in-one-plain-line]
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The reply lands on the request's Activity, marked as from Slack. Clavia confirms in the thread that it was passed on."
  - pm:request-2026-11-28-slack-message-formats.md "Thanks, I've passed this on to Grace."
  - pm:request-2026-11-28-slack-message-formats.md "Thanks, I've sent your answer to Grace."
  - pm:answers.md "All 13, in a natural, human tone, and the request number is dropped inside the request's own thread"
  - proto:slack-v2/slack.html "Sent your answer to"
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
```

How it looks: one plain line, with no box and no button
(legal-request.read-channel-ask.r.which-replies-go-in-a-box). Her rewrite of 2026-11-28
(dec.2026-11-28.plain-chat-messages-read-like-a-person) replaces the earlier Added this to RQ-2140
for Sam. and then Sent to Sam on RQ-2140.; inside the request's own thread no number is named. A file is not added at once as
the prototype shows: Clavia asks first
(legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request), as Nishtha Sharma
kept on 2026-11-28 (pm:request-2026-11-28-slack-message-formats.md "Ask first (keep mine)").

The line is marked with the channel by legal-activity.take-channel-reply.r.the-askers-answer-comes-in. An ask for an update is not brought in at all: legal-request.answer-update-ask.r.adds-nothing.

#### legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request · A file in the requester's reply: Clavia asks whether to add it to the request's documents
**When** the requester's line in a joined thread holds a file, **the system shall** ask the requester in the thread, in Clavia's own words, whether to add the named file to the request's documents; **shall** add the file to the request as one of its documents, through legal-document.add, on their yes, and **shall** then say it is added; on a no, it **shall** say it is left out of the request. For example: I see you've shared <file name>. Want me to add it to the request's documents?; Done, it's added to the request.; No problem, I'll leave it out of the request.

```rule
id: legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request
ears: event
uses: [legal-document.f.request-id, legal-document.f.title, legal-activity.f.attachments]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.clavia-asks-before-adding-a-thread-file
questions: [q.legal-request-channel-a-file-in-the-thread]
feature: feat.intake-channels.scope.the-requester-answers-in-the-thread
examples: [legal-activity.take-channel-reply.x.priya-sends-their-draft, legal-activity.take-channel-reply.x.priya-says-no-to-the-file]
proofs: [proof.a-file-in-a-reply-is-added-on-a-yes-and-confirmed]
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "A file in a reply is added to the request."
  - pm:answers.md "Clavia replies to the requester: 'I see you have uploaded something, do you want me to add this in documents in the request'"
  - pm:request-2026-11-28-slack-message-formats.md "I see you've shared <file name>. Want me to add it to the request's documents?"
  - pm:request-2026-11-28-slack-message-formats.md "Done, it's added to the request."
  - pm:request-2026-11-28-slack-message-formats.md "No problem, I'll leave it out of the request."
  - pm:answers.md "All 13, in a natural, human tone, and the request number is dropped inside the request's own thread"
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
```

"Added to the request" is as one of its documents, once the requester says yes. What a no, no answer,
or a file that cannot come in does is legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line.

#### legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version · A file that may be a new version: Clavia asks the person who posted it, and only on their yes is it the next version
**When** a file in a joined thread may be a new version of one of the request's documents, **the system shall**, before storing it, ask the person who posted the file in the thread whether this is a different version of the same document, and **shall** add it as that document's next version only on their yes.

```rule
id: legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version
ears: event
uses: [legal-document.f.versions]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.clavia-asks-before-filing-a-next-version
questions: [q.legal-activity-channel-a-file-becomes-the-next-version]
feature: feat.intake-channels.scope.the-requester-answers-in-the-thread
examples: [legal-activity.take-channel-reply.x.priya-sends-version-2]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "If it's a new version of one of the request's documents, it's added as the next version of that document."
  - pm:answers.md "before storing, Clavia asks the person who posted the file in the thread whether this is a different version of the same document; only on their yes is it added as that document's next version"
```

The add question comes first, since it decides whether the file is stored at all; the version
question is asked before it is stored.

#### legal-activity.take-channel-reply.r.a-file-from-somebody-else-is-asked-about · A file from somebody who is not the requester: whom Clavia asks
**When** somebody who is not the person who asked posts a file in a joined thread, **the system shall** put both questions, whether to add it to the request's documents and whether it is a different version of the same document, to the person who posted it.

```rule
id: legal-activity.take-channel-reply.r.a-file-from-somebody-else-is-asked-about
ears: event
uses: [legal-request.f.deal-team, legal-document.f.versions]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-21.whoever-posts-a-thread-file-is-asked-about-it
questions: [q.legal-request-channel-a-file-from-somebody-else-in-the-thread]
level: edge
examples: [legal-activity.take-channel-reply.x.ken-posts-a-file]
proofs: []
sources:
  - pm:answers.md "Clavia replies to the requester: 'I see you have uploaded something, do you want me to add this in documents in the request'"
  - pm:answers.md "before storing, Clavia asks the person who posted the file in the thread whether this is a different version of the same document; only on their yes is it added as that document's next version"
  - pm:answers.md "the person who posted it is asked both"
```

### Added on 2026-11-24: the requester answers by email

Aashima Chopra, as PM, said on 2026-11-24 how the requester answers by replying in the mail thread,
the same in Outlook and Gmail and the same as Slack (pm:request-2026-11-24-intake-by-email.md,
section 6). The reply coming in is legal-activity.take-channel-reply.r.the-askers-answer-comes-in;
the rules below add what mail needs.

#### legal-activity.take-channel-reply.r.a-mail-reply-is-marked-outlook-or-gmail · The requester's mail reply lands on Activity, marked as from Outlook or Gmail
**When** the person who asked replies in the mail thread of their request, **the system shall** write their words on the request's Activity as a reply line from them, marked as from Outlook or as from Gmail, by the mailbox the request came through.

```rule
id: legal-activity.take-channel-reply.r.a-mail-reply-is-marked-outlook-or-gmail
ears: event
uses: [legal-activity.f.via, legal-activity.f.what, legal-activity.f.who, legal-request.f.source, legal-request.f.thread]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.mail-the-requester-answers
examples: [legal-activity.take-channel-reply.x.kim-answers-by-mail]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "The requester answers by replying in the same thread."
  - pm:request-2026-11-24-intake-by-email.md "The reply lands on the request's Activity, marked as from Outlook or Gmail."
```

The mark is the line's channel, `outlook` or `gmail`, the two mail values of kind.legal-request-source.

#### legal-activity.take-channel-reply.r.clavia-confirms-by-mail-that-it-was-passed-on · Clavia confirms by email, in the thread, that the reply was passed on
**When** the requester's mail reply has been written on the request, **the system shall** reply in the request's mail thread, to everyone on the mail, with one plain email Clavia writes, saying it was passed on to legal, with View Request ↗.

```rule
id: legal-activity.take-channel-reply.r.clavia-confirms-by-mail-that-it-was-passed-on
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.a-mail-reply-goes-to-everyone-on-the-mail
questions: []
feature: feat.intake-channels.scope.mail-the-requester-answers
examples: [legal-activity.take-channel-reply.x.kim-answers-by-mail]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "Clavia confirms in the thread that it was passed on."
  - pm:request-2026-11-24-intake-by-email.md "Clavia replies to everyone on the email;"
  - pm:answers.md "everyone on the mail, as reply-all"
```

An ask for an update gets no passed-on email: it is not passed on (legal-request.answer-update-ask.r.adds-nothing).
The same mail delivered twice is handled once (legal-activity.take-channel-reply.r.a-line-comes-in-once), so it is confirmed once.

#### legal-activity.take-channel-reply.r.a-file-in-a-mail-reply · A file in the requester's mail reply: Clavia asks first, in a plain email
**When** the requester's mail reply holds a file, **the system shall** send one plain email in the request's mail thread, naming the file, asking whether to add the file to the request's documents and whether it is a new version of one already there, and **shall** add it through legal-document.add only on a yes, and as that document's next version only on a yes to the second question.

```rule
id: legal-activity.take-channel-reply.r.a-file-in-a-mail-reply
ears: event
uses: [legal-activity.f.attachments, legal-document.f.request-id, legal-document.f.title]
cases: [outside, empty-input]
states: []
status: decided
decision: dec.2026-11-24.clavia-asks-before-adding-a-mail-file
questions: [q.legal-activity-mail-a-file-in-a-reply]
feature: feat.intake-channels.scope.mail-the-requester-answers
examples: [legal-activity.take-channel-reply.x.kim-mails-back-the-signed-page]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "A file in a reply is added to the request."
  - pm:request-2026-11-24-intake-by-email.md "the same way as the Slack workflow"
  - pm:answers.md "Ask first, like Slack"
```

It works as Slack does: Clavia asks before a file is added
(dec.2026-11-21.clavia-asks-before-adding-a-thread-file), and before it becomes a next version
(dec.2026-11-21.clavia-asks-before-filing-a-next-version). A no, or no answer, leaves the file on the
line, as legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line says. The ask is an email
of its own; its two questions are numbered, as every email numbers two questions or more
(legal-request.post-request-created-message.r.how-an-email-is-formatted).

#### legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name · A reply-all from somebody copied on the mail lands on Activity under their own name
**When** somebody copied on a request's mail thread, who is not the person who asked, replies to everyone, **the system shall** write their reply on the request's Activity as a line under their own name, marked as from Outlook or Gmail, with no pop-up to add them to the deal team first.

```rule
id: legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name
ears: event
uses: [legal-activity.f.who, legal-activity.f.via, legal-request.f.deal-team, legal-request.f.submitter]
cases: [who-may, outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.mail-the-requester-answers
examples: [legal-activity.take-channel-reply.x.joe-replies-all-on-kims-request, legal-activity.take-channel-reply.x.kim-answers-by-mail]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "If someone else copied on the thread replies to everyone, their reply lands on the request's Activity under their own name."
```

The request decides this for a reply-all from somebody copied on a mail thread. Since 2026-11-28
Slack and Teams do the same for somebody else who writes, with a note only they see
(legal-activity.take-channel-reply.r.someone-else-is-always-added,
legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too). Since 2026-12-01 mail sends
the note too, by email to them only (legal-activity.take-channel-reply.r.a-copied-person-gets-a-note-to-them-only). A person copied
can be outside the company, a supplier or the other side's lawyer. Whether a file in their reply is
added is legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply.

#### legal-activity.take-channel-reply.r.a-copied-person-gets-a-note-to-them-only · A copied person whose reply-all lands on Activity gets a short email, to them only, that it went to legal
**When** the reply-all of somebody copied on a request's mail thread, who is not the person who asked, has landed on Activity, **the system shall** send them one short plain email, to them only and not reply-all, saying in Clavia's own words that their reply was passed on to legal and that the requester is still the main contact, so legal's questions go to the requester; and **shall not** add them to the deal team.

```rule
id: legal-activity.take-channel-reply.r.a-copied-person-gets-a-note-to-them-only
ears: event
uses: [legal-request.f.submitter, legal-request.f.thread]
cases: [outside, who-receives]
states: []
status: decided
decision: dec.2026-12-01.email-takes-four-slack-behaviours
questions: []
feature: feat.intake-channels.scope.mail-the-requester-answers
examples: [legal-activity.take-channel-reply.x.joe-replies-all-on-kims-request]
proofs: [proof.a-copied-persons-reply-all-gets-a-note-to-them-only]
sources:
  - pm:request-2026-12-01-plain-email-format.md "Yes, a note to them only"
  - pm:request-2026-12-01-plain-email-format.md "(this changes her item 8: the note part of"
```

It is the email form of legal-activity.take-channel-reply.r.someone-else-is-always-added, with the
words Clavia picks (dec.2026-11-28.plain-chat-messages-read-like-a-person holds for chat; the email
format is legal-request.post-request-created-message.r.every-mail-is-made-from-a-template).

#### legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply · A file in a reply-all from somebody copied on the mail is asked about first, the same as the requester's file
**When** somebody copied on a request's mail thread, who is not the person who asked, replies to everyone with a file, **the system shall** ask the person who posted it, in a plain email, whether to add the file and whether it is a new version, and **shall** add it only on a yes, the same way as a file in the requester's own mail reply (legal-activity.take-channel-reply.r.a-file-in-a-mail-reply).

```rule
id: legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply
ears: event
uses: [legal-activity.f.attachments, legal-document.f.request-id, legal-document.f.title]
cases: [who-may, outside]
states: []
status: decided
decision: dec.2026-11-24.a-copied-persons-mail-file-is-asked-about-too
questions: [q.legal-activity-mail-a-file-from-somebody-copied]
level: edge
feature: feat.intake-channels.scope.mail-the-requester-answers
examples: [legal-activity.take-channel-reply.x.joe-replies-all-with-a-file]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "their reply lands on the request's Activity under their own name."
  - pm:answers.md "Yes, the same as the requester's file"
```

In Slack a file from a deal-team member who is not the requester is asked about to the person who
posted it (legal-activity.take-channel-reply.r.a-file-from-somebody-else-is-asked-about).

#### legal-activity.take-channel-reply.r.a-reply-fills-in-what-was-missing · A mail reply to the request-created email fills in what the request was missing
**When** the requester replies to the request-created email that asked for a missing item, **the system shall** add what the reply gives to the request: a counterparty name fills the request's counterparty name, and a file becomes one of the request's documents once Clavia has asked first and the requester says yes, as legal-activity.take-channel-reply.r.a-file-in-a-mail-reply says.

```rule
id: legal-activity.take-channel-reply.r.a-reply-fills-in-what-was-missing
ears: event
uses: [legal-request.f.counterparty-name, legal-activity.f.attachments, legal-document.f.request-id, legal-request.f.thread]
cases: [outside, empty-input]
states: []
status: removed
decision: dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm
questions: []
feature: feat.intake-channels.scope.mail-what-a-request-holds
examples: [legal-activity.take-channel-reply.x.kim-names-the-counterparty]
proofs: []
sources:
  - pm:request-2026-11-24-intake-by-email.md "the requester's reply adds it to the request."
```

**Removed on 2026-11-27** by dec.2026-11-27.mail-asks-for-what-is-missing-before-its-confirm: with nothing asked after the raise, no reply fills anything in. A mail reply is still a reply line (legal-activity.take-channel-reply.r.a-mail-reply-is-marked-outlook-or-gmail), and its file is still asked about (legal-activity.take-channel-reply.r.a-file-in-a-mail-reply). Kept for its history.

### Added on 2026-11-25: the requester's answers in Teams

#### legal-activity.take-channel-reply.r.a-teams-reply-is-marked-teams · The requester's Teams reply lands on Activity marked as from Teams, and Clavia confirms it in the conversation
**When** the requester answers about a request raised from Teams, by replying to the request's post in a channel or by Teams' Reply on one of Clavia's messages about it in a 1:1 chat (legal-request.route-teams-chat-reply), **the system shall** write the reply on the request's Activity marked as from Teams, and confirm in the conversation that it was passed on. A file in it is asked about first, as in Slack (legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request, legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version), and somebody else who writes is added, as in Slack (legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too).

```rule
id: legal-activity.take-channel-reply.r.a-teams-reply-is-marked-teams
ears: event
uses: [legal-activity.f.via, legal-activity.f.what, legal-activity.f.ev, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.teams-the-requester-answers
examples: [legal-activity.take-channel-reply.x.priya-answers-in-teams]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "The requester answers by replying to the request's post."
  - pm:request-2026-11-25-teams-intake.md "The reply lands on the request's Activity, marked as from Teams. Clavia confirms in the conversation that it was passed on."
  - pm:request-2026-11-25-teams-intake.md "In a 1:1 chat there are no threads, so the requester uses Teams' Reply on one of Clavia's messages about the request."
  - proto:teams-v1/teams.html "Sent your answer to"
```

How it looks, since 2026-11-28: Clavia's confirm takes the Slack words
(legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on), and in a 1:1 chat starts
with the request number, such as "RQ-2302: Thanks, I've sent your answer to Sam." when legal had
asked, or "RQ-2302: Thanks, I've passed this on to Sam." otherwise
(dec.2026-11-28.plain-chat-messages-read-like-a-person). Until then it was "Sent your answer to Sam
on RQ-2302." (proto:teams-v1/teams.html "Sent your answer to"). Two
lines of her Teams request are not taken, as she ruled on 2026-11-25: a file in a reply added with no
ask, and a new version added with no ask. The rules named above stand
(dec.2026-11-21.clavia-asks-before-adding-a-thread-file, dec.2026-11-21.clavia-asks-before-filing-a-next-version,
dec.2026-11-21.whoever-posts-a-thread-file-is-asked-about-it). The third, somebody other than the
requester counted as coming from them with a note only they see, is taken since 2026-11-28
(dec.2026-11-28.teams-adds-someone-else-as-slack-does).

#### legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too · In Teams too, somebody other than the requester who replies is added to the request, with a note to them
**When** somebody other than the requester replies to a request's post in Teams, **the system shall** write their words on the request as a reply line from them, marked as from Teams, **shall** leave the request's requester as it is, and **shall** send them Clavia's note, in its own words, that their reply was passed on to legal and the requester is still the main contact; for example: "Thanks, I've passed this on to legal. <the requester's first name>'s still the main contact, so any questions from legal will go to <the requester's first name>."

```rule
id: legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-28.teams-adds-someone-else-as-slack-does
questions: [q.legal-activity-teams-someone-else-replies]
feature: feat.intake-channels.scope.teams-the-requester-answers
examples: [legal-activity.take-channel-reply.x.omar-replies-in-teams]
proofs: [proof.someone-else-in-teams-is-added-and-told]
sources:
  - pm:request-2026-11-25-teams-intake.md "it goes to the request as coming from them, and Clavia's note to them is a message only they can see."
  - pm:answers.md "Teams matches Slack: the reply is added to the request as coming from them, and Clavia's note to them is a message only they can see"
  - pm:answers.md "Teams too, not email"
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
```

In a 1:1 chat the note starts with the request number, as Clavia's lines there name the request.
Where the note goes in a Teams channel, which cannot show a reply to one person only, is
legal-activity.take-channel-reply.r.where-someone-elses-teams-note-goes.

#### legal-activity.take-channel-reply.r.where-someone-elses-teams-note-goes · Where Clavia's note to somebody else goes in a Teams channel
**When** somebody other than the requester replies to a request's post in a Teams channel, **the system shall** send Clavia's note to them in their 1:1 chat with Clavia, naming the request, as the open question decides.

```rule
id: legal-activity.take-channel-reply.r.where-someone-elses-teams-note-goes
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-activity-teams-where-someone-elses-note-goes]
level: edge
feature: feat.intake-channels.scope.teams-the-requester-answers
examples: [legal-activity.take-channel-reply.x.omar-replies-in-teams]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "it goes to the request as coming from them, and Clavia's note to them is a message only they can see."
```

The same point is open for the edit note (q.legal-request-teams-where-the-edit-note-goes).

## 3. Examples

```example
id: legal-activity.take-channel-reply.x.priya-sends-version-2
rules: [legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version]
case: outside
states: []
given:
  - RQ-2140 holds the document Acme NDA at version 1, and came from Priya's thread
when: Priya posts the Word file of Acme's redline in the thread with "their comments", answers yes when Clavia asks whether to add it to the request's documents, and yes when Clavia asks whether it is a different version of Acme NDA
then:
  - Clavia asks Priya both questions in the thread before anything is stored, and adds the file as version 2 of Acme NDA on her second yes
  - read back: RQ-2140's Documents tab shows Acme NDA at version 2
proof: none
```

```example
id: legal-activity.take-channel-reply.x.priya-sends-their-draft
rules: [legal-activity.take-channel-reply.r.the-askers-answer-comes-in, legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line, legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on, legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request]
case: outside
states: []
given:
  - RQ-2140 was raised from Priya's thread in #deal-acme, and Sam asked her for Acme's draft
when: Priya posts in the thread "here it is" with acme-nda.docx
then:
  - RQ-2140's thread gets a reply line from Priya, via Slack, "here it is"
  - Clavia says in Priya's thread that her answer went to Sam, and asks whether to add acme-nda.docx to the request's documents; for example: Thanks, I've sent your answer to Sam. and I see you've shared acme-nda.docx. Want me to add it to the request's documents?
  - on Priya's yes, Clavia says in the thread that the file is added
  - read back: Sam sees the line on RQ-2140's Activity tab, and acme-nda.docx is on its Documents tab once Priya says yes
proof: proof.a-file-in-a-reply-is-added-on-a-yes-and-confirmed
```

```example
id: legal-activity.take-channel-reply.x.omar-writes-in-the-thread
rules: [legal-activity.take-channel-reply.r.someone-else-is-always-added]
case: who-may
states: []
given:
  - RQ-2140 is joined to Priya's thread in #deal-acme, and Omar is not on its deal team
when: Omar writes "I think they will push back" in the thread
then:
  - RQ-2140's Activity tab gets a reply line from Omar, via Slack, "I think they will push back"
  - Clavia replies in the thread, seen only by Omar, that his reply went to legal and Priya is still the main contact; for example: Thanks, I've passed this on to legal. Priya's still the main contact, so any questions from legal will go to Priya.
  - read back: RQ-2140's requester is still Priya, its deal team is unchanged, and Priya does not see Clavia's note to Omar in the thread
proof: proof.someone-else-in-the-thread-is-added-and-told-privately
```

```example
id: legal-activity.take-channel-reply.x.omar-replies-in-teams
rules: [legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too, legal-activity.take-channel-reply.r.where-someone-elses-teams-note-goes]
case: who-may
states: []
given:
  - RQ-2302 was raised from Priya's post in the Teams channel Partnerships
when: Omar replies to the post "the start date moved to April"
then:
  - RQ-2302's Activity tab gets a reply line from Omar, via Teams, "the start date moved to April"
  - Omar gets Clavia's note that his reply went to legal and Priya is still the main contact, where q.legal-activity-teams-where-someone-elses-note-goes decides (recommended: his 1:1 chat with Clavia)
  - read back: RQ-2302's requester is still Priya, and the channel holds no note to Omar that the others see
proof: proof.someone-else-in-teams-is-added-and-told
```

```example
id: legal-activity.take-channel-reply.x.delivered-twice
rules: [legal-activity.take-channel-reply.r.a-line-comes-in-once]
case: same-time
states: []
given:
  - Priya's "here it is" came into RQ-2140
when: Slack delivers the same message again
then:
  - nothing more is written
  - read back: RQ-2140's Activity tab holds one "here it is"
proof: none
```

```example
id: legal-activity.take-channel-reply.x.the-request-was-deleted
rules: [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing]
case: deleted-link
states: []
given:
  - RQ-2140 was raised from Priya's thread and later deleted
when: Priya writes "any news?" in the thread
then:
  - nothing is written, and Clavia does not reply
  - read back: no request holds Priya's line, and the thread holds no reply after it
proof: none
```

```example
id: legal-activity.take-channel-reply.x.ken-posts-a-file
rules: [legal-activity.take-channel-reply.r.a-file-from-somebody-else-is-asked-about]
case: who-may
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme, and Ken is on its deal team
when: Ken posts the Word file of Acme's redline in the thread
then:
  - Clavia asks Ken whether to add it to the request's documents, and whether it is a different version of Acme NDA
  - read back: RQ-2140's Documents tab is unchanged until Ken answers
proof: none
```

```example
id: legal-activity.take-channel-reply.x.priya-says-no-to-the-file
rules: [legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line, legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request]
case: empty-input
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Priya posts "old copy, for reference" with the 2019 Acme NDA as a Word file, and says no when Clavia asks whether to add it to the request's documents
then:
  - her line comes in with the file on it, no document is made, and Clavia says in the thread that the file is left out of the request
  - read back: RQ-2140's Activity tab shows Priya's line with the 2019 file on it, and its Documents tab is unchanged
proof: none
```

```example
id: legal-activity.take-channel-reply.x.not-a-new-version
rules: [legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line]
case: outside
states: []
given:
  - RQ-2140 holds the document Acme NDA at version 1, and came from Priya's thread
when: Priya posts the Acme side letter as a Word file, says yes to adding it, and no when Clavia asks whether it is a different version of Acme NDA
then:
  - the file is added as a document of its own, and Acme NDA stays at version 1
  - read back: RQ-2140's Documents tab shows Acme NDA at version 1 and the side letter as a second document
proof: none
```

```example
id: legal-activity.take-channel-reply.x.a-pdf-in-the-thread
rules: [legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line]
case: part-done
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Priya posts "signed scan attached" with a scanned PDF, which is not a Word file
then:
  - her words come in as a line, with a note that the file did not come, and Clavia says in the thread that the message went to legal, that the scanned PDF was not added because only Word files can go in, and that a Word version can be sent
  - read back: RQ-2140's Activity tab shows "signed scan attached" and the note, and its Documents tab is unchanged
proof: none
```

```example
id: legal-activity.take-channel-reply.x.kim-answers-by-mail
rules: [legal-activity.take-channel-reply.r.a-mail-reply-is-marked-outlook-or-gmail, legal-activity.take-channel-reply.r.clavia-confirms-by-mail-that-it-was-passed-on, legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name]
case: outside
states: []
given:
  - RQ-2190 was raised from Kim's mail "NDA for Kestrel" to legal's Gmail mailbox, with Joe on Cc; Sam asked Kim which Kestrel company signs
when: Kim replies to everyone "Kestrel Systems Ltd signs"
then:
  - RQ-2190's Activity gets a reply line from Kim, marked as from Gmail, "Kestrel Systems Ltd signs"
  - one plain email goes reply-all to Kim and Joe in the thread, saying it was passed on to Sam, with View Request ↗
  - read back: Sam sees Kim's line on RQ-2190's Activity tab, marked Gmail, and the mail thread holds one passed-on email
proof: none
```

```example
id: legal-activity.take-channel-reply.x.kim-mails-back-the-signed-page
rules: [legal-activity.take-channel-reply.r.a-file-in-a-mail-reply]
case: outside
states: []
given:
  - RQ-2190 was raised from Kim's mail to legal's Outlook mailbox
when: Kim replies with the Word file of Kestrel's marked-up NDA attached
then:
  - Kim gets one plain email, asking whether to add the file to the request's documents and whether it is a new version, and the file is added on her yes
  - read back: RQ-2190's Documents tab shows Kestrel's marked-up NDA once Kim says yes
proof: none
```

```example
id: legal-activity.take-channel-reply.x.joe-replies-all-on-kims-request
rules: [legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name, legal-activity.take-channel-reply.r.a-copied-person-gets-a-note-to-them-only]
case: who-may
states: []
given:
  - RQ-2190 was raised from Kim's mail with Joe on Cc; Joe is not on RQ-2190's deal team
when: Joe replies to everyone "the signing date moves to 3 March"
then:
  - RQ-2190's Activity gets a line from Joe, under his own name, marked as from Outlook, and no pop-up is shown
  - Joe alone gets one short plain email saying his reply went to legal and Kim is still the main contact; Kim gets no copy of it, and Joe is not added to the deal team
  - read back: the reopened RQ-2190 shows Joe's line on its Activity tab, under Joe's name
proof: none
```

```example
id: legal-activity.take-channel-reply.x.joe-replies-all-with-a-file
rules: [legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply]
case: who-may
states: []
given:
  - RQ-2190 was raised from Kim's mail with Joe on Cc; Joe is not on RQ-2190's deal team
when: Joe replies to everyone with the Word file of Kestrel's signed page
then:
  - Joe gets one plain email, asking whether to add the file and whether it is a new version, and the file is added to RQ-2190 on his yes, the same way as a file Kim sends
  - read back: RQ-2190's Documents tab shows Kestrel's signed page once the file is added
proof: none
```

```example
id: legal-activity.take-channel-reply.x.kim-names-the-counterparty
rules: [legal-activity.take-channel-reply.r.a-reply-fills-in-what-was-missing]
case: empty-input
states: []
given:
  - RQ-2195 was raised from Kim's mail to legal's Outlook mailbox with no counterparty named and no file, and its request-created email asked for both
when: Kim replies to that email "It is Harbourline Logistics" with the Word file of their draft attached
then:
  - RQ-2195's counterparty name becomes Harbourline Logistics, and Kim gets one plain email asking about it; the draft is added as a document on her yes
  - read back: the reopened RQ-2195 shows Harbourline Logistics as its counterparty, and its Documents tab shows the draft once it is added
proof: none
```

```example
id: legal-activity.take-channel-reply.x.priya-answers-in-teams
rules: [legal-activity.take-channel-reply.r.a-teams-reply-is-marked-teams]
case: outside
states: []
given:
  - RQ-2302 came from Priya's post in Sales deals; Sam asked "Which entity signs?" as a reply to that post
when: Priya replies to the post "Acme Ltd", with Acme-signatory.docx attached
then:
  - RQ-2302's Activity shows "Acme Ltd" from Priya, marked as from Teams
  - Clavia replies to the post that it was sent to Sam, and asks Priya whether to add Acme-signatory.docx to the request's documents
  - read back: RQ-2302's documents do not list Acme-signatory.docx until Priya says yes
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-activity.take-channel-reply~legal-activity.l.request | legal-activity.l.request | keep | the new line points at the joined request; the request gains only a newer last activity time | legal-activity.take-channel-reply.r.the-askers-answer-comes-in | decided | see legal-activity.take-channel-reply.r.the-askers-answer-comes-in |
| legal-activity.take-channel-reply~legal-document.l.request | legal-document.l.request | keep | a file the requester says to add becomes a document, or the next version of one when the person who posted it says so, pointing at the joined request; a no to the version question makes it a document of its own, and a file not added stays on the line only; no other document is touched (dec.2026-11-21.clavia-asks-before-adding-a-thread-file, dec.2026-11-21.a-thread-file-not-added-stays-on-the-line) | legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request | decided | see legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request |

## 5. People part way through
None: a line moves nothing on the request but its last activity time.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-activity.take-channel-reply.k.same-time | same-time | legal-activity.take-channel-reply.r.a-line-comes-in-once |
| legal-activity.take-channel-reply.k.copy | copy | n/a: a line is never copied |
| legal-activity.take-channel-reply.k.outside | outside | legal-activity.take-channel-reply.r.the-askers-answer-comes-in |
| legal-activity.take-channel-reply.k.who-may | who-may | legal-activity.take-channel-reply.r.someone-else-is-always-added |
| legal-activity.take-channel-reply.k.server-check | server-check | n/a: started only by the channel connection; nobody calls it from a browser |
| legal-activity.take-channel-reply.k.time | time | n/a: the thread stays joined for as long as the request exists |
| legal-activity.take-channel-reply.k.empty-input | empty-input | legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line |
| legal-activity.take-channel-reply.k.deleted-link | deleted-link | legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing |
| legal-activity.take-channel-reply.k.read-cap | read-cap | n/a: it reads the one request whose thread map names this thread |
| legal-activity.take-channel-reply.k.outside-value | outside-value | n/a: the words and the file are the asker's own, read from the channel |
| legal-activity.take-channel-reply.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-activity.take-channel-reply.k.part-done | part-done | legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line |
| legal-activity.take-channel-reply.k.call-fails | call-fails | q.legal-request-channel-a-second-delivery |
| legal-activity.take-channel-reply.k.who-receives | who-receives | legal-activity.take-channel-reply.r.clavia-confirms-by-mail-that-it-was-passed-on |

## 7. Screen text that must match
None: the line shows on the request page's Activity tab like any reply line.

## 8. Open questions

```question
id: q.legal-request-channel-who-else-writes-in-the-thread
blocks: [legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it, legal-request.answer-update-ask.r.the-asker-and-the-deal-team-are-answered]
ask: A joined thread is in a channel, and other people write in it too. Whose lines come into the request?
options: [only the person who asked; everyone who writes in the thread, each named; the asker and anyone on the deal team]
recommended: only the person who asked
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: none of the three options as written, Nishtha Sharma on 2026-11-21 in her own words - pm:answers.md "show a pop up to add them to the deal team; if they are not added, their words do not count". Taken back by her on 2026-11-28 (q.legal-activity-channel-someone-else-replies-in-the-thread): everyone who writes is added, carried by dec.2026-11-28.someone-else-in-the-thread-is-always-added
```

```question
id: q.legal-request-channel-a-file-in-the-thread
blocks: [legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line, legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request]
ask: The asker posts a file in the joined thread, with or without words. What comes in, and what if the file cannot be fetched?
options: [the file comes in on the line; a file alone comes in as a line with no words; a file that cannot be fetched leaves the line with its words and a note that the file did not come | files never come in, only words | a file comes in as a new document on the request]
recommended: the file comes in on the line; a file alone comes in as a line with no words; a file that cannot be fetched leaves the line with its words and a note that the file did not come
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
seen: pm:request-2026-11-21-slack-form-and-updates.md "A file in a reply is added to the request."
answer: none of the three options as written, Nishtha Sharma on 2026-11-21 in her own words - pm:answers.md "Clavia replies to the requester: 'I see you have uploaded something, do you want me to add this in documents in the request'". Carried by dec.2026-11-21.clavia-asks-before-adding-a-thread-file. What happens when she says no, does not answer, or the file cannot come in is q.legal-request-channel-a-thread-file-not-added
```

```question
id: q.legal-request-channel-a-thread-whose-request-is-gone
blocks: [legal-activity.take-channel-reply.r.a-deleted-request-takes-nothing]
ask: The asker writes in a thread whose request was deleted. What happens?
options: [nothing is written, and Clavia replies once that the request is gone and they may ask again; nothing, with no reply; the line is read as a fresh ask]
recommended: nothing is written, and Clavia replies once that the request is gone and they may ask again
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the second option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "nothing, with no reply". Carried by dec.2026-11-21.a-gone-request-thread-gets-nothing
```

```question
id: q.legal-activity-channel-a-file-becomes-the-next-version
blocks: [legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version]
ask: Nishtha Sharma's request says a file in the asker's reply that is a new version of one of the request's documents is added as that document's next version. That is a judgement Clavia makes and nobody confirms - like the join of two asks, which Apoorva Ankit ruled must be undoable by the assignee or a Legal Admin. A wrong match puts somebody's file into the wrong document's history. Which holds?
options: [Clavia adds the file as the next version of the matching document, with nobody confirming (Nishtha Sharma's words of 2026-11-21) | the file is added as a new document, and legal makes it a version by hand | Clavia adds it as the next version, and the assignee or a Legal Admin can lift it out into a document of its own, as a wrong join can be]
recommended: Clavia adds the file as the next version of the matching document, with nobody confirming (Nishtha Sharma's words of 2026-11-21)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: none of the three options as written, Nishtha Sharma on 2026-11-21 in her own words - pm:answers.md "before storing, Clavia asks the person who posted the file in the thread whether this is a different version of the same document; only on their yes is it added as that document's next version". Carried by dec.2026-11-21.clavia-asks-before-filing-a-next-version
```

```question
id: q.legal-request-channel-who-sees-the-deal-team-pop-up
blocks: [legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up]
ask: You answered that when somebody else writes in a joined thread, a pop-up offers to add them to the deal team, and if they are not added their words do not count. A pop-up needs somebody in front of it. Only legal may change a deal team today (legal-activity.legal-intake-change-deal-team). Who is shown the pop-up, and does the line that set it off come into the request once they are added?
options: [legal, on the request page, as a note's tag of somebody off the deal team already asks legal to add them first; the line comes in once they are added | the person who asked, in Slack, who says whether to add the writer; the line comes in once they are added | the writer, in Slack, who asks to join; legal is then asked to add them, and only lines written after that count]
recommended: legal, on the request page, as a note's tag of somebody off the deal team already asks legal to add them first; the line comes in once they are added
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: none of the three options as written, Nishtha Sharma on 2026-11-21 in her own words - pm:answers.md "the pop-up is shown to the legal admin, the assignee and the deal team". There is no pop-up since 2026-11-28 (dec.2026-11-28.someone-else-in-the-thread-is-always-added)
```

```question
id: q.legal-request-channel-a-thread-file-not-added
blocks: [legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line]
ask: You answered that Clavia asks the requester whether to add a file from their reply to the request's documents, and asks whoever posted it whether it is a different version of the same document before storing it. What happens to the file when they say no to either, or do not answer, and when the file cannot be fetched or is not a Word file, which is all a request's documents can be today?
options: [the file stays on the reply line only, as a file sent on the requester view is kept; a no to the version question adds it as a document of its own; a file that cannot be fetched or is not Word leaves the line with its words and a note that the file did not come | the file is dropped and only the words come in, whatever the answer | nothing is kept until the person says yes, and a file with no answer after seven days is dropped]
recommended: the file stays on the reply line only, as a file sent on the requester view is kept; a no to the version question adds it as a document of its own; a file that cannot be fetched or is not Word leaves the line with its words and a note that the file did not come
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the file stays on the reply line only, as a file sent on the requester view is kept; a no to the version question adds it as a document of its own; a file that cannot be fetched or is not Word leaves the line with its words and a note that the file did not come". Carried by dec.2026-11-21.a-thread-file-not-added-stays-on-the-line
```

```question
id: q.legal-request-channel-a-file-from-somebody-else-in-the-thread
blocks: [legal-activity.take-channel-reply.r.a-file-from-somebody-else-is-asked-about]
ask: You answered that Clavia asks the requester whether to add an uploaded file to the request's documents, and asks the person who posted it whether it is a different version of the same document. Now a deal-team member's words count in the thread too, so somebody who is not the requester may post the file. Who is asked each question then?
options: [the person who posted it is asked both | the requester is asked whether to add it, and the person who posted it whether it is a new version | the requester is asked both]
recommended: the person who posted it is asked both
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "the person who posted it is asked both". Carried by dec.2026-11-21.whoever-posts-a-thread-file-is-asked-about-it
```

```question
id: q.legal-request-channel-where-the-deal-team-pop-up-shows
blocks: [legal-activity.take-channel-reply.r.where-the-pop-up-shows]
ask: You answered that the pop-up to add somebody who writes in a joined thread to the deal team is shown to the legal admin, the assignee and the deal team. Where does each of them see it, and does the line that set it off come into the request once the writer is added? Note that today only legal may change a deal team (legal-activity.legal-intake-change-deal-team), so letting a deal-team member add somebody from the pop-up is a permission change.
options: [on the request page in the app for the legal admin and the assignee, and in Slack for the deal-team members, who may then add the writer (a new permission); the line comes in once the writer is added | on the request page in the app for all of them, so only people who can open the request page see it; the line comes in once the writer is added | in Slack for all of them, in the thread, seen only by them; only lines written after the writer is added count]
recommended: on the request page in the app for the legal admin and the assignee, and in Slack for the deal-team members, who may then add the writer (a new permission); the line comes in once the writer is added
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: none of the three options as written, Nishtha Sharma on 2026-11-21 in her own words - pm:answers.md "the scope stays the same: only legal can change the deal team. Only the legal people on the deal team can update the deal team". There is no pop-up since 2026-11-28 (dec.2026-11-28.someone-else-in-the-thread-is-always-added)
```

```question
id: q.legal-request-channel-a-writers-line-once-they-are-added
blocks: [legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added]
ask: You answered that only legal, the legal admin, the assignee and the legal members of the deal team, may add somebody who writes in a joined thread to the deal team, from a pop-up on the request page. Their words do not count unless they are added. Once legal adds them, does the line that set the pop-up off come into the request?
options: [the line comes in once the writer is added | only lines written after the writer is added count; the first line stays out | the line comes in only if legal ticks it in on the pop-up when adding them]
recommended: the line comes in once the writer is added
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: overtaken, Nishtha Sharma on 2026-11-28 - pm:answers.md "the reply is added to the request as coming from them, and they get the note only they see": there is no pop-up, and every line a writer posts comes in when they post it. Carried by dec.2026-11-28.someone-else-in-the-thread-is-always-added
```

```question
id: q.legal-activity-mail-a-file-from-somebody-copied
blocks: [legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply]
ask: Somebody copied on a request's mail thread replies to everyone with a file. Their reply lands on the request's Activity under their own name (the 2026-11-24 request). Is their file added to the request too? They may be outside the company.
options: [yes: their file is added the same way as a file in the requester's own reply | no: their words land, and the file stays on their line only | only when they are inside the company]
recommended: yes: their file is added the same way as a file in the requester's own reply
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Aashima Chopra
status: answered
seen: chat 2026-11-24, Aashima Chopra "need to check this"
answer: the first option, the recommended one, Aashima Chopra on 2026-11-24 - pm:answers.md "Yes, the same as the requester's file": the file is asked about first and added the same way as the requester's. Carried by dec.2026-11-24.a-copied-persons-mail-file-is-asked-about-too
```

```question
id: q.legal-activity-mail-a-file-in-a-reply
blocks: [legal-activity.take-channel-reply.r.a-file-in-a-mail-reply]
ask: The 2026-11-24 request says a file in the requester's mail reply is added to the request, and that mail works the same way as Slack. In Slack, Clavia asks first whether to add the file and whether it is a new version (dec.2026-11-21.clavia-asks-before-adding-a-thread-file). Every email Clavia sends is made from a template, and none of the eight templates is for that ask. How is a file in a mail reply added?
options: [the same as Slack: the passed-on email also asks whether to add the file, and whether it is a new version, and the file is added on a yes | the same as Slack, in an email of its own from a ninth template | added at once as one of the request's documents, with no ask]
recommended: the same as Slack: the passed-on email also asks whether to add the file, and whether it is a new version, and the file is added on a yes
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Aashima Chopra
status: answered
answer: the second option, Aashima Chopra on 2026-11-24 - pm:answers.md "Ask first, like Slack": Clavia asks first, as in Slack, and since every email comes from a template, the ask is an email of its own from kind.intake-mail-template.file-ask. Carried by dec.2026-11-24.clavia-asks-before-adding-a-mail-file
```

```question
id: q.legal-activity-channel-someone-else-replies-in-the-thread
blocks: [legal-activity.take-channel-reply.r.someone-else-is-always-added]
ask: The Slack doc you named on 2026-11-28 adds a reply from somebody other than the requester to the request, and tells them, in a note only they see, "Thanks. I've added this to RQ-123 for legal. Priya is still the requester, so questions from legal go to them." On 2026-11-21 you ruled that their words count only once legal adds them to the deal team from a pop-up. Which holds?
options: [Always added, as the doc shows: the reply is added to the request as coming from them, and they get the note only they see | Offered to the deal team, as you ruled on 2026-11-21]
recommended: Always added, as the doc shows: the reply is added to the request as coming from them, and they get the note only they see
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-28 - pm:answers.md "the reply is added to the request as coming from them, and they get the note only they see". Carried by dec.2026-11-28.someone-else-in-the-thread-is-always-added
```

```question
id: q.legal-activity-teams-someone-else-replies
blocks: [legal-activity.take-channel-reply.r.someone-else-in-teams-is-added-too]
ask: Somebody other than the requester replies to a request's post in Teams. On 2026-11-25 your Teams words, "it goes to the request as coming from them", were not taken, because the Slack ruling of 2026-11-21 won. Now Slack adds them. Does Teams match?
options: [Teams matches Slack: the reply is added to the request as coming from them, and Clavia's note to them is a message only they can see | Teams keeps the deal-team pop-up]
recommended: Teams matches Slack: the reply is added to the request as coming from them, and Clavia's note to them is a message only they can see
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, Nishtha Sharma on 2026-11-28 - pm:answers.md "Teams matches Slack: the reply is added to the request as coming from them, and Clavia's note to them is a message only they can see". Carried by dec.2026-11-28.teams-adds-someone-else-as-slack-does
```

```question
id: q.legal-activity-teams-where-someone-elses-note-goes
blocks: [legal-activity.take-channel-reply.r.where-someone-elses-teams-note-goes]
ask: Somebody other than the requester replies to a request's post in a Teams channel. Clavia's note to them is to be a message only they can see, and a Teams channel cannot show a reply to one person only. Where does the note go?
options: [in the person's 1:1 chat with Clavia, naming the request | as a reply to the post that only they see, if Teams allows it, else in their 1:1 chat | as an ordinary reply to the post, seen by the channel]
recommended: in the person's 1:1 chat with Clavia, naming the request
default_if_no_answer: in the person's 1:1 chat with Clavia, naming the request
door: two-way
level: edge
who: engineering
status: open
answer: none
```
