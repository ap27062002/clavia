---
id: legal-request.read-channel-ask
kind: action
thing: legal-request
verb: domain
title: Read a channel ask, say what it is, and wait for the person to let it stand
feature: feat.intake-channels.scope.a-tag-is-read-before-anything-is-raised
who_may: [actor.channel]
started_from: []
started_by: [legal-request.notice-channel-ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Read a channel ask, say what it is, and wait for the person to let it stand

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-read-channel-ask.md](../../answers/legal-request-read-channel-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). The reading. legal-request.notice-channel-ask hands it a message
that came through a doorway. It has the sender matched to a user (legal-request.match-channel-sender), and in legal's own channel it first asks
whether the message was for legal. Then it reads which kind of ask it is: an agreement or a
negotiation, or a general ask. It says in the thread what it read, and waits. Nothing is raised here.

- An agreement or a negotiation that leaves out what a contract request needs is first asked for it
  in the thread (legal-request.ask-for-missing-details).
- An agreement or a negotiation that the person lets stand goes to legal-request.raise-from-channel.
- A general ask goes to legal-request.answer-channel-ask.
- A reading the words do not plainly pick asks the person which it is.

**What a reply may hold may narrow further.** Nishtha Sharma's 2026-11-23 request keeps out of Slack
anything about an intake request that its requester view does not show, with a message to view it in
Clavia instead (legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request).
legal-request.read-channel-ask.r.what-a-reply-must-not-hold stands beside it unchanged.

## 2. Rules

#### legal-request.read-channel-ask.r.legals-own-channel-asks-first · In legal's own channel, the first reply asks only whether the message was for legal
**When** a message arrives in a dedicated channel of a live Slack or Teams plugin, **the system shall** reply in a thread under it asking only whether the message was for legal, and **shall** read which kind of ask it is once somebody in that thread says yes.

```rule
id: legal-request.read-channel-ask.r.legals-own-channel-asks-first
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.settings-pending-answers
questions: []
examples: [legal-request.read-channel-ask.x.chatter-in-ask-legal, legal-request.read-channel-ask.x.yes-it-was-for-legal]
proofs: []
sources:
  - pm:answers.md "every message in legal's own channel starts a thread Clavia replies in, and the reply asks whether this was for legal"
  - pm:answers.md "every message there starts a reply from Clavia asking whether it was for legal, as in Slack's channel of legal's own"
  - pm:answers.md "one reply that asks only whether the message was for legal, and the reading she already ruled on takes it from there"
  - pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that"
  - pm:request-2026-12-02-settings-plugins.md "Clavia picks up every new message in the channels you choose"
  - pm:request-2026-12-02-settings-plugins.md "Yes, ask first (Recommended)"
```

Which channel is legal's own is set when Slack is connected: legal-intake-settings.connect-slack.
In Teams it is set the same way when Teams is connected
(legal-intake-settings.connect-teams.r.which-channel-is-legals-own, dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab).

#### legal-request.read-channel-ask.r.reads-which-kind-of-ask · The first step is to tell an agreement or a negotiation from a general ask
**When** an ask is read, **the system shall** decide first whether it is an agreement or a negotiation, or a general ask, and **shall** let that one reading decide what happens next.

```rule
id: legal-request.read-channel-ask.r.reads-which-kind-of-ask
ears: event
uses: [legal-request.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.read-channel-ask.x.an-nda-is-read-as-an-agreement, legal-request.read-channel-ask.x.a-question-is-read-as-general]
proofs: []
sources:
  - pm:answers.md "being tagged starts a reading and not a request: the first step is to tell an agreement negotiation from a general ask"
```

#### legal-request.read-channel-ask.r.an-unsure-reading-asks · When the words do not plainly pick one, Clavia asks which it is
**When** the words of an ask do not plainly pick an agreement or a general ask, **the system shall** ask the person which it is and do neither until they say, the same way a chat turn asks when a typed ask does not plainly pick a flow.

```rule
id: legal-request.read-channel-ask.r.an-unsure-reading-asks
ears: event
uses: [legal-request.f.type]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.read-channel-ask.x.legal-will-have-to-look]
proofs: []
sources:
  - pm:answers.md "Clavia asks which it is before doing either, the same way a chat turn already asks when a typed ask does not plainly pick a flow"
```

#### legal-request.read-channel-ask.r.says-what-it-read-and-waits · On every doorway, Clavia says what it read and waits
**When** Clavia has read an ask, on any doorway, **the system shall** say in the thread what it read and wait, and **shall** make no request until the person has seen the reading and let it stand, or changed it.

```rule
id: legal-request.read-channel-ask.r.says-what-it-read-and-waits
ears: event
uses: [legal-request.f.type]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.read-channel-ask.x.an-nda-is-read-as-an-agreement, legal-request.read-channel-ask.x.the-person-changes-the-reading]
proofs: []
sources:
  - pm:answers.md "Clavia says what it read and waits, everywhere, before anything is made"
  - pm:answers.md "the reading runs in a direct message too, but it says what it read and lets the person change it before anything is made"
  - pm:answers.md "a negotiation is still never answered first, but the request now waits on the person seeing the reading and letting it stand"
  - proto:slack-v2/slack.html "Here’s what I’ll raise with legal. Shall I send it?"
```

How it looks: for an agreement or a negotiation, the reading is the confirm, one message laid out as
legal-request.raise-from-channel.r.the-confirm-shows-title-type-and-details describes; when the ask
leaves out what a contract request needs, the reading is first Clavia's ask for it, whose lead line
names what it read (legal-request.ask-for-missing-details.r.asks-for-what-is-missing). For a tag
with no words the prototype has only a help line, which is not taken: her answer is the question
what the person needs.

The Slack form is not read here: its submit raises the request at once, with no reading shown
(dec.2026-11-21.the-slack-form-raises-at-once).

#### legal-request.read-channel-ask.r.where-the-waiting-is-remembered · What the reading is waiting on is read back from the thread itself
**While** a reading waits on the person, **the system shall** keep what it is waiting on as a record on the backend — the channel thread, Clavia's own last reply in it and that reply's time — and **shall not** show that record anywhere in the app.

```rule
id: legal-request.read-channel-ask.r.where-the-waiting-is-remembered
ears: state
uses: [legal-request.f.thread]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
remembers: Clavia's last reply in the channel thread and its time, until the channel deletes the thread
examples: [legal-request.read-channel-ask.x.the-person-answers-the-next-day]
proofs: []
sources:
  - pm:answers.md "an answered general ask is kept after all, as an intermediate record on the backend with no screen anywhere in the app"
```

#### legal-request.read-channel-ask.r.a-changed-reading-goes-on-as-the-new-kind · A reading the person changes goes on as the kind they named
**When** the person says in words that the reading is wrong and names the other kind, **the system shall** go on as that kind: answer it when they say it is a question, and ask "Raise it as a request?" when they say it is an agreement.

```rule
id: legal-request.read-channel-ask.r.a-changed-reading-goes-on-as-the-new-kind
ears: event
uses: [legal-request.f.type]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-how-a-reading-is-changed]
level: edge
examples: [legal-request.read-channel-ask.x.the-person-changes-the-reading]
proofs: []
sources:
  - pm:answers.md "lets the person change it before anything is made"
  - pm:answers.md "they say the other kind in words, and Clavia goes on as that kind"
```

#### legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs · A tag with no words, only a file or only the tag, is asked what the person needs
**When** a message tags Clavia with no words, with only a file or with nothing else at all, **the system shall** offer no options, ask what the person needs from legal, and **shall** read their next line as the ask.

```rule
id: legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs
ears: event
uses: [legal-request.f.detail]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-an-ask-with-no-words]
level: edge
examples: [legal-request.read-channel-ask.x.only-a-file]
proofs: []
sources:
  - pm:answers.md "it asks what the person needs from legal, and reads their next line"
  - pm:answers.md "a question asking what the person needs from legal, and Clavia reads their next line"
```

A tag with nothing else at all gets the same question, not the two options:
legal-request.offer-two-ways-to-ask.r.a-bare-tag (dec.2026-11-21.a-bare-tag-is-asked-what-it-needs).

#### legal-request.read-channel-ask.r.what-a-reply-must-not-hold · What a reply Clavia posts must never hold
**When** Clavia posts a reply into a channel thread or a mail, **the system shall** put in it no internal link other than the request's own link, no other request's number or words, and no note written inside legal, and **shall** give a reading as no more than the reading, in one short message.

```rule
id: legal-request.read-channel-ask.r.what-a-reply-must-not-hold
ears: event
uses: [legal-request.f.thread]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-11-21.what-a-channel-reply-must-not-hold
questions: [q.legal-request-channel-what-a-reply-must-not-hold]
level: edge
examples: [legal-request.read-channel-ask.x.a-reply-holds-only-the-reading]
proofs: []
sources:
  - pm:answers.md "no internal link other than the request's own link, no other request's number or words, no note written inside legal, and no more than the reading in one short message"
```

This is Clavia's own replies. A message legal writes to the person who asked, and an Activity
comment that @-mentions them, go out as legal-activity.send-reply-to-channel says.

### Added on 2026-11-28: which Slack replies go in a box

On 2026-11-28 Nishtha Sharma named a Slack doc, "Clavia in Slack: which replies go in a box"
(prototype/slack-v3), and said it is for format only, not for each message's words
(pm:request-2026-11-28-slack-message-formats.md "so the doc which I uploded was only for format."). Her
own list of the same day puts the format rules in her words (items 11 to 13). The rule below is that
format; every message keeps the words its own page gives.

#### legal-request.read-channel-ask.r.which-replies-go-in-a-box · In Slack and Teams, a reply goes in a box only when it has something to act on or scan
**When** Clavia posts a message in Slack or Teams, **the system shall** put it in a box, in Teams a card, only when it has buttons, fields listed one per line as Field: value, a table, a header or an input, and **shall** post every other message, sentences only, as a plain message with no box, even with a bold first line or a source line; and **shall** post as plain messages, with no box, title, fields or buttons, the ask for missing details and its follow-up, the confirm before raising, for a request and for a question it cannot answer, the reply offering the two ways to ask, and, in Slack only, the pinned Need legal? message, each with the request form, where it offers one, as a link in its sentence.

```rule
id: legal-request.read-channel-ask.r.which-replies-go-in-a-box
ears: event
uses: [legal-request.f.thread]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-11-28.four-slack-messages-are-plain
questions: []
feature: feat.intake-channels.scope.slack-message-formats
examples: [legal-request.read-channel-ask.x.a-box-and-a-plain-line, legal-request.read-channel-ask.x.the-confirm-is-a-plain-message]
proofs: [proof.slack-replies-go-in-a-box-only-with-something-to-act-on]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "11. A box only when the message has buttons, details, a table, a header or an input. Everything else is a plain message."
  - pm:request-2026-11-28-slack-message-formats.md "12. Every box has a short title of 2–4 words. The body doesn't repeat the title or open with a greeting, and details go one per line."
  - proto:slack-v3/message-formats.md "A Clavia reply goes in a box only when it has something to act on or scan."
  - proto:slack-v3/message-formats.md "A message with only sentences, even with a bold first line or a source line, stays plain."
  - proto:slack-v3/message-formats.md "Give every box a short title of 2–4 words."
  - pm:request-2026-11-28-slack-message-formats.md "I want to remove boxes for following messages,"
  - pm:request-2026-11-28-slack-message-formats.md "just keep in mind that this mind that form hyperlink thing is for the boxes lsited."
  - pm:request-2026-11-30-teams-message-boxes.md "apply that box thing to teams too. We only want to the box for the messages like be defined in slack"
  - pm:request-2026-12-01-plain-email-format.md "Reply where asked"
```

How it looks: the box is a light grey border with rounded corners and no colour bar. Its title is a
short bold line of 2 to 4 words that is never cut short with an ellipsis; the full message is the
body, which never repeats the title, starts with no greeting, and lists details one per line as
Field: value, never in two columns. Grey context lines sit at its foot. A plain message is sentences only, one idea per
message, short, in sentence case, with no emoji and no leading icon; it may bold a request number.
A status change is one plain line with no bold
(proto:slack-v3/message-formats.md "Status changes are one plain line, with no bold.").
It holds in Teams since 2026-11-30 (dec.2026-11-30.teams-boxes-only-what-slack-boxes): a Teams card only for the
messages Slack boxes, and every other Teams message plain; Teams has no pinned Need legal? message
(dec.2026-11-28.teams-keeps-no-pinned-need-legal). In a box today: request created, the assignment message, the daily digest and the status forms
below; each page's How it looks says which. Plain since 2026-11-28, though they ask something or
offer the form: the ask for missing details and its follow-up, the confirm before raising, the two
ways to ask, and the pinned Need legal? message (dec.2026-11-28.four-slack-messages-are-plain). They
read like a person replying, with the form as a link in the sentence and a typed yes or no for the
confirm (dec.2026-11-28.the-slack-confirm-is-a-typed-yes-or-no). The link in the sentence is only
for these five; every other message with a button keeps it and its box. In each of the five the
link sits on the word "form" alone, wherever Clavia's sentence uses it
(pm:request-2026-11-28-slack-message-formats.md "for link I want hyperlink on the text form").
A button that opens the request in Clavia is labelled View, never View in Clavia, in Slack and
Teams (pm:request-2026-11-28-slack-message-formats.md "change view in clavia button to just 'view'"), and since 2026-12-01 so is
the assignment message's Open in Clavia button (dec.2026-12-01.the-assignment-button-is-view).
Plain: everything else.
Where a request stands takes four forms (pm:request-2026-11-28-slack-message-formats.md "13. Four cases:"):
several requests in a box titled Your requests, one in a box titled Your request, the answer inside
the request's own thread as one plain line, and none as a plain message. Since 2026-12-01 a person who
asks for their requests gets them listed where they asked (legal-request.answer-update-ask.r.lists-a-persons-requests,
dec.2026-12-01.all-my-requests-is-listed-where-asked), so the Your requests and Your request boxes
now have behaviour behind them; the in-thread status stays the one plain line.

#### legal-request.read-channel-ask.r.plain-messages-read-like-a-person · Clavia's plain chat messages read like a person talking, with no request number inside the request's own thread
**When** Clavia posts a plain message in Slack or Teams, **the system shall** word it as a person talking would, short and natural, choosing the words itself to fit the situation and getting across what that message's rule says, with any link it must carry, the wordings in the book being examples only; **shall** leave the request number out of a message inside the request's own thread, and keep it in a direct message or chat that holds several requests; and **shall** leave email, and boxed cards, with their own wording.

```rule
id: legal-request.read-channel-ask.r.plain-messages-read-like-a-person
ears: event
uses: [legal-request.f.thread]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-11-28.plain-chat-messages-read-like-a-person
questions: [q.legal-request-channel-which-plain-messages-are-reworded, q.legal-request-channel-the-human-wording-in-teams-and-email]
feature: feat.intake-channels.scope.slack-message-formats
examples: [legal-request.read-channel-ask.x.a-box-and-a-plain-line]
proofs: [proof.slack-replies-go-in-a-box-only-with-something-to-act-on]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "any other message where you see that the response does not feel human like except for the cards which will have boxes let me know will change that behaviour too"
  - pm:answers.md "All 13, in a natural, human tone, and the request number is dropped inside the request's own thread"
  - pm:answers.md "Teams too, not email"
  - pm:request-2026-11-28-slack-message-formats.md "also the messages I am saying are just exmaples not to be taken ltierally."
```

The thirteen messages, with an example wording each, are on their own pages: the status in the thread
(legal-request.answer-update-ask.r.replies-with-who-has-it-and-its-status), the status updates
(legal-activity.post-update-to-channel.r.one-line-and-one-sentence), the confirmations, the file
question and its answers (legal-activity.take-channel-reply), the confidential ask
(legal-request.answer-update-ask.r.what-the-view-in-clavia-message-says), legal's message
(legal-activity.send-reply-to-channel.r.whose-name-it-goes-out-under), the note to somebody else
(legal-activity.take-channel-reply.r.someone-else-is-always-added), a failed raise, a decline
(legal-request.raise-from-channel) and the edit note (legal-request.answer-an-edited-post).

#### legal-request.read-channel-ask.r.legals-own-channel-has-a-pinned-need-legal · Each dedicated Slack channel has a pinned Need legal? message, plain, with the form as a link
**When** a dedicated channel of a live Slack plugin is in use, **the system shall** have one pinned message from Clavia in it that says how to reach legal (fill in the form, mention Clavia in any channel, or message it directly), in Clavia's own words, as a plain message with no box, no title and no button, with the request form as a link in its sentence.

```rule
id: legal-request.read-channel-ask.r.legals-own-channel-has-a-pinned-need-legal
ears: event
uses: [legal-request.f.where]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-11-28.a-pinned-need-legal-message-in-legals-own-channel
questions: []
feature: feat.intake-channels.scope.slack-message-formats
examples: [legal-request.read-channel-ask.x.the-pinned-need-legal]
proofs: [proof.legals-own-channel-has-a-plain-pinned-need-legal]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "Also add the pinned 'need legal' for that"
  - proto:slack-v3/message-formats.md "Pinned in #legal-requests"
  - pm:request-2026-12-02-settings-plugins.md "Yes, three switches (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "Every dedicated Slack channel (Recommended)"
```

How it looks, as an example only: Need legal? Fill in the form, mention @Clavia in any channel, or
message Clavia directly., with only the word "form" as the link
(proto:slack-v3/message-formats.md "Need legal? Fill in the form, mention @Clavia in any channel, or message Clavia directly.").
Since 2026-12-02 there may be any number of dedicated channels, or none, in place of one channel of
legal's own (dec.2026-12-02.three-ways-to-reach-clavia). She confirmed on 2026-12-02 that each dedicated Slack channel gets its own pin, once, and none when
there is no dedicated channel (dec.2026-12-02.settings-pending-answers).
The doc's Open the request form button is not taken. Who pins it and when, Teams, and an unpin, each settled on 2026-11-28, are
the three rules after this one.

#### legal-request.read-channel-ask.r.who-pins-need-legal-and-when · Who pins the Need legal? message, and when
**When** Clavia is added to a dedicated Slack channel, **the system shall** post the Need legal? message there and pin it, once in each such channel; connecting Slack asks Slack for the pin permission (legal-intake-settings.connect-slack).

```rule
id: legal-request.read-channel-ask.r.who-pins-need-legal-and-when
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.settings-pending-answers
questions: [q.legal-request-channel-who-pins-need-legal-and-when]
level: edge
feature: feat.intake-channels.scope.slack-message-formats
examples: [legal-request.read-channel-ask.x.the-pinned-need-legal]
proofs: [proof.legals-own-channel-has-a-plain-pinned-need-legal]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "Also add the pinned 'need legal' for that"
  - pm:answers.md "Clavia posts and pins it once, when it is added to legal's own channel, and Slack is asked for the pin permission"
  - pm:request-2026-12-02-settings-plugins.md "Turning on Dedicated channels reveals a channel picker under it:"
  - pm:request-2026-12-02-settings-plugins.md "pinned once in each dedicated Slack channel when the channel is added; with none, no pin; Teams still has none"
```

#### legal-request.read-channel-ask.r.need-legal-in-teams · Teams' legal channel has no pinned Need legal? message
**When** a dedicated Teams channel is in use, **the system shall** post and pin no Need legal? message there, as Teams keeps no pinned post.

```rule
id: legal-request.read-channel-ask.r.need-legal-in-teams
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-28.teams-keeps-no-pinned-need-legal
questions: [q.legal-request-channel-need-legal-in-teams]
level: edge
feature: feat.intake-channels.scope.slack-message-formats
examples: [legal-request.read-channel-ask.x.the-pinned-need-legal]
proofs: [proof.teams-legal-channel-has-no-pinned-need-legal]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "Also add the pinned 'need legal' for that"
  - pm:answers.md "no: Teams keeps no pinned post, as you ruled on 2026-11-25"
```

On 2026-11-25 she took the Teams pinned post out (feat.intake-channels.scope.teams-request-legal-tab),
and on 2026-11-28 she kept it out (dec.2026-11-28.teams-keeps-no-pinned-need-legal).

#### legal-request.read-channel-ask.r.need-legal-unpinned · What happens when somebody unpins the Need legal? message
**When** somebody unpins the Need legal? message, **the system shall** do nothing, and **shall not** pin it again.

```rule
id: legal-request.read-channel-ask.r.need-legal-unpinned
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-request-channel-need-legal-unpinned]
level: edge
feature: feat.intake-channels.scope.slack-message-formats
examples: [legal-request.read-channel-ask.x.the-pinned-need-legal]
proofs: [proof.legals-own-channel-has-a-plain-pinned-need-legal]
sources:
  - pm:request-2026-11-28-slack-message-formats.md "Also add the pinned 'need legal' for that"
  - pm:answers.md "nothing: it is not pinned again"
```

## 3. Examples

```example
id: legal-request.read-channel-ask.x.the-confirm-is-a-plain-message
rules: [legal-request.read-channel-ask.r.which-replies-go-in-a-box]
case: outside-value
states: []
given:
  - Priya tagged Clavia in #deal-acme with "we need a mutual NDA with Acme before Friday's call, on their paper"
when: Clavia asks her to confirm
then:
  - the thread gets one plain message with no box, no title, no fields and no button, saying in words what Clavia will raise and asking her to reply yes or no
  - read back: the thread holds no Raise request or Not now button
proof: proof.the-slack-confirm-is-a-plain-typed-yes-or-no
```

```example
id: legal-request.read-channel-ask.x.the-pinned-need-legal
rules: [legal-request.read-channel-ask.r.legals-own-channel-has-a-pinned-need-legal, legal-request.read-channel-ask.r.who-pins-need-legal-and-when, legal-request.read-channel-ask.r.need-legal-in-teams, legal-request.read-channel-ask.r.need-legal-unpinned]
case: outside-value
states: []
given:
  - Mia, a Legal Admin, names #legal-requests as legal's own Slack channel, and Clavia is added to it
when: Omar opens #legal-requests and follows the form link in the pinned message
then:
  - the channel shows one pinned plain message from Clavia, with no box and no button, and its form link opens the Slack request form for Omar
  - read back: #legal-requests holds one pinned message from Clavia; if somebody unpins it, it is not pinned again
proof: proof.legals-own-channel-has-a-plain-pinned-need-legal
```

```example
id: legal-request.read-channel-ask.x.chatter-in-ask-legal
rules: [legal-request.read-channel-ask.r.legals-own-channel-asks-first]
case: outside
states: []
given:
  - #ask-legal is legal's own channel
when: Omar writes "thanks all" in #ask-legal
then:
  - Clavia replies in a thread under it "Was this for legal?"
  - nobody answers, so nothing else happens
  - read back: the Intake list shows no new request, and the thread holds one reply
proof: none
```

```example
id: legal-request.read-channel-ask.x.yes-it-was-for-legal
rules: [legal-request.read-channel-ask.r.legals-own-channel-asks-first]
case: outside
states: []
given:
  - #ask-legal is legal's own channel; Clavia asked "Was this for legal?" under Omar's message "need the Globex MSA reviewed"
when: Omar replies "yes"
then:
  - Clavia reads it as an agreement to review, the Globex MSA, and before this goes to legal asks whether it is our paper or Globex's and whether there is a due date (legal-request.ask-for-missing-details)
  - read back: the thread now holds the question and that ask, and still no request
proof: none
```

```example
id: legal-request.read-channel-ask.x.an-nda-is-read-as-an-agreement
rules: [legal-request.read-channel-ask.r.reads-which-kind-of-ask, legal-request.read-channel-ask.r.says-what-it-read-and-waits]
case: outside
states: []
given:
  - Slack is connected
when: Priya tags the app with "@Clavia we need an NDA with Acme"
then:
  - Clavia replies with what it read, an NDA with Acme, and before this goes to legal asks whether it is our paper or Acme's and whether there is a due date (legal-request.ask-for-missing-details)
  - nothing is raised, and nothing is answered
  - read back: the Intake list shows no request for Acme until Priya says yes
proof: none
```

```example
id: legal-request.read-channel-ask.x.a-question-is-read-as-general
rules: [legal-request.read-channel-ask.r.reads-which-kind-of-ask]
case: outside
states: []
given:
  - Slack is connected
when: Priya tags the app with "@Clavia what is our standard payment term?"
then:
  - Clavia says it read a general ask, and the answer follows (legal-request.answer-channel-ask)
  - read back: the Intake list shows no new request
proof: none
```

```example
id: legal-request.read-channel-ask.x.legal-will-have-to-look
rules: [legal-request.read-channel-ask.r.an-unsure-reading-asks]
case: outside
states: []
given:
  - Slack is connected
when: Priya writes "@Clavia legal will have to look at this"
then:
  - Clavia asks "Is this an agreement for legal to work on, or a question?"
  - nothing is raised and nothing is answered
  - read back: the thread holds the question and no answer
proof: none
```

```example
id: legal-request.read-channel-ask.x.the-person-changes-the-reading
rules: [legal-request.read-channel-ask.r.says-what-it-read-and-waits, legal-request.read-channel-ask.r.a-changed-reading-goes-on-as-the-new-kind]
case: outside
states: []
given:
  - Clavia said "I read this as an agreement: an NDA with Acme. Raise it as a request?" in Lena's direct message
when: Lena replies "no, it is just a question about NDAs"
then:
  - the reading changes to a general ask, and Clavia answers it
  - read back: the Intake list shows no request for Acme
proof: none
```

```example
id: legal-request.read-channel-ask.x.the-person-answers-the-next-day
rules: [legal-request.read-channel-ask.r.where-the-waiting-is-remembered]
case: time
states: []
given:
  - Clavia asked Priya "Raise it as a request?" on Monday at 10:00
when: Priya replies "yes" on Tuesday at 09:00
then:
  - the run reads Clavia's Monday reply from the thread and knows what the yes is for
  - read back: the request is raised, and no row of the app held the Monday reply
proof: none
```

```example
id: legal-request.read-channel-ask.x.only-a-file
rules: [legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs]
case: empty-input
states: []
given:
  - Slack is connected, and the app is in #deal-acme
when: Priya tags Clavia with acme-nda.docx and no words
then:
  - Clavia asks what Priya needs from legal, and reads her next line as the ask
  - read back: the Intake list shows no new request
proof: none
```

```example
id: legal-request.read-channel-ask.x.a-reply-holds-only-the-reading
rules: [legal-request.read-channel-ask.r.what-a-reply-must-not-hold]
case: outside-must-not-hold
states: []
given:
  - Priya already has RQ-2133 open with Acme, and Sam wrote an internal note on it
when: Priya tags Clavia in #deal-acme with "Acme sent their NDA, can legal review it?"
then:
  - Clavia replies with its reading only, in one short message, naming no other request and quoting no note
  - read back: the thread's reply holds no RQ-2133 and no link but the one a raised request gets
proof: none
```

```example
id: legal-request.read-channel-ask.x.a-box-and-a-plain-line
rules: [legal-request.read-channel-ask.r.which-replies-go-in-a-box, legal-request.read-channel-ask.r.plain-messages-read-like-a-person]
case: outside-value
states: []
given:
  - RQ-2140 was raised from Priya's thread in #deal-acme and is assigned to Sam
when: Clavia posts RQ-2140's request-created message, and later Sam moves RQ-2140 to In progress
then:
  - the request-created message is a box titled RQ-2140 created, with its fields one per line and View
  - the status change is one plain line saying Sam is working on it, with no box, no bold and no request number
  - read back: Priya's thread shows the box once and the plain line once, and no box title ends in an ellipsis
proof: proof.slack-replies-go-in-a-box-only-with-something-to-act-on
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: the person waiting on a reading is held by the channel thread, not by a state of this app.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.read-channel-ask.k.same-time | same-time | legal-request.notice-channel-ask.r.a-second-delivery-does-nothing |
| legal-request.read-channel-ask.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.read-channel-ask.k.outside | outside | legal-request.read-channel-ask.r.says-what-it-read-and-waits |
| legal-request.read-channel-ask.k.who-may | who-may | legal-request.match-channel-sender.r.the-asker-is-matched-by-address |
| legal-request.read-channel-ask.k.server-check | server-check | n/a: no one is refused; the PM ruled that an ask from any sender is taken, and the run is started only by the channel connector |
| legal-request.read-channel-ask.k.time | time | legal-request.read-channel-ask.r.where-the-waiting-is-remembered |
| legal-request.read-channel-ask.k.empty-input | empty-input | legal-request.read-channel-ask.r.an-ask-with-no-words-is-asked-what-it-needs |
| legal-request.read-channel-ask.k.deleted-link | deleted-link | q.legal-request-channel-where-the-waiting-is-remembered |
| legal-request.read-channel-ask.k.read-cap | read-cap | n/a: it reads one thread, and only Clavia's own last reply in it |
| legal-request.read-channel-ask.k.outside-value | outside-value | legal-request.match-channel-sender.r.how-the-address-is-found |
| legal-request.read-channel-ask.k.outside-must-not-hold | outside-must-not-hold | legal-request.read-channel-ask.r.what-a-reply-must-not-hold |
| legal-request.read-channel-ask.k.part-done | part-done | n/a: it writes nothing in the app; a run that stops leaves only the replies already in the thread |
| legal-request.read-channel-ask.k.call-fails | call-fails | q.legal-request-channel-a-reply-that-did-not-go-out |
| legal-request.read-channel-ask.k.input-while-busy | input-while-busy | q.legal-request-channel-where-the-waiting-is-remembered |

## 7. Screen text that must match
None: this run draws nothing in the app. Its words are sent to the channel.

## 8. Open questions

```question
id: q.legal-request-channel-where-the-waiting-is-remembered
blocks: [legal-request.read-channel-ask.r.where-the-waiting-is-remembered]
ask: A reading waits on the person, and an answer waits a few days for "it did not do". The PM ruled that nothing of an answered ask is kept. Where does the run find what it is waiting on, and when it asked?
options: [nothing in the app: each time the person writes in the thread, the run reads the thread back from the channel and finds Clavia's own last reply and its time; a small record in the app per waiting thread, deleted when the wait ends; the platform agent's own conversation memory for that thread]
recommended: nothing in the app: each time the person writes in the thread, the run reads the thread back from the channel and finds Clavia's own last reply and its time
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: a record on the backend, shown nowhere - pm:answers.md "an answered general ask is kept after all, as an intermediate record on the backend with no screen anywhere in the app". She gave it on the build ticket LB-936 in her own words, keep a intermittent record somewhere in the BE with no UI for this, and on LB-947 about the thread itself, keep it on be but not on ui. It replaces her earlier ruling that nothing was kept, which she confirmed when asked which stood
answer: none
```

```question
id: q.legal-request-channel-an-ask-with-no-words
blocks: [legal-request.read-channel-ask.k.empty-input]
ask: A tag arrives with no words, only a file, or only the tag. What does Clavia say?
options: [it asks what the person needs from legal, and reads their next line; it reads the file's name and kind and says what it read, as for any ask; it passes it by]
recommended: it asks what the person needs from legal, and reads their next line
default_if_no_answer: it asks what the person needs from legal, and reads their next line
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "it asks what the person needs from legal, and reads their next line". For a tag with nothing else at all it meets her answer to q.legal-request-channel-what-counts-as-asking-to-create, which was asked again as q.legal-request-channel-a-bare-tag-of-clavia; her answer to that, pm:answers.md "a question asking what the person needs from legal, and Clavia reads their next line", gives a bare tag this same question
```

```question
id: q.legal-request-channel-what-a-reply-must-not-hold
blocks: [legal-request.read-channel-ask.k.outside-must-not-hold]
ask: Clavia's replies go into rooms with other people in them. Besides what the PM already allowed, what must a reply never hold?
options: [no internal link other than the request's own link, no other request's number or words, no note written inside legal, and no more than the reading in one short message; nothing is held back beyond what the answer rules say; the same, and no names of people in legal]
recommended: no internal link other than the request's own link, no other request's number or words, no note written inside legal, and no more than the reading in one short message
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "no internal link other than the request's own link, no other request's number or words, no note written inside legal, and no more than the reading in one short message". Carried by dec.2026-11-21.what-a-channel-reply-must-not-hold
```

```question
id: q.legal-request-channel-a-reply-that-did-not-go-out
blocks: [legal-request.read-channel-ask.k.call-fails]
ask: Clavia's reply into a channel or a mail fails or times out. What happens?
options: [it tries again up to 3 times over a few minutes, then gives up and keeps nothing; nothing is retried, and the person sees no reply; it tries again, and after that writes the failure in a log legal can read]
recommended: it tries again up to 3 times over a few minutes, then gives up and keeps nothing
default_if_no_answer: wait
door: one-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-how-a-reading-is-changed
blocks: [legal-request.read-channel-ask.r.a-changed-reading-goes-on-as-the-new-kind]
ask: The person may change what Clavia read. How do they change it, and what happens next?
options: [they say the other kind in words, and Clavia goes on as that kind; two buttons under the reading, one per kind; they start again with a new message]
recommended: they say the other kind in words, and Clavia goes on as that kind
default_if_no_answer: they say the other kind in words, and Clavia goes on as that kind
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "they say the other kind in words, and Clavia goes on as that kind"
```

```question
id: q.legal-request-channel-who-pins-need-legal-and-when
blocks: [legal-request.read-channel-ask.r.who-pins-need-legal-and-when]
ask: You added a pinned "Need legal?" message in legal's own Slack channel on 2026-11-28. Who posts and pins it, and when? Pinning needs Slack's pin permission when Slack is connected.
options: [Clavia posts and pins it once, when it is added to legal's own channel, and Slack is asked for the pin permission | a Legal Admin pins it by hand from Clavia's settings | Clavia posts it, and a person pins it]
recommended: Clavia posts and pins it once, when it is added to legal's own channel, and Slack is asked for the pin permission
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-28 - pm:answers.md "Clavia posts and pins it once, when it is added to legal's own channel, and Slack is asked for the pin permission". Carried by dec.2026-11-28.clavia-pins-need-legal-when-it-joins-legals-channel
```

```question
id: q.legal-request-channel-need-legal-in-teams
blocks: [legal-request.read-channel-ask.r.need-legal-in-teams]
ask: Legal's own Teams channel follows Slack's rules (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab), but on 2026-11-25 you took its pinned post out. Does Teams' legal channel get the pinned "Need legal?" message too?
options: [yes, as in Slack: the same plain pinned message, with the form as a link | no: Teams keeps no pinned post, as you ruled on 2026-11-25]
recommended: yes, as in Slack: the same plain pinned message, with the form as a link
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the second option, not the recommendation, Nishtha Sharma on 2026-11-28 - pm:answers.md "no: Teams keeps no pinned post, as you ruled on 2026-11-25". Carried by dec.2026-11-28.teams-keeps-no-pinned-need-legal
```

```question
id: q.legal-request-channel-need-legal-unpinned
blocks: [legal-request.read-channel-ask.r.need-legal-unpinned]
ask: Somebody in legal's own channel unpins Clavia's "Need legal?" message. What happens?
options: [nothing: it is not pinned again | Clavia pins it again | Clavia posts and pins a new one]
recommended: nothing: it is not pinned again
default_if_no_answer: nothing: it is not pinned again
door: two-way
level: edge
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-28 - pm:answers.md "nothing: it is not pinned again". Carried by dec.2026-10-27.pm-is-the-reference
```

```question
id: q.legal-request-channel-which-plain-messages-are-reworded
blocks: [legal-request.read-channel-ask.r.plain-messages-read-like-a-person]
ask: Thirteen of Clavia's plain messages read like a system, not a person (the status in the thread, status updates, the confirmations, the file questions, the confidential ask, legal's message, the note to somebody else, a failed raise, the edit note and a decline). Which get the human rewrite shown, with the request number left out inside the request's own thread?
options: [All 13, in a natural, human tone, and the request number is dropped inside the request's own thread | only the status lines and confirmations | none]
recommended: All 13, in a natural, human tone, and the request number is dropped inside the request's own thread
default_if_no_answer: All 13, in a natural, human tone, and the request number is dropped inside the request's own thread
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-28 - pm:answers.md "All 13, in a natural, human tone, and the request number is dropped inside the request's own thread". Carried by dec.2026-11-28.plain-chat-messages-read-like-a-person
```

```question
id: q.legal-request-channel-the-human-wording-in-teams-and-email
blocks: [legal-request.read-channel-ask.r.plain-messages-read-like-a-person]
ask: Do the rewritten messages apply in Teams and in email too?
options: [Teams too, not email | Slack only | Teams and email]
recommended: Teams too, not email
default_if_no_answer: Teams too, not email
door: two-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the first option, the recommended one, Nishtha Sharma on 2026-11-28 - pm:answers.md "Teams too, not email". Carried by dec.2026-11-28.plain-chat-messages-read-like-a-person
```
