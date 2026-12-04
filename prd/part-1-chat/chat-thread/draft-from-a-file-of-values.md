---
id: chat-thread.draft-from-a-file-of-values
kind: action
thing: chat-thread
verb: domain
title: Draft from a file of values, an email attachment or a sentence, with the pairing agreed first
feature: feat.chat-drafting-and-templates.scope.draft-from-a-file-of-values
who_may: [actor.lawyer, actor.legal-admin, actor.requester]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-template, legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Draft from a file of values, an email attachment or a sentence, with the pairing agreed first

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-draft-from-a-file-of-values.md](../../answers/chat-thread-draft-from-a-file-of-values.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person attaches a deal sheet, points at an email with one on it, or points at the sentences a
salesperson wrote, and asks for a document drafted with those values. The values exist; what does
not exist is the certainty that their word for a thing is our word for it
(`pm:request-2026-12-02-chat-flows.md "The values exist; what does not exist is the certainty that their word for a thing is our word for it."`),
so the pairing is shown and agreed before anything is drafted, and only then is the rest asked.

Everything this page does not say again: the field cards, the recommendation order, the hand-over,
the read against our ladder and the line that ends the turn are
chat-thread.draft-from-a-template's; the list card's own shape, its counts, its select-all and its
counting button are chat-turn.ask-a-list's; the gate before a mailbox or a drive it cannot reach is
chat-turn.gate-a-source's; what the draft becomes and where it is kept is
dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation.

## 2. Rules

#### chat-thread.draft-from-a-file-of-values.r.the-pairing-is-agreed-first · The pairing of the file's values to the template's fields is shown and agreed before anything is drafted, and says three things
**When** a file of values is given with a template, **the system shall** show the pairing and have it agreed before it drafts anything, and **shall** say three things on it: what paired and to which field, marking anything paired on meaning as such; what the file holds that we have no field for; and what the template needs that the file does not answer.

```rule
id: chat-thread.draft-from-a-file-of-values.r.the-pairing-is-agreed-first
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-file-of-values.x.nine-values-five-paired]
sources:
  - pm:request-2026-12-02-chat-flows.md "So the pairing is shown and agreed first"
  - pm:request-2026-12-02-chat-flows.md "what paired and to which field (anything matched on meaning marked as such), what the file holds that we have no field for (deal owner, opportunity id, sometimes the sign that we are drafting the wrong document), and what the template needs that the file does not answer."
```

**Why the third thing is the one that saves a document.** What the file holds that we have no field
for is sometimes the sign that we are drafting the wrong document, which is her own reason for
putting it on the card rather than dropping it quietly. Whether the record may fill a field at all,
beside a file like this one, is the conflict on
chat-thread.draft-from-a-template.r.three-kinds-of-field.

#### chat-thread.draft-from-a-file-of-values.r.the-rest-is-asked-one-field-at-a-time · What the file does not answer is asked one field at a time, as a drafting turn always asks
**When** the pairing has been agreed, **the system shall** ask what the template still needs one field at a time, each on its own card as chat-thread.draft-from-a-template.r.one-card-per-deal-field says, with the recommendation order of chat-thread.draft-from-a-template.r.a-recommendation-ranks-what-we-agreed-first, and **shall** ask nothing the file or the record already answers.

```rule
id: chat-thread.draft-from-a-file-of-values.r.the-rest-is-asked-one-field-at-a-time
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-file-of-values.x.the-sales-email-is-read]
sources:
  - pm:request-2026-12-02-chat-flows.md "The remainder is asked one field at a time as in D1."
  - pm:request-2026-12-02-chat-flows.md "Read the file before asking. The record is read first, out loud; the questions that follow are the ones it could not settle."
```

#### chat-thread.draft-from-a-file-of-values.r.a-sentence-is-not-a-cell · A value written in an email carries the sentence it came from, and a hedge in that sentence makes it a proposal
**While** values are read out of the body of an email rather than out of a cell, **the system shall** carry each value with the sentence it was written in, shown beside it, and **shall** mark a value whose sentence hedges it as a proposal rather than a number, so the lawyer can decide whether the salesperson meant it.

```rule
id: chat-thread.draft-from-a-file-of-values.r.a-sentence-is-not-a-cell
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-file-of-values.x.the-sales-email-is-read]
sources:
  - pm:request-2026-12-02-chat-flows.md "A sentence is not a cell. Values written in the body of an email carry the sentence they came from, shown beside them, and a hedge in that sentence"
  - pm:request-2026-12-02-chat-flows.md "marks the value as a proposal, not a number. The lawyer checks whether the salesperson meant it."
```

#### chat-thread.draft-from-a-file-of-values.r.an-unpaired-field-stays-a-blank · A field the file does not answer stays a marked blank, and is never filled from a value that looks close
**If** the template needs a field the file does not answer, **then the system shall** leave it as a marked blank unless a person says what goes in it, and **shall** never pair it with a value that merely looks close, round one, infer it from what the field usually says, or carry the last deal's number.

```rule
id: chat-thread.draft-from-a-file-of-values.r.an-unpaired-field-stays-a-blank
ears: unwanted
uses: [legal-template.f.field-list]
cases: [bad-input, empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-file-of-values.x.nine-values-five-paired]
sources:
  - pm:request-2026-12-02-chat-flows.md "Never invent a value. Never round one, infer it from what a field usually says, or carry the last deal's number."
  - pm:request-2026-12-02-chat-flows.md "When unsure: leave it blank and mark it."
```

A value paired on meaning rather than on its name is the same risk read the other way: her example
is a counterparty's contract value, which could be our annual fee or the whole committed term, and
that is why such a pairing is marked as read on meaning on the card above and never applied quietly.

#### chat-thread.draft-from-a-file-of-values.r.no-card-when-nothing-is-in-doubt · With every value confident and none hedged, the pairing is said in one line and no card is shown
**While** every value in the file pairs with one field confidently and none of them is hedged, **the system shall** say the pairing in one line and carry on, and **shall** show no card, so the card is worth reading on the runs where it does appear.

```rule
id: chat-thread.draft-from-a-file-of-values.r.no-card-when-nothing-is-in-doubt
ears: state
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.draft-from-a-file-of-values.x.a-clean-sheet-is-said-in-one-line]
sources:
  - pm:request-2026-12-02-chat-flows.md "The same rule applies to the values card: if every value is confident and none is hedged, it is said in one line and the work goes on."
  - pm:request-2026-12-02-chat-flows.md "The card appears when it is needed, which is what makes it worth reading when it does."
```

## 3. Examples

```example
id: chat-thread.draft-from-a-file-of-values.x.nine-values-five-paired
rules: [chat-thread.draft-from-a-file-of-values.r.the-pairing-is-agreed-first, chat-thread.draft-from-a-file-of-values.r.an-unpaired-field-stays-a-blank]
case: happy
states: []
given:
  - Grace attaches a deal sheet holding nine values and asks for a mutual NDA drafted with them
  - five of the nine answer a field of the template, one of them paired on meaning and not on its name
  - four of the nine answer no field of ours, one being an opportunity id
  - one field of the template is answered by nothing in the sheet and nothing in the record
when: the turn runs
then:
  - the pairing is shown before anything is drafted, and nothing is drafted until she applies it
  - the value paired on meaning is marked as read on meaning
  - the four the template has no field for are listed as needing a field before they can be used
  - the field nothing answers is named as still needed, and is a marked blank in the draft, with no value guessed into it
  - read back: reopening the draft shows the five applied values with the sheet as their source, and the blank still marked
proof: none
```

```example
id: chat-thread.draft-from-a-file-of-values.x.the-sales-email-is-read
rules: [chat-thread.draft-from-a-file-of-values.r.a-sentence-is-not-a-cell, chat-thread.draft-from-a-file-of-values.r.the-rest-is-asked-one-field-at-a-time]
case: bad-input
states: []
given:
  - Grace points at an email in which a salesperson wrote that the term should be about twenty-four months, and gave a fee plainly in the next sentence
when: the values are read out of that message
then:
  - each value is shown with the sentence it was written in
  - the term is marked a proposal, not a number, because the sentence hedges it
  - the fee is shown as a value, with its own sentence beside it
  - what the message does not answer is asked one field at a time afterwards
  - read back: the draft's term says it came from that sentence and is marked as a proposal, so a reader can see it was never agreed
proof: none
```

```example
id: chat-thread.draft-from-a-file-of-values.x.a-clean-sheet-is-said-in-one-line
rules: [chat-thread.draft-from-a-file-of-values.r.no-card-when-nothing-is-in-doubt]
case: happy
states: []
given:
  - Grace attaches a sheet whose every value pairs with one field by name, with nothing hedged and nothing left over
when: the turn runs
then:
  - the pairing is said in one line, naming what was used and how many
  - no card is shown, and no tick is asked for
  - the draft is made, and the turn ends as a drafting turn ends
  - read back: reopening the draft shows every value with the sheet as its source, the same values the one line named
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The draft it makes is a document beside the conversation
(dec.2026-11-30.a-chat-draft-from-a-template-stays-beside-the-conversation).

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.draft-from-a-file-of-values~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this turn in the same conversation: a typed Send is refused and keeps their words. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.draft-from-a-file-of-values.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.draft-from-a-file-of-values.k.copy | copy | n/a: a drafting turn is not a record and a conversation is never copied |
| chat-thread.draft-from-a-file-of-values.k.outside | outside | chat-thread.draft-from-a-template.r.nothing-is-sent-and-nothing-is-signed |
| chat-thread.draft-from-a-file-of-values.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.draft-from-a-file-of-values.k.time | time | n/a: no clock or deadline changes what it does; a date the file does not hold stays a marked blank (chat-thread.draft-from-a-file-of-values.r.an-unpaired-field-stays-a-blank) |
| chat-thread.draft-from-a-file-of-values.k.changed-while-open | changed-while-open | q.chat-thread-draft-from-a-file-of-values-the-file-and-the-record-disagree |
| chat-thread.draft-from-a-file-of-values.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.draft-from-a-file-of-values.k.empty-input | empty-input | chat-thread.draft-from-a-file-of-values.r.an-unpaired-field-stays-a-blank |
| chat-thread.draft-from-a-file-of-values.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.draft-from-a-file-of-values.k.read-cap | read-cap | n/a: it reads the one file the person gave and puts every value in it on one card, which scrolls inside itself (chat-turn.ask-a-list.r.the-rows-measurements-and-the-cards-height); no read of it stops at N rows |
| chat-thread.draft-from-a-file-of-values.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.draft-from-a-file-of-values.k.outside-value | outside-value | n/a: it hands no value to another system; every value in the draft is read from the file, the record or the person, and the draft says which, with the sentence where there was one (chat-thread.draft-from-a-file-of-values.r.a-sentence-is-not-a-cell) |
| chat-thread.draft-from-a-file-of-values.k.outside-must-not-hold | outside-must-not-hold | n/a: nothing leaves the app in this turn; the covering note is chat-turn.draft-an-email's, and it is drafted, never sent |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.draft-from-a-file-of-values.t.pairing-counts | screen.bot-turn | 5 values in the sheet match a field in Mutual NDA. 4 more need a field before they can be used. | the two counts of this run, said on the card before anything is drafted; the numbers are the run's own and the second count is what the file holds that we have no field for, which can mean the wrong document is being drafted | chat-thread.draft-from-a-file-of-values.r.the-pairing-is-agreed-first | yes |
| chat-thread.draft-from-a-file-of-values.t.hedged-value | screen.bot-turn | Term should be about 24 months I think | the sentence the value was written in, shown beside the value, which is why the value is carried as a proposal and not as an agreed number | chat-thread.draft-from-a-file-of-values.r.a-sentence-is-not-a-cell | yes |

## 8. Open questions

```question
id: q.chat-thread-draft-from-a-file-of-values-the-file-and-the-record-disagree
blocks: [chat-thread.draft-from-a-file-of-values.r.the-pairing-is-agreed-first, chat-thread.draft-from-a-file-of-values.k.changed-while-open]
ask: Her PRD says where every value came from, and says the record fills what it answers, but it does not say what happens when the file the person gave and the record disagree about one field, or when the record changes while the pairing card is open. A deal sheet gives one registered address and the repository holds another, and both are honest sources. Which value goes in the draft?
options: [the file the person gave for this deal wins, and the record's value is named beside it so the difference is visible (recommended) | the record wins, because it is what we hold, and the file's value is named beside it | neither is applied: the field is asked on a card of its own, with both values as options]
recommended: the file the person gave for this deal wins, and the record's value is named beside it so the difference is visible
default_if_no_answer: the file the person gave for this deal wins, and the record's value is named beside it so the difference is visible
door: two-way
level: main
who: [product]
status: open
answer: none
```
