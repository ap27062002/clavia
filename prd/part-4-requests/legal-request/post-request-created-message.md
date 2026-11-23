---
id: legal-request.post-request-created-message
kind: action
thing: legal-request
verb: domain
title: Post the one standard "request created" message, in the thread or in the form's direct message
feature: feat.intake-channels.scope.the-request-created-message
who_may: [actor.channel]
started_from: []
started_by: [legal-request.raise-from-channel, legal-request.submit-slack-form]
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
"request created" message: in the thread the ask came from, or, for the Slack form, in the person's
direct message with Clavia. It shows the request's number and key details and links to the
request's requester view. The thread stays joined to the request
(legal-request.save-channel-thread). It is the message legal-request.raise-from-channel.r.replies-with-the-number-and-a-link
names, given one standard shape by Nishtha Sharma's request of 2026-11-21, section 4.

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

#### legal-request.post-request-created-message.r.where-it-goes · In the thread the ask came from, or in the direct message for the form
**When** the request-created message is posted, **the system shall** post it in the same thread the ask came from, or, for a request raised from the Slack form, in the person's direct message with Clavia.

```rule
id: legal-request.post-request-created-message.r.where-it-goes
ears: event
uses: [legal-request.f.thread, legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.post-request-created-message.x.rq-2140-in-the-thread, legal-request.post-request-created-message.x.rq-2160-in-the-dm]
proofs: []
sources:
  - pm:request-2026-11-21-slack-form-and-updates.md "in the same thread;"
  - pm:request-2026-11-21-slack-form-and-updates.md "or, for the form, in the person's direct message with Clavia."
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
  - proto:slack-v2/slack.html "Updates will follow in this thread. Reply here to add anything."
```

How it looks: a bold title line, the number and the word created (RQ-2140 created); the key details
as labelled fields in two columns; one button, View in Clavia, that opens the requester view; and a
small line at the foot, Updates will follow in this thread. Reply here to add anything.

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
**When** the request-created message is posted, **the system shall** put the one action of the thread on it, the link to the requester view, and **shall** put no action on any message Clavia posts in that thread after it; the two options and the confirm before it keep their own buttons.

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

The thread staying joined is legal-request.save-channel-thread.r.a-form-request-is-joined-to-the-dm for the form, and the thread map for every other doorway.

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

## 3. Examples

```example
id: legal-request.post-request-created-message.x.rq-2140-in-the-thread
rules: [legal-request.post-request-created-message.r.one-standard-message, legal-request.post-request-created-message.r.where-it-goes, legal-request.post-request-created-message.r.number-key-details-and-a-link, legal-request.post-request-created-message.r.which-key-details, legal-request.post-request-created-message.r.the-only-message-with-an-action]
case: outside
states: []
given:
  - Priya let the reading "an NDA with Acme" stand in #deal-acme, and RQ-2140 was made, routed to Sam, due 28 November
when: the request-created message is posted
then:
  - Priya's thread shows "RQ-2140 created", with Request NDA with Acme, Type NDA, Status New, Assigned to Sam and Due date 28 November, and one View in Clavia button to RQ-2140's requester view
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

## 7. Screen text that must match
None: the message is drawn in Slack. The link opens screen.requester-portal, whose words are on feat.intake-requester-view.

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
