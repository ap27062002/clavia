---
id: legal-review-chat.draft
kind: action
thing: legal-review-chat
verb: domain
title: Draft a notice or an email from a contract's answers, on Home or beside a table
feature: feat.review-table-chat-answers.scope.drafts
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-answer, legal-review-row, legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Draft a notice or an email from a contract's answers, on Home or beside a table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-draft.md](../../answers/legal-review-chat-draft.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal person asks Clavia for a draft to a counterparty: a notice of non-renewal, or an email about a term (row 7
of kind.review-home-message on Home; row 10 of kind.review-table-message beside a table). On Home Clavia drafts from
that counterparty's document with no table. Beside a table it reads the answers it needs from the table, and for any
it lacks reads the document, without adding a column. The draft is in Clavia's reply, for the person to edit and send
themselves: nothing is sent. The reply is part-1's message (chat-thread.ask); this page writes nothing of its own.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight · A draft asked on Home is drafted from that document, with no table
**When** a Legal person on Home asks for a draft to one counterparty ("Draft a non-renewal notice to Kestrel Freight"), **the system shall** draft it from that counterparty's Repository document, and make no table and no column.

```rule
id: legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight
ears: event
uses: [legal-repository-document.f.counterparty, legal-repository-document.c.may-use]
cases: []
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.draft.x.kestrel-notice-from-home]
sources:
  - pm:request-2026-11-30-review-tables.md " from Home is drafted from that document with no table (B6.9)."
```

#### legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal · Beside a table, a draft reads the answers it needs from the table
**When** a person beside a table asks for a draft to a counterparty in the table, **the system shall** read the answers the draft needs from that counterparty's row: for a notice of non-renewal its Renewal date and Notice period, for an email about a term the column for that term (the cap for a liability cap).

```rule
id: legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.citations, legal-review-row.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.draft.x.brightline-notice-in-the-table]
sources:
  - pm:request-2026-11-30-review-tables.md "): Clavia reads the answers it needs from the table (Renewal date, Notice period; the cap) and, for any it lacks, reads the document without adding a column."
```

#### legal-review-chat.draft.r.table-chat-draft-reads-answers-needs · A draft never adds a column; a missing one is read from the document
**If** an answer a draft needs has no column in the table, **then the system shall** read it from the counterparty's document, citing the clause, and add no column and offer none.

```rule
id: legal-review-chat.draft.r.table-chat-draft-reads-answers-needs
ears: unwanted
uses: [legal-review-column.f.table, legal-review-row.f.file]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.draft.x.kestrel-email-about-the-cap, legal-review-chat.draft.x.brightline-notice-in-the-table]
sources:
  - pm:request-2026-11-30-review-tables.md "- In a table's chat, a draft reads the answers it needs from the table; when a column it needs is missing it reads the document without adding one (B6.9)."
```

#### legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under · A notice of non-renewal: the lead line, then the notice, without our own deadline
**When** the draft is a notice of non-renewal, **the system shall** begin with legal-review-chat.draft.t.notice-of-non-renewal, naming the counterparty and the renewal clause, then give the notice in the words of legal-review-chat.draft.t.notice-letter, filled from the answers (the type, the start date, the clause, the renewal date) and signed with the asker's name; our own notice deadline is left out of the letter.

```rule
id: legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under
ears: event
uses: [legal-review-answer.f.value]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.draft.x.brightline-notice-in-the-table]
sources:
  - pm:request-2026-11-30-review-tables.md "Here is a notice of non-renewal to <counterparty>, under clause <n>. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it."
  - pm:request-2026-11-30-review-tables.md "We refer to the <type> between us and <counterparty> dated <start>. In accordance with clause <n>, we give notice that we do not wish the agreement to renew at the end of the current term, on <renewal date>."
  - pm:request-2026-11-30-review-tables.md " Our own deadline is left out of the letter."
```

#### legal-review-chat.draft.r.email-draft-counterparty-edit-before-send · An email: the lead line, then Subject, greeting, the points with their clauses, a closing
**When** the draft is an email, **the system shall** begin with legal-review-chat.draft.t.a-draft-to, then give a Subject, a greeting, the points asked about each with its clause, and a closing.

```rule
id: legal-review-chat.draft.r.email-draft-counterparty-edit-before-send
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.citations]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.draft.x.kestrel-email-about-the-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "Here is a draft to <counterparty>. Edit it before you send it."
  - pm:request-2026-11-30-review-tables.md " then Subject, greeting, the points with their clauses, a closing."
```

#### legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says · An answer drafted from that is not verified is said, with its clause
**When** an answer a draft is made from is not verified, **the system shall** say so in the message with the clause to check (legal-review-chat.draft.t.not-verified-check-the-clause), one sentence for each such answer, and for a term read straight from the document with no column, I read <term> from clause <n>; it isn’t in the table, so nobody has verified it.; **when** every answer it drafts from is verified, it says nothing of it.

```rule
id: legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says
ears: event
uses: [legal-review-answer.f.review-state, legal-review-answer.f.citations]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.draft.x.brightline-notice-in-the-table]
sources:
  - pm:request-2026-11-30-review-tables.md "The renewal date isn’t verified yet; check clause 14.2 before you send it."
```

An answer read from the document with no cell (legal-review-chat.draft.r.table-chat-draft-reads-answers-needs) has no
review state and is never verified; the message says so in our words, after the request's not-verified line (the PM's
answer for group 1, Hitansh Chandra, 2026-11-30, to q.legal-review-chat-draft-from-a-document-not-a-cell).

#### legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due · A draft to several: one per counterparty, up to 5; more asks first
**When** a draft is asked for several counterparties ("a renewal reminder for the ones due in December"), **the system shall** write one draft per counterparty for up to 5; **if** there are more than 5, **then the system shall** first ask legal-review-chat.draft.t.n-drafts on a confirm card (kind.review-table-card.confirm-card: Write N drafts (Recommended), Cancel), and write them one per counterparty in this chat only after Write N drafts; Cancel says Cancelled. No drafts were written. and writes none.

```rule
id: legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due
ears: event
uses: [legal-review-row.f.name, legal-review-answer.f.value]
cases: [too many]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.draft.x.fourteen-due-in-december]
sources:
  - pm:request-2026-11-30-review-tables.md ": one draft per counterparty, up to 5; more: "
  - pm:request-2026-11-30-review-tables.md "That’s 14 drafts. I’ll write them one per counterparty in this chat. Go ahead?"
  - pm:request-2026-11-30-review-tables.md " (card: Write 14 drafts"
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

#### legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example · No counterparty named: Clavia asks which contract
**If** a draft is asked for and no counterparty is named, and none is the last one listed (conv.review-table-chat.r.chat-forgiving-typos-home-table-chats), **then the system shall** write no draft and reply with legal-review-chat.draft.t.which-contract.

```rule
id: legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example
ears: unwanted
uses: [chat-thread.f.messages]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.draft.x.draft-an-email-to-who, legal-review-chat.draft.x.kestrel-email-about-the-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract."
```

#### legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy · Nothing is sent; a draft is copied with the message's Copy
**The system shall** send no draft to anyone; the person copies it with the message's own Copy (part-1's) and sends it themselves (conv.review-table-chat.r.send-anything-anyone-drafts-person-send).

```rule
id: legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy
ears: ubiquitous
uses: [chat-thread.f.messages]
cases: [outside]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.draft.x.kestrel-email-about-the-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "- Nothing is sent; drafts are copied with the message's Copy."
```

## 3. Examples

```example
id: legal-review-chat.draft.x.kestrel-notice-from-home
rules: [legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight]
case: happy path
states: []
given:
  - Kestrel Freight's supplier agreement is in the Repository; Grace Coleman is on Home
when: Grace sends "Draft a non-renewal notice to Kestrel Freight"
then:
  - the reply opens Here is a notice of non-renewal to Kestrel Freight, under clause 12.2. … then the notice, read from that document
  - no table and no column are made
proof: none
```

```example
id: legal-review-chat.draft.x.brightline-notice-in-the-table
rules: [legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal, legal-review-chat.draft.r.table-chat-draft-reads-answers-needs, legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under, legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says]
case: happy path
states: [legal-review-answer.s.not-yet-verified]
given:
  - Supplier renewals has Brightline Hosting's Renewal date 1 Mar 2027 (not verified, clause 14.2), Notice period 90 days (verified) and Notice deadline 1 Dec 2026
when: Matt Rivera sends "Draft a non-renewal notice to Brightline"
then:
  - the reply opens Here is a notice of non-renewal to Brightline Hosting, under clause 14.2. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it.
  - the notice's Subject is Notice of non-renewal – Master Agreement; its body names 1 Mar 2027 and signs Kind regards, Matt Rivera; 1 Dec 2026 does not appear in it
  - the message adds The renewal date isn’t verified yet; check clause 14.2 before you send it.
proof: none
```

```example
id: legal-review-chat.draft.x.kestrel-email-about-the-cap
rules: [legal-review-chat.draft.r.email-draft-counterparty-edit-before-send, legal-review-chat.draft.r.table-chat-draft-reads-answers-needs, legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy, legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example]
case: happy path
states: []
given:
  - Supplier renewals has no Liability cap column; Kestrel Freight is a row
when: Matt sends "write an email to Kestrel about the liability cap", then presses Copy under the reply
then:
  - the reply opens Here is a draft to Kestrel Freight. Edit it before you send it. then a Subject, a greeting, the cap with clause 11.3 read from the document, and a closing
  - no column is added and nothing is sent; Copy puts the draft on Matt's clipboard
proof: none
```

```example
id: legal-review-chat.draft.x.fourteen-due-in-december
rules: [legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due]
case: too many
states: []
given:
  - 14 counterparties of Supplier renewals have a notice deadline in December
when: Matt sends "a renewal reminder for the ones due in December", then presses Write 14 drafts
then:
  - before any draft, a card asks That’s 14 drafts. I’ll write them one per counterparty in this chat. Go ahead? with Write 14 drafts and Cancel
  - after Write 14 drafts, 14 drafts follow in the chat, one per counterparty; with 4 due instead, the 4 drafts come at once with no card
proof: none
```

```example
id: legal-review-chat.draft.x.draft-an-email-to-who
rules: [legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example]
case: empty-input
states: []
given:
  - nothing has been listed in this chat yet
when: Grace sends "draft an email about the liability cap"
then:
  - Clavia replies Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract.
  - no draft is written
proof: none
```

## 4. Ripple
None: a draft changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.draft.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.draft.k.copy | copy | legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy |
| legal-review-chat.draft.k.outside | outside | legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy |
| legal-review-chat.draft.k.who-may | who-may | conv.review-table-chat.r.a-review-person-cites-only-their-rows |
| legal-review-chat.draft.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.draft.k.time | time | n/a: the notice states the renewal date read from the contract; it works out no date from today, and our own deadline is left out |
| legal-review-chat.draft.k.empty-input | empty-input | legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example |
| legal-review-chat.draft.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-chat.draft.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.draft.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.draft.k.read-cap | read-cap | legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due |
| legal-review-chat.draft.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.draft.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.draft.t.notice-of-non-renewal | screen.bot-turn | Here is a notice of non-renewal to <counterparty>, under clause <n>. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it. | the lead line over the notice; nothing is sent, and the person edits and copies the draft (screen.bot-turn.copy) | legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under | n/a: no code yet |
| legal-review-chat.draft.t.notice-letter | screen.bot-turn | Subject: Notice of non-renewal – <document type> / Dear <counterparty> team, / We refer to the <type> between us and <counterparty> dated <start>. In accordance with clause <n>, we give notice that we do not wish the agreement to renew at the end of the current term, on <renewal date>. / Please confirm that you have received this notice. / Kind regards, <your name> | filled from the counterparty's answers and signed with the asker's name; our own notice deadline is never in it | legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under | n/a: no code yet |
| legal-review-chat.draft.t.a-draft-to | screen.bot-turn | Here is a draft to <counterparty>. Edit it before you send it. | the lead line over an email: Subject, greeting, the points with their clauses, a closing; nothing is sent | legal-review-chat.draft.r.email-draft-counterparty-edit-before-send | n/a: no code yet |
| legal-review-chat.draft.t.not-verified-check-the-clause | screen.bot-turn | The renewal date isn’t verified yet; check clause 14.2 before you send it. | one such sentence per answer drafted from that is not verified, with that answer's clause | legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says | n/a: no code yet |
| legal-review-chat.draft.t.n-drafts | screen.question-card | That’s 14 drafts. I’ll write them one per counterparty in this chat. Go ahead? | asked before more than 5 drafts, on a confirm card with Write 14 drafts (Recommended) and Cancel; Cancel writes none | legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due | n/a: no code yet |
| legal-review-chat.draft.t.drafts-cancelled | screen.question-card | Cancelled. No drafts were written. | Cancel on the That’s N drafts card; no draft is written | legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due | n/a: no code yet |
| legal-review-chat.draft.t.not-in-the-table | screen.bot-turn | I read the governing law from clause 18; it isn’t in the table, so nobody has verified it. | one such sentence per term the draft read straight from the document with no column | legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says | n/a: no code yet |
| legal-review-chat.draft.t.which-contract | screen.bot-turn | Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract. | no draft is written until a counterparty is named | legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-draft-many-card-kind
blocks: [legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due]
ask: The card That’s 14 drafts. … Go ahead? (Write 14 drafts, Cancel) is not in B4's list of question cards. Is it a confirm card, with Write N drafts marked Recommended, and what does Cancel say?
options: [it is the confirm card's kind: Write N drafts (Recommended) and Cancel; Cancel says Cancelled. No drafts were written. (recommended) | a card of its own with no option marked]
recommended: it is the confirm card's kind: Write N drafts (Recommended) and Cancel; Cancel says Cancelled. No drafts were written.
default_if_no_answer: it is the confirm card's kind: Write N drafts (Recommended) and Cancel; Cancel says Cancelled. No drafts were written.
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: it is the confirm card's kind: Write N drafts (Recommended) and Cancel; Cancel says Cancelled. No drafts were written., carried into legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due
```

```question
id: q.legal-review-chat-draft-from-a-document-not-a-cell
blocks: [legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says]
ask: A draft beside a table uses a term with no column, read straight from the document. Nobody has verified it. Does the message say so?
options: [yes: I read <term> from clause <n>; it isn’t in the table, so nobody has verified it. (recommended) | no: only answers from cells get the not-verified note]
recommended: yes: I read <term> from clause <n>; it isn’t in the table, so nobody has verified it.
default_if_no_answer: yes: I read <term> from clause <n>; it isn’t in the table, so nobody has verified it.
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: yes: I read <term> from clause <n>; it isn’t in the table, so nobody has verified it., carried into legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says
```
