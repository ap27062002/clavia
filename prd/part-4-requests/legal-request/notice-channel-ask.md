---
id: legal-request.notice-channel-ask
kind: action
thing: legal-request
verb: domain
title: Notice a message in Slack, Teams or a mailbox that may be an ask for legal
feature: feat.intake-channels.scope.what-makes-an-ask
who_may: [actor.channel]
started_from: []
started_by: [legal-request.listen-to-slack, legal-request.listen-to-teams, legal-request.listen-to-outlook, legal-request.listen-to-gmail]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Notice a message in Slack, Teams or a mailbox that may be an ask for legal

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-request-notice-channel-ask.md](../../answers/legal-request-notice-channel-ask.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). This is the listening. Something watches each connected Slack
workspace, Teams tenant and legal mailbox. For each new message it decides one thing only: did this
message come through a doorway? If yes, it hands the message to legal-request.read-channel-ask. If
no, it does nothing and keeps nothing. It writes nothing in the app.

The doorways are three in Slack (a mention, legal's own channel, a direct message to the app),
three in Teams (a mention, legal's own Teams channel, a person's 1:1 chat with Clavia), and a mail to legal's mailbox. In Teams the request form opens from Clavia's two options
and carries no message. What a mention is, where each channel is connected,
and which mailbox listens are questions below.

## 2. Rules

#### legal-request.notice-channel-ask.r.a-mention-anywhere-is-a-doorway · A tag of Clavia, anywhere the app can see, is a doorway
**When** a new message in a connected Slack workspace or Teams tenant tags the app, in any channel, chat or thread, **the system shall** hand it to legal-request.read-channel-ask, and **shall not** raise anything itself.

```rule
id: legal-request.notice-channel-ask.r.a-mention-anywhere-is-a-doorway
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.notice-channel-ask.x.a-tag-in-a-deal-channel]
proofs: []
sources:
  - pm:answers.md "no: only a mention of Clavia counts. Naming a lawyer or the legal team without tagging the app is not a doorway"
  - pm:answers.md "being tagged starts a reading and not a request"
```

#### legal-request.notice-channel-ask.r.slack-has-three-doorways · In Slack, a direct message, a mention and a dedicated channel are each a doorway, where its plugin has it on
**When** a new message arrives in the workspace of a live Slack plugin that is a direct message to the app, tags the app, or is written in one of its dedicated channels, and that plugin has that way switched on, **the system shall** hand it to legal-request.read-channel-ask with the doorway it came through, and hand on nothing that came a way switched off.

```rule
id: legal-request.notice-channel-ask.r.slack-has-three-doorways
ears: event
uses: [legal-request.f.source, legal-request.f.where, legal-plugin.f.reach, legal-plugin.f.channels]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.three-ways-to-reach-clavia
questions: []
examples: [legal-request.notice-channel-ask.x.three-doorways]
proofs: []
sources:
  - pm:answers.md "Slack has three doorways and an ask may come through any of them: a direct mention anywhere the app can see, a specific channel of legal's own, and a direct message to the app"
  - pm:request-2026-12-02-settings-plugins.md "Yes, three switches (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "Clavia replies when someone tags it in a channel it has been added to"
```

In Teams, Nishtha Sharma named the ways in on 2026-11-25, which settles
feat.intake-channels.scope.the-three-in-teams: legal-request.notice-channel-ask.r.teams-has-its-ways-in, below.

#### legal-request.notice-channel-ask.r.what-counts-as-naming-legal · Only a tag of Clavia counts; naming a lawyer or the legal team does not
**When** a message holds a tag, **the system shall** count it as an ask only when it tags the app, and **shall not** count a tag of a lawyer, a tag of the legal team's group handle, or the plain word "legal" written in a sentence.

```rule
id: legal-request.notice-channel-ask.r.what-counts-as-naming-legal
ears: event
uses: [legal-request.f.source]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.notice-channel-ask.x.the-word-legal-is-not-a-tag]
proofs: []
sources:
  - pm:answers.md "no: only a mention of Clavia counts. Naming a lawyer or the legal team without tagging the app is not a doorway"
```

#### legal-request.notice-channel-ask.r.a-mail-to-legals-mailbox-is-a-doorway · A mail sent or copied to legal's mailbox is a doorway
**When** a new mail arrives in legal's connected mailbox, as a To or a Cc, **the system shall** hand it to legal-request.reply-to-mail-ask.

```rule
id: legal-request.notice-channel-ask.r.a-mail-to-legals-mailbox-is-a-doorway
ears: event
uses: [legal-request.f.source, legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.notice-channel-ask.x.a-mail-copied-to-legal]
proofs: []
sources:
  - pm:answers.md "Email is the same shape, replying first basis the request type and confirmation"
  - pm:answers.md "one shared legal mailbox, connected once by a Legal Admin, separate from the personal Outlook row that Email with Outlook uses"
```

#### legal-request.notice-channel-ask.r.the-apps-own-messages-are-never-noticed · The app's own messages and other bots' messages are never an ask
**When** a new message was written by the app itself or by another bot, **the system shall** pass it by, so Clavia's own replies in a thread never start a new reading.

```rule
id: legal-request.notice-channel-ask.r.the-apps-own-messages-are-never-noticed
ears: event
uses: [legal-request.f.source]
cases: [outside, same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-how-a-mention-is-noticed]
examples: [legal-request.notice-channel-ask.x.clavias-own-reply]
proofs: []
sources:
  - pm:answers.md "every message in legal's own channel starts a thread Clavia replies in"
```

#### legal-request.notice-channel-ask.r.a-second-delivery-does-nothing · The same message delivered twice is noticed once
**When** the channel delivers a message it has already delivered, **the system shall** do nothing the second time, so one message never gets two readings or two replies.

```rule
id: legal-request.notice-channel-ask.r.a-second-delivery-does-nothing
ears: event
uses: [legal-request.f.thread]
cases: [same-time]
states: []
status: unknown
decision: none
questions: [q.legal-request-channel-a-second-delivery]
level: edge
remembers: the message's own id from the channel, until the reading of that message has ended
examples: [legal-request.notice-channel-ask.x.slack-sends-it-again]
proofs: []
sources:
  - pm:answers.md "Clavia says what it read and waits, everywhere, before anything is made"
```

#### legal-request.notice-channel-ask.r.nothing-is-kept-of-a-message-that-is-no-ask · A message that came through no doorway leaves no trace
**When** a message came through no doorway, **the system shall** keep nothing of it at all, not its words, its sender, its time or a count.

```rule
id: legal-request.notice-channel-ask.r.nothing-is-kept-of-a-message-that-is-no-ask
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-21.nothing-is-kept-of-a-message-that-is-no-ask
questions: [q.legal-request-channel-a-message-that-is-no-ask]
examples: [legal-request.notice-channel-ask.x.chatter-in-a-deal-channel]
proofs: []
sources:
  - pm:answers.md "nothing is kept. An answer Clavia gives to a general ask lives in the channel thread it was given in and nowhere else"
  - pm:answers.md "nothing at all"
```

Nishtha Sharma settled it for a message that is no ask on 2026-11-21 (dec.2026-11-21.nothing-is-kept-of-a-message-that-is-no-ask).

#### legal-request.notice-channel-ask.r.a-reply-in-a-waiting-or-joined-thread-is-a-doorway · A reply in a thread where Clavia waits, or that is joined to a request, is a doorway too
**When** a message is written in a thread where Clavia's last reply waits on the person, or in a thread joined to a request, **the system shall** hand it on with no tag needed: to the reading when Clavia waits, and to legal-activity.take-channel-reply when the thread is joined.

```rule
id: legal-request.notice-channel-ask.r.a-reply-in-a-waiting-or-joined-thread-is-a-doorway
ears: event
uses: [legal-request.f.thread]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-request.notice-channel-ask.x.priya-answers-without-a-tag]
proofs: []
sources:
  - pm:answers.md "the person has to say in the thread that the answer did not do it"
  - pm:answers.md "what the asker says back comes into the request"
```

A line in a joined thread that asks for an update goes to legal-request.answer-update-ask instead, and adds nothing to the request.

### Added on 2026-11-25: the ways into Clavia in Teams

Her Teams request adds a 1:1 chat with Clavia beside a mention of Clavia
(pm:request-2026-11-25-teams-intake.md). On 2026-11-25 she also made legal's own Teams channel a way
in of its own, as Slack's channel of legal's own is
(dec.2026-11-25.every-message-in-teams-legal-requests-is-asked-about). The same day she put that
channel on Slack's rules and took out the Request legal tab and its pinned post that her request
named (dec.2026-11-25.legals-own-teams-channel-on-slacks-rules-and-no-tab).

#### legal-request.notice-channel-ask.r.teams-has-its-ways-in · In Teams, a 1:1 chat, a mention and a dedicated channel are each a way in, where its plugin has it on
**When** a new message arrives through a live Teams plugin that tags Clavia in a channel or a chat, is written in one of its dedicated channels, or is written in a person's 1:1 chat with Clavia, and that plugin has that way switched on, **the system shall** hand it to legal-request.read-channel-ask with the doorway it came through, and **shall** hand on no other Teams message.

```rule
id: legal-request.notice-channel-ask.r.teams-has-its-ways-in
ears: event
uses: [legal-request.f.source, legal-request.f.where, legal-plugin.f.reach, legal-plugin.f.channels]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.three-ways-to-reach-clavia
questions: []
feature: feat.intake-channels.scope.the-three-in-teams
examples: [legal-request.notice-channel-ask.x.teams-ways-in]
proofs: []
sources:
  - pm:request-2026-11-25-teams-intake.md "tagging @Clavia in a channel or chat"
  - pm:request-2026-11-25-teams-intake.md "people can reach Clavia in Teams in two more ways:"
  - pm:request-2026-11-25-teams-intake.md "A 1:1 chat with Clavia."
  - pm:answers.md "every message there starts a reply from Clavia asking whether it was for legal, as in Slack's channel of legal's own"
  - pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that"
  - pm:request-2026-11-25-teams-intake.md "maybe just remove the teams tab workflow for creating request. It is getting confusing."
  - pm:request-2026-12-02-settings-plugins.md "Choose how people reach Clavia — same three switches, validation and Finish as Slack."
```

#### legal-request.notice-channel-ask.r.a-message-in-the-legal-requests-channel · A message in a dedicated Teams channel is a doorway even with no tag of Clavia
**When** a person writes, without tagging Clavia, in a dedicated channel of a live Teams plugin whose Dedicated channels switch is on, **the system shall** hand it to legal-request.read-channel-ask as a message in legal's own channel, so Clavia's first reply asks only whether it was for legal, as in Slack.

```rule
id: legal-request.notice-channel-ask.r.a-message-in-the-legal-requests-channel
ears: event
uses: [legal-request.f.where]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.three-ways-to-reach-clavia
questions: []
feature: feat.intake-channels.scope.the-three-in-teams
examples: [legal-request.notice-channel-ask.x.a-line-in-legal-requests]
proofs: []
sources:
  - pm:answers.md "every message there starts a reply from Clavia asking whether it was for legal, as in Slack's channel of legal's own"
  - pm:request-2026-11-25-teams-intake.md "okay then keep the same legal reuest thing in teams too with slack rules applied for how many can be created and all of that"
  - pm:request-2026-12-02-settings-plugins.md "Clavia picks up every new message in the channels you choose"
  - pm:request-2026-12-02-settings-plugins.md "Yes, ask first (Recommended)"
```

In Slack, every message in legal's own channel starts a thread
(legal-request.read-channel-ask.r.legals-own-channel-asks-first). Nishtha Sharma chose the same for
Teams' channel of legal's own on 2026-11-25, against the recommended option. Which channel it is
belongs to legal-intake-settings.connect-teams.r.which-channel-is-legals-own.

## 3. Examples

```example
id: legal-request.notice-channel-ask.x.a-tag-in-a-deal-channel
rules: [legal-request.notice-channel-ask.r.a-mention-anywhere-is-a-doorway]
case: outside
states: []
given:
  - Slack is connected, and the app is in the channel #deal-acme
when: Priya writes in #deal-acme "@Clavia can legal look at the Acme NDA?"
then:
  - the message is handed to the reading, with doorway mention
  - no request is made yet
  - read back: the Intake list shows no new request until Priya lets the reading stand
proof: none
```

```example
id: legal-request.notice-channel-ask.x.three-doorways
rules: [legal-request.notice-channel-ask.r.slack-has-three-doorways]
case: outside
states: []
given:
  - Slack is connected; #ask-legal is legal's own channel
when: Priya tags the app in #deal-acme, Omar writes "renewal question" in #ask-legal with no tag, and Lena sends the app a direct message
then:
  - all three are handed to the reading, with doorways mention, legal's channel and direct message
  - read back: each of the three threads gets one reply from Clavia
proof: none
```

```example
id: legal-request.notice-channel-ask.x.the-word-legal-is-not-a-tag
rules: [legal-request.notice-channel-ask.r.what-counts-as-naming-legal]
case: outside
states: []
given:
  - Slack is connected, and the workspace has the group handle @legal and a lawyer, @sam
when: Priya writes "legal will want to see this" with no tag, Omar writes "@legal please check clause 9", Lena writes "@sam can you look?", and Ken writes "@Clavia please check clause 9"
then:
  - Priya's, Omar's and Lena's messages are passed by
  - Ken's message is handed to the reading
  - read back: only Ken's thread gets a reply from Clavia
proof: none
```

```example
id: legal-request.notice-channel-ask.x.a-mail-copied-to-legal
rules: [legal-request.notice-channel-ask.r.a-mail-to-legals-mailbox-is-a-doorway]
case: outside
states: []
given:
  - legal@acme.example is legal's connected mailbox
when: Omar sends a mail to a supplier and copies legal@acme.example
then:
  - the mail is handed to the mail reply
  - read back: Omar gets one reply mail from Clavia in the same mail thread
proof: none
```

```example
id: legal-request.notice-channel-ask.x.clavias-own-reply
rules: [legal-request.notice-channel-ask.r.the-apps-own-messages-are-never-noticed]
case: same-time
states: []
given:
  - Clavia has just replied "Was this for legal?" in #ask-legal
when: the channel delivers Clavia's own reply as a new message
then:
  - it is passed by, and no second reply is written
  - read back: the thread holds one reply from Clavia
proof: none
```

```example
id: legal-request.notice-channel-ask.x.slack-sends-it-again
rules: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing]
case: same-time
states: []
given:
  - Priya's tag in #deal-acme was delivered and is being read
when: Slack delivers the same message again
then:
  - nothing happens the second time
  - read back: Priya's thread holds one reading from Clavia, not two
proof: none
```

```example
id: legal-request.notice-channel-ask.x.chatter-in-a-deal-channel
rules: [legal-request.notice-channel-ask.r.nothing-is-kept-of-a-message-that-is-no-ask]
case: outside
states: []
given:
  - the app is in #deal-acme
when: Priya writes "lunch at 1?" with no tag
then:
  - nothing is read, answered or kept
  - read back: no record of the app holds Priya's words
proof: none
```

```example
id: legal-request.notice-channel-ask.x.priya-answers-without-a-tag
rules: [legal-request.notice-channel-ask.r.a-reply-in-a-waiting-or-joined-thread-is-a-doorway]
case: outside
states: []
given:
  - Clavia asked Priya "Raise it as a request?" in #deal-acme
when: Priya replies "yes" with no tag
then:
  - her yes is handed to the reading
  - read back: the thread shows "Raised as RQ-2140"
proof: none
```

```example
id: legal-request.notice-channel-ask.x.teams-ways-in
rules: [legal-request.notice-channel-ask.r.teams-has-its-ways-in]
case: outside
states: []
given:
  - Teams is connected (legal-intake-settings.connect-teams)
when: Priya writes "Can we share pricing under the Acme NDA?" in her 1:1 chat with Clavia, and Omar writes "lunch at 1?" in Partnerships without tagging Clavia
then:
  - Priya's message is handed to the reading as a 1:1 chat ask
  - Omar's line is not legal's own channel and tags nobody, so nothing is handed on for it
  - read back: Clavia's reply to Priya comes back in her 1:1 chat, and Partnerships holds no reply from Clavia
proof: none
```

```example
id: legal-request.notice-channel-ask.x.a-line-in-legal-requests
rules: [legal-request.notice-channel-ask.r.a-message-in-the-legal-requests-channel]
case: outside
states: []
given:
  - Teams is connected, and Lena, a Legal Admin, named Contracts desk as legal's own Teams channel when she connected it
when: Omar writes "who reviews DPAs here?" in Contracts desk without tagging Clavia
then:
  - his message is handed to the reading as a message in legal's own channel
  - Clavia replies in a thread under it "Was this for legal?"
  - read back: the Intake list shows no new request until somebody in that thread says yes
proof: none
```

## 4. Ripple
None: this action changes no link.

## 5. People part way through
None: nobody is part way through anything when a message is first noticed.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-request.notice-channel-ask.k.same-time | same-time | legal-request.notice-channel-ask.r.a-second-delivery-does-nothing |
| legal-request.notice-channel-ask.k.copy | copy | n/a: nothing is stored, so nothing can be copied |
| legal-request.notice-channel-ask.k.outside | outside | legal-request.notice-channel-ask.r.a-mention-anywhere-is-a-doorway |
| legal-request.notice-channel-ask.k.who-may | who-may | n/a: the channel connector starts this run, never a person, and it carries no caller to test |
| legal-request.notice-channel-ask.k.time | time | n/a: a message is noticed when it arrives; no timer or deadline is read |
| legal-request.notice-channel-ask.k.empty-input | empty-input | legal-request.notice-channel-ask.r.what-counts-as-naming-legal |
| legal-request.notice-channel-ask.k.deleted-link | deleted-link | legal-intake-settings.connect-slack.r.listens-only-where-connected |
| legal-request.notice-channel-ask.k.read-cap | read-cap | n/a: each run reads one message, never a list |
| legal-request.notice-channel-ask.k.outside-value | outside-value | q.legal-request-channel-how-a-mention-is-noticed |
| legal-request.notice-channel-ask.k.outside-must-not-hold | outside-must-not-hold | n/a: this run sends nothing out; the reading writes the first reply |
| legal-request.notice-channel-ask.k.part-done | part-done | n/a: it writes nothing; a run that stops hands nothing on, and the message is noticed again only if the channel delivers it again |
| legal-request.notice-channel-ask.k.call-fails | call-fails | q.legal-request-channel-a-second-delivery |
| legal-request.notice-channel-ask.k.edited-or-deleted-message | edited-or-deleted-message | q.legal-request-channel-how-a-mention-is-noticed |

## 7. Screen text that must match
None: this run draws nothing in the app. What Settings › Connectors shows for a channel is on the four connect pages, such as legal-intake-settings.connect-slack.

## 8. Open questions

```question
id: q.legal-request-channel-what-counts-as-naming-legal
blocks: [legal-request.notice-channel-ask.r.what-counts-as-naming-legal]
ask: A mention of legal makes an ask. What is a mention of legal - a tag of the app, a tag of legal's group handle, or the word legal in a sentence? Each wider choice means Clavia reads more of what people write.
options: [a tag of the app, or a tag of the legal team's group handle in that workspace; the plain word is not a mention | a tag of the app only | a tag, or the word legal anywhere in a message]
recommended: a tag of the app, or a tag of the legal team's group handle in that workspace; the plain word is not a mention
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: settled on 2026-11-20 when the two lists were put side by side - pm:answers.md "the doorways are a mention of Clavia, a channel, a mailbox, the replies inside those mention threads, and a direct message". That is wider than either earlier list: it restores the direct message and the channel that LB-952 had dropped, and keeps the mailbox and the thread replies LB-952 added. What it does not name is a mention of legal that does not tag Clavia, which her first answer of 2026-11-18 did name, and that is q.legal-request-channel-a-mention-of-legal-without-clavia
answer: none
```

```question
id: q.legal-request-channel-a-mention-of-legal-without-clavia
blocks: [legal-request.notice-channel-ask.r.what-counts-as-naming-legal]
ask: Somebody writes that they need legal to look at something, naming a lawyer or the legal team, without tagging Clavia. Is that a doorway?
options: [no: only a mention of Clavia counts, so legal is summoned by tagging the app and not by being talked about; yes: naming legal counts too, as the first answer of 2026-11-18 said, which means Clavia reads who is a lawyer in every channel it is in]
recommended: no: only a mention of Clavia counts, so legal is summoned by tagging the app and not by being talked about
default_if_no_answer: no: only a mention of Clavia counts, so legal is summoned by tagging the app and not by being talked about
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: no - pm:answers.md "no: only a mention of Clavia counts. Naming a lawyer or the legal team without tagging the app is not a doorway". This narrows her answer of 2026-11-18, which counted legal being mentioned as well as the app being tagged. It is what keeps Clavia from having to know who the lawyers are in every channel it can see
```

```question
id: q.legal-request-channel-which-mailbox-listens
blocks: [legal-request.notice-channel-ask.r.a-mail-to-legals-mailbox-is-a-doorway]
ask: Which mailbox does mail come in on? Outlook today is each person's own connection, for sending from Email with Outlook. A mail ask needs a mailbox that is legal's. The platform can read one mailbox for the whole company, on Outlook or on Gmail.
options: [one shared legal mailbox for the company, on Outlook or on Gmail, connected once by an admin; a mail sent or copied to it is an ask; each lawyer's own Outlook, so a mail to any lawyer is an ask; a mail forwarded to a legal address only, and a copy is not an ask]
recommended: one shared legal mailbox for the company, on Outlook or on Gmail, connected once by an admin; a mail sent or copied to it is an ask
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: one shared mailbox - pm:answers.md "one shared legal mailbox, connected once by a Legal Admin, separate from the personal Outlook row that Email with Outlook uses"
answer: none
```

```question
id: q.legal-request-channel-how-a-mention-is-noticed
blocks: [legal-request.notice-channel-ask.r.the-apps-own-messages-are-never-noticed]
ask: The platform gives one listener for every new message in a workspace, with no listener for a mention or a direct message. How does the run pick the messages it keeps, and what does it do with an edited or deleted message?
options: [one listener per workspace; the run keeps a message that tags the app, is in legal's own channel, or is a direct message to the app; it passes by its own and other bots' messages, edits and deletes | one listener per channel the app is added to, and the same tests | the app's own deployment, which answers every message, and nothing passed by]
recommended: one listener per workspace; the run keeps a message that tags the app, is in legal's own channel, or is a direct message to the app; it passes by its own and other bots' messages, edits and deletes
default_if_no_answer: one listener per workspace; the run keeps a message that tags the app, is in legal's own channel, or is a direct message to the app; it passes by its own and other bots' messages, edits and deletes
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-a-second-delivery
blocks: [legal-request.notice-channel-ask.r.a-second-delivery-does-nothing]
ask: A channel can deliver the same message twice, and nothing on the platform drops the second one. How is the second delivery known?
options: [by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent; by the words, the sender and the minute; it is not known, and a second reply may go]
recommended: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent
default_if_no_answer: by the message's own id from the channel (Slack's event id, the Teams message id, the mail's message id), checked before anything is read or sent
door: two-way
level: edge
who: engineering
status: open
answer: none
```

```question
id: q.legal-request-channel-a-message-that-is-no-ask
blocks: [legal-request.notice-channel-ask.r.nothing-is-kept-of-a-message-that-is-no-ask]
ask: The app hears every message in every channel it is in. Is anything kept of a message that came through no doorway: its words, its sender, its time, a count?
options: [nothing at all; nothing but a daily count per channel, with no words or names; the words for 7 days, for checking the doorway test]
recommended: nothing at all
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, Nishtha Sharma on 2026-11-21 - pm:answers.md "nothing at all". Carried by dec.2026-11-21.nothing-is-kept-of-a-message-that-is-no-ask
```

```question
id: q.legal-request-teams-a-message-in-the-legal-requests-channel
blocks: [legal-request.notice-channel-ask.r.a-message-in-the-legal-requests-channel]
ask: In Teams, legal's own channel is named by a Legal Admin. Is a message written there without tagging Clavia an ask, as every message in Slack's channel of legal's own is?
options: [no: only a tag of Clavia counts there, as in any other channel; yes: every message there starts a reply from Clavia asking whether it was for legal, as in Slack's channel of legal's own]
recommended: no: only a tag of Clavia counts there, as in any other channel
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Nishtha Sharma
status: answered
answer: the second option, Nishtha Sharma on 2026-11-25 - pm:answers.md "every message there starts a reply from Clavia asking whether it was for legal, as in Slack's channel of legal's own". Carried by dec.2026-11-25.every-message-in-teams-legal-requests-is-asked-about
```
