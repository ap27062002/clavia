---
id: legal-review-chat.home-small-talk
kind: action
thing: legal-review-chat
verb: domain
title: Reply to a greeting, an open ask, thanks or anything else on Home
feature: feat.review-table-start.scope.home-messages
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Reply to a greeting, an open ask, thanks or anything else on Home

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-home-small-talk.md](../../answers/legal-review-chat-home-small-talk.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
On Home a person sends a greeting, an open ask, thanks or an "ok", or a message no Home job and no review-table path
fits. Clavia replies in the chat and changes nothing. These are rows 1 to 4 and 12 of kind.review-home-message. For a
Legal person the greeting names review tables; a Non-legal person is never told of review tables, and Home answers
them as it does today (legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages). Home keeps its other chat
jobs (dec.2026-11-30.home-adds-the-review-table-paths): the "can't help" line of row 12 comes only once nothing else
fits. The reply is part-1's message (chat-thread.ask); this page writes nothing of its own. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.home-small-talk.r.a-greeting-says-what-clavia-does · A greeting on Home says what Clavia does and offers three starts
**When** a Legal person sends a greeting that asks nothing ("hi", "good morning") on Home, **the system shall** reply with the three paragraphs of legal-review-chat.home-small-talk.t.greeting, with the person's first name, and offer three suggestions: Analyse my files in a review table, Which contracts renew in the next 90 days? and Summarise the <counterparty> agreement, the last naming a real counterparty the person can open.

```rule
id: legal-review-chat.home-small-talk.r.a-greeting-says-what-clavia-does
ears: event
uses: [chat-turn.f.suggest]
cases: []
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.home-small-talk.x.grace-says-good-morning]
sources:
  - pm:request-2026-11-30-review-tables.md "Hi <First name>. I can find documents in the Repository, answer questions about them, and draft from what they say."
  - pm:request-2026-11-30-review-tables.md "For work across many documents, I set up a review table: one row per document and one column per question, with every answer linked to the clause it comes from."
  - pm:request-2026-11-30-review-tables.md "Analyse my files in a review table"
  - pm:request-2026-11-30-review-tables.md "(a real counterparty the person can open)"
```

#### legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open · The Summarise suggestion names a counterparty the person may open
**When** the greeting's third suggestion is offered, **the system shall** fill <counterparty> with a real counterparty of a Repository document the person may open; **if** they may open none, **then the system shall** leave that suggestion out.

```rule
id: legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open
ears: event
uses: [chat-turn.f.suggest, legal-repository-document.c.may-use]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.home-small-talk.x.grace-says-good-morning, legal-review-chat.home-small-talk.x.a-new-admin-with-no-documents]
sources:
  - pm:request-2026-11-30-review-tables.md "Summarise the <counterparty> agreement"
  - pm:request-2026-11-30-review-tables.md "Leave it out (Rec.)"
```

#### legal-review-chat.home-small-talk.r.an-open-ask-is-the-greeting-without-hi · An open ask gets the greeting without its Hi
**When** a Legal person sends an open ask ("what can you do", "help") on Home, **the system shall** reply as for a greeting, the same paragraphs and suggestions, without Hi <name>. (legal-review-chat.home-small-talk.t.open-ask).

```rule
id: legal-review-chat.home-small-talk.r.an-open-ask-is-the-greeting-without-hi
ears: event
uses: [chat-turn.f.suggest]
cases: []
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.home-small-talk.x.grace-says-good-morning]
sources:
  - pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 2"
  - pm:request-2026-11-30-review-tables.md "The same, without "
```

#### legal-review-chat.home-small-talk.r.thanks-and-ok-on-home · Thanks and ok on Home get one line each
**When** a Legal person on Home thanks Clavia or says ok, sure or got it, **the system shall** answer in one line, legal-review-chat.home-small-talk.t.thanks for thanks and legal-review-chat.home-small-talk.t.ok for the rest, about the person's contracts rather than a table; nothing changes.

```rule
id: legal-review-chat.home-small-talk.r.thanks-and-ok-on-home
ears: event
uses: [chat-thread.f.messages]
cases: []
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.home-small-talk.x.grace-says-good-morning]
sources:
  - pm:request-2026-11-30-review-tables.md "You’re welcome. Ask me anything else about your contracts."
  - pm:request-2026-11-30-review-tables.md "Okay. Ask me anything about your contracts when you’re ready."
```

#### legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits · The can't-help line only when no Home job and no review-table path fits
**When** a Legal person's message on Home fits none of Home's own chat jobs (part-1's kind.chat-job) and none of rows 1 to 11 of kind.review-home-message, **the system shall** reply with legal-review-chat.home-small-talk.t.cant-help-with-that-one, then the other two paragraphs of the greeting and its suggestions; a message any Home job fits runs that job instead, and part-1's own fallback (chat-thread.ask.r.the-fallback-says-it-found-nothing) is not said to them in its place.

```rule
id: legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits
ears: event
uses: [chat-thread.f.messages, chat-turn.f.suggest]
cases: []
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.home-small-talk.x.a-poem-on-home, legal-review-chat.home-small-talk.x.a-memo-is-a-home-job]
sources:
  - pm:request-2026-11-30-review-tables.md "I can’t help with that one, but I can find documents in the Repository, answer questions about them, and draft from what they say."
  - pm:request-2026-11-30-review-tables.md " line is said only when nothing else fits."
```

The order between Home's jobs and this list is part-1's (chat-thread.ask.r.review-table-paths-join-home-for-legal-people,
rt-crosspart): Home's jobs keep running as they do, the review-table paths are added, and row 12 is the last word.

#### legal-review-chat.home-small-talk.r.a-non-legal-greeting-leaves-out-review-tables · A Non-legal person's replies on Home leave out review tables
**While** the person on Home is Non-legal, **the system shall** say nothing about review tables in any reply, unless they ask (legal-review-chat.answer-a-non-legal-person), and never offer the suggestion Analyse my files in a review table; the review-table greeting and can't-help line of this page are a Legal person's (legal-review-chat.home-small-talk.r.a-greeting-says-what-clavia-does, legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits), and what a Non-legal person gets in their place is legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages.

```rule
id: legal-review-chat.home-small-talk.r.a-non-legal-greeting-leaves-out-review-tables
ears: state
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.home-small-talk.x.helen-says-hi, legal-review-chat.home-small-talk.x.grace-says-good-morning]
sources:
  - pm:request-2026-11-30-review-tables.md "It says nothing about review tables, unless asked; then: "
  - pm:request-2026-11-30-review-tables.md "- Clavia never offers a review table, never shows the card of B2.3 and never builds a table for them."
```

#### legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages · What Home says to a Non-legal person's greeting, thanks or unmatched message
**While** the person on Home is Non-legal, **the system shall** answer their greeting, open ask, thanks, ok and any message nothing fits as part-1's Home answers them today (chat-thread.ask), with part-1's own fallback when nothing fits (chat-thread.ask.r.the-fallback-says-it-found-nothing), and none of B2.1's rows 1 to 4 and 12 replies.

```rule
id: legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages
ears: state
uses: [legal-review-table.c.may-see, chat-thread.f.messages]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.home-small-talk.x.helen-says-hi]
sources:
  - pm:request-2026-11-30-review-tables.md "As Home does today (Recommended)"
  - pm:request-2026-11-30-review-tables.md "their greeting gets Home's normal reply, with nothing about review tables."
  - pm:request-2026-11-30-review-tables.md "Home keeps its other jobs; B2.1 adds the review-table paths"
  - pm:request-2026-11-30-review-tables.md "It says nothing about review tables, unless asked; then: "
```

Hitansh Chandra answered q.legal-review-chat-what-home-says-to-a-non-legal-person on 2026-11-30 with the
recommended option: pm:request-2026-11-30-review-tables.md "As Home does today (Recommended)". The plan check adds
B2.1's paths to Home and replaces none of its jobs, and B2.4 gives a Non-legal person no greeting of its own, so a
Non-legal person's greeting, thanks, ok or unmatched message gets Home's normal reply, with nothing about review tables.

## 3. Examples

```example
id: legal-review-chat.home-small-talk.x.grace-says-good-morning
rules: [legal-review-chat.home-small-talk.r.a-greeting-says-what-clavia-does, legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open, legal-review-chat.home-small-talk.r.an-open-ask-is-the-greeting-without-hi, legal-review-chat.home-small-talk.r.thanks-and-ok-on-home, legal-review-chat.home-small-talk.r.a-non-legal-greeting-leaves-out-review-tables]
case: happy path
states: []
given:
  - Grace Coleman, Legal Senior, may open the Brightline Hosting master agreement in the Repository
when: Grace sends "good morning", then "what can you do", then "thanks", then "sure"
then:
  - Clavia replies Hi Grace. I can find documents in the Repository, answer questions about them, and draft from what they say. then the review-table paragraph, then Where would you like to start?
  - the suggestions are Analyse my files in a review table, Which contracts renew in the next 90 days?, Summarise the Brightline Hosting agreement
  - the open ask gets the same without Hi Grace.; thanks gets You’re welcome. Ask me anything else about your contracts.; sure gets Okay. Ask me anything about your contracts when you’re ready.
proof: none
```

```example
id: legal-review-chat.home-small-talk.x.a-new-admin-with-no-documents
rules: [legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open]
case: empty-input
states: []
given:
  - the company's Repository is empty; Nadia, Legal Admin, has just joined
when: Nadia sends "hi" on Home
then:
  - the greeting shows, with two suggestions, Analyse my files in a review table and Which contracts renew in the next 90 days?; no Summarise suggestion shows, with a made-up counterparty or with none
proof: none
```

```example
id: legal-review-chat.home-small-talk.x.a-poem-on-home
rules: [legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits]
case: bad input
states: []
given:
  - Grace is on Home; no Home job writes poems
when: Grace sends "write me a poem about autumn"
then:
  - Clavia replies I can’t help with that one, but I can find documents in the Repository, answer questions about them, and draft from what they say. then the review-table paragraph, Where would you like to start? and the three suggestions
proof: none
```

```example
id: legal-review-chat.home-small-talk.x.a-memo-is-a-home-job
rules: [legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits]
case: happy path
states: []
given:
  - Grace is on Home with the Kestrel agreement attached
when: Grace sends "write a memo on this document"
then:
  - Home's own memo job runs (chat-thread.write-a-memo-on-a-document); the can't-help line is not said
proof: none
```

```example
id: legal-review-chat.home-small-talk.x.helen-says-hi
rules: [legal-review-chat.home-small-talk.r.a-non-legal-greeting-leaves-out-review-tables, legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages]
case: who-may
states: []
given:
  - Helen Marsh, the CFO, is Non-legal
when: Helen sends "hi" on Home, then "write me a poem"
then:
  - neither reply names review tables, and neither offers Analyse my files in a review table
  - part-1's Home answers the hi as it does today, and the poem gets part-1's fallback, not I can’t help with that one…
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.home-small-talk.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.home-small-talk.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.home-small-talk.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.home-small-talk.k.who-may | who-may | legal-review-chat.home-small-talk.r.a-non-legal-greeting-leaves-out-review-tables |
| legal-review-chat.home-small-talk.k.server-check | server-check | legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open |
| legal-review-chat.home-small-talk.k.time | time | n/a: the greeting is the same at any hour; good morning is only one way to greet |
| legal-review-chat.home-small-talk.k.empty-input | empty-input | legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open |
| legal-review-chat.home-small-talk.k.deleted-link | deleted-link | legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open |
| legal-review-chat.home-small-talk.k.changed-while-open | changed-while-open | n/a: on Home no table is open beside the chat, so no other write changes what it answers |
| legal-review-chat.home-small-talk.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.home-small-talk.k.read-cap | read-cap | n/a: it reads one counterparty name for one suggestion, never a list of rows |
| legal-review-chat.home-small-talk.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.home-small-talk.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.home-small-talk.t.greeting | screen.bot-turn | Hi <First name>. I can find documents in the Repository, answer questions about them, and draft from what they say. / For work across many documents, I set up a review table: one row per document and one column per question, with every answer linked to the clause it comes from. / Where would you like to start? | three paragraphs, then three suggestions; the first suggestion opens the review-table path for the files the person adds, the third names a counterparty they may open | legal-review-chat.home-small-talk.r.a-greeting-says-what-clavia-does | n/a: no code yet |
| legal-review-chat.home-small-talk.t.open-ask | screen.bot-turn | the greeting's paragraphs, without Hi <name>. | the same suggestions as the greeting | legal-review-chat.home-small-talk.r.an-open-ask-is-the-greeting-without-hi | n/a: no code yet |
| legal-review-chat.home-small-talk.t.thanks | screen.bot-turn | You’re welcome. Ask me anything else about your contracts. | one line; nothing changes | legal-review-chat.home-small-talk.r.thanks-and-ok-on-home | n/a: no code yet |
| legal-review-chat.home-small-talk.t.ok | screen.bot-turn | Okay. Ask me anything about your contracts when you’re ready. | one line; nothing changes | legal-review-chat.home-small-talk.r.thanks-and-ok-on-home | n/a: no code yet |
| legal-review-chat.home-small-talk.t.cant-help-with-that-one | screen.bot-turn | I can’t help with that one, but I can find documents in the Repository, answer questions about them, and draft from what they say. | said only once no Home job and no review-table path fits; the greeting's other two paragraphs and its suggestions follow | legal-review-chat.home-small-talk.r.cant-help-only-when-nothing-else-fits | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-what-home-says-to-a-non-legal-person
blocks: [legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages]
ask: B2.1's greeting, open-ask, thanks, ok and can't-help replies are added to Home with the review-table paths. A Non-legal person is never told of review tables, and the request gives them no greeting of their own. What does Home say when a Non-legal person says hi, thanks, or sends something nothing fits?
options: [as part-1's Home answers them today: Home's own jobs, and part-1's fallback when nothing fits; none of B2.1's replies (recommended) | B2.1's replies without review tables: the greeting's first paragraph, Where would you like to start? and the other two suggestions; thanks and ok as B2.1; the can't-help line with the first paragraph]
recommended: as part-1's Home answers them today: Home's own jobs, and part-1's fallback when nothing fits; none of B2.1's replies
default_if_no_answer: as part-1's Home answers them today: Home's own jobs, and part-1's fallback when nothing fits; none of B2.1's replies
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "As Home does today (Recommended)": Hitansh Chandra, 2026-11-30, the recommended option; their greeting gets Home's normal reply, with nothing about review tables, carried into legal-review-chat.home-small-talk.r.a-non-legal-persons-home-messages
```

```question
id: q.legal-review-chat-home-no-counterparty-to-suggest
blocks: [legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open]
ask: The Home greeting suggests Summarise the <counterparty> agreement with a real counterparty the person can open. When they can open no Repository document, what is offered?
options: [leave that suggestion out; the greeting offers the other two (recommended) | offer Summarise an agreement with no name | offer another fixed suggestion in its place]
recommended: leave that suggestion out; the greeting offers the other two
default_if_no_answer: leave that suggestion out; the greeting offers the other two
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Leave it out (Rec.)": Hitansh Chandra, 2026-11-30, answering this question in chat; the recommended option: leave that suggestion out; the greeting offers the other two, carried into legal-review-chat.home-small-talk.r.the-counterparty-suggestion-is-one-they-may-open
```
