---
id: chat-thread.settle-a-clause-reading
kind: action
thing: chat-thread
verb: domain
title: Settle which clause answers which playbook position, before anything is drafted
feature: feat.chat-redline-journeys.scope.the-clause-reading
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Settle which clause answers which playbook position, before anything is drafted

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-settle-a-clause-reading.md](../../answers/chat-thread-settle-a-clause-reading.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Between reading a contract and drafting a thing on it, Clavia has to say which clause of this
document answers which position of the playbook. That mapping is the one approval everything else
rests on, so it is shown to the lawyer and agreed with her rather than assumed: said in one line
when nothing is in doubt, and asked one position at a time when something is
(`pm:request-2026-12-02-chat-flows.md "A reading is a question."`). It is step 6 of the one redline
journey, and it is split out of chat-thread.redline-against-a-playbook because the reading alone
owes more main rules than one ticket may reach (R39).

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. The sample names, counts and clause numbers in her flow rows are never rules.

What the question card itself is — its title, its option rows and their consequences, the number
keys, the receipt it leaves — is chat-turn.ask-one-question and is not repeated here. This page
says what is asked, in what order, and what the answers mean. The playbook's own positions, rungs
and fallback wording are part-2-playbooks' (obj-lb-playbook): where this page needs them it names
them and stops.

## 2. Rules

#### chat-thread.settle-a-clause-reading.r.the-reading-is-agreed-before-anything-is-drafted · The reading is put to the person as a question and agreed before a word is drafted
**When** Clavia has matched a playbook's positions to a document's clauses, **the system shall** put that reading to the person for confirmation before anything is drafted, so the first thing a lawyer settles is what is being read, not what has already been written.

```rule
id: chat-thread.settle-a-clause-reading.r.the-reading-is-agreed-before-anything-is-drafted
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-clause-reading.x.the-reading-is-agreed-first]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "A reading is a question. Which clause answers which position is shown as clarifying questions for the user to confirm, never asked where confident, asked where it is a guess or clauses clash to one provision/rule, and agreed before anything is drafted."
```

#### chat-thread.settle-a-clause-reading.r.a-clause-is-matched-on-what-it-does · A position is matched to the clause that answers it on what the clause does, not on its heading
**When** Clavia reads a document against a playbook, **the system shall** match each position to the clause that answers it by what the clause does rather than by what it is called, and **shall** read the whole document for every position rather than one clause for one position.

```rule
id: chat-thread.settle-a-clause-reading.r.a-clause-is-matched-on-what-it-does
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-clause-reading.x.a-heading-does-not-decide-the-match]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Matched each position to the clause that answers it, on what the clause does rather than on its heading."
  - pm:request-2026-12-02-chat-flows.md "Never read a clause for a rung. Read the whole document for every rung."
```

#### chat-thread.settle-a-clause-reading.r.nothing-in-doubt-is-one-line-and-no-card · With every position answered by one clause by name, the reading is one line and no card is shown
**While** every position of the playbook is answered by exactly one clause of the document by name, **the system shall** state the reading in one line in the thread and ask nothing, so a card appears only where something has to be decided.

```rule
id: chat-thread.settle-a-clause-reading.r.nothing-in-doubt-is-one-line-and-no-card
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-clause-reading.x.the-quiet-path]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "When nothing is in doubt there is no card."
  - pm:request-2026-12-02-chat-flows.md "If every position has one clause by name, one line says so."
```

#### chat-thread.settle-a-clause-reading.r.a-position-in-doubt-is-one-card-and-never-a-list · Each position in doubt is its own question card, however many there are, and the reading is never a list
**If** a position is a guess, or two clauses of the document answer one position, **then the system shall** ask about that position on a question card of its own, one at a time however many doubts there are, and **shall** never put the clause reading on a list card.

```rule
id: chat-thread.settle-a-clause-reading.r.a-position-in-doubt-is-one-card-and-never-a-list
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-clause-reading.x.two-positions-in-doubt-are-two-cards, chat-thread.settle-a-clause-reading.x.the-quiet-path]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Always one at a time, however many doubts there are."
  - pm:request-2026-12-02-chat-flows.md "Never used for: clause reading, which is always one question at a time (9.1)."
```

#### chat-thread.settle-a-clause-reading.r.a-reading-card-has-three-option-shapes · A reading card offers the best guess first, a different clause, and nothing here covers it
**When** Clavia asks which clause answers a position, **the system shall** offer its own best guess first, marked recommended and carrying no quote and no reason under it, then a different clause, which opens the document's own clause list, and last that nothing in the document covers it.

```rule
id: chat-thread.settle-a-clause-reading.r.a-reading-card-has-three-option-shapes
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-clause-reading.x.two-positions-in-doubt-are-two-cards]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "option 1 is the agent's best guess, marked recommended, with no quote and no reason under it"
```

#### chat-thread.settle-a-clause-reading.r.the-pager-and-the-way-back-once-the-count-is-known · Once the reading is finished the doubts are counted, so each card carries the pager and a way back
**When** the reading is finished and the number of doubts is therefore known, **the system shall** carry the n of m pager on each doubt's card, with a way back to an earlier answer and a way to change it.

```rule
id: chat-thread.settle-a-clause-reading.r.the-pager-and-the-way-back-once-the-count-is-known
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-clause-reading.x.two-positions-in-doubt-are-two-cards]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Once the reading is finished the number of doubts is known, so the card shows the pager"
  - pm:request-2026-12-02-chat-flows.md "the reading cards when a spreadsheet or document is the playbook (flows 5, 5b)"
```

#### chat-thread.settle-a-clause-reading.r.doubts-are-asked-in-document-order · The doubts are asked in the order the clauses appear in the document
**When** two or more positions are in doubt, **the system shall** ask about them in the order their clauses appear in the document, so the person reads the contract forwards rather than jumping about in it.

```rule
id: chat-thread.settle-a-clause-reading.r.doubts-are-asked-in-document-order
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-clause-reading.x.two-positions-in-doubt-are-two-cards]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Doubts are asked in the order the clauses appear in the document."
```

#### chat-thread.settle-a-clause-reading.r.an-answered-pairing-is-reused-across-the-batch · A pairing answered in a batch is reused for the same pairing later in it, and adds nothing to the redline
**While** a batch is running, **when** a pairing it has already asked about comes up again, **the system shall** reuse the answer already given for that same pairing rather than ask twice, and **shall** put no extra text about it into the redline itself.

```rule
id: chat-thread.settle-a-clause-reading.r.an-answered-pairing-is-reused-across-the-batch
ears: complex
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.settle-a-clause-reading.x.one-answer-serves-the-second-document]
remembers: the pairings already answered in this batch, held in the run of the batch, until the batch ends
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "An answer given once is reused for the same pairing later in a batch, and the redline itself carries no extra text about it."
```

#### chat-thread.settle-a-clause-reading.r.a-playbook-that-is-itself-a-file-is-read-and-agreed-first · A playbook that arrived as a spreadsheet or a document is read, and its positions agreed, before anything is paired
**When** the playbook is itself a spreadsheet or a document rather than one of our playbooks, **the system shall** read its columns or its prose into positions, name the hedges and the gaps it found, and agree them before it pairs anything to a clause; and **if** both files are the same kind, so which is the playbook cannot be told, **then the system shall** ask that once, before the reading.

```rule
id: chat-thread.settle-a-clause-reading.r.a-playbook-that-is-itself-a-file-is-read-and-agreed-first
ears: complex
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-redline-keep-a-file-as-a-playbook]
examples: [chat-thread.settle-a-clause-reading.x.a-spreadsheet-is-the-playbook, chat-thread.settle-a-clause-reading.x.two-word-files-and-which-is-the-playbook]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Columns are read, then agreed, before anything is paired."
  - pm:request-2026-12-02-chat-flows.md "Rules are read out of prose; hedges and gaps are named."
  - pm:request-2026-12-02-chat-flows.md "asked once because both are Word files"
```

**Keeping that file as a playbook is offered afterwards, once, and it is a press.** The offer is
chat-thread.redline-against-a-signed-agreement.r.keep-this-as-a-playbook-is-offered-once, written
once there for both the file-as-a-playbook flows and the signed-agreement flows, and what a
playbook holds once kept is part-2-playbooks' (obj-lb-playbook).

**There is no clause-mapping card, and that is checked rather than remembered.** Her PRD says so
in its own list of what it did not check: `pm:request-2026-12-02-chat-flows.md "There is no clause-mapping card in the redline."` The list card exists for pairing a file to fields, documents
to playbooks and passages to fields, which are chat-turn.ask-a-list's.

## 3. Examples

```example
id: chat-thread.settle-a-clause-reading.x.the-reading-is-agreed-first
rules: [chat-thread.settle-a-clause-reading.r.the-reading-is-agreed-before-anything-is-drafted]
case: outside
states: []
given:
  - a lawyer has sent a master services agreement and named a playbook, and the setup run is answered
when: Clavia finishes matching the playbook's positions to the document's clauses
then:
  - the reading is put to her before a word is drafted: said in one line where nothing is in doubt, asked card by card where something is
  - no tracked change exists yet, and no issues list
  - read back: the drafting starts only after the last reading answer, and the redline that comes back is built on the pairings she agreed
proof: none
```

```example
id: chat-thread.settle-a-clause-reading.x.a-heading-does-not-decide-the-match
rules: [chat-thread.settle-a-clause-reading.r.a-clause-is-matched-on-what-it-does]
case: outside
states: []
given:
  - a document whose clause headed Miscellaneous carries the whole of the audit right, and whose clause headed Audit says only that records are kept
  - a playbook with a position on audits and inspections
when: Clavia reads the document against the playbook
then:
  - the audit position is matched to the clause that grants the audit right, whatever it is headed
  - every clause of the document was read for that position, not only the one whose heading matched
  - read back: the reading line, or the card for that position, names the clause by what it does, and the drafted change lands in that clause
proof: none
```

```example
id: chat-thread.settle-a-clause-reading.x.the-quiet-path
rules: [chat-thread.settle-a-clause-reading.r.nothing-in-doubt-is-one-line-and-no-card, chat-thread.settle-a-clause-reading.r.a-position-in-doubt-is-one-card-and-never-a-list]
case: outside
states: []
given:
  - a second pass over a document Clavia has already read, where each position of the playbook is answered by one clause by name
when: the reading finishes
then:
  - one line in the thread says every position is answered by one clause, and how many there are
  - no question card is shown at all, and the work goes straight on to the consequences
  - read back: the receipts in the conversation hold no reading answer for this pass, because nothing was asked
proof: none
```

```example
id: chat-thread.settle-a-clause-reading.x.two-positions-in-doubt-are-two-cards
rules: [chat-thread.settle-a-clause-reading.r.a-position-in-doubt-is-one-card-and-never-a-list, chat-thread.settle-a-clause-reading.r.a-reading-card-has-three-option-shapes, chat-thread.settle-a-clause-reading.r.the-pager-and-the-way-back-once-the-count-is-known, chat-thread.settle-a-clause-reading.r.doubts-are-asked-in-document-order]
case: bad-input
states: []
given:
  - a document in which two clauses both answer the fees position, the earlier of the two at clause 3 and the later at clause 13
  - a second position, on audits, that Clavia can only guess at, answered by a clause later still
when: the reading finishes and the doubts are counted
then:
  - two question cards are asked, one position each, the fees one first because its clauses come first in the document
  - each card offers Clavia's best guess first, marked recommended with no quote under it, then a different clause, which opens the document's own clause list, and last that nothing here covers it
  - each card carries the pager, 1 of 2 then 2 of 2, and the person can go back to the first and change her answer
  - no list card is shown for either of them
  - read back: the two receipts in the conversation hold the two pairings, and the redline is drafted on those two clauses
proof: none
```

```example
id: chat-thread.settle-a-clause-reading.x.one-answer-serves-the-second-document
rules: [chat-thread.settle-a-clause-reading.r.an-answered-pairing-is-reused-across-the-batch]
case: outside
states: []
given:
  - a batch of two agreements read against one playbook, in which the same pairing of a fees position to a fees and payment clause is in doubt in both
when: the person answers that pairing on the first document and the reading of the second reaches it
then:
  - the second document is not asked about that pairing again: the answer already given is used
  - neither redline carries any extra text about the pairing having been asked
  - read back: the conversation holds one receipt for that pairing, not two, and both redlines treat that clause as the fees position
proof: none
```

```example
id: chat-thread.settle-a-clause-reading.x.a-spreadsheet-is-the-playbook
rules: [chat-thread.settle-a-clause-reading.r.a-playbook-that-is-itself-a-file-is-read-and-agreed-first]
case: bad-input
states: []
given:
  - a lawyer attaches a data processing addendum and a spreadsheet of our positions, and asks for the addendum to be marked up against the positions in the sheet
when: Clavia reads the spreadsheet
then:
  - the sheet's columns are read into positions and agreed before any clause is paired to any of them
  - where the sheet hedges, or holds no position for a thing, that is named rather than filled in
  - the reading of the document then runs as any other, one card per position in doubt
  - read back: the positions the redline says it drafted to are the ones agreed from the sheet, and nothing was paired before that
proof: none
```

```example
id: chat-thread.settle-a-clause-reading.x.two-word-files-and-which-is-the-playbook
rules: [chat-thread.settle-a-clause-reading.r.a-playbook-that-is-itself-a-file-is-read-and-agreed-first]
case: bad-input
states: []
given:
  - a lawyer attaches a data processing addendum and a document of negotiation guidelines, both Word files, and asks for the addendum to be marked up against the guidelines in the attached document
when: Clavia cannot tell from the kind of file which of the two is the playbook
then:
  - one card asks which of the two is the playbook, before the reading, and it is asked once
  - the guidelines are then read out of prose into positions, with their hedges and gaps named
  - read back: the reading cards that follow name the positions read out of the guidelines, and the redline is on the addendum
proof: none
```

## 4. Ripple
None: this page sets no link row of this book, and no stored thing of it holds a reading's id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.settle-a-clause-reading~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.settle-a-clause-reading.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.settle-a-clause-reading.k.copy | copy | n/a: a reading is settled inside one run of a job and is not a record, and a conversation is never copied |
| chat-thread.settle-a-clause-reading.k.outside | outside | n/a: the reading sends nothing out of the app; it asks and is answered inside the conversation |
| chat-thread.settle-a-clause-reading.k.who-may | who-may | q.chat-thread-redline-who-may-redline-what |
| chat-thread.settle-a-clause-reading.k.time | time | n/a: nothing in the reading turns on a date or a timer; the document is read as it was sent |
| chat-thread.settle-a-clause-reading.k.empty-input | empty-input | chat-thread.settle-a-clause-reading.r.a-position-in-doubt-is-one-card-and-never-a-list |
| chat-thread.settle-a-clause-reading.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.settle-a-clause-reading.k.read-cap | read-cap | q.chat-thread-settle-a-clause-reading-how-many-doubts |
| chat-thread.settle-a-clause-reading.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.settle-a-clause-reading.k.stop | stop | q.chat-thread-redline-which-questions-may-be-walked-away-from |

**Nothing to read.** A position no clause answers is a doubt whose last option is that nothing in
the document covers it. A playbook with no positions to read has its gap named, never filled
(chat-thread.settle-a-clause-reading.r.a-playbook-that-is-itself-a-file-is-read-and-agreed-first).

## 7. Screen text that must match
None: every word of a reading card is a rule above, and the card itself — its title line, its
option rows, its pager and its receipt — is chat-turn.ask-one-question's.
The controls it needs are listed in `prd-work/notes/cf-redline.md` for cf-front.
The rows here are written once those control ids exist.

## 8. Open questions

```question
id: q.chat-thread-settle-a-clause-reading-how-many-doubts
blocks: [chat-thread.settle-a-clause-reading.k.read-cap]
ask: The reading asks one card per position in doubt, one at a time, however many there are. A document read against a long playbook could put twenty or more cards in front of one person. Does the run of doubts stop at some number, and what does the person see past it?
options: [every doubt is asked, one card at a time, with the pager saying how many there are, as her PRD has it (recommended); past a set number the remaining doubts are left as Clavia's best guess, named in the issues list for the person to correct]
recommended: every doubt is asked, one card at a time, with the pager saying how many there are, as her PRD has it
default_if_no_answer: every doubt is asked, one card at a time, with the pager saying how many there are, as her PRD has it
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-redline-which-questions-may-be-walked-away-from
blocks: [chat-thread.settle-a-clause-reading.k.stop]
ask: Her open decision 11: the question card has a stop (the cross and Escape) and none of the 58 flows offers it, so today a person cannot walk away from a reading card. Which questions may be stopped?
options: [stop is offered wherever walking away leaves nothing half-done, which her PRD names as the setup run and the gates, and not on the reading cards, where an unanswered pairing would leave the drafting with nothing to stand on (recommended); stop is offered on every question card, and a run stopped part way says what it did not do and keeps nothing]
recommended: stop is offered wherever walking away leaves nothing half-done, which her PRD names as the setup run and the gates, and not on the reading cards, where an unanswered pairing would leave the drafting with nothing to stand on
default_if_no_answer: stop is offered wherever walking away leaves nothing half-done, which her PRD names as the setup run and the gates, and not on the reading cards, where an unanswered pairing would leave the drafting with nothing to stand on
door: two-way
level: edge
who: [product]
status: open
answer: none
```
