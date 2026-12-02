---
id: legal-request.answer-an-edited-post
kind: action
thing: legal-request
verb: domain
title: Answer an edit of the Teams post or Slack message that raised a request with a private note, and change nothing
feature: feat.intake-channels.scope.teams-no-editing-after-submission
who_may: [actor.channel]
started_from: [actor.channel]
started_by: [legal-request.listen-to-teams, legal-request.listen-to-slack]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Answer an edit of the Teams post or Slack message that raised a request with a private note, and change nothing

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-answer-an-edited-post.md](../../answers/legal-request-answer-an-edited-post.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A request cannot be edited from Teams once it is submitted.
When the person edits the original post or message a request was raised from, in a channel or in
their 1:1 chat with Clavia, the request does not change. Clavia sends them a private note, seen only
by them, saying the request is already with legal and to reply with anything new. Nothing is
written on the request.

Since 2026-11-27 Slack does the same (pm:request-2026-11-27-slack-edited-message.md "Same as Teams (Recommended)").
Slack's listener hands it the edit (legal-request.listen-to-slack.r.hands-on-an-edit). Where the note
goes in Slack is legal-request.answer-an-edited-post.r.where-the-slack-note-goes. Mail is not covered:
a sent mail cannot be edited, and a corrected mail in the thread is a reply (pm:request-2026-11-27-slack-edited-message.md "a sent mail cannot be edited").

The Slack doc named on 2026-11-28 (prototype/slack-v3) answers an edit with "Updated RQ-123 with your
edit. Grace can see it."; that line is not taken. Asked on a card that day, Nishtha Sharma kept her
choice of 2026-11-27 (pm:request-2026-11-28-slack-message-formats.md "Edit changes nothing (keep mine)").
The doc's "Updated RQ-123: needed by." for a change made to the request itself is not taken either:
the book has no action that posts a line for a change the requester makes to their own request.

## 2. Rules

#### legal-request.answer-an-edited-post.r.an-edit-changes-nothing · Editing the original post changes nothing on the request
**When** the person edits the post or message their request was raised from, **the system shall** leave the request as it is: its title, its details, its documents and its Activity.

```rule
id: legal-request.answer-an-edited-post.r.an-edit-changes-nothing
ears: event
uses: [legal-request.f.title, legal-request.f.detail, legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.answer-an-edited-post.x.priya-edits-her-post, legal-request.answer-an-edited-post.x.dev-edits-his-slack-message]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "A request can't be edited from Teams once it's submitted."
  - pm:request-2026-11-25-teams-intake.md "If the person edits their original post, the request doesn't change."
  - proto:teams-v1/teams.html "once submitted, a request can't be edited from Teams: the post changes, the request doesn't"
  - pm:request-2026-11-27-slack-edited-message.md "Same as Teams (Recommended)"
  - pm:request-2026-11-27-slack-edited-message.md "The request doesn't change"
```

#### legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal · Clavia sends the person a private note that the request is already with legal
**When** the person edits the post or message their request was raised from, **the system shall** send them a note only they can see, saying the request is already with legal and to reply with anything new.

```rule
id: legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-28.plain-chat-messages-read-like-a-person
questions: []
examples: [legal-request.answer-an-edited-post.x.priya-edits-her-post, legal-request.answer-an-edited-post.x.dev-edits-his-slack-message]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Clavia sends them a private note saying the request is already with legal, and to reply with anything new."
  - proto:teams-v1/teams.html "is already with legal, so editing this message doesn’t change it. If something has changed, reply here and I’ll add it."
  - pm:request-2026-11-27-slack-edited-message.md "Clavia sends them a private note"
  - pm:request-2026-11-27-slack-edited-message.md "RQ-n is already with legal, so editing this message doesn't change it. If something has changed, reply here and I'll add it."
  - pm:request-2026-11-28-slack-message-formats.md "Just so you know, editing this won't change the request, as it's already with legal. If anything's changed, reply here and I'll pass it on."
  - pm:answers.md "Teams too, not email"
```

How it looks, since 2026-11-28, in Slack and Teams: one short plain message from Clavia, marked as
only for them (proto:teams-v1/teams.html "Only you can see this message"; proto:slack-v2/slack.html "Only visible to you"),
reading "Just so you know, editing this won't change the request, as it's already with legal. If anything's changed, reply here and I'll pass it on."
(dec.2026-11-28.plain-chat-messages-read-like-a-person). In the thread of the edited message it
names no request number; where Teams sends it to the 1:1 chat it starts with the request's number.
Until then it read "RQ-2301 is already with legal, so editing this message doesn't change it. If
something has changed, reply here and I'll add it.", her words of 2026-11-27
(pm:request-2026-11-27-slack-edited-message.md "reply here and I'll add it").

#### legal-request.answer-an-edited-post.r.where-the-note-goes · Where the private note is sent in Teams
**When** the edit is of a Teams post in a channel, **the system shall** send the private note where the open question decides; in a 1:1 chat, it is sent in that chat.

```rule
id: legal-request.answer-an-edited-post.r.where-the-note-goes
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.legal-request-teams-where-the-edit-note-goes]
level: edge
examples: [legal-request.answer-an-edited-post.x.priya-edits-her-post]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "Clavia sends them a private note saying the request is already with legal, and to reply with anything new."
  - pm:request-2026-11-25-teams-intake.md "in a 1:1 chat, in the chat itself;"
```

#### legal-request.answer-an-edited-post.r.where-the-slack-note-goes · Where the private note is sent in Slack
**When** the edited Slack message is in a channel or a thread, **the system shall** send the private note in the thread of the edited message, as a message only the person sees; when it is in the person's direct message with Clavia, it is sent in that direct message.

```rule
id: legal-request.answer-an-edited-post.r.where-the-slack-note-goes
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-slack-where-the-edit-note-goes]
level: edge
feature: feat.intake-channels.scope.slack-no-editing-after-submission
examples: [legal-request.answer-an-edited-post.x.dev-edits-his-slack-message]
proofs: []
sources:
  - pm:request-2026-11-27-slack-edited-message.md "Clavia sends them a private note"
  - pm:request-2026-11-27-slack-edited-message.md "reply here and I'll add it"
  - pm:answers.md "in the thread of the edited message, as a message only they see"
```

#### legal-request.answer-an-edited-post.r.an-edit-before-it-is-raised · An edit of a message still waiting on the confirm
**When** the person edits a message whose confirm has not been answered yet, **the system shall** leave the confirm as Clavia read the first words, and the person may reply no and ask again; nothing is raised until they reply yes.

```rule
id: legal-request.answer-an-edited-post.r.an-edit-before-it-is-raised
ears: event
uses: [legal-request.f.detail]
cases: [changed-while-open]
states: []
status: decided
decision: dec.2026-11-30.teams-boxes-only-what-slack-boxes
questions: [q.legal-request-teams-an-edit-before-the-request-is-raised]
level: edge
examples: [legal-request.answer-an-edited-post.x.omar-edits-before-he-confirms]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "only when the person gives the details in a message, in a channel or a chat."
  - pm:answers.md "the card stays as Clavia read the first words, and the person can press Not now and ask again"
  - pm:request-2026-11-27-slack-edited-message.md "Same as Teams (Recommended)"
  - pm:request-2026-11-30-teams-message-boxes.md "apply that box thing to teams too. We only want to the box for the messages like be defined in slack"
```

The confirm is a plain message answered by a typed yes or no, in Slack since 2026-11-28
(dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no) and in Teams since 2026-11-30
(dec.2026-11-30.the-teams-confirm-is-a-typed-yes-or-no). Her answer of 2026-11-25 spoke of a card and
Not now; its meaning, that the first reading stands and the person may say no, holds.

#### legal-request.answer-an-edited-post.r.a-gone-request-gets-no-note · An edit of a post whose request is gone gets nothing
**If** the request the post raised has been deleted, **then the system shall** send no note and do nothing.

```rule
id: legal-request.answer-an-edited-post.r.a-gone-request-gets-no-note
ears: unwanted
uses: [legal-request.f.thread]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-21.a-gone-request-thread-gets-nothing
questions: []
examples: [legal-request.answer-an-edited-post.x.the-request-was-deleted, legal-request.answer-an-edited-post.x.priya-edits-her-post]
proofs: []
sources:
  - pm:answers.md "nothing, with no reply"
  - pm:request-2026-11-27-slack-edited-message.md "Same as Teams (Recommended)"
```

#### legal-request.answer-an-edited-post.r.a-second-edit · A second edit of the same post
**When** the person edits the same post again, **the system shall** send the note again.

```rule
id: legal-request.answer-an-edited-post.r.a-second-edit
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-teams-an-edit-before-the-request-is-raised]
level: edge
examples: [legal-request.answer-an-edited-post.x.priya-edits-her-post, legal-request.answer-an-edited-post.x.dev-edits-his-slack-message]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "If the person edits their original post, the request doesn't change."
  - pm:answers.md "a second edit gets the note again"
  - pm:request-2026-11-27-slack-edited-message.md "Same as Teams (Recommended)"
```

## 3. Examples

```example
id: legal-request.answer-an-edited-post.x.priya-edits-her-post
rules: [legal-request.answer-an-edited-post.r.an-edit-changes-nothing, legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal, legal-request.answer-an-edited-post.r.where-the-note-goes, legal-request.answer-an-edited-post.r.a-second-edit, legal-request.answer-an-edited-post.r.a-gone-request-gets-no-note]
case: outside
states: []
given:
  - RQ-2301 was raised from Priya's post in the Teams channel Sales deals, "Review the Northwind order form, due Friday"
when: Priya edits the post to say "due Thursday"
then:
  - RQ-2301 still says due Friday, and its details are the words she first wrote
  - Priya, and nobody else, gets Clavia's note that RQ-2301 is already with legal and to reply with anything new (where: q.legal-request-teams-where-the-edit-note-goes, recommended - her 1:1 chat with Clavia, naming RQ-2301)
  - read back: RQ-2301's Activity holds no new line, and the post's other readers see no note
proof: none
```

```example
id: legal-request.answer-an-edited-post.x.dev-edits-his-slack-message
rules: [legal-request.answer-an-edited-post.r.an-edit-changes-nothing, legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal, legal-request.answer-an-edited-post.r.where-the-slack-note-goes, legal-request.answer-an-edited-post.r.a-second-edit]
case: outside
states: []
given:
  - RQ-2310 was raised in Slack from Dev's message in #sales-deals, "@Clavia review the Brightline order form, due Friday"
when: Dev edits the message to say "due Thursday", then edits it again to add "and the DPA"
then:
  - RQ-2310 still says due Friday, and its details are the words he first wrote
  - after each edit, Dev, and nobody else, gets Clavia's note "Just so you know, editing this won't change the request, as it's already with legal. If anything's changed, reply here and I'll pass it on.", marked Only visible to you (in the thread of his message)
  - read back: RQ-2310's Activity holds no new line, and the channel's other members see no note
proof: none
```

```example
id: legal-request.answer-an-edited-post.x.omar-edits-before-he-confirms
rules: [legal-request.answer-an-edited-post.r.an-edit-before-it-is-raised]
case: changed-while-open
states: []
given:
  - Omar tagged Clavia in Partnerships with "Review the Halcyon NDA"; Clavia's plain confirm names that title, and nobody has answered it
when: Omar edits his message to "Review the Halcyon MSA"
then:
  - nothing is raised by the edit
  - the confirm stays as Clavia read the first words, Review the Halcyon NDA, and Omar can reply no and ask again
  - read back: the Intake list shows no new request until Omar replies yes
proof: none
```

```example
id: legal-request.answer-an-edited-post.x.the-request-was-deleted
rules: [legal-request.answer-an-edited-post.r.a-gone-request-gets-no-note]
case: deleted-link
states: []
given:
  - RQ-2305 was raised from Priya's post, and a legal admin has since deleted it
when: Priya edits that post
then:
  - Clavia sends no note and nothing is written
  - read back: the Intake list still has no RQ-2305
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: the request is already raised; nobody is part way through anything this changes.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.answer-an-edited-post.k.same-time | same-time | legal-request.answer-an-edited-post.r.a-second-edit |
| legal-request.answer-an-edited-post.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.answer-an-edited-post.k.outside | outside | legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal |
| legal-request.answer-an-edited-post.k.who-may | who-may | n/a: Teams and Slack let only the author of a post or message edit it, and the note goes only to that person |
| legal-request.answer-an-edited-post.k.time | time | n/a: an edit at any time after the request is raised gets the same note; nothing waits |
| legal-request.answer-an-edited-post.k.empty-input | empty-input | legal-request.answer-an-edited-post.r.an-edit-changes-nothing |
| legal-request.answer-an-edited-post.k.deleted-link | deleted-link | legal-request.answer-an-edited-post.r.a-gone-request-gets-no-note |
| legal-request.answer-an-edited-post.k.changed-while-open | changed-while-open | legal-request.answer-an-edited-post.r.an-edit-before-it-is-raised |
| legal-request.answer-an-edited-post.k.read-cap | read-cap | n/a: it reads the one request the post's thread is joined to |
| legal-request.answer-an-edited-post.k.outside-value | outside-value | legal-request.answer-an-edited-post.r.a-private-note-says-it-is-with-legal |
| legal-request.answer-an-edited-post.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.answer-an-edited-post.k.part-done | part-done | n/a: it writes nothing; it sends one note |
| legal-request.answer-an-edited-post.k.call-fails | call-fails | n/a: it writes nothing; a note Teams or Slack refuses is not sent, and the request is unchanged either way |

## 7. Screen text that must match
None: the note is drawn by Teams or Slack, not by the app. Its words are in the rules above.

## 8. Open questions

```question
id: q.legal-request-teams-where-the-edit-note-goes
blocks: [legal-request.answer-an-edited-post.r.where-the-note-goes]
ask: Teams does not let an app post a message in a channel that only one person sees. When the person edits a channel post that raised a request, where does the private note go?
options: [in the person's 1:1 chat with Clavia, naming the request; as a reply to the post that only they see, if Teams allows it, else in their 1:1 chat; as an ordinary reply to the post, seen by the channel]
recommended: in the person's 1:1 chat with Clavia, naming the request
default_if_no_answer: in the person's 1:1 chat with Clavia, naming the request
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-teams-an-edit-before-the-request-is-raised
blocks: [legal-request.answer-an-edited-post.r.an-edit-before-it-is-raised, legal-request.answer-an-edited-post.r.a-second-edit]
ask: Her words cover an edit after the request is submitted. What happens to an edit made while the confirm card still waits, and does a second edit of a raised post get the note again?
options: [the card stays as Clavia read the first words, and the person can press Not now and ask again; a second edit gets the note again | Clavia reads the edited words and posts a new confirm card in place of the first; a second edit gets the note again | the card stays as read; the note is sent only for the first edit of a post]
recommended: the card stays as Clavia read the first words, and the person can press Not now and ask again; a second edit gets the note again
default_if_no_answer: the card stays as Clavia read the first words, and the person can press Not now and ask again; a second edit gets the note again
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-25 - pm:answers.md "the card stays as Clavia read the first words, and the person can press Not now and ask again; a second edit gets the note again"
```

```question
id: q.legal-request-slack-where-the-edit-note-goes
blocks: [legal-request.answer-an-edited-post.r.where-the-slack-note-goes]
ask: In Slack, when the person edits a message in a channel or a thread that raised a request, where does the private note go? Slack can show a message to one person only inside a conversation (Only visible to you), and such a message is not kept: it is gone after a reload or on another device.
options: [in the thread of the edited message, as a message only they see (the Slack prototype's way); in their direct message with Clavia, naming the request; in the thread as a message only they see, and in their direct message with Clavia when Slack refuses that]
recommended: in the thread of the edited message, as a message only they see (the Slack prototype's way)
default_if_no_answer: in the thread of the edited message, as a message only they see (the Slack prototype's way)
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-27 - pm:answers.md "in the thread of the edited message, as a message only they see"
```
