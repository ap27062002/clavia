---
id: chat-turn.ask-one-question
kind: action
thing: chat-turn
verb: domain
title: Ask the person one question on a card docked above the composer
feature: feat.chat-how-it-asks.scope.one-question-per-card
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

# Ask the person one question on a card docked above the composer

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-ask-one-question.md](../../answers/chat-turn-ask-one-question.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia asks the person one decision it cannot take for itself, on a card docked above the composer,
in front of the conversation. One question per card: a title that is the question, an optional
one-sentence body saying why the answer matters, and two to nine option rows, each with one line
saying what that answer costs. Answering collapses the card to a receipt
(chat-turn.leave-a-receipt) and moves to the next question. Every question in every chat flow of
part-1-chat is asked here or on chat-turn.ask-a-list, and nowhere else.

Which of the two it is, is the mode: this action is kind.asking-mode.one-at-a-time and its three
narrower forms, kind.asking-mode.once-for-the-batch, kind.asking-mode.once-per-document and
kind.asking-mode.once-per-collision-or-ripple, which are all one question per card and differ only
in how often the question is asked ([kinds-asking-mode.md](../kinds-asking-mode.md)).

**Nothing of this is built**, and the titles, option wordings, counts and company names in her PRD
are sample data
(pm:request-2026-12-02-chat-flows.md "Sample people, contracts and numbers are never rules.").

**Today's built card is a different one, and nothing here withdraws it.** What Chat asks with
today is chat-turn.r.question-card-one-question-at-a-time and the rules under it on
[00-about.md](00-about.md): at most four questions on one card, keys 1 to 4, a dot per question.
Those hold for the template flows only, which is what the PM team kept the Chat part to on
2026-11-27. Her 2026-12-02 card is the card the 58 chat flows ask with — one question, keys 1 to 9,
a pager instead of dots. Whether the two become one card is
q.chat-asks-one-card-or-two-across-the-template-flows.

## 2. Rules

#### chat-turn.ask-one-question.r.one-question-per-card · One question to a card, and answering moves to the next
**When** Clavia needs an answer that changes what happens next, **the system shall** put one question on the card, and **shall** move to the next question only once that one is answered.

```rule
id: chat-turn.ask-one-question.r.one-question-per-card
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
remembers: which question of the run has been answered, and the answer itself as its receipt, held with the turn that asked it, until the conversation ends
questions: []
examples: [chat-turn.ask-one-question.x.one-question-then-the-next]
sources:
  - pm:request-2026-12-02-chat-flows.md "One question per card. Answering moves to the next; the answer stays as a one-line receipt."
  - pm:request-2026-12-02-chat-flows.md "The answer changes what happens next"
```
**What it remembers, and for how long.** Moving to the next question only once this one is
answered means the run holds which question has been answered. That is kept with the turn that
asked it and goes when the conversation ends; the answer itself stays visible as its receipt
(chat-turn.leave-a-receipt). Nothing of it outlives the conversation, and her PRD asks for nothing
that would.

**Why it is one and not several.** The seventh shape — several choices on one card — is a component
no flow may ask with, and the pager that replaced the one pre-answered setup card is written out
with her words on [kinds-asking-mode.md](../kinds-asking-mode.md).

#### chat-turn.ask-one-question.r.the-card-is-docked-above-the-composer · The card is docked above the composer, in front of the conversation
**The system shall** dock the question card above the composer and in front of the conversation, so a question the person has scrolled past is never lost.

```rule
id: chat-turn.ask-one-question.r.the-card-is-docked-above-the-composer
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-one-question.x.the-card-stays-in-front-of-the-conversation]
sources:
  - pm:request-2026-12-02-chat-flows.md "Docked above the composer, in front of the conversation, so a question scrolled past is never lost."
```

#### chat-turn.ask-one-question.r.option-rows-carry-their-consequence · Each option is a row, and each row says in one line what that answer does
**When** the card is drawn, **the system shall** show two to nine option rows, each with a number key, a label and one line saying what follows from picking it.

```rule
id: chat-turn.ask-one-question.r.option-rows-carry-their-consequence
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-one-question.x.one-question-then-the-next]
sources:
  - pm:request-2026-12-02-chat-flows.md "Options are rows, each with its consequence in one line. The first row is the recommended path."
  - pm:request-2026-12-02-chat-flows.md "2 to 9 option rows"
```

The measurements of a row — a 28px number key, a 14/20 label at weight 400 and one line of
consequence at 12.5/18, upright and never italic — are the reference design's, and the reference
design wins over this PRD wherever the two differ on a measurement
(pm:request-2026-12-02-chat-flows.md "Where this PRD and the artifact disagree on a measurement, the artifact wins and the PRD is corrected").

#### chat-turn.ask-one-question.r.the-first-option-is-the-best-guess-and-says-so · The first row is Clavia's own best guess, and says that it is
**While** Clavia has a best guess, **the system shall** put it first and mark it as the recommended path, and **shall** say in the row that it is the guess.

```rule
id: chat-turn.ask-one-question.r.the-first-option-is-the-best-guess-and-says-so
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-one-question.x.the-guess-goes-first]
sources:
  - pm:request-2026-12-02-chat-flows.md "The first option is the agent's best guess when it has one, and says so."
  - pm:request-2026-12-02-chat-flows.md "Options are rows, each with its consequence in one line. The first row is the recommended path."
```

**A guess marked as a guess is not a silent choice.** It is the one way the card can lead and still
obey her sixth never: Clavia may not choose a playbook, a side or whose paper it is without saying
so (pm:request-2026-12-02-chat-flows.md "Never silently choose a playbook, a side, or whose paper it is. Say it and make it correctable.").

#### chat-turn.ask-one-question.r.keys-one-to-nine-answer · The number keys answer, one key per row
**When** a card is open and nobody is typing in the composer, **the system shall** take the keys 1 to 9 as the answer on the row of that number.

```rule
id: chat-turn.ask-one-question.r.keys-one-to-nine-answer
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move]
sources:
  - pm:request-2026-12-02-chat-flows.md "Keys 1 to 9 answer."
```

#### chat-turn.ask-one-question.r.never-asked-when-the-answer-can-be-read · Nothing is asked that the record or the sentence already answers
**If** the record, the ticket, the sender or the person's own sentence already answers the question, **then the system shall** state the answer in the thread with where it came from instead of asking, and **shall not** ask it again.

```rule
id: chat-turn.ask-one-question.r.never-asked-when-the-answer-can-be-read
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-one-question.x.a-question-the-record-answers-is-not-asked, chat-turn.ask-one-question.x.one-question-then-the-next]
sources:
  - pm:request-2026-12-02-chat-flows.md "never asked when the answer can be read; never more than one open at once"
  - pm:request-2026-12-02-chat-flows.md "The record or the sentence already answers it"
```

That stated answer is kind.asking-mode.said-not-asked, and what it reads like is
chat-turn.say-what-it-read-and-assumed.r.one-sentence-before-any-question.

#### chat-turn.ask-one-question.r.never-two-cards-open-at-once · Never two questions open at the same time
**While** a question card is open, **the system shall** open no second question card, however many questions the run still has to ask.

```rule
id: chat-turn.ask-one-question.r.never-two-cards-open-at-once
ears: state
uses: []
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.ask-one-question.x.a-second-question-waits, chat-turn.ask-one-question.x.one-question-then-the-next]
sources:
  - pm:request-2026-12-02-chat-flows.md "never asked when the answer can be read; never more than one open at once"
```

#### chat-turn.ask-one-question.r.the-pager-moves-with-the-arrows-and-the-keys · Where a pager shows, the arrows and the arrow keys move between questions, and Next waits for an answer
**While** a card carries a pager, **the system shall** offer Previous and Next arrow buttons and take the left and right arrow keys to move between that run's questions, with Next off until the question on show is answered.

```rule
id: chat-turn.ask-one-question.r.the-pager-moves-with-the-arrows-and-the-keys
ears: state
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move]
sources:
  - pm:request-2026-12-02-chat-flows.md "move between questions when there is a pager, Next disabled until answered"
  - pm:request-2026-12-02-chat-flows.md "Where a flow row and this catalogue differ, this catalogue is the intended behaviour and the flow row is what the prototype does today."
```

**The prototype has no way back.** It shows the count only, which is what the flow rows record; the
catalogue is the intended behaviour and wins over them, which is why this rule is the arrows and the
keys and not the count alone.

#### chat-turn.ask-one-question.r.focus-lands-on-the-first-option-and-goes-back-to-the-composer · Focus lands on the first option and returns to the composer on an answer
**When** a card opens, **the system shall** put focus on its first option row, and **when** the question is answered, **shall** return focus to the composer.

```rule
id: chat-turn.ask-one-question.r.focus-lands-on-the-first-option-and-goes-back-to-the-composer
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move]
sources:
  - pm:request-2026-12-02-chat-flows.md "Focus lands on the first option on open and returns to the composer on answer."
```

#### chat-turn.ask-one-question.r.reduced-motion-is-respected · The card respects reduced motion
**While** the person has asked for reduced motion, **the system shall** draw the card and its answer without the motion it would otherwise use.

```rule
id: chat-turn.ask-one-question.r.reduced-motion-is-respected
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: edge
questions: []
examples: [chat-turn.ask-one-question.x.reduced-motion-draws-no-motion]
sources:
  - pm:request-2026-12-02-chat-flows.md "Respect reduced motion."
```

What reduced motion does to the work log is
chat-turn.show-the-work-log.r.reduced-motion-resolves-the-whole-sequence-at-once.

#### chat-turn.ask-one-question.r.the-pager-shows-only-when-the-run-is-known-in-advance · The pager shows only where the number of questions is known before the asking starts
**While** the whole run of questions is known before the first of them is asked, **the system shall** show the pager, and **shall** leave it off wherever the number of questions depends on the answers.

```rule
id: chat-turn.ask-one-question.r.the-pager-shows-only-when-the-run-is-known-in-advance
ears: state
uses: []
cases: []
states: []
status: unknown
decision: none
level: main
questions: [q.chat-asks-pager-rule]
examples: [chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move]
sources:
  - pm:request-2026-12-02-chat-flows.md "Pager rule. Shown only when the run is known in advance."
```

**Why it is not decided.** She lists the pager rule among her open decisions and her
recommendation is one word, Confirm, so the rule waits on q.chat-asks-pager-rule. Which runs are
known in advance — the setup run, the reading cards where a spreadsheet or a document is the
playbook, the per-document reading in a batch, and the clause doubts once the reading has finished
— belongs to the pages of those runs.

#### chat-turn.ask-one-question.r.a-question-may-be-walked-away-from · A question offers its stop only where walking away leaves nothing half-done
**While** a question is one that can be walked away from without leaving work half-done, **the system shall** offer its stop, and **shall** say that the flow has halted when it is taken.

```rule
id: chat-turn.ask-one-question.r.a-question-may-be-walked-away-from
ears: state
uses: []
cases: []
states: []
status: unknown
decision: none
level: main
questions: [q.chat-asks-where-the-stop-is-offered, q.chat-asks-what-a-stopped-card-says]
examples: [chat-turn.ask-one-question.x.the-stop-is-offered-on-a-setup-question]
sources:
  - pm:request-2026-12-02-chat-flows.md "Stop. The card has a stop"
  - pm:request-2026-12-02-chat-flows.md "Offer it wherever walking away leaves nothing half-done (the setup run, the gates)."
```

**The stop is built and offered nowhere.** The reference design shows it on every question card and
the prototype builds both the button and the key, but no flow of the 58 allows stopping
(pm:request-2026-12-02-chat-flows.md "and none of the 58 flows offers it."). So where it is offered
is her open decision 11, and what a stopped card says is not designed yet.

#### chat-turn.ask-one-question.r.something-else-takes-the-persons-own-words · A last row takes the person's own words, where the question is not a fixed choice
**Where** a question is not a fixed choice, **the system shall** offer a last row that takes free text, with Skip until something is typed and Next once it is.

```rule
id: chat-turn.ask-one-question.r.something-else-takes-the-persons-own-words
ears: optional
uses: []
cases: [empty-input]
states: []
status: unknown
decision: none
level: edge
questions: [q.chat-asks-something-else-row]
examples: [chat-turn.ask-one-question.x.something-else-takes-the-typed-words]
sources:
  - pm:request-2026-12-02-chat-flows.md "that takes free text, with Skip (becomes Next once something is typed). The prototype has no such row yet."
```

## 3. Examples

```example
id: chat-turn.ask-one-question.x.one-question-then-the-next
rules: [chat-turn.ask-one-question.r.one-question-per-card, chat-turn.ask-one-question.r.option-rows-carry-their-consequence, chat-turn.ask-one-question.r.never-two-cards-open-at-once, chat-turn.ask-one-question.r.never-asked-when-the-answer-can-be-read]
case: same-time
states: []
given:
  - a run with two questions to ask, the first about whose paper a document is and the second about the position to draft to
when: the card opens
then:
  - the card carries the first question alone, with its options as rows and one line on each saying what that answer does
  - the second question is not drawn anywhere while the first is open
  - answering the first collapses it to a receipt and the second takes its place
proof: none
```

```example
id: chat-turn.ask-one-question.x.the-card-stays-in-front-of-the-conversation
rules: [chat-turn.ask-one-question.r.the-card-is-docked-above-the-composer]
case: time
states: [chat-turn.s.running]
given:
  - a question card open, and a long conversation above it
when: the person scrolls the conversation up to re-read the work log
then:
  - the card stays docked above the composer, in front of the conversation
  - the question is still answerable without scrolling back down
proof: none
```

```example
id: chat-turn.ask-one-question.x.the-guess-goes-first
rules: [chat-turn.ask-one-question.r.the-first-option-is-the-best-guess-and-says-so]
case: who-may
states: []
given:
  - a question asking which playbook a document should be read against, where Clavia has a guess from what the document is
when: the card opens
then:
  - the guess is the first row and the row says it is the guess
  - the other candidates follow, each with its own one line
  - nothing is read against any playbook until the person picks a row
proof: none
```

```example
id: chat-turn.ask-one-question.x.a-question-the-record-answers-is-not-asked
rules: [chat-turn.ask-one-question.r.never-asked-when-the-answer-can-be-read]
case: empty-input
states: []
given:
  - a request whose record names the counterparty, and a sentence that names the request
when: the flow reaches the point where it would ask which counterparty this is
then:
  - no card opens for it
  - the thread says the counterparty and where it was read from
  - it is not asked again later in the same run
proof: none
```

```example
id: chat-turn.ask-one-question.x.a-second-question-waits
rules: [chat-turn.ask-one-question.r.never-two-cards-open-at-once]
case: same-time
states: [chat-turn.s.running]
given:
  - a question card open about the position to draft to
when: the reading finishes and raises three clause doubts while that card is still unanswered
then:
  - no second card is drawn
  - the three doubts are asked one at a time after the open question is answered
proof: none
```

```example
id: chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move
rules: [chat-turn.ask-one-question.r.keys-one-to-nine-answer, chat-turn.ask-one-question.r.the-pager-moves-with-the-arrows-and-the-keys, chat-turn.ask-one-question.r.focus-lands-on-the-first-option-and-goes-back-to-the-composer, chat-turn.ask-one-question.r.the-pager-shows-only-when-the-run-is-known-in-advance]
case: keyboard
states: []
given:
  - a setup run of three questions, known before the first is asked, and the person touching nothing but the keyboard
when: the first card opens
then:
  - focus is on its first option row and the pager reads the first of three
  - pressing 2 answers on the second row, and focus goes back to the composer
  - the right arrow key moves to the next question, and Next is off until that one is answered
  - the left arrow key goes back to the first, with its answer still on it
proof: none
```

```example
id: chat-turn.ask-one-question.x.reduced-motion-draws-no-motion
rules: [chat-turn.ask-one-question.r.reduced-motion-is-respected]
case: keyboard
states: []
given:
  - a person whose machine asks for reduced motion
when: a question card opens and is answered
then:
  - the card appears and collapses to its receipt without the motion it would otherwise use
  - every word of the card and the receipt is the same as for anyone else
proof: none
```

```example
id: chat-turn.ask-one-question.x.the-stop-is-offered-on-a-setup-question
rules: [chat-turn.ask-one-question.r.a-question-may-be-walked-away-from]
case: empty-input
states: [chat-turn.s.running]
given:
  - a setup question, where nothing has been drafted and walking away leaves nothing half-done
when: the person takes the card's stop
then:
  - the card goes
  - the thread says the flow has halted and that nothing was drafted
  - nothing is written, saved or sent
proof: none
```

```example
id: chat-turn.ask-one-question.x.something-else-takes-the-typed-words
rules: [chat-turn.ask-one-question.r.something-else-takes-the-persons-own-words]
case: empty-input
states: []
given:
  - a question that is not a fixed choice, with three options and a last row that takes free text
when: the person puts the cursor in that row and types nothing, then types a direction of their own
then:
  - while the row is empty the footer offers Skip
  - once words are in it the footer offers Next, and the words themselves are the answer
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The card is drawn for a turn and a turn stores only its
conversation and, where it has one, a playbook (chat-turn.l.artifact-thread,
chat-turn.l.artifact-playbook), and neither is touched by asking a question.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to
them is chat-thread.reach.running-turn, on the conversation. A person is inside that state for the
whole of the asking, which is why the card carries no work of its own to lose.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.ask-one-question.k.same-time | same-time | chat-turn.ask-one-question.r.never-two-cards-open-at-once |
| chat-turn.ask-one-question.k.copy | copy | n/a: a question card is never copied; it is drawn once, answered once and kept as the receipt of chat-turn.leave-a-receipt |
| chat-turn.ask-one-question.k.outside | outside | n/a: asking sends nothing and changes nothing outside the app. Her first principle is that nothing is written, tagged, saved, sent or published until a person presses something, and an unanswered question has pressed nothing (pm:request-2026-12-02-chat-flows.md "Nothing is written, tagged, saved, sent or published until a person presses something.") |
| chat-turn.ask-one-question.k.who-may | who-may | q.chat-asks-who-may-answer-a-card |
| chat-turn.ask-one-question.k.time | time | chat-turn.ask-one-question.x.the-card-stays-in-front-of-the-conversation |
| chat-turn.ask-one-question.k.empty-input | empty-input | chat-turn.ask-one-question.r.something-else-takes-the-persons-own-words |
| chat-turn.ask-one-question.k.deleted-link | deleted-link | q.chat-asks-the-thing-a-question-is-about-is-gone |
| chat-turn.ask-one-question.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.ask-one-question.k.outside-value | outside-value | n/a: nothing goes out, so no value it sends has a source to name |
| chat-turn.ask-one-question.k.outside-must-not-hold | outside-must-not-hold | n/a: nothing goes out of the app from a question card |
| chat-turn.ask-one-question.k.keyboard | keyboard | chat-turn.ask-one-question.x.the-keys-answer-and-the-arrows-move |

The keyboard row is a screen case of CASES.md, written here because the keys are the card's own and
her section 9.1 answers them: the number keys, the arrows, the stop and where focus goes. The
screens page names this action and points at the same example.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-turn.ask-one-question.t.title-is-the-question | screen.chat-question-card | the title is the question itself, at 15/22 and weight 500 | the card carries exactly one question, and the title is it; there is no second question anywhere on the card | chat-turn.ask-one-question.r.one-question-per-card | yes |
| chat-turn.ask-one-question.t.body-says-why-it-matters | screen.chat-question-card | an optional one sentence under the title | it says what turns on the answer, so the person can tell a question that changes the draft from one that changes only the reading | chat-turn.ask-one-question.r.option-rows-carry-their-consequence | yes |
| chat-turn.ask-one-question.t.first-row-says-it-is-the-guess | screen.chat-question-card | the first row names itself the recommended path | the row holds Clavia's own guess, so a reader can tell a guess from a fact and correct it in one press | chat-turn.ask-one-question.r.the-first-option-is-the-best-guess-and-says-so | yes |
| chat-turn.ask-one-question.t.pager-counts-the-run | screen.chat-question-card | n of m | how many questions this run has and which one is on show, shown only where the whole run was known before the first question; the prototype shows the count with no way back, while the reference design has Previous and Next | chat-turn.ask-one-question.r.the-pager-shows-only-when-the-run-is-known-in-advance | no |
| chat-turn.ask-one-question.t.the-stop-closes-the-card | screen.chat-question-card | the stop in the card header | it closes the card and halts the flow, and today no flow offers it, so nothing on any screen a person can reach presses it | chat-turn.ask-one-question.r.a-question-may-be-walked-away-from | no |

## 8. Open questions

```question
id: q.chat-asks-pager-rule
blocks: [chat-turn.ask-one-question.r.the-pager-shows-only-when-the-run-is-known-in-advance]
ask: The pager (n of m) shows only where the whole run of questions is known before the first of them is asked: the setup run, the reading cards where a spreadsheet or a document is the playbook, the per-document reading in a batch, and the clause doubts once the reading has finished. It is absent wherever the count depends on the answers: source confirmations, ripples and per-field questions. Her open decision 12 asks for this rule to be confirmed. Is it the rule?
options: [confirm it: the pager shows only where the run is known in advance | show a pager everywhere, counting the questions asked so far rather than the run | show no pager at all, as the prototype does for the unpaged cards]
recommended: confirm it: the pager shows only where the run is known in advance
default_if_no_answer: confirm it: the pager shows only where the run is known in advance
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-where-the-stop-is-offered
blocks: [chat-turn.ask-one-question.r.a-question-may-be-walked-away-from]
ask: The question card has a stop, the reference design shows it on every card, and the prototype builds the button and the key. None of the 58 flows offers it. Her open decision 11 asks where it should be offered.
options: [wherever walking away leaves nothing half-done, which is the setup run and the gates | on every question card, with the flow halting and saying so | on no card: a run that has started is answered or abandoned by leaving the conversation]
recommended: wherever walking away leaves nothing half-done, which is the setup run and the gates
default_if_no_answer: wherever walking away leaves nothing half-done, which is the setup run and the gates
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-what-a-stopped-card-says
blocks: [chat-turn.ask-one-question.r.a-question-may-be-walked-away-from]
ask: Her section 9 says the exact wording of the stopped state for a question card is not designed yet. What does the thread say when a person stops a question?
options: [it says the flow has halted, what was read and that nothing was drafted, as the halt on the wrong end of a playbook does | the card goes with no message, and the person starts again by asking | it says the flow has halted and offers Start again, with nothing kept]
recommended: it says the flow has halted, what was read and that nothing was drafted, as the halt on the wrong end of a playbook does
default_if_no_answer: it says the flow has halted, what was read and that nothing was drafted, as the halt on the wrong end of a playbook does
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-something-else-row
blocks: [chat-turn.ask-one-question.r.something-else-takes-the-persons-own-words]
ask: The reference design adds a last row that takes free text, with Skip becoming Next once something is typed. The prototype has no such row yet. Does the product have it, and on which questions?
options: [on every question that is not a fixed choice, as the reference design has it | on no question: every answer is one of the rows, and a direction of one's own is typed in the composer | on every question, including the fixed choices, with the typed words refused where they match no option]
recommended: on every question that is not a fixed choice, as the reference design has it
default_if_no_answer: on every question that is not a fixed choice, as the reference design has it
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-who-may-answer-a-card
blocks: [chat-turn.ask-one-question.k.who-may, chat-turn.ask-a-list.k.who-may]
ask: Who may answer a question card or a list card? Every one of her flows is one person's conversation, and she says nothing about a second reader. A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so a card may be in front of somebody who is not the person who asked.
options: [only the person whose conversation it is: anyone else sees the card and the receipt and cannot answer | anyone the chat is shared with as an editor or contributor may answer, and the receipt names who did | anyone who can open the chat may answer, and the receipt names who did]
recommended: only the person whose conversation it is: anyone else sees the card and the receipt and cannot answer
default_if_no_answer: only the person whose conversation it is: anyone else sees the card and the receipt and cannot answer
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-the-thing-a-question-is-about-is-gone
blocks: [chat-turn.ask-one-question.k.deleted-link, chat-turn.ask-a-list.k.deleted-link]
ask: A card is open about a document, a playbook or a request that is deleted, or that the person may no longer open, before they answer it. What happens to the card?
options: [the card says the thing is gone or no longer theirs to open, its options are off, and the run goes on without that thing as it does for a file it was handed back | the card stays answerable and the answer is applied to what was read before it went | the whole run halts and says what went]
recommended: the card says the thing is gone or no longer theirs to open, its options are off, and the run goes on without that thing as it does for a file it was handed back
default_if_no_answer: the card says the thing is gone or no longer theirs to open, its options are off, and the run goes on without that thing as it does for a file it was handed back
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-one-card-or-two-across-the-template-flows
blocks: [chat-turn.ask-one-question.r.one-question-per-card, chat-turn.ask-one-question.r.keys-one-to-nine-answer]
ask: The book already has a question card, for the template flows only: at most four questions on one card, keys 1 to 4, a dot per question, answers posted as the person's own message (chat-turn.r.question-card-one-question-at-a-time and the rules under it). Her PRD of 2026-12-02 specifies one question per card, keys 1 to 9 and a pager. Are these one card or two?
options: [one card: the 2026-12-02 card replaces the template flows' card, and the four rules that differ are withdrawn | two cards: the template flows keep their own card and the chat flows get this one | one card, built to the 2026-12-02 rules, and the template flows keep asking up to four questions by asking them one after another on it]
recommended: one card, built to the 2026-12-02 rules, and the template flows keep asking up to four questions by asking them one after another on it
default_if_no_answer: one card, built to the 2026-12-02 rules, and the template flows keep asking up to four questions by asking them one after another on it
door: two-way
level: main
who: [product]
status: open
answer: none
```
