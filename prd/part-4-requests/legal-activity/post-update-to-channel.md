---
id: legal-activity.post-update-to-channel
kind: action
thing: legal-activity
verb: domain
title: Post each update the requester view shows into the request's joined Slack thread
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

# Post each update the requester view shows into the request's joined Slack thread

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-activity-post-update-to-channel.md](../../answers/legal-activity-post-update-to-channel.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). As section 5 of the 2026-11-21 request puts it, every update
that appears on a request's requester view is posted in the request's joined Slack thread, and
nothing else is. Each update is one line saying what happened, plus at most one plain sentence. A
document or a new version legal shares goes with its file in a direct message, and as a link in a
channel.

Nishtha Sharma settled it on 2026-11-21 (dec.2026-11-21.every-requester-view-update-goes-to-the-thread):
every update the requester view shows is posted, one line and at most one sentence, with no
confirm. That changes Apoorva Ankit's ruling that only a reply addressed to the asker travels out
(feat.intake-channels.scope.which-replies-go-out) for the updates the system posts. A message from
legal still goes out through legal-activity.send-reply-to-channel after the room is shown, and is
not posted again here. A shared document's file is attached only when the thread is the asker's
direct message with Clavia; in a channel the update is a line and a link
(dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message), so nobody in a deal channel
opens the file from Slack.

## 2. Rules

#### legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted · Every update the requester view shows is posted in the joined thread
**When** a line is written on a request joined to a Slack thread, and the requester view shows that line to the person who asked, **the system shall** post it in that thread, with no confirm: the request being picked up, moving forward, a message or question from legal, a document or version legal shares, the request being completed or cancelled, and anything else the requester view shows now or later.

```rule
id: legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted
ears: event
uses: [legal-activity.f.ev, legal-activity.f.internal, legal-activity.c.requester-may-see, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.every-requester-view-update-goes-to-the-thread
questions: [q.legal-activity-channel-every-requester-view-update-goes-out]
examples: [legal-activity.post-update-to-channel.x.sam-picks-up-rq-2140]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Every update that appears on the request's requester view in Intake is posted in the thread."
  - pm:request-2026-11-21-slack-form-and-updates.md "Examples of updates. This list isn't complete: anything else that appears on the requester view, now or later, is posted here as well."
  - pm:answers.md "every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm"
```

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

#### legal-activity.post-update-to-channel.r.one-line-and-one-sentence · Each update is one line, plus at most one plain sentence
**When** an update is posted in the thread, **the system shall** write it as one line saying what happened, plus at most one plain sentence.

```rule
id: legal-activity.post-update-to-channel.r.one-line-and-one-sentence
ears: event
uses: [legal-activity.f.what]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-11-21.every-requester-view-update-goes-to-the-thread
questions: [q.legal-activity-channel-every-requester-view-update-goes-out]
examples: [legal-activity.post-update-to-channel.x.sam-picks-up-rq-2140]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "Each update is one line saying what happened, plus at most one plain sentence."
  - pm:answers.md "every update the requester view shows is posted in the thread, as one line and at most one sentence, with no confirm"
  - proto:slack-v2/slack.html "has picked this up*"
  - proto:slack-v2/slack.html "*In progress*"
  - proto:slack-v2/slack.html "is working on it."
  - proto:slack-v2/slack.html "*Completed*"
  - proto:slack-v2/slack.html "has closed this in Clavia."
  - proto:slack-v2/slack.html "*Cancelled*"
  - proto:slack-v2/slack.html "This request was cancelled in Clavia."
```

How it looks: the line is bold and says what happened, and the sentence under it is plain, with no
button: Sam has picked this up; In progress, then Sam is working on it.; Completed, then Sam has
closed this in Clavia.; Cancelled, then This request was cancelled in Clavia. Any other step the
requester view shows takes the same shape.

#### legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file · A document or version legal shares is posted with its file in a direct message, and as a line and a link in a channel
**When** legal shares a document or a new version on a request joined to a Slack thread, **the system shall** post the update with the file attached only when the thread is the asker's direct message with Clavia, and **shall** post a line and a link to the requester view, with no file, when the thread is in a channel.

```rule
id: legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file
ears: event
uses: [legal-activity.f.ref, legal-activity.f.attachments]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message
questions: [q.legal-activity-channel-every-requester-view-update-goes-out, q.legal-activity-channel-a-shared-file-posted-into-a-channel]
examples: [legal-activity.post-update-to-channel.x.sam-shares-version-2, legal-activity.post-update-to-channel.x.sam-shares-version-2-in-a-dm]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "documents and new versions legal shares, with the file attached;"
  - pm:answers.md "the file is attached only when the thread is the asker's direct message with Clavia; in a channel, a line and a link"
  - proto:slack-v2/slack.html "shared version"
```

How it looks: the line reads Sam shared version 2 of Acme NDA for a new version, or Sam shared and
the file's name for a first one. In a channel it carries the link and no file, by her answer, where
the prototype attaches the file in every thread.

Whether the link in a channel is a plain link, so the request-created message stays the only message with an action (legal-request.post-request-created-message.r.the-only-message-with-an-action), is q.legal-activity-channel-is-the-update-link-an-action.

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

## 3. Examples

```example
id: legal-activity.post-update-to-channel.x.sam-picks-up-rq-2140
rules: [legal-activity.post-update-to-channel.r.every-requester-view-update-is-posted, legal-activity.post-update-to-channel.r.one-line-and-one-sentence]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme
when: Sam assigns RQ-2140 to himself and moves it to Drafting
then:
  - Priya's thread shows "Sam has picked this up" and then "Drafting", with one plain sentence under it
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
rules: [legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file]
case: outside
states: []
given:
  - RQ-2140 came from Priya's thread in #deal-acme, where Ken, a consultant, also sits
when: Sam adds version 2 of the Acme NDA, which Priya's requester view shows
then:
  - Priya's thread shows "Sam shared version 2 of the Acme NDA." with a link to RQ-2140's requester view, and no file
  - read back: Ken, in #deal-acme, finds no Word file in the thread to open
proof: none
```

```example
id: legal-activity.post-update-to-channel.x.sam-shares-version-2-in-a-dm
rules: [legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file]
case: outside
states: []
given:
  - RQ-2160 came from Priya's Slack form, so its thread is her direct message with Clavia
when: Sam adds version 2 of the auditor NDA, which Priya's requester view shows
then:
  - Priya's direct message shows "Sam shared version 2 of the auditor NDA." with the Word file of version 2 attached
  - read back: Priya opens the version 2 Word file from her direct message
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
  - read back: Priya's thread shows "RQ-2140 is completed." once
proof: none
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

## 7. Screen text that must match
None: the updates are drawn in Slack. What the requester view shows is on feat.intake-requester-view.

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
answer: the third option, not the recommendation, Nishtha Sharma on 2026-11-21 - pm:answers.md "the file is attached only when the thread is the asker's direct message with Clavia; in a channel, a line and a link". Carried by dec.2026-11-21.a-shared-file-is-attached-only-in-a-direct-message
```

```question
id: q.legal-activity-channel-an-update-posted-once
blocks: [legal-activity.post-update-to-channel.r.legals-own-message-goes-once, legal-activity.post-update-to-channel.r.an-update-that-cannot-be-posted]
ask: An update must reach the thread once - not twice for a message legal-activity.send-reply-to-channel already sent, and not lost when Slack is down. How?
options: [a sent mark on the line, set by whichever run posts it first, and a retry until the post lands; no mark, and a lost post is lost; a queue of its own per request]
recommended: a sent mark on the line, set by whichever run posts it first, and a retry until the post lands
default_if_no_answer: a sent mark on the line, set by whichever run posts it first, and a retry until the post lands
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-activity-channel-is-the-update-link-an-action
blocks: [legal-activity.post-update-to-channel.r.a-shared-document-goes-with-its-file]
ask: In a channel, a document legal shares is posted as a line and a link (your answer of 2026-11-21). You also said that from the request-created message on, it is the only message in the thread with an action, its link to the requester view. Is the shared document's link a plain link in the words of the line, so the request-created message keeps the only button, or a button of its own?
options: [a plain link in the words of the line, and the request-created message keeps the only button; a button like the request-created message's, so the thread has more than one message with an action]
recommended: a plain link in the words of the line, and the request-created message keeps the only button
default_if_no_answer: a plain link in the words of the line, and the request-created message keeps the only button
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: open
answer: none
```
