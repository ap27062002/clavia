---
id: chat-thread.draft-from-a-template
kind: action
thing: chat-thread
verb: domain
title: Draft a document from a template, asking only the fields about this deal
feature: feat.chat-drafting-and-templates.scope.draft-from-a-template
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-template, legal-repository-document, obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Draft a document from a template, asking only the fields about this deal

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-draft-from-a-template.md](../../answers/chat-thread-draft-from-a-template.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person asks for an agreement for a counterparty. Clavia reads the template, says what it filled
and from where, asks only the fields that are about this deal — one card each — and hands back a
draft with a short hand-over and a read against our own ladder. It sends nothing and signs nothing.
This is the job kind.chat-job.draft-from-a-template, which the main chat may run since
dec.2026-11-30.the-main-chat-may-draft-from-a-published-template.

**Why this page is written more carefully than the redline pages.** Apoorva Ankit's reason is the
whole shape of the sequence: a redline produces an opinion and a wrong opinion is arguable, while a
draft produces a document and a wrong document looks exactly like a right one
(`pm:request-2026-12-02-chat-flows.md "Drafting produces a document, and a wrong document looks exactly like a right one."`).
Everything below follows from that: no value is invented, every blank is marked, and every value
says where it came from.

Where the template arrived as a file rather than off the shelf (her flows 24, 25, 26 and 30), what
Upload does with that file — a file that does not read like a contract template, a file whose
content does not match its name, a file that cannot be opened, a password-protected file — is
part-3-templates', on legal-template.upload-sort-out-other-files, and this page does not say it
again. What the draft becomes and where it is kept is
dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation. The question card itself,
the field panel beside the draft and the ink of each source are part-1's asking pages
(chat-turn.ask-one-question, chat-turn.show-a-draft-and-its-fields), and the gate before a source
that cannot be reached is chat-turn.gate-a-source.

## 2. Rules

#### chat-thread.draft-from-a-template.r.never-invent-a-value · A value nobody holds stays a marked blank, and every field card offers Leave it blank
**If** a term, cap, notice period, signatory or date is not in the record and nobody has said it, **then the system shall** leave it as a marked blank in the draft rather than fill it, **shall** offer Leave it blank on every field card, and **shall** never round a value, infer it from what the field usually says, or carry the last deal's number.

```rule
id: chat-thread.draft-from-a-template.r.never-invent-a-value
ears: unwanted
uses: [legal-template.f.field-list]
cases: [bad-input, empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-template.x.the-purpose-is-left-blank]
sources:
  - pm:request-2026-12-02-chat-flows.md "A term, cap, notice period, signatory or date that the record does not hold and nobody has said stays a marked blank"
  - pm:request-2026-12-02-chat-flows.md "Never invent a value. Never round one, infer it from what a field usually says, or carry the last deal's number."
  - pm:request-2026-12-02-chat-flows.md "Only fields about this deal are asked, one card each, with a recommendation and Leave it blank."
```

**Why it is a rule of its own on every page it touches.** Her reason is that a plausible number in
a contract is worse than an obvious gap, because the gap gets filled: nobody checks twelve months
and everybody checks a bracketed name. That a template's own unknown values stay blanks when a
template is made is part-3's conv.template-drafting.r.unknown-values-stay-blanks; this rule is about
a document being drafted for a deal, and the Leave it blank option a person is given while it is.

#### chat-thread.draft-from-a-template.r.three-kinds-of-field · A field is ours, on file, or about this deal, and only the last kind is asked
**When** Clavia fills a template, **the system shall** treat every field as one of three kinds and act by its kind: a field that is ours and the same every time (governing law, our entity, our signatory) is never asked; a field that is on file (their name, registered address, what we signed before) is never asked but is said; and a field about this deal (term, fee, purpose, cap) is asked, one field per card.

```rule
id: chat-thread.draft-from-a-template.r.three-kinds-of-field
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: conflict
decision: none
questions: [q.chat-thread-draft-from-a-template-what-fills-a-field]
examples: [chat-thread.draft-from-a-template.x.five-of-seven-are-filled-and-two-are-asked]
sources:
  - pm:request-2026-12-02-chat-flows.md "Ours and the same every time (governing law, our entity, our signatory)"
  - pm:request-2026-12-02-chat-flows.md "On file (their name, registered address, what we signed before)"
  - pm:request-2026-12-02-chat-flows.md "Never. It is said."
  - pm:request-2026-12-02-chat-flows.md "About this deal (term, fee, purpose, cap)"
  - pm:request-2026-12-02-chat-flows.md "Asked, one field per card"
```

**The conflict, in one paragraph.** The earlier ruling on this same job, and the two sources it lets a
blank be filled from, is written up on
dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation and is not restated here. Her
PRD of 2026-12-02 adds the repository as a second filling source — their name, their registered address, what we
signed before, filled and said rather than left bracketed — and asks the rest one card at a time
with a recommendation. Both agree that nothing is guessed. They differ on whether the record may
fill a field at all, which is why this rule is a conflict rather than a decided rule, and the
question below carries her newer PRD as the recommended answer.

#### chat-thread.draft-from-a-template.r.reads-and-says-what-it-filled · It reads the template and the record first, and says what it filled and from where, before it asks anything
**When** a drafting turn starts, **the system shall** read the template and what we hold on the counterparty before it asks anything, and **shall** say out loud what it read, what it filled and from which source, with the count, so a person who cannot see what was filled does not have to check every field by hand.

```rule
id: chat-thread.draft-from-a-template.r.reads-and-says-what-it-filled
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-template.x.five-of-seven-are-filled-and-two-are-asked]
sources:
  - pm:request-2026-12-02-chat-flows.md "Read and fill, out loud."
  - pm:request-2026-12-02-chat-flows.md "The count and the sources are said, because a person who cannot see what was filled has to check all seven."
  - pm:request-2026-12-02-chat-flows.md "Read the file before asking. The record is read first, out loud; the questions that follow are the ones it could not settle."
```

What the work log looks like while it does this, and that a step which matched says how many rather
than a bare tick, is chat-turn.show-the-work-log.

#### chat-thread.draft-from-a-template.r.one-card-per-deal-field · One card per field about this deal, with a recommendation, where it came from, what it costs to be wrong, and a way out
**When** a field about this deal has to be asked, **the system shall** ask it on a card of its own carrying a recommendation, where that recommendation came from, what it costs to be wrong, and a way out, and **shall** never put two such fields on one card.

```rule
id: chat-thread.draft-from-a-template.r.one-card-per-deal-field
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-draft-from-a-template-long-field-runs]
examples: [chat-thread.draft-from-a-template.x.the-purpose-is-left-blank]
sources:
  - pm:request-2026-12-02-chat-flows.md "One card per field, each with a recommendation, where it came from, what it costs to be wrong, and a way out."
  - pm:request-2026-12-02-chat-flows.md "Only fields about this deal are asked, one card each, with a recommendation and Leave it blank."
```

**The target this misses today, in her own words.** She names it a prototype defect:
`pm:request-2026-12-02-chat-flows.md "Flow 23: the 30-card run, and several suggestions are lifted from the wrong clause."`
Thirty cards came one at a time with no pager
(`pm:request-2026-12-02-chat-flows.md "Flow 23 asks 30 field cards one at a time with no pager."`),
and the suggestions on several of them were read off the wrong clause — two different fields given
the same sentence about the lawfulness of data
(`pm:request-2026-12-02-chat-flows.md "Customer entity type? and Customer address? both suggest the same sentence about the lawfulness of data"`).
Neither is a rule: the first is the question below, and the second is what the recommendation rule
already forbids, because a suggestion read off the wrong clause has no source it can honestly name.

#### chat-thread.draft-from-a-template.r.a-recommendation-ranks-what-we-agreed-first · A recommendation comes from what we agreed with these people, then our ladder, then what the field usually says, and the last is labelled
**When** Clavia recommends a value for a field, **the system shall** take it, in this order, from what we agreed with these people before, then from what our ladder says, then from what the field usually says, and **shall** label that last and weakest kind as such.

```rule
id: chat-thread.draft-from-a-template.r.a-recommendation-ranks-what-we-agreed-first
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-template.x.the-confidentiality-period-is-recommended-from-what-we-signed]
sources:
  - pm:request-2026-12-02-chat-flows.md "Recommendations come from, in this order: what we agreed with these people before (strongest, it survived a negotiation), what our ladder says, what the field usually says (weakest, and labelled so)."
```

Her reason for the order is that what we agreed with these people already survived a negotiation.
Reading our own ladder here is reading it to recommend a value for a document, not to build or
change a template: part-3's conv.template-drafting.r.never-uses-playbooks keeps playbooks out of
the template flows, and what a ladder holds is part-2-playbooks'.

#### chat-thread.draft-from-a-template.r.which-template-when-none-is-named · When no template is named, which of ours to start from is asked before any field card
**If** the person asks for a document without naming the template it starts from, **then the system shall** ask which of our templates to start from before it asks any field, with its own best guess first, and **shall** ask the chosen template's field cards after that answer and not before.

```rule
id: chat-thread.draft-from-a-template.r.which-template-when-none-is-named
ears: unwanted
uses: [legal-template.f.title]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-draft-from-a-template-how-many-templates-the-card-offers]
examples: [chat-thread.draft-from-a-template.x.no-template-is-named, chat-thread.draft-from-a-template.x.five-of-seven-are-filled-and-two-are-asked]
sources:
  - pm:request-2026-12-02-chat-flows.md "Which of our templates should this start from?"
  - pm:request-2026-12-02-chat-flows.md "The first row is the recommended path."
```

#### chat-thread.draft-from-a-template.r.a-template-that-arrived-as-a-file · A template that arrived as a file is used for this run, and becomes one of ours only when a person presses Keep this as a template
**While** the template arrived as a file rather than off the shelf — uploaded, on SharePoint, on an email, or posted in Teams — **the system shall** read it, agree what changes per deal before drafting, and use it for this run only, **shall** offer Keep this as a template once afterwards as a button that is pressed and never assumed, and **shall** draft from no file it has not been allowed to read, because a link it cannot open is an address and not a template.

```rule
id: chat-thread.draft-from-a-template.r.a-template-that-arrived-as-a-file
ears: state
uses: []
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-draft-from-a-template-the-per-deal-split-of-a-file]
examples: [chat-thread.draft-from-a-template.x.a-firms-precedent-is-used-once]
sources:
  - pm:request-2026-12-02-chat-flows.md "A template from the shelf, uploaded, on SharePoint, on an email, or posted in Teams."
  - pm:request-2026-12-02-chat-flows.md "A document in a folder called Templates is not a template until somebody has said which parts change per deal."
  - pm:request-2026-12-02-chat-flows.md "Keep this as a template, pressed, never assumed"
  - pm:request-2026-12-02-chat-flows.md "Offered once, after the work. A button, never automatic."
  - pm:request-2026-12-02-chat-flows.md "Never draft from a document it has not been allowed to read. A link it cannot open is an address, not a template."
```

Pressing Keep this as a template reaches part-3-templates, where what a kept template becomes, how
it is named and what its blanks card asks are already written
(legal-template.upload-sort-out-other-files, conv.template-drafting.r.what-becomes-a-field-is-decided-by-group):
this page stops at the press.

#### chat-thread.draft-from-a-template.r.the-hand-over-is-three-lines · The draft comes with the hand-over a junior would give, in three lines at most
**When** a draft is handed back, **the system shall** put a hand-over of three lines at most in front of it — what is still open, the agreement worth being consistent with, and where the numbers came from — and **shall** say what it would put in front of the person rather than list what it did.

```rule
id: chat-thread.draft-from-a-template.r.the-hand-over-is-three-lines
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-template.x.the-draft-is-handed-over]
sources:
  - pm:request-2026-12-02-chat-flows.md "The draft, with the hand-over a junior would give: not what it did but what I would put in front of you, three lines at most (what is still open, the agreement worth being consistent with, where the numbers came from)."
```

#### chat-thread.draft-from-a-template.r.read-against-our-own-ladder · Before it goes out the draft is read against our own ladder, which changes nothing and only names what sits below our position
**When** a draft is finished, **the system shall** read it against our own ladder before it goes out, **shall** change nothing by that reading, and **shall** name where a value that came from outside sits below our position, reading numbers written as words as numbers.

```rule
id: chat-thread.draft-from-a-template.r.read-against-our-own-ladder
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-template.x.the-draft-is-handed-over]
sources:
  - pm:request-2026-12-02-chat-flows.md "Read against our own ladder before it goes out. It changes nothing; it names where a value that came from outside sits below our position, and reads numbers written as words"
```

#### chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed · Every drafting turn ends by saying that nothing is sent and nothing is signed, and nothing is written until a person presses something
**When** a drafting turn ends, **the system shall** end it with the words that nothing is sent and nothing is signed, and **shall** write, tag, save, file or send nothing until a person presses something.

```rule
id: chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-template.x.the-draft-is-handed-over]
sources:
  - pm:request-2026-12-02-chat-flows.md "The line that ends every drafting turn:"
  - pm:request-2026-12-02-chat-flows.md "Nothing is sent, and nothing is signed."
  - pm:request-2026-12-02-chat-flows.md "Nothing is written, tagged, saved, sent or published until a person presses something."
```

**The pill door picks where a draft may go, not what this line says.**
q.chat-thread-draft-from-a-template-may-the-draft-be-filed-on-a-request has left the `questions:` key
above. What that one-way door picks is whether the pill may file a chat's draft on a request as its next
version. Her words here are flat ones, and they hold under either reading, because filing on a request
is itself a press of something. The question is still open further down this page and still names this
rule in its `blocks:` key, as the row it was asked beside.

## 3. Examples

```example
id: chat-thread.draft-from-a-template.x.five-of-seven-are-filled-and-two-are-asked
rules: [chat-thread.draft-from-a-template.r.reads-and-says-what-it-filled, chat-thread.draft-from-a-template.r.three-kinds-of-field, chat-thread.draft-from-a-template.r.which-template-when-none-is-named]
case: happy
states: []
given:
  - Grace asks for a mutual NDA for a counterparty we already hold an address for, and names the template
  - the template has seven fields: two that are ours and the same every time, three that the record answers, and two that are about this deal
when: the turn runs
then:
  - the work log says what template it read and how many fields it has, what it looked up on the counterparty, and how many of the seven it filled
  - the two fields that are ours are filled and never asked
  - the three the record answers are filled and said, with the record each came from, and never asked
  - only the two about this deal are asked, each on a card of its own
  - read back: reopening the draft beside the conversation shows the same five values, each still saying where it came from
proof: none
```

```example
id: chat-thread.draft-from-a-template.x.the-purpose-is-left-blank
rules: [chat-thread.draft-from-a-template.r.one-card-per-deal-field, chat-thread.draft-from-a-template.r.never-invent-a-value]
case: empty-input
states: []
given:
  - a drafting turn has reached the Purpose field, which nothing in the record answers
when: the card for it is shown and Grace picks Leave it blank
then:
  - the card carries a recommendation, where it came from, what it costs to be wrong, and Leave it blank as a way out
  - no second field is on that card
  - the draft shows Purpose as a marked blank, and no wording is invented for it
  - the hand-over names Purpose as still open
  - read back: reopening the draft shows the blank still marked, with no value in it
proof: none
```

```example
id: chat-thread.draft-from-a-template.x.the-confidentiality-period-is-recommended-from-what-we-signed
rules: [chat-thread.draft-from-a-template.r.a-recommendation-ranks-what-we-agreed-first]
case: happy
states: []
given:
  - the Confidentiality period field is about this deal
  - we signed a three-year period with this counterparty two years ago, our ladder says three years, and the field usually says five
when: the card for it is shown
then:
  - the recommendation is the three years we already agreed with these people, and says that is where it came from
  - the ladder's wording is offered under it, and the usual wording is offered last and labelled as the weakest
  - read back: the draft's value says it came from what we signed with them, not from the ladder
proof: none
```

```example
id: chat-thread.draft-from-a-template.x.no-template-is-named
rules: [chat-thread.draft-from-a-template.r.which-template-when-none-is-named]
case: empty-input
states: []
given:
  - Grace asks for an agreement for a counterparty and names no template
when: the turn runs
then:
  - the first card asks which of our templates this starts from, its own best guess first
  - no field card is shown before that answer
  - once she answers, the field cards are the chosen template's
proof: none
```

```example
id: chat-thread.draft-from-a-template.x.a-firms-precedent-is-used-once
rules: [chat-thread.draft-from-a-template.r.a-template-that-arrived-as-a-file]
case: happy
states: []
given:
  - Grace attaches a precedent of the firm's as the template to draft from, and it is readable
when: the turn runs
then:
  - the file is read, and what changes per deal is agreed before a word is drafted
  - the draft is made from it, for this run only
  - Keep this as a template is offered once, after the work, as a button
  - read back: until she presses it, the Templates list holds no new template, and the next drafting turn does not offer this precedent off the shelf
proof: none
```

```example
id: chat-thread.draft-from-a-template.x.the-draft-is-handed-over
rules: [chat-thread.draft-from-a-template.r.the-hand-over-is-three-lines, chat-thread.draft-from-a-template.r.read-against-our-own-ladder, chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed]
case: outside
states: []
given:
  - a draft is finished, one of its values read out of the counterparty's own file as two years, where our position is three
when: it is handed back
then:
  - the hand-over is three lines at most: what is still open, the agreement worth being consistent with, and where the numbers came from
  - the read against our ladder names the two years as sitting below our position, reading the words as a number, and changes nothing in the draft
  - the turn ends with the words that nothing is sent and nothing is signed
  - nothing is filed on a request, saved to the repository or sent anywhere
  - read back: the draft beside the conversation still reads two years, with the counterparty's file as its source
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The draft it makes is a document beside the conversation
(dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation), and no stored thing of
this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.draft-from-a-template~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start a drafting turn in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.draft-from-a-template.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.draft-from-a-template.k.copy | copy | n/a: a drafting turn is not a record and a conversation is never copied; copying what it made is the document's own, in the panel |
| chat-thread.draft-from-a-template.k.outside | outside | chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed |
| chat-thread.draft-from-a-template.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.draft-from-a-template.k.time | time | n/a: no clock, timer or deadline changes what it does; a date it does not hold stays a marked blank (chat-thread.draft-from-a-template.r.never-invent-a-value) |
| chat-thread.draft-from-a-template.k.changed-while-open | changed-while-open | chat-thread.draft-from-a-template.r.a-template-that-arrived-as-a-file |
| chat-thread.draft-from-a-template.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.draft-from-a-template.k.empty-input | empty-input | chat-thread.draft-from-a-template.r.which-template-when-none-is-named |
| chat-thread.draft-from-a-template.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another. A template file that cannot be opened at all is part-3's legal-template.upload-sort-out-other-files |
| chat-thread.draft-from-a-template.k.read-cap | read-cap | q.chat-thread-draft-from-a-template-how-many-templates-the-card-offers |
| chat-thread.draft-from-a-template.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.draft-from-a-template.k.outside-value | outside-value | n/a: the drafting turn hands no value to another system; every value it puts in the draft is read from the template, the record, our ladder or the person, and says which (chat-thread.draft-from-a-template.r.a-recommendation-ranks-what-we-agreed-first) |
| chat-thread.draft-from-a-template.k.outside-must-not-hold | outside-must-not-hold | n/a: nothing leaves the app in this turn; the covering note of her flow 31 is chat-turn.draft-an-email's, and it is drafted, never sent |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.draft-from-a-template.t.field-card | screen.question-card | Purpose? | one field about this deal, asked on its own card, with a recommendation, where it came from, what being wrong costs, and a way out; the other fields of the template are filled or said and never reach a card | chat-thread.draft-from-a-template.r.one-card-per-deal-field | yes |
| chat-thread.draft-from-a-template.t.leave-it-blank | screen.question-card.option | Leave it blank | the field is left as a marked gap in the draft, no value is invented for it, and the hand-over names it as still open | chat-thread.draft-from-a-template.r.never-invent-a-value | yes |
| chat-thread.draft-from-a-template.t.filled-what-the-record-answers | screen.bot-turn | Filled what the record answers · 5 of 7 | the count and each source are said before any question, so the person does not read every field to find what was filled; the numbers are the run's own, never a fixed pair | chat-thread.draft-from-a-template.r.reads-and-says-what-it-filled | yes |
| chat-thread.draft-from-a-template.t.nothing-is-sent | screen.bot-turn | Nothing is sent, and nothing is signed. | the turn has written nothing anywhere: no request is tagged, no file is saved back, no note goes out, and filing or sending waits on a person pressing a pill | chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed | yes |
| chat-thread.draft-from-a-template.t.keep-this-as-a-template | screen.bot-turn.follow-up | Keep this as a template | offered once after the work, for a template that arrived as a file; pressing it hands the file to part-3-templates, and until it is pressed nothing of ours holds that template | chat-thread.draft-from-a-template.r.a-template-that-arrived-as-a-file | yes |

## 8. Open questions

```question
id: q.chat-thread-draft-from-a-template-what-fills-a-field
blocks: [chat-thread.draft-from-a-template.r.three-kinds-of-field]
ask: Two PM answers disagree about what may fill a field of a chat's draft. On 2026-11-30 Hitansh Chandra answered that Clavia fills only what the person states in the chat or what an attached precedent says, never a guess, and leaves the rest as their bracketed names (dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation). Apoorva Ankit's PRD of 2026-12-02 adds the repository: a field that is on file (their name, registered address, what we signed before) is filled from the record and said, never asked, and a field that is ours and the same every time is filled without being asked either. Which holds?
options: [her PRD of 2026-12-02: three kinds of field, and the record may fill the on-file kind, which is said and never asked (recommended) | the answer of 2026-11-30: only what the person states or an attached precedent says fills a field, and everything else stays a bracketed name | the record may fill the on-file kind only where the person has named the counterparty in the chat]
recommended: her PRD of 2026-12-02: three kinds of field, and the record may fill the on-file kind, which is said and never asked
default_if_no_answer: her PRD of 2026-12-02: three kinds of field, and the record may fill the on-file kind, which is said and never asked
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-draft-from-a-template-long-field-runs
blocks: [chat-thread.draft-from-a-template.r.one-card-per-deal-field]
ask: Her open decision 10. One card per field is right for two fields and wrong for thirty: the prototype's flow 23 asked 30 field cards one at a time with no pager. Past how many fields does one card each stop being the right shape, and what replaces it?
options: [past about six fields, ask them as one list card, as the values card does (recommended) | past about six fields, ask only the fields the template marks required, one card each | one card per field however many there are, with a pager]
recommended: past about six fields, ask them as one list card, as the values card does
default_if_no_answer: past about six fields, ask them as one list card, as the values card does
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-draft-from-a-template-may-the-draft-be-filed-on-a-request
blocks: [chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed]
ask: dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation decided, as a one-way door, that a chat's draft is linked to no request and is not put in the Repository, and that the person is offered no save to the Repository from there. Her PRD of 2026-12-02 offers the pill Add this to a request after a draft, which files it on a request as the next version, offered and never automatic. May a person file a chat's draft on a request from that pill?
options: [yes: the pill is offered after a draft and files it on a request as the next version when it is pressed, which is the person's act (recommended) | no: the chat's draft stays beside the conversation and reaches a request only by the Intake flow, as the answer of 2026-11-30 says | yes for a draft, and the Repository stays out either way]
recommended: yes: the pill is offered after a draft and files it on a request as the next version when it is pressed, which is the person's act
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: no pill is this phase's product, so the draft is not filed on a request from here — pm:answers.md "the pills are only for the prototype, all of them, so no follow-on pill is this phase's product". Apoorva Ankit on 2026-12-02, carried by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. She was asked twice: the first answer, that the pill was demonstrating what a user can expect, was too terse to act on for a door that reverses dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation, so it was put again with the consequence written out and she confirmed all of them. **So the 30 November decision is not narrowed and not reopened: it stands exactly as written**, and her PRD's Add this to a request pill is recorded as the prototype's, not as this phase's behaviour
```

```question
id: q.chat-thread-draft-from-a-template-the-per-deal-split-of-a-file
blocks: [chat-thread.draft-from-a-template.r.a-template-that-arrived-as-a-file]
ask: Her D1 says a document in a folder called Templates is not a template until somebody has said which parts change per deal, so drafting from an uploaded, SharePoint, email or Teams file agrees that split first. part-3-templates already asks that question its own way, on the blanks card of Upload and Extract, where what becomes a field is decided by the value's group (conv.template-drafting.r.what-becomes-a-field-is-decided-by-group). Is the split agreed in a drafting chat the same act as that card, or a lighter one inside the run?
options: [a lighter one inside the run: the drafting turn agrees only what it needs to fill this document, and nothing of ours holds the split until Keep this as a template is pressed, which then runs part-3's own card (recommended) | the same act: the drafting turn shows part-3's blanks card, and pressing Keep this as a template keeps what was already agreed | the drafting turn asks nothing about the split and fills only what the person states, leaving every other value as the file wrote it]
recommended: a lighter one inside the run: the drafting turn agrees only what it needs to fill this document, and nothing of ours holds the split until Keep this as a template is pressed, which then runs part-3's own card
default_if_no_answer: a lighter one inside the run: the drafting turn agrees only what it needs to fill this document, and nothing of ours holds the split until Keep this as a template is pressed, which then runs part-3's own card
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-draft-from-a-template-how-many-templates-the-card-offers
blocks: [chat-thread.draft-from-a-template.r.which-template-when-none-is-named]
ask: When no template is named, the card offers our templates to start from. Her PRD shows four options on it, which is sample data, and the question card takes two to nine option rows. How many does the card offer when more of our templates could fit, and what does the person see past them?
options: [the templates that fit, at most the card's nine rows, best guess first, and a last row that says more of ours could fit and opens them (recommended) | the templates that fit, at most the card's nine rows, and nothing said about the rest | every template of ours that fits, however many, with the card scrolling]
recommended: the templates that fit, at most the card's nine rows, best guess first, and a last row that says more of ours could fit and opens them
default_if_no_answer: the templates that fit, at most the card's nine rows, best guess first, and a last row that says more of ours could fit and opens them
door: two-way
level: edge
who: [product]
status: open
answer: none
```
