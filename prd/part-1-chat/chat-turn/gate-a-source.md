---
id: chat-turn.gate-a-source
kind: action
thing: chat-turn
verb: domain
title: Gate a source the agent cannot reach, and confirm the place before the document
feature: feat.chat-how-it-asks.scope.the-connector-gate
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Gate a source the agent cannot reach, and confirm the place before the document

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-gate-a-source.md](../../answers/chat-turn-gate-a-source.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Before every read of a connected source, Clavia checks whether it can really reach that provider.
Where it cannot, it says so and stops there, having read nothing: one press connects the provider
and the flow resumes where it stopped. Where it is connected but this one file is not shared with
that account, or the connection has expired, it says that instead and there is nothing to press.
One gate per provider per request, however many links the request holds, and once a provider is
connected the gate is never shown for it again.

Where the source is a place rather than a file — a channel, a direct message or an email thread —
two things are confirmed in order: the place first, then the document in it.

**Nothing of this is built**, and the provider names, channel names and file names in her PRD are
sample data. What a gate blocks and what resumes after it is the flow's own, on the flow's page.
Two of her prototype defects land here, and both are written below as the target the prototype
misses: the gate connects instantly with no sign-in window, and it words itself differently for a
document in an email than for values in an email.

## 2. Rules

#### chat-turn.gate-a-source.r.the-live-connection-is-checked-before-every-read · Before every read, the live connection for that provider is checked
**When** a read of a connected source is about to run, **the system shall** check the live connection for that provider, and **shall** raise the gate only where that check says it is not connected.

```rule
id: chat-turn.gate-a-source.r.the-live-connection-is-checked-before-every-read
ears: event
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate, chat-turn.gate-a-source.x.the-gate-stops-and-resumes]
sources:
  - pm:request-2026-12-02-chat-flows.md "before every read the agent checks the live connection for that provider, and the gate appears only when the check says not connected, never because a link merely looks private"
  - pm:request-2026-12-02-chat-flows.md "Needs: provider, live connection state per provider (checked before every read), the blocked step to resume."
```

**A link that looks private is not a gate.** The check is of the connection, not of the link, which
is what stops the gate appearing in front of somebody who has already connected.

#### chat-turn.gate-a-source.r.the-gate-says-it-has-read-nothing-and-assumed-nothing · The gate says what it cannot open, and that it has read nothing and assumed nothing
**When** the gate is raised, **the system shall** name the provider it cannot reach, say that it will pick the work up where it stopped, and say that it has read nothing and assumed nothing.

```rule
id: chat-turn.gate-a-source.r.the-gate-says-it-has-read-nothing-and-assumed-nothing
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.gate-a-source.x.the-gate-stops-and-resumes]
sources:
  - pm:request-2026-12-02-chat-flows.md "I have read nothing and assumed nothing."
  - pm:request-2026-12-02-chat-flows.md "Never draft from a document it has not been allowed to read. A link it cannot open is an address, not a template."
```

#### chat-turn.gate-a-source.r.one-press-connects-and-the-flow-resumes-where-it-stopped · One press connects the provider and the flow resumes at the step that stopped
**When** the person presses the gate's one button, **the system shall** connect that provider, turn the button into the connected state, and resume the flow at the step it stopped on rather than from the beginning.

```rule
id: chat-turn.gate-a-source.r.one-press-connects-and-the-flow-resumes-where-it-stopped
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: [q.chat-asks-gate-connect-opens-a-sign-in]
examples: [chat-turn.gate-a-source.x.the-gate-stops-and-resumes]
sources:
  - pm:request-2026-12-02-chat-flows.md "A message, not a card, with one Connect button that becomes Connected and resumes the flow where it stopped."
  - pm:request-2026-12-02-chat-flows.md "One press turns Connect into Connected and the flow resumes where it stopped."
```

#### chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in · Connecting takes the person through the provider's own sign-in
**When** the person presses the gate's button, **the system shall** take them through the provider's own sign-in and connect only on what comes back from it.

```rule
id: chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in
ears: event
uses: []
cases: [outside]
states: []
status: unknown
decision: none
level: main
questions: [q.chat-asks-gate-connect-opens-a-sign-in]
examples: [chat-turn.gate-a-source.x.connecting-goes-through-the-providers-sign-in]
sources:
  - pm:request-2026-12-02-chat-flows.md "The connector gate is a thread message with a Connect button, not a question card, and Connect succeeds instantly with no sign-in window."
```

**This is written as the target the prototype misses.** Her own words name it a defect: Connect
succeeds instantly with no sign-in window. Nothing can really be connected without one, so the
rule says what has to be true and the question carries how far it goes.

#### chat-turn.gate-a-source.r.a-connection-holds-for-the-whole-workspace-and-every-later-chat · Once a person has connected, no second gate is raised for that provider in any later chat of theirs
**While** a provider is connected for a person, **the system shall** read a second link on that provider straight away, in this conversation of theirs and in every later one, with no message of any kind.

```rule
id: chat-turn.gate-a-source.r.a-connection-holds-for-the-whole-workspace-and-every-later-chat
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-02.a-connection-made-from-a-gate-is-the-persons-own
level: main
questions: []
examples: [chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate, chat-turn.gate-a-source.x.each-person-connects-their-own-account]
sources:
  - pm:answers.md "that is a user level connection and should be done by user only"
  - pm:request-2026-12-02-chat-flows.md "once connected, the connection holds for the whole workspace and every later chat, so a second link on the same provider is read straight away with no message"
```

**This rule was narrowed on 2026-12-02, and the narrowing is visible here on purpose.** Her section 2
says a connection `pm:request-2026-12-02-chat-flows.md "once connected, the connection holds for the whole workspace and every later chat, so a second link on the same provider is read straight away with no message"`.
Asked who may make one, she said
`pm:answers.md "that is a user level connection and should be done by user only"`, which keeps the
no-second-gate half of her sentence and takes away the whole-workspace half: one person connecting no
longer saves the gate for anybody else. What that answer settles in full, and why it is a narrowing
of her own words rather than a reading of them, is
chat-turn.gate-a-source.r.a-connection-made-from-a-gate-is-the-persons-own below, and
dec.2026-12-02.a-connection-made-from-a-gate-is-the-persons-own.

#### chat-turn.gate-a-source.r.a-connection-made-from-a-gate-is-the-persons-own · Each person connects their own account from a gate, and every later read goes through their own
**When** a gate is answered, **the system shall** connect that person's own account and no one else's, and **shall** make every later read of that provider for that person go through the account they connected.

```rule
id: chat-turn.gate-a-source.r.a-connection-made-from-a-gate-is-the-persons-own
ears: event
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-12-02.a-connection-made-from-a-gate-is-the-persons-own
level: main
questions: []
examples: [chat-turn.gate-a-source.x.each-person-connects-their-own-account]
sources:
  - pm:answers.md "that is a user level connection and should be done by user only"
```

**It agrees with what Settings already decided on 2026-11-16.** Asked then who may connect a
connector, Harshal Kotti settled that
`pm:answers.md "each signed-in person connects only their own SharePoint from Connectors"`, so a gate
in the chat and the Connectors tab in Settings now say the same thing about a person-level provider:
each person connects their own, and nobody connects on anybody else's behalf. Which record holds the
connection is still q.chat-asks-gate-where-a-connection-is-stored, for engineering.

#### chat-turn.gate-a-source.r.connected-but-this-file-is-not-shared · Connected but this one file is not shared: a different message, with nothing to press
**If** the provider is connected and this one file is not shared with that account, **then the system shall** say so, say what would fix it, and offer no connect button.

```rule
id: chat-turn.gate-a-source.r.connected-but-this-file-is-not-shared
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.gate-a-source.x.a-file-that-is-not-shared-says-so, chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate]
sources:
  - pm:request-2026-12-02-chat-flows.md "if connected but this one file is not shared with that account, the message is different and has no Connect button"
```

#### chat-turn.gate-a-source.r.an-expired-connection-says-reconnect-once · An expired connection says reconnect, once, and names the provider
**If** the connection for that provider has expired, **then the system shall** say so once, naming the provider, and ask for it to be connected again.

```rule
id: chat-turn.gate-a-source.r.an-expired-connection-says-reconnect-once
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.gate-a-source.x.an-expired-connection-asks-once, chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate]
sources:
  - pm:request-2026-12-02-chat-flows.md "if the connection has expired, the message says Reconnect, once, and names the provider"
```

#### chat-turn.gate-a-source.r.one-gate-per-provider-per-request · One gate per provider per request, never one per link
**When** one request or batch holds several links on one provider, **the system shall** raise one gate for that provider rather than one per link, and **shall** resume with all of those links once it is answered.

```rule
id: chat-turn.gate-a-source.r.one-gate-per-provider-per-request
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.gate-a-source.x.several-links-raise-one-gate]
sources:
  - pm:request-2026-12-02-chat-flows.md "several links in one request or batch raise one gate per provider, not one per link, and the flow resumes with all of them"
  - pm:request-2026-12-02-chat-flows.md "One gate per provider per request."
```

#### chat-turn.gate-a-source.r.the-answered-gate-is-a-receipt-and-is-never-shown-again · The answered gate becomes a one-line receipt and is never raised again for that provider
**When** a gate is answered, **the system shall** leave it in the conversation as a one-line receipt saying the provider is connected, and **shall** raise no further gate for that provider.

```rule
id: chat-turn.gate-a-source.r.the-answered-gate-is-a-receipt-and-is-never-shown-again
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.gate-a-source.x.the-gate-stops-and-resumes, chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate]
sources:
  - pm:request-2026-12-02-chat-flows.md "the answered gate stays in the conversation as a one-line Connected receipt, and is never shown again for that provider"
```

What that one line looks like is chat-turn.leave-a-receipt.r.an-answered-card-becomes-one-line.

#### chat-turn.gate-a-source.r.a-place-is-confirmed-before-the-document-in-it · A channel, a direct message or an email thread is confirmed first, then the document in it
**When** the source is a channel, a direct message or an email thread, **the system shall** confirm the place first and the document in it second, as two questions in that order.

```rule
id: chat-turn.gate-a-source.r.a-place-is-confirmed-before-the-document-in-it
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.gate-a-source.x.the-place-then-the-document, chat-turn.gate-a-source.x.a-direct-message-reads-only-what-was-pointed-at]
sources:
  - pm:request-2026-12-02-chat-flows.md "Two confirmations for a channel, a DM or an email thread: the place first"
  - pm:request-2026-12-02-chat-flows.md "Two confirmations: the thread, then the document. This is what the prototype does."
```

**Why two and not one.** A channel is not a folder, and a thread's newest message is rarely the
right version, so neither the place nor the document inside it can be assumed from the other. Both
are asked on chat-turn.ask-one-question, as kind.asking-mode.one-at-a-time.

#### chat-turn.gate-a-source.r.a-direct-message-is-read-only-where-it-was-pointed · In a direct message only the document pointed at is read, and that is said first
**While** the source is a direct message, **the system shall** read only the document that was pointed at, and **shall** say that before it reads anything.

```rule
id: chat-turn.gate-a-source.r.a-direct-message-is-read-only-where-it-was-pointed
ears: state
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.gate-a-source.x.a-direct-message-reads-only-what-was-pointed-at]
sources:
  - pm:request-2026-12-02-chat-flows.md "a DM is private, so only the document pointed at is read and that is said first"
```

#### chat-turn.gate-a-source.r.the-gate-is-worded-the-same-whatever-is-behind-it · The gate says the same thing for a document in an email as for values in an email
**The system shall** word the gate the same way whatever the source holds, so a document in an email and values in an email are refused in the same words.

```rule
id: chat-turn.gate-a-source.r.the-gate-is-worded-the-same-whatever-is-behind-it
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.gate-a-source.x.one-wording-for-a-document-and-for-values]
sources:
  - pm:request-2026-12-02-chat-flows.md "It should say the same thing in both."
```

**Her own words name it a defect.** The prototype says one thing when the email holds a document
and another when it holds values, and she writes that it should say the same thing in both. The
target is one wording.

#### chat-turn.gate-a-source.r.the-gate-is-a-message-and-not-a-question-card · The gate is a message in the thread, not a question card
**The system shall** show the gate as a message in the thread with one button, and **shall not** show it as a question card.

```rule
id: chat-turn.gate-a-source.r.the-gate-is-a-message-and-not-a-question-card
ears: ubiquitous
uses: []
cases: []
states: []
status: conflict
decision: none
level: edge
questions: [q.chat-asks-gate-is-a-message-or-a-card]
examples: [chat-turn.gate-a-source.x.the-gate-stops-and-resumes]
sources:
  - pm:request-2026-12-02-chat-flows.md "For: a source the agent cannot reach yet. A message, not a card, with one Connect button that becomes Connected and resumes the flow where it stopped."
  - pm:request-2026-12-02-chat-flows.md "Connector gate. If the source cannot be reached, a message (not a card) says"
  - pm:request-2026-12-02-chat-flows.md "The connector gate is a thread message with a Connect button, not a question card, and Connect succeeds instantly with no sign-in window."
```

**Her PRD says it twice each way.** Her section 2 and her catalogue both say a message and not a
card, by design. Her prototype defects list says the gate being a thread message rather than a
question card is a defect. The two cannot both stand, so this rule is a conflict and
q.chat-asks-gate-is-a-message-or-a-card asks which she meant. The recommended option is the
message, because the catalogue is the intended behaviour where it and a flow row differ.

## 3. Examples

```example
id: chat-turn.gate-a-source.x.the-gate-stops-and-resumes
rules: [chat-turn.gate-a-source.r.the-live-connection-is-checked-before-every-read, chat-turn.gate-a-source.r.the-gate-says-it-has-read-nothing-and-assumed-nothing, chat-turn.gate-a-source.r.one-press-connects-and-the-flow-resumes-where-it-stopped, chat-turn.gate-a-source.r.the-answered-gate-is-a-receipt-and-is-never-shown-again, chat-turn.gate-a-source.r.the-gate-is-a-message-and-not-a-question-card]
case: outside
states: [chat-turn.s.running]
given:
  - a link to a document on a provider nobody in this workspace has connected
when: the flow reaches the read
then:
  - the check of the live connection says not connected, and a message in the thread says so
  - the message names the provider, says it will pick the work up where it stopped, and says it has read nothing and assumed nothing
  - pressing its one button connects the provider and the flow resumes at the read it stopped on
  - the message becomes a one-line receipt saying the provider is connected
  - no gate for that provider is raised again
proof: none
```

```example
id: chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate
rules: [chat-turn.gate-a-source.r.the-live-connection-is-checked-before-every-read, chat-turn.gate-a-source.r.a-connection-holds-for-the-whole-workspace-and-every-later-chat, chat-turn.gate-a-source.r.connected-but-this-file-is-not-shared, chat-turn.gate-a-source.r.an-expired-connection-says-reconnect-once, chat-turn.gate-a-source.r.the-answered-gate-is-a-receipt-and-is-never-shown-again]
case: who-may
states: []
given:
  - a provider connected earlier, in another conversation, whose connection has not expired, and a file shared with that account
when: a link on that provider is pasted into a new conversation
then:
  - the check says connected and the file is read straight away
  - no message of any kind is shown, not even a receipt
  - this is the call that goes ahead where the three refusals above would stop it
proof: none
```

```example
id: chat-turn.gate-a-source.x.connecting-goes-through-the-providers-sign-in
rules: [chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in]
case: outside
states: []
given:
  - a gate open for a provider that is not connected
when: the person presses its button
then:
  - the provider's own sign-in opens
  - the provider is connected only on what comes back from it
  - a sign-in the person abandons leaves the provider not connected and the gate still open
proof: none
```

```example
id: chat-turn.gate-a-source.x.a-file-that-is-not-shared-says-so
rules: [chat-turn.gate-a-source.r.connected-but-this-file-is-not-shared]
case: who-may
states: []
given:
  - a provider that is connected, and one file on it that is not shared with that account
when: the flow reaches the read
then:
  - the message says it is connected to that provider and that this file is not shared with that account
  - it says what would fix it: the owner shares it, or the person uploads a copy
  - there is nothing to press, because connecting again would change nothing
proof: none
```

```example
id: chat-turn.gate-a-source.x.an-expired-connection-asks-once
rules: [chat-turn.gate-a-source.r.an-expired-connection-says-reconnect-once]
case: time
states: []
given:
  - a provider connected long ago whose connection has expired, and two links on it in one request
when: the flow reaches the first read
then:
  - one message says the connection to that provider has expired and asks for it again, naming the provider
  - it is said once, not once per link
proof: none
```

```example
id: chat-turn.gate-a-source.x.several-links-raise-one-gate
rules: [chat-turn.gate-a-source.r.one-gate-per-provider-per-request]
case: same-time
states: [chat-turn.s.running]
given:
  - one batch holding four links on one unconnected provider and one link on a second unconnected provider
when: the flow reaches the reads
then:
  - two gates are raised, one per provider, not five
  - answering the first resumes with all four of its links
proof: none
```

```example
id: chat-turn.gate-a-source.x.the-place-then-the-document
rules: [chat-turn.gate-a-source.r.a-place-is-confirmed-before-the-document-in-it]
case: copy
states: []
given:
  - a channel tagged in the message, holding several documents
when: the flow reaches the read
then:
  - the first question confirms the place
  - only once that is answered does the second question ask which document in it
  - neither is guessed from the other
proof: none
```

```example
id: chat-turn.gate-a-source.x.a-direct-message-reads-only-what-was-pointed-at
rules: [chat-turn.gate-a-source.r.a-direct-message-is-read-only-where-it-was-pointed, chat-turn.gate-a-source.r.a-place-is-confirmed-before-the-document-in-it]
case: who-may
states: []
given:
  - a direct message with another lawyer, holding a document the person pointed at and several they did not
when: the flow reaches the read
then:
  - it says first that only the document pointed at will be read
  - the place is confirmed, then which document
  - nothing else in that conversation is read
proof: none
```

```example
id: chat-turn.gate-a-source.x.one-wording-for-a-document-and-for-values
rules: [chat-turn.gate-a-source.r.the-gate-is-worded-the-same-whatever-is-behind-it]
case: copy
states: []
given:
  - one email thread holding a document, and another holding values in its body, both on a provider that is not connected
when: the gate is raised for each
then:
  - both gates say the same thing in the same words
  - neither wording turns on what the email happens to hold
proof: none
```

```example
id: chat-turn.gate-a-source.x.each-person-connects-their-own-account
rules: [chat-turn.gate-a-source.r.a-connection-made-from-a-gate-is-the-persons-own, chat-turn.gate-a-source.r.a-connection-holds-for-the-whole-workspace-and-every-later-chat]
case: who-may
states: []
given:
  - Grace and Roger each ask for something that reads a file on the same drive, in conversations of their own
when: Grace answers her gate and connects
then:
  - the account Grace signed in with is the one her reads of that drive go through, then and later
  - no second gate is raised for Grace for that provider, in that conversation or in any later one of hers
  - Roger still gets his own gate, because Grace's connection is not his
  - what Roger's reads can reach is what his own account can reach, not what Grace's can
proof: none
```

## 4. Ripple
None: it sets no link row of this book. Where a workspace's connections are stored is not this
page's: the Outlook connection lives in settings
(dec.2026-11-01.outlook-connection-lives-in-settings), and which record holds a connection for the
other providers of these flows is q.chat-asks-gate-where-a-connection-is-stored.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to
them is chat-thread.reach.running-turn, on the conversation. A gate holds the person inside that
state at the step that stopped, which is the step the flow resumes at.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.gate-a-source.k.same-time | same-time | chat-turn.gate-a-source.r.one-gate-per-provider-per-request |
| chat-turn.gate-a-source.k.copy | copy | n/a: a gate is never copied; each request raises its own, one per provider |
| chat-turn.gate-a-source.k.outside | outside | chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in |
| chat-turn.gate-a-source.k.who-may | who-may | chat-turn.gate-a-source.r.a-connection-made-from-a-gate-is-the-persons-own |
| chat-turn.gate-a-source.k.time | time | chat-turn.gate-a-source.r.an-expired-connection-says-reconnect-once |
| chat-turn.gate-a-source.k.empty-input | empty-input | n/a: the gate takes no input; its one button is pressed or it is not, and a gate nobody answers leaves the flow stopped with nothing read (chat-turn.gate-a-source.r.the-gate-says-it-has-read-nothing-and-assumed-nothing) |
| chat-turn.gate-a-source.k.deleted-link | deleted-link | chat-turn.gate-a-source.r.connected-but-this-file-is-not-shared |
| chat-turn.gate-a-source.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.gate-a-source.k.outside-value | outside-value | q.chat-asks-gate-where-a-connection-is-stored |
| chat-turn.gate-a-source.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |
| chat-turn.gate-a-source.k.who-receives | who-receives | n/a: the gate sends nothing to anybody; it asks for a connection and reads with it |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-turn.gate-a-source.t.the-gate-message | screen.connector-gate.message | it names the provider, says it will pick the work up where it stopped, and says it has read nothing and assumed nothing | nothing has been read and nothing inferred, so the person can leave it unanswered and lose nothing; the step the flow stopped on is what resumes | chat-turn.gate-a-source.r.the-gate-says-it-has-read-nothing-and-assumed-nothing | yes |
| chat-turn.gate-a-source.t.connect-becomes-connected | screen.connector-gate.connect | Connect, which becomes Connected | it connects the provider for the whole workspace and every later chat, not only for this link, and the prototype does it with no sign-in window at all | chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in | no |
| chat-turn.gate-a-source.t.not-shared-message | screen.connector-gate.message | it says the account is connected but this file is not shared with it | nothing can be pressed here: the fix is the owner sharing the file or the person uploading a copy, and both are outside this screen | chat-turn.gate-a-source.r.connected-but-this-file-is-not-shared | no |
| chat-turn.gate-a-source.t.reconnect-message | screen.connector-gate.reconnect | Reconnect, naming the provider | the connection for that provider has run out and has to be made again, once for the whole workspace rather than once per link | chat-turn.gate-a-source.r.an-expired-connection-says-reconnect-once | yes |
| chat-turn.gate-a-source.t.one-wording-for-every-source | screen.connector-gate.message | the same words whatever the source holds | the prototype says one thing for a document in an email and another for values in an email, and her PRD says it should say the same thing in both | chat-turn.gate-a-source.r.the-gate-is-worded-the-same-whatever-is-behind-it | no |

The not-shared message tells the person to do something — ask the owner to share it, or upload a
copy — and the upload is a control on the composer, not on this message, which is why it is
marked no.

## 8. Open questions

```question
id: q.chat-asks-gate-connect-opens-a-sign-in
blocks: [chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in, chat-turn.gate-a-source.r.one-press-connects-and-the-flow-resumes-where-it-stopped]
ask: Her prototype defects say the gate's Connect succeeds instantly with no sign-in window. A real connection cannot. What happens when the person presses it, and does the flow resume on its own afterwards?
options: [the provider's own sign-in opens, and the flow resumes by itself once it comes back | the provider's own sign-in opens, and the person presses once more to resume, so a connection made for something else does not start work | the connection is made in settings only, and the gate links there rather than connecting from the thread (dec.2026-11-01.outlook-connection-lives-in-settings)]
recommended: the provider's own sign-in opens, and the flow resumes by itself once it comes back
default_if_no_answer: the provider's own sign-in opens, and the flow resumes by itself once it comes back
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-gate-is-a-message-or-a-card
blocks: [chat-turn.gate-a-source.r.the-gate-is-a-message-and-not-a-question-card]
ask: Her section 2 and her component catalogue both say the connector gate is a message in the thread and not a question card, by design. Her prototype defects list says the gate being a thread message rather than a question card is a defect. Which is it?
options: [a message in the thread with one button, as her section 2 and her catalogue have it | a question card, docked above the composer like every other question | a message, with the stop and the focus rules of a question card]
recommended: a message in the thread with one button, as her section 2 and her catalogue have it
default_if_no_answer: a message in the thread with one button, as her section 2 and her catalogue have it
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-gate-who-may-connect-a-provider
blocks: [chat-turn.gate-a-source.k.who-may]
ask: A connection made from a gate holds for the whole workspace and every later chat. Who may make one: anybody who hits the gate, or only an administrator? And whose account is it read with afterwards?
options: [anybody who hits the gate may connect, and reads go through the account that connected | only an administrator may connect, and everybody else is told to ask one | anybody may connect, but each person connects their own account and reads go through their own]
recommended: anybody may connect, but each person connects their own account and reads go through their own
default_if_no_answer: wait
door: one-way
level: main
who: [product, legal]
status: answered
answer: anybody may connect, but each person connects their own account and reads go through their own — pm:answers.md "that is a user level connection and should be done by user only". Apoorva Ankit on 2026-12-02, the recommended option, carried by dec.2026-12-02.a-connection-made-from-a-gate-is-the-persons-own. It narrows her own section 2, which had the connection holding for the whole workspace, and it agrees with what Settings decided on 2026-11-16, pm:answers.md "each signed-in person connects only their own SharePoint from Connectors"
```

```question
id: q.chat-asks-gate-where-a-connection-is-stored
blocks: [chat-turn.gate-a-source.k.outside-value]
ask: Which record holds the connection a gate makes, for each provider these flows read (a drive, Slack, Teams and the mail)? The book already puts the Outlook connection in settings (dec.2026-11-01.outlook-connection-lives-in-settings). Her PRD says a connection holds for the whole workspace and names no store.
options: [one connection record per provider per workspace, in settings, as the Outlook connection already is | one per provider per person, in settings | one per provider per workspace, held by the platform rather than by a record of ours]
recommended: one connection record per provider per workspace, in settings, as the Outlook connection already is
default_if_no_answer: one connection record per provider per workspace, in settings, as the Outlook connection already is
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```
