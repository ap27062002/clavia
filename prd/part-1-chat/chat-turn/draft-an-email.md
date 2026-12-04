---
id: chat-turn.draft-an-email
kind: action
thing: chat-turn
verb: domain
title: Draft the email a chat job asks for, as the platform's own email draft beside the chat
feature: feat.chat-flows.scope.output-email
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.build-a-deal-review-pack, chat-thread.summarise-a-contract, chat-thread.ask, chat-turn.build-a-calendar]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-thread.build-a-deal-review-pack.r.the-packs-email-says-the-high-risk-points-plainly -> chat-turn.draft-an-email.r.the-packs-email-says-the-high-risk-points-plainly]
---

# Draft the email a chat job asks for, as the platform's own email draft beside the chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-draft-an-email.md](../../answers/chat-turn-draft-an-email.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia drafts an email inside a chat reply, when a job asks for one. The deal review pack asks for
its email to the other side's contact, and the summary job for an email of the summary to a person the
lawyer names (chat-thread.summarise-a-contract). A follow-up in the chat may ask to email an issues list
(chat-thread.pull-an-issues-list). The email is the platform's own draft, shown beside the chat
(dec.2026-11-19.chat-outputs-are-platform-artifacts). Clavia never sends it.

What the whole pack does stays on chat-thread.build-a-deal-review-pack. Every claim in the email names its
clause, as canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on says for every output.

## 2. Rules

#### chat-turn.draft-an-email.r.the-packs-email-says-the-high-risk-points-plainly · The pack's email says the high-risk points in plain language and asks for the redline to be attached
**The system shall** write the pack's email with the high-risk points in plain language, saying that the rest are explained in the margin of the redline, and **shall** remind the person to attach the redline from Export, because the email carries no attachment of its own.

```rule
id: chat-turn.draft-an-email.r.the-packs-email-says-the-high-risk-points-plainly
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened, chat-turn.draft-an-email.x.a-pack-gets-its-email]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.4 Email body lists the high-risk points in plain language and says the rest are explained in the margin. It reminds the user to attach the redline from Export."
```

**The reminder is there because the send is not real.** For v1 the email surface opens the mail app
with the draft in it and attaches nothing, which is the PM's own non-goal, so the person carries
the redline across by hand. When a real send is built the reminder is what should go.

#### chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends · An email is a draft beside the chat, and only the person sends it
**When** an email is drafted, **the system shall** keep it as the platform's own email draft, which opens beside the chat when its card is pressed, addressed to the other side's contact, where the person edits To, Cc, the subject and the body, and **shall not** send it: it leaves only when the person presses Send.

```rule
id: chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-03.a-job-email-goes-out-through-a-mailbox-connected-for-the-person
questions: [q.canvas-what-an-email-a-job-drafts-holds, q.chat-turn-which-chat-shows-the-outputs]
examples: [chat-turn.draft-an-email.x.the-person-sends-the-email]
proofs: []
sources:
  - pm:answers.md "the person presses Send on the platform's draft, and it goes through a mailbox connected for them"
  - pm:answers.md "the pack's email waits on its card; an email a follow-up asks for opens by itself beside the chat"
  - pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it"
  - pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it"
  - pm:request-2026-11-18-chat-prd.md "email to the counterparty contact"
  - pm:request-2026-11-18-chat-prd.md "a short answer in chat, a card for each output, and the output open on the right, ready to edit, export, send or tag."
```

**Who presses Send, and through which mailbox, is the PM's one-way door**,
q.chat-thread-a-job-email-is-really-sent. The platform's email draft can be sent only through a mailbox
connected to the agent, so it cannot open the person's own mail app as the PRD's v1 does. Where the
contact's address comes from, and what To says when the job does not know it, is
q.canvas-what-an-email-a-job-drafts-holds.

#### chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named · A summary is emailed to the person the lawyer names
**When** a person asks for a summary to be emailed to a person they name, **the system shall** draft an email to that person with the summary.

```rule
id: chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-turn-draft-an-email-what-a-summarys-email-holds]
examples: [chat-turn.draft-an-email.x.a-summary-is-emailed]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-7.4 Follow-up: email the summary to a named person."
```

**This rule says only that the draft is made.** Who sends it, how, and to whom is the one-way door
q.chat-thread-a-job-email-is-really-sent, on chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends.
How the summary goes in the email, and where the named person's address comes from, is
q.chat-turn-draft-an-email-what-a-summarys-email-holds.

#### chat-turn.draft-an-email.r.an-issues-list-can-be-emailed · A follow-up in the chat may ask for an issues list to be emailed, and Clavia drafts the email
**When** a person asks in the chat to email an issues list, **the system shall** draft an email of that list.

```rule
id: chat-turn.draft-an-email.r.an-issues-list-can-be-emailed
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
feature: feat.chat-flows.scope.job-issues-list
questions: [q.canvas-what-an-email-a-job-drafts-holds]
examples: [chat-turn.draft-an-email.x.an-issues-list-is-emailed]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "email or export it"
```

**Where the draft is shown, who sends it, what it holds and who it goes to are not decided here.** How every
draft is shown and sent is chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, which waits on its own questions. What its body says, and what To says
when the job does not know the person, is q.canvas-what-an-email-a-job-drafts-holds. Who sends it, and
how, is q.chat-thread-a-job-email-is-really-sent.

## 3. Examples

```example
id: chat-turn.draft-an-email.x.a-pack-gets-its-email
rules: [chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email, chat-turn.draft-an-email.r.the-packs-email-says-the-high-risk-points-plainly]
case: outside
states: []
given:
  - a redline with nine changes, two of them high risk
when: she asks for the deal review pack
then:
  - the agent's tool list holds the email tool, switched on, so the pack's email is drafted
  - the agent drafts an email to the other side's contact
  - the body gives the two high-risk points in plain words, and says the rest are explained in the margin
  - it reminds her to attach the redline from Export
  - read back: opening the email's card later shows the same draft
proof: none
```

```example
id: chat-turn.draft-an-email.x.the-person-sends-the-email
rules: [chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends]
case: outside
states: []
given:
  - the pack's email, open beside the chat, addressed to the other side's contact
when: the lawyer adds a colleague in Cc, changes the subject, and presses Send
then:
  - nothing was sent before she pressed Send
  - the email goes with her Cc and her subject
  - read back: the draft beside the chat shows her Cc and her subject
proof: none
```

```example
id: chat-turn.draft-an-email.x.a-summary-is-emailed
rules: [chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email, chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named]
case: outside
states: []
given:
  - a summary of an NDA, written in this conversation
when: the lawyer asks for it to be emailed to Priya Shah in Sales
then:
  - the agent's tool list holds the email tool, switched on, so the email is drafted
  - a draft is made, addressed to Priya Shah, and it carries the summary
  - nothing is sent by the agent
  - read back: the draft is addressed to Priya Shah
proof: none
```

```example
id: chat-turn.draft-an-email.x.an-issues-list-is-emailed
rules: [chat-turn.draft-an-email.r.an-issues-list-can-be-emailed]
case: outside
states: []
given:
  - an issues list pulled from an NDA, open beside the chat as a table
when: the lawyer asks in the chat to email the issues list
then:
  - Clavia drafts an email of the issues list
  - read back: opening the email's card later shows the same draft
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The email is a platform record. The card that opens it is the
reply's own (chat-turn.f.artifact); the four cards of one reply, and the ids they hold, are kept with the conversation and erased with it, by dec.2026-12-03.an-output-lives-and-dies-with-its-conversation.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. The jobs that start this have that row
(chat-thread.build-a-deal-review-pack~chat-turn.s.running and chat-thread.summarise-a-contract~chat-turn.s.running),
and so does the issues list (chat-thread.pull-an-issues-list~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.draft-an-email.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.draft-an-email.k.copy | copy | n/a: an email draft is never copied; a change is made in the same draft |
| chat-turn.draft-an-email.k.outside | outside | q.chat-thread-a-job-email-is-really-sent |
| chat-turn.draft-an-email.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.draft-an-email.k.time | time | n/a: nothing turns on a date or a timer; the draft waits until the person sends it |
| chat-turn.draft-an-email.k.empty-input | empty-input | n/a: each job that starts it answers its own empty input. The pack's is q.chat-thread-build-a-deal-review-pack-nothing-to-build-from. A summary's email is offered on a summary's reply (chat-thread.summarise-a-contract.r.a-summary-reply-carries-the-summary-and-its-source); one asked for in words with no summary in the conversation is q.chat-turn-draft-an-email-what-a-summarys-email-holds |
| chat-turn.draft-an-email.k.deleted-link | deleted-link | n/a: it drafts from the review state the pack hands it at that moment (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state), or from the issues list it is asked to email, and reads nothing later. A review changed or gone afterwards leaves the draft as it was (chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves). A summary's email carries the summary as it stands when the email is drafted |
| chat-turn.draft-an-email.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.draft-an-email.k.outside-value | outside-value | q.chat-thread-a-job-email-is-really-sent |
| chat-turn.draft-an-email.k.who-receives | who-receives | q.chat-thread-a-job-email-is-really-sent |
| chat-turn.draft-an-email.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |

## 7. Screen text that must match
None: the email's words are what the rules above say it holds. The draft's own controls are the
platform's.

## 8. Open questions

```question
id: q.chat-turn-draft-an-email-what-a-summarys-email-holds
blocks: [chat-turn.draft-an-email.r.a-summary-is-emailed-to-the-person-named, chat-turn.draft-an-email.k.empty-input]
ask: The PRD says a summary can be emailed to a named person (R-7.4), and says nothing of how. The platform's email draft has To, Cc, Bcc, a subject, a body, and attachments, where an attachment is a file the platform's other tools made. How does the summary go, where does the named person's address come from, and what if the person asks for it with no summary in the conversation?
options: [the summary's document is attached and the body says what it is; To holds the person's address when the app knows them, and only their name when it does not, for the lawyer to fill in; with no summary, the reply says there is no summary to send yet | the summary's words go in the body, with no attachment; the rest the same]
recommended: the summary's document is attached and the body says what it is; To holds the person's address when the app knows them, and only their name when it does not, for the lawyer to fill in; with no summary, the reply says there is no summary to send yet
default_if_no_answer: the summary's document is attached and the body says what it is; To holds the person's address when the app knows them, and only their name when it does not, for the lawyer to fill in; with no summary, the reply says there is no summary to send yet
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

Its other questions are not its own. Who sends the email is q.chat-thread-a-job-email-is-really-sent, and what it must never
hold is q.chat-thread-what-a-job-sends-out-must-not-hold, both asked once for every job on
[chat-thread/00-about.md](../chat-thread/00-about.md).

```question
id: q.chat-turn-draft-an-email-when-a-job-email-opens
blocks: [chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends]
ask: The PRD says the pack's email waits on its card (R-2.2). It says nothing for the email of a summary or of an issues list, which a follow-up asks for. Does every job's email wait on its card, or does a follow-up's email open by itself beside the chat? (Left open by the book review, finding r3.01.)
options: [the pack's email waits on its card; an email a follow-up asks for opens by itself beside the chat | every email waits on its card]
recommended: the pack's email waits on its card; an email a follow-up asks for opens by itself beside the chat
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "the pack's email waits on its card; an email a follow-up asks for opens by itself beside the chat": Apoorva Ankit, 2026-12-03, the recommended option. Carried by dec.2026-12-03.an-output-the-person-asked-for-opens-by-itself
```
