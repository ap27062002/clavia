---
id: chat-turn.ask-a-list
kind: action
thing: chat-turn
verb: domain
title: Ask the person a whole list at once, on the mapping card
feature: feat.chat-how-it-asks.scope.a-list-at-once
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

# Ask the person a whole list at once, on the mapping card

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-ask-a-list.md](../../answers/chat-turn-ask-a-list.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia asks a set of pairings as one card, every row visible, when the answer only makes sense read
as a whole. One component serves three jobs: what in a file answers what field, which playbook each
document is read against, and what becomes a field when a template is made. Ticks agree a row, a
quiet picker on the right changes what a row pairs with, and one counting button at the foot
applies them all. Nothing runs until that button is pressed.

This is kind.asking-mode.all-at-once-as-a-list
([kinds-asking-mode.md](../kinds-asking-mode.md)). Everything else is asked one question at a time
on chat-turn.ask-one-question, and the redline's clause reading is never a list.

**Nothing of this is built**, and the counts, values and company names in her PRD are sample data
(pm:request-2026-12-02-chat-flows.md "Names, counts and clauses are sample data and must not become rules.").
What each of the three jobs decides is on the page of that job: the values pairing on
chat-thread.draft-from-a-file-of-values, the pairing of documents to playbooks on
chat-thread.redline-a-batch, and the passages of a new template on chat-thread.make-a-template.
This page is the card they all ask with.

## 2. Rules

#### chat-turn.ask-a-list.r.one-card-with-every-row-visible · One card, every row visible, and one button that applies them all
**When** the answer is a set of pairings that only makes sense read as a whole, **the system shall** ask it as one card with every row visible, ticks to agree a row, and one counting button that applies what is ticked.

```rule
id: chat-turn.ask-a-list.r.one-card-with-every-row-visible
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template]
sources:
  - pm:request-2026-12-02-chat-flows.md "One card, every row visible, ticks to agree, one counting button"
  - pm:request-2026-12-02-chat-flows.md "The answer is a set of pairings that only makes sense read as a whole"
```

#### chat-turn.ask-a-list.r.the-card-serves-three-jobs · One card serves three jobs, and the column names say which
**The system shall** use this one card for three jobs — what in the file answers what, which playbook for which document, and what becomes a field — and **shall** name its two columns for the job it is doing.

```rule
id: chat-turn.ask-a-list.r.the-card-serves-three-jobs
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template, chat-turn.ask-a-list.x.the-same-card-pairs-documents-to-playbooks]
sources:
  - pm:request-2026-12-02-chat-flows.md "One component serves three jobs: what in the file answers what (values to template fields), which playbook for which document, what becomes a field (making a template)."
  - pm:request-2026-12-02-chat-flows.md "A head row with a select-all tick (ticked only when every row that has a field is ticked; it has no half-ticked state) and the two column names"
```

#### chat-turn.ask-a-list.r.the-body-line-carries-the-two-counts · The body line says how many rows pair and how many do not
**When** the card is drawn, **the system shall** put one body line under the title with the two counts: how many rows already pair with something, and how many need something before they can be used.

```rule
id: chat-turn.ask-a-list.r.the-body-line-carries-the-two-counts
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template]
sources:
  - pm:request-2026-12-02-chat-flows.md "A title, then one body line with the two counts"
```

#### chat-turn.ask-a-list.r.rows-that-pair-with-nothing-fall-under-mapping-required · Rows nothing answers fall under their own heading, each saying why
**While** a row pairs with nothing, **the system shall** show it under a Mapping required heading with its own count, with an amber mark after its value whose pointer says why nothing answers it.

```rule
id: chat-turn.ask-a-list.r.rows-that-pair-with-nothing-fall-under-mapping-required
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template]
sources:
  - pm:request-2026-12-02-chat-flows.md "Rows nothing answers fall under Mapping required N, each with an amber info mark right after its value"
```

#### chat-turn.ask-a-list.r.a-row-cannot-be-used-before-it-has-somewhere-to-go · Ticking a row that pairs with nothing opens its picker first
**If** the person ticks a row that pairs with nothing, **then the system shall** open that row's picker first, so a value cannot be used before it has somewhere to go.

```rule
id: chat-turn.ask-a-list.r.a-row-cannot-be-used-before-it-has-somewhere-to-go
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-a-list.x.a-row-with-nothing-to-pair-to-is-ticked]
sources:
  - pm:request-2026-12-02-chat-flows.md "Ticking one opens its field menu first, so a value cannot be used before it has somewhere to go."
  - pm:request-2026-12-02-chat-flows.md "ticking a row with no target opens its field menu first"
```

#### chat-turn.ask-a-list.r.picking-a-pair-ticks-the-row-and-moves-it-up · Picking something ticks the row and moves it up; picking none drops it back
**When** the person picks what a row pairs with, **the system shall** tick that row and move it up among the paired rows, and **when** they pick the none entry, **shall** untick it and drop it back under Mapping required.

```rule
id: chat-turn.ask-a-list.r.picking-a-pair-ticks-the-row-and-moves-it-up
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-a-list.x.a-row-with-nothing-to-pair-to-is-ticked]
sources:
  - pm:request-2026-12-02-chat-flows.md "picking a target ticks the row and moves it up"
  - pm:request-2026-12-02-chat-flows.md "unticks it and drops it back under Mapping required"
```

#### chat-turn.ask-a-list.r.select-all-ticks-only-rows-that-pair · Select-all ticks only the rows that pair with something, and is never half-ticked
**While** the head row's select-all is drawn, **the system shall** tick with it only the rows that pair with something, and **shall** show it ticked only when every such row is ticked, with no half-ticked state.

```rule
id: chat-turn.ask-a-list.r.select-all-ticks-only-rows-that-pair
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-a-list.x.select-all-leaves-the-unpaired-rows]
sources:
  - pm:request-2026-12-02-chat-flows.md "select-all ticks only rows that have a target and has no half-ticked state"
```

#### chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero · The one button counts what is ticked, and is off at zero
**While** nothing is ticked, **the system shall** leave the card's one button off, and **while** rows are ticked, **shall** count them in its own words and run only what is ticked when it is pressed.

```rule
id: chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero
ears: state
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-a-list.x.the-button-is-off-at-zero, chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template]
sources:
  - pm:request-2026-12-02-chat-flows.md "disabled at zero, right-aligned in a pale footer band with a hairline above it, stuck to the bottom of the card"
  - pm:request-2026-12-02-chat-flows.md "One counting primary"
```

#### chat-turn.ask-a-list.r.the-card-is-never-used-for-a-clause-reading · The card is never used for a clause reading
**If** what is being settled is which clause answers which position, **then the system shall** ask it one question at a time on chat-turn.ask-one-question and **shall not** use this card.

```rule
id: chat-turn.ask-a-list.r.the-card-is-never-used-for-a-clause-reading
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-a-list.x.a-clause-reading-is-not-put-on-the-card]
sources:
  - pm:request-2026-12-02-chat-flows.md "Never used for: clause reading, which is always one question at a time (9.1)."
  - pm:request-2026-12-02-chat-flows.md "There is no clause-mapping card in the redline."
```

**Two rules of this card live on the flows that ask it, not here.** A row with no clear pair is
never guessed into the card: that document is asked about on its own question card, which is
chat-thread.redline-a-batch.r.a-document-with-no-clear-match-is-asked-about-never-guessed. And
where every row pairs confidently and none is hedged, no card opens at all and the pairing is said
in one line, which is chat-thread.draft-from-a-file-of-values.r.no-card-when-nothing-is-in-doubt.
Both hold for every job this card does, and neither is retyped here.

#### chat-turn.ask-a-list.r.the-rows-measurements-and-the-cards-height · The rows and the card keep the reference design's measurements
**The system shall** draw each row at least 38px high, with a 16px checkbox and the value read as it stands in the file at 13.5px, and **shall** scroll the list inside the card at at most 460px or 52% of the window.

```rule
id: chat-turn.ask-a-list.r.the-rows-measurements-and-the-cards-height
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template]
sources:
  - pm:request-2026-12-02-chat-flows.md "Rows are at least 38px"
  - pm:request-2026-12-02-chat-flows.md "The list scrolls inside the card, at most 460px or 52% of the window."
  - pm:request-2026-12-02-chat-flows.md "Where this PRD and the artifact disagree on a measurement, the artifact wins and the PRD is corrected"
```

## 3. Examples

```example
id: chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template
rules: [chat-turn.ask-a-list.r.one-card-with-every-row-visible, chat-turn.ask-a-list.r.the-card-serves-three-jobs, chat-turn.ask-a-list.r.the-body-line-carries-the-two-counts, chat-turn.ask-a-list.r.rows-that-pair-with-nothing-fall-under-mapping-required, chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero, chat-turn.ask-a-list.r.the-rows-measurements-and-the-cards-height]
case: time
states: [chat-turn.s.running]
given:
  - a sheet of values and a template whose fields some of them answer, with two values the template has no field for
when: the card opens
then:
  - every row is visible on one card, the two columns named for this job
  - the body line says how many values pair with a field and how many need a field first
  - the two that pair with nothing sit under Mapping required, each with an amber mark whose pointer says why
  - the button at the foot counts the ticked rows, and the list scrolls inside the card rather than down the page
  - nothing is drafted until the button is pressed
proof: none
```

```example
id: chat-turn.ask-a-list.x.the-same-card-pairs-documents-to-playbooks
rules: [chat-turn.ask-a-list.r.the-card-serves-three-jobs]
case: copy
states: []
given:
  - four documents and two playbooks, where three documents pair plainly and one does not
when: the card opens
then:
  - the same card is drawn, its columns named for documents and what each is read against
  - the three plain rows carry their playbook
  - the fourth is not guessed into a row: a question card asks about that document alone, and the answer fills the row (chat-thread.redline-a-batch.r.a-document-with-no-clear-match-is-asked-about-never-guessed)
proof: none
```

```example
id: chat-turn.ask-a-list.x.a-row-with-nothing-to-pair-to-is-ticked
rules: [chat-turn.ask-a-list.r.a-row-cannot-be-used-before-it-has-somewhere-to-go, chat-turn.ask-a-list.r.picking-a-pair-ticks-the-row-and-moves-it-up]
case: empty-input
states: []
given:
  - a card with one row under Mapping required
when: the person ticks that row
then:
  - its picker opens before the tick takes effect
  - picking something ticks the row and moves it up among the paired rows
  - picking the none entry unticks it and drops it back under Mapping required
proof: none
```

```example
id: chat-turn.ask-a-list.x.select-all-leaves-the-unpaired-rows
rules: [chat-turn.ask-a-list.r.select-all-ticks-only-rows-that-pair]
case: keyboard
states: []
given:
  - a card with five rows that pair and four that do not
when: the person presses the select-all tick in the head row
then:
  - the five paired rows are ticked and the four unpaired ones are not
  - the select-all shows as ticked, because every row that pairs is ticked, and never as half-ticked
  - unticking one paired row leaves the select-all unticked rather than half-ticked
proof: none
```

```example
id: chat-turn.ask-a-list.x.the-button-is-off-at-zero
rules: [chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero]
case: empty-input
states: []
given:
  - a card whose every row the person has unticked
when: they look at the footer
then:
  - the button is off and nothing can be applied
  - ticking one row turns it on and its words count that one row
proof: none
```

```example
id: chat-turn.ask-a-list.x.a-clause-reading-is-not-put-on-the-card
rules: [chat-turn.ask-a-list.r.the-card-is-never-used-for-a-clause-reading]
case: copy
states: []
given:
  - a redline whose reading leaves three positions in doubt
when: the reading is settled with the person
then:
  - no list card is drawn for it
  - the three doubts are asked one at a time on question cards, in the order the clauses appear in the document
proof: none
```

## 4. Ripple
None: it sets no link row of this book. What the answers are applied to is the job's own, on
chat-thread.draft-from-a-file-of-values, chat-thread.redline-a-batch and
chat-thread.make-a-template.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to
them is chat-thread.reach.running-turn, on the conversation. The card holds the person inside that
state until its one button is pressed, and nothing runs before it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.ask-a-list.k.same-time | same-time | chat-turn.ask-one-question.r.never-two-cards-open-at-once |
| chat-turn.ask-a-list.k.copy | copy | n/a: a list card is never copied; the same component is drawn again for each of its three jobs (chat-turn.ask-a-list.r.the-card-serves-three-jobs) |
| chat-turn.ask-a-list.k.outside | outside | n/a: the card sends nothing and changes nothing outside the app; its one button applies the ticks inside the run |
| chat-turn.ask-a-list.k.who-may | who-may | q.chat-asks-who-may-answer-a-card |
| chat-turn.ask-a-list.k.time | time | chat-turn.ask-a-list.x.the-card-pairs-a-sheet-to-a-template |
| chat-turn.ask-a-list.k.empty-input | empty-input | chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero |
| chat-turn.ask-a-list.k.deleted-link | deleted-link | q.chat-asks-the-thing-a-question-is-about-is-gone |
| chat-turn.ask-a-list.k.read-cap | read-cap | q.chat-asks-a-list-how-many-rows |
| chat-turn.ask-a-list.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.ask-a-list.k.outside-value | outside-value | n/a: nothing goes out, so no value it sends has a source to name |
| chat-turn.ask-a-list.k.outside-must-not-hold | outside-must-not-hold | n/a: nothing goes out of the app from a list card |
| chat-turn.ask-a-list.k.keyboard | keyboard | q.chat-asks-a-list-by-keyboard |

The keyboard and read-cap rows are asked here because the card is a list a person works through: how
many rows it may hold, and how it is used without a mouse, are both unanswered in her PRD.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-turn.ask-a-list.t.title-names-the-job | screen.list-card.title | the title names the job, such as what in the file answers what | the card is the same component for all three jobs, and the title and the two column names are what say which job this one is | chat-turn.ask-a-list.r.the-card-serves-three-jobs | yes |
| chat-turn.ask-a-list.t.body-holds-the-two-counts | screen.list-card.body | one line with two counts | how many rows already pair with something, and how many need something picked before they can be used at all | chat-turn.ask-a-list.r.the-body-line-carries-the-two-counts | yes |
| chat-turn.ask-a-list.t.mapping-required-heading | screen.list-card.mapping-required | Mapping required, with a count | the rows nothing answers, held apart so they cannot be applied by accident; each says on its pointer why nothing answers it | chat-turn.ask-a-list.r.rows-that-pair-with-nothing-fall-under-mapping-required | yes |
| chat-turn.ask-a-list.t.the-counting-button | screen.list-card.apply | the button counts what is ticked, in the words of the job | it applies the ticked rows and nothing else, and is off while nothing is ticked | chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero | yes |

## 8. Open questions

```question
id: q.chat-asks-a-list-how-many-rows
blocks: [chat-turn.ask-a-list.k.read-cap]
ask: The list scrolls inside the card at at most 460px or 52% of the window, which her PRD and the reference design both give. Neither says how many rows the card may hold. Her sample cards run to 21 passages and 10 documents, and her open decision 5 says a batch past some limit becomes a piece of work with a progress line. Is there a row cap on the card, and what does the person see past it?
options: [no cap: every row is drawn and the list scrolls, however many there are | a cap with the rest reached by searching or filtering inside the card | past a limit the card is not used at all and the work becomes a piece of work with a progress line, as her open decision 5 has it for a batch]
recommended: no cap: every row is drawn and the list scrolls, however many there are
default_if_no_answer: no cap: every row is drawn and the list scrolls, however many there are
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-a-list-by-keyboard
blocks: [chat-turn.ask-a-list.k.keyboard]
ask: Her section 9.1 gives the question card's keys (1 to 9, the arrows, the stop, where focus lands). Section 9.2 gives the list card no keys at all. How is a list card used from the keyboard: moving between rows, ticking one, opening a row's picker and picking in it, the select-all, and pressing the one button?
options: [the rows are a list the arrow keys move through, space ticks, Enter opens the row's picker and the arrows and Enter pick in it, and the button is reached by tab | the card is reached by tab alone, row by row, with no arrow-key list | the keys of the question card are reused: 1 to 9 tick the first nine rows]
recommended: the rows are a list the arrow keys move through, space ticks, Enter opens the row's picker and the arrows and Enter pick in it, and the button is reached by tab
default_if_no_answer: the rows are a list the arrow keys move through, space ticks, Enter opens the row's picker and the arrows and Enter pick in it, and the button is reached by tab
door: two-way
level: main
who: [product]
status: open
answer: none
```
