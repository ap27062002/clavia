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
other line. Somebody else who writes in the thread is offered to the request's deal team, and their
words count only once they are on it (dec.2026-11-21.another-writer-is-offered-to-the-deal-team).
A file in the requester's reply is added to the request's documents only after Clavia asks them
(dec.2026-11-21.clavia-asks-before-adding-a-thread-file), and becomes the next version of a document
only after Clavia asks the person who posted it (dec.2026-11-21.clavia-asks-before-filing-a-next-version).
A file not added stays on the line only, and a no to the version question makes it a document of
its own (dec.2026-11-21.a-thread-file-not-added-stays-on-the-line). A deal-team member who posts a
file is asked both questions (dec.2026-11-21.whoever-posts-a-thread-file-is-asked-about-it). The
pop-up to add a writer to the deal team is shown only to legal, the legal admin, the assignee and the
legal members of the deal team, on the request page in the app; a deal-team member who is not legal
cannot add the writer, since only legal changes a deal team
(dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up, which narrows
dec.2026-11-21.the-deal-team-pop-up-goes-to-legal-and-the-deal-team).

Since 2026-11-24 the requester's reply in a request's mail thread comes in the same way, marked as
from Outlook or Gmail, and Clavia confirms by email that it was passed on
(pm:request-2026-11-24-intake-by-email.md, section 6). A reply-all from somebody copied lands under
their own name, with no deal-team pop-up
(legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name). A file in a mail
reply is asked about first, as in Slack, in an email of its own made from the file-ask template
(dec.2026-11-24.clavia-asks-before-adding-a-mail-file). A file from somebody copied is asked about the same way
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

#### legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it · Somebody off the deal team who writes in the thread is offered to it, and their words do not count unless they are added
**When** somebody other than the person who asked writes in a joined thread, **the system shall** bring their words into the request only when they are on the request's deal team, and **shall** show a pop-up to add them to the deal team when they are not; if they are not added, their words **shall** not count.

```rule
id: legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it
ears: event
uses: [legal-request.f.submitter]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-21.another-writer-is-offered-to-the-deal-team
questions: [q.legal-request-channel-who-else-writes-in-the-thread]
examples: [legal-activity.take-channel-reply.x.omar-writes-in-the-thread, legal-activity.take-channel-reply.x.priya-sends-their-draft]
proofs: []
sources:
  - pm:answers.md "what the asker says back comes into the request"
  - pm:answers.md "show a pop up to add them to the deal team; if they are not added, their words do not count"
```

#### legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up · The pop-up to add a writer to the deal team is shown only to legal: the legal admin, the assignee and the legal members of the deal team
**When** somebody off the deal team writes in a joined thread, **the system shall** show the pop-up offering to add them to the request's deal team only to legal, the legal admin, the assignee and the legal members of the deal team, and **shall not** show it to a deal-team member who is not legal.

```rule
id: legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up
ears: event
uses: [legal-request.f.deal-team]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up
questions: [q.legal-request-channel-who-sees-the-deal-team-pop-up, q.legal-request-channel-where-the-deal-team-pop-up-shows]
level: edge
examples: [legal-activity.take-channel-reply.x.omar-writes-in-the-thread]
proofs: []
sources:
  - pm:answers.md "show a pop up to add them to the deal team; if they are not added, their words do not count"
  - pm:answers.md "the pop-up is shown to the legal admin, the assignee and the deal team"
  - pm:answers.md "the scope stays the same: only legal can change the deal team. Only the legal people on the deal team can update the deal team"
```

#### legal-activity.take-channel-reply.r.where-the-pop-up-shows · The pop-up shows on the request page in the app, and only legal may add the writer from it
**When** somebody off the deal team writes in a joined thread, **the system shall** show the pop-up on the request page in the app, where legal changes a deal team, and **shall** let only legal, the legal admin, the assignee and the legal members of the deal team, add the writer from it; a deal-team member who is not legal **shall not** add them.

```rule
id: legal-activity.take-channel-reply.r.where-the-pop-up-shows
ears: event
uses: [legal-request.f.deal-team]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up
questions: [q.legal-request-channel-where-the-deal-team-pop-up-shows]
level: edge
examples: [legal-activity.take-channel-reply.x.omar-writes-in-the-thread]
proofs: []
sources:
  - pm:answers.md "the scope stays the same: only legal can change the deal team. Only the legal people on the deal team can update the deal team"
```

The pop-up adds no permission. legal-activity.legal-intake-change-deal-team stays as it is, and the
pop-up is one more way into it for the same legal people.

#### legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added · Whether the line that set the pop-up off comes into the request once the writer is added
**When** legal adds a writer to the deal team from the pop-up, **the system shall** bring the line that set the pop-up off into the request as a line from them.

```rule
id: legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added
ears: event
uses: [legal-request.f.deal-team]
cases: [who-may]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-writers-line-once-they-are-added]
level: edge
examples: [legal-activity.take-channel-reply.x.omar-writes-in-the-thread]
proofs: []
sources:
  - pm:answers.md "show a pop up to add them to the deal team; if they are not added, their words do not count"
```

Her answers say a writer's words do not count unless they are added, and that only legal adds them;
they do not say whether the line written before they were added comes in once they are.

#### legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line · A file not added stays on the line; a no to the version question makes it a document of its own; a file that cannot come in leaves a note
**When** a file on a line in a joined thread is not added to the request's documents, or cannot come in, **the system shall** keep the file on the reply line only, as a file sent on the requester view is kept, when the requester says no or does not answer; **shall** add it as a document of its own when the person who posted it says no to the version question; and **shall** leave the line with its words and a note that the file did not come when the file cannot be fetched or is not a Word file.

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
**When** the asker's line in a joined thread has been written on the request, **the system shall** reply in the thread that it was passed on to legal.

```rule
id: legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
feature: feat.intake-channels.scope.the-requester-answers-in-the-thread
examples: [legal-activity.take-channel-reply.x.priya-sends-their-draft]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "The reply lands on the request's Activity, marked as from Slack. Clavia confirms in the thread that it was passed on."
  - proto:slack-v2/slack.html "Sent your answer to"
  - proto:slack-v2/slack.html "Added this to"
```

How it looks: an answer to a question from legal gets Sent your answer to Sam on RQ-2140.; any other
line gets Added this to RQ-2140 for Sam. A file is not added at once as the prototype shows: Clavia
asks first (legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request).

The line is marked with the channel by legal-activity.take-channel-reply.r.the-askers-answer-comes-in. An ask for an update is not brought in at all: legal-request.answer-update-ask.r.adds-nothing.

#### legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request · A file in the requester's reply: Clavia asks whether to add it to the request's documents
**When** the requester's line in a joined thread holds a file, **the system shall** reply to the requester in the thread "I see you have uploaded something, do you want me to add this in documents in the request", and **shall** add the file to the request as one of its documents, through legal-document.add, on their yes.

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
examples: [legal-activity.take-channel-reply.x.priya-sends-their-draft]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "A file in a reply is added to the request."
  - pm:answers.md "Clavia replies to the requester: 'I see you have uploaded something, do you want me to add this in documents in the request'"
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

#### legal-activity.take-channel-reply.r.a-file-from-somebody-else-is-asked-about · A file from a deal-team member who is not the requester: whom Clavia asks
**When** somebody on the deal team who is not the person who asked posts a file in a joined thread, **the system shall** put both questions, whether to add it to the request's documents and whether it is a different version of the same document, to the person who posted it.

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
**When** the requester's mail reply has been written on the request, **the system shall** reply in the request's mail thread, to everyone on the mail, with one email made from the passed-on template (kind.intake-mail-template.passed-on), saying it was passed on to legal.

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

#### legal-activity.take-channel-reply.r.a-file-in-a-mail-reply · A file in the requester's mail reply: Clavia asks first, in an email from the file-ask template
**When** the requester's mail reply holds a file, **the system shall** send one email in the request's mail thread, made from the file-ask template (kind.intake-mail-template.file-ask), asking whether to add the file to the request's documents and whether it is a new version of one already there, and **shall** add it through legal-document.add only on a yes, and as that document's next version only on a yes to the second question.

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
line, as legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line says. The ask is an email,
and every email is made from a template, so it has its own: kind.intake-mail-template.file-ask.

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

The request decides this for a reply-all from somebody copied on a mail thread. Nishtha Sharma's
2026-11-21 ruling, that somebody else who writes is offered to the deal team in a pop-up and counts
only once added (dec.2026-11-21.another-writer-is-offered-to-the-deal-team), is not changed and
still holds in Slack and Teams
(legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it). A person copied
can be outside the company, a supplier or the other side's lawyer. Whether a file in their reply is
added is legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply.

#### legal-activity.take-channel-reply.r.a-file-in-a-copied-persons-reply · A file in a reply-all from somebody copied on the mail is asked about first, the same as the requester's file
**When** somebody copied on a request's mail thread, who is not the person who asked, replies to everyone with a file, **the system shall** ask the person who posted it, in an email from the file-ask template (kind.intake-mail-template.file-ask), whether to add the file and whether it is a new version, and **shall** add it only on a yes, the same way as a file in the requester's own mail reply (legal-activity.take-channel-reply.r.a-file-in-a-mail-reply).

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
**When** the requester answers about a request raised from Teams, by replying to the request's post in a channel or by Teams' Reply on one of Clavia's messages about it in a 1:1 chat (legal-request.route-teams-chat-reply), **the system shall** write the reply on the request's Activity marked as from Teams, and confirm in the conversation that it was passed on. A file in it is asked about first, as in Slack (legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request, legal-activity.take-channel-reply.r.a-matching-file-becomes-the-next-version), and somebody else who writes is offered to the deal team, as in Slack (legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it).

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

How it looks: Clavia's confirm is one line naming the request, such as "Sent your answer to Sam on
RQ-2302." when legal had asked, or "Added this to RQ-2302 for Sam." otherwise
(proto:teams-v1/teams.html "Sent your answer to"; proto:teams-v1/teams.html "Added this to"). Three
lines of her Teams request are not taken, as she ruled on 2026-11-25: a file in a reply added with no
ask, a new version added with no ask, and somebody other than the requester counted as coming from
them with a note only they see. The rules named above stand
(dec.2026-11-21.clavia-asks-before-adding-a-thread-file, dec.2026-11-21.clavia-asks-before-filing-a-next-version,
dec.2026-11-21.whoever-posts-a-thread-file-is-asked-about-it, dec.2026-11-21.another-writer-is-offered-to-the-deal-team).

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
rules: [legal-activity.take-channel-reply.r.the-askers-answer-comes-in, legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line, legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it, legal-activity.take-channel-reply.r.clavia-confirms-it-was-passed-on, legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request]
case: outside
states: []
given:
  - RQ-2140 was raised from Priya's thread in #deal-acme, and Sam asked her for Acme's draft
when: Priya posts in the thread "here it is" with acme-nda.docx
then:
  - RQ-2140's thread gets a reply line from Priya, via Slack, "here it is"
  - Clavia replies in Priya's thread "Sent your answer to Sam on RQ-2140.", and asks "I see you have uploaded something, do you want me to add this in documents in the request"
  - read back: Sam sees the line on RQ-2140's Activity tab, and acme-nda.docx is on its Documents tab once Priya says yes
proof: none
```

```example
id: legal-activity.take-channel-reply.x.omar-writes-in-the-thread
rules: [legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it, legal-activity.take-channel-reply.r.who-sees-the-deal-team-pop-up, legal-activity.take-channel-reply.r.where-the-pop-up-shows, legal-activity.take-channel-reply.r.a-writers-line-once-they-are-added]
case: who-may
states: []
given:
  - RQ-2140 is joined to Priya's thread in #deal-acme, and Omar is not on its deal team
when: Omar writes "I think they will push back" in the thread, and nobody adds him to the deal team
then:
  - a pop-up offering to add Omar to RQ-2140's deal team is shown on RQ-2140's request page in the app to the legal admin, RQ-2140's assignee and the legal members of its deal team, and not to its deal-team members who are not legal
  - nothing is written on RQ-2140
  - read back: RQ-2140's Activity tab holds no line from Omar
proof: none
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
rules: [legal-activity.take-channel-reply.r.a-file-comes-in-with-the-line]
case: empty-input
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Priya posts "old copy, for reference" with the 2019 Acme NDA as a Word file, and says no when Clavia asks whether to add it to the request's documents
then:
  - her line comes in with the file on it, and no document is made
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
  - her words come in as a line, with a note that the file did not come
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
  - one email made from the passed-on template goes reply-all to Kim and Joe in the thread, saying it was passed on to Sam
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
  - Kim gets one email made from the file-ask template, asking whether to add the file to the request's documents and whether it is a new version, and the file is added on her yes
  - read back: RQ-2190's Documents tab shows Kestrel's marked-up NDA once Kim says yes
proof: none
```

```example
id: legal-activity.take-channel-reply.x.joe-replies-all-on-kims-request
rules: [legal-activity.take-channel-reply.r.a-copied-persons-reply-lands-under-their-name]
case: who-may
states: []
given:
  - RQ-2190 was raised from Kim's mail with Joe on Cc; Joe is not on RQ-2190's deal team
when: Joe replies to everyone "the signing date moves to 3 March"
then:
  - RQ-2190's Activity gets a line from Joe, under his own name, marked as from Outlook, and no pop-up is shown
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
  - Joe gets one email made from the file-ask template, asking whether to add the file and whether it is a new version, and the file is added to RQ-2190 on his yes, the same way as a file Kim sends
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
  - RQ-2195's counterparty name becomes Harbourline Logistics, and Kim gets one email from the file-ask template; the draft is added as a document on her yes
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
| legal-activity.take-channel-reply.k.who-may | who-may | legal-activity.take-channel-reply.r.a-writer-off-the-deal-team-is-offered-to-it |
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
answer: none of the three options as written, Nishtha Sharma on 2026-11-21 in her own words - pm:answers.md "show a pop up to add them to the deal team; if they are not added, their words do not count". Carried by dec.2026-11-21.another-writer-is-offered-to-the-deal-team. Who is shown the pop-up is q.legal-request-channel-who-sees-the-deal-team-pop-up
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
answer: none of the three options as written, Nishtha Sharma on 2026-11-21 in her own words - pm:answers.md "the pop-up is shown to the legal admin, the assignee and the deal team". Carried by dec.2026-11-21.the-deal-team-pop-up-goes-to-legal-and-the-deal-team. Where it shows and whether the line counts once the writer is added is q.legal-request-channel-where-the-deal-team-pop-up-shows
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
answer: none of the three options as written, Nishtha Sharma on 2026-11-21 in her own words - pm:answers.md "the scope stays the same: only legal can change the deal team. Only the legal people on the deal team can update the deal team". Carried by dec.2026-11-21.only-legal-acts-on-the-deal-team-pop-up. Whether the line comes in once the writer is added is q.legal-request-channel-a-writers-line-once-they-are-added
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
status: open
answer: none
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
