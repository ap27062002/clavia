---
id: chat-turn.show-the-work-log
kind: action
thing: chat-turn
verb: domain
title: Show the work log of what the agent is doing, step by step
feature: feat.chat-how-it-asks.scope.the-work-log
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

# Show the work log of what the agent is doing, step by step

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-show-the-work-log.md](../../answers/chat-turn-show-the-work-log.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia shows what it is doing while it does it, in a hairline box of steps above its answer, so the
person is never watching nothing. Each step says what it read and how much of it: a ring while it
runs, a tick that draws itself when it lands, and its own count on the right. A step may fold open
an aside under itself. Once the work is finished the box folds to one line. Every flow shows it
before its first card or message.

**Nothing of this is built**, and the step labels and counts in her PRD are sample data. What steps
a particular flow runs — reading the agreement definitions first, looking up what we hold on the
counterparty, reading a template and its fields — belongs to that flow's page. This page is the box
they are shown in.

What the work log says is also where some answers are stated rather than asked: whose paper a
document is is read from the ticket, the sender or the document and said here, with one tap to
correct (chat-thread.redline-against-a-playbook), which is kind.asking-mode.said-not-asked
([kinds-asking-mode.md](../kinds-asking-mode.md)).

## 2. Rules

#### chat-turn.show-the-work-log.r.a-hairline-box-of-steps-that-folds · The work log is a hairline box of steps that folds out and back to one line
**When** a turn begins its work, **the system shall** show a hairline-bordered box above the answer with a heading line and one row per step, and **shall** fold it back to that one line once the work is finished.

```rule
id: chat-turn.show-the-work-log.r.a-hairline-box-of-steps-that-folds
ears: event
uses: []
cases: []
states: [chat-turn.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-the-work-log.x.the-box-runs-then-folds]
sources:
  - pm:request-2026-12-02-chat-flows.md "A hairline box of steps, collapsed to one line"
  - pm:request-2026-12-02-chat-flows.md "A hairline-bordered box that folds out."
  - pm:request-2026-12-02-chat-flows.md "States: running, done, folded (default once finished). Reduced motion removes the spinner animation."
```

#### chat-turn.show-the-work-log.r.every-flow-shows-it-before-its-first-card · Every flow shows the work log before it asks or says anything
**When** a flow starts, **the system shall** show the work log before its first card and before its first message, whether or not that flow asks anything at all.

```rule
id: chat-turn.show-the-work-log.r.every-flow-shows-it-before-its-first-card
ears: event
uses: []
cases: []
states: [chat-turn.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-the-work-log.x.the-box-runs-then-folds, chat-turn.show-the-work-log.x.a-flow-that-asks-nothing-still-shows-its-work]
sources:
  - pm:request-2026-12-02-chat-flows.md "Used by: every flow before its first card or message."
  - pm:request-2026-12-02-chat-flows.md "For: showing what the agent is doing so the person is never watching nothing."
```

**Ten of her fifty-eight flows ask nothing at all.** For those the work log is the whole of what the
person sees before the answer, which is why it is shown by every flow and not only by the ones with
a card.

#### chat-turn.show-the-work-log.r.a-step-shows-a-ring-then-a-tick-and-its-count · A step rings while it runs, ticks when it lands, and carries its own count
**While** a step is running, **the system shall** show a ring on it, and **when** it lands, **shall** draw its tick and put that step's own result on the right.

```rule
id: chat-turn.show-the-work-log.r.a-step-shows-a-ring-then-a-tick-and-its-count
ears: state
uses: []
cases: []
states: [chat-turn.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-the-work-log.x.the-box-runs-then-folds]
sources:
  - pm:request-2026-12-02-chat-flows.md "Each step shows a ring while it runs and a tick that draws itself when it lands, a result count on the right"
```

#### chat-turn.show-the-work-log.r.a-step-that-reads-a-file-names-it-and-counts-what-it-found · A step that reads something names it and says how much it found
**When** a step reads a file, **the system shall** name that file in the step and say how many values or clauses it found in it.

```rule
id: chat-turn.show-the-work-log.r.a-step-that-reads-a-file-names-it-and-counts-what-it-found
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-the-work-log.x.a-reading-step-names-the-file-and-the-count]
sources:
  - pm:request-2026-12-02-chat-flows.md "a step that reads a file names it and says how many values or clauses it found"
```

#### chat-turn.show-the-work-log.r.a-step-that-matched-says-how-many-of-how-many · A step that matched says how many of how many, never a bare tick
**If** a step matched some of what it read against something else, **then the system shall** say how many of how many it matched and **shall not** show a bare tick for it.

```rule
id: chat-turn.show-the-work-log.r.a-step-that-matched-says-how-many-of-how-many
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-the-work-log.x.a-matching-step-says-how-many-of-how-many, chat-turn.show-the-work-log.x.a-reading-step-names-the-file-and-the-count]
sources:
  - pm:request-2026-12-02-chat-flows.md "never a bare tick"
```

**Why a bare tick is not allowed.** A tick says it happened; a count says what it did. The count on
a matching step is the number a person checks a draft against, which is why her drafting flows say
how many of the template's fields the record answered rather than that it filled them.

#### chat-turn.show-the-work-log.r.a-step-may-fold-open-an-aside · A step may fold an aside open under itself
**Where** a step has something to add about what it could not do, **the system shall** let it fold an aside open under that step.

```rule
id: chat-turn.show-the-work-log.r.a-step-may-fold-open-an-aside
ears: optional
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-the-work-log.x.a-matching-step-says-how-many-of-how-many]
sources:
  - pm:request-2026-12-02-chat-flows.md "an optional aside that folds open"
  - pm:request-2026-12-02-chat-flows.md "an optional sub-step aside that folds out under a step"
```

The aside is not where a blocked file is explained: everything Clavia cannot do is said once,
together, by chat-turn.say-what-it-cannot-do.r.said-once-together-and-never-one-question-per-file.

#### chat-turn.show-the-work-log.r.a-step-keeps-its-own-timing-and-a-minimum-dwell · How long a step takes comes from the step, and a fast step still stays readable
**The system shall** take how long a step is shown from the step itself, and **shall** keep each step on screen for a minimum time so a fast step is still readable.

```rule
id: chat-turn.show-the-work-log.r.a-step-keeps-its-own-timing-and-a-minimum-dwell
ears: ubiquitous
uses: []
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: [q.chat-asks-work-log-minimum-dwell]
examples: [chat-turn.show-the-work-log.x.a-fast-step-is-still-readable]
sources:
  - pm:request-2026-12-02-chat-flows.md "How long a step takes comes from the step."
  - pm:request-2026-12-02-chat-flows.md "per-step minimum dwell so fast steps stay readable"
```

**The number is not hers.** She names a minimum dwell and no figure for it, so how long it is is
q.chat-asks-work-log-minimum-dwell. The rule stands without the number: the dwell exists.

#### chat-turn.show-the-work-log.r.reduced-motion-resolves-the-whole-sequence-at-once · Under reduced motion the whole sequence resolves at once
**While** the person has asked for reduced motion, **the system shall** resolve the whole sequence of steps at once and **shall not** animate the ring.

```rule
id: chat-turn.show-the-work-log.r.reduced-motion-resolves-the-whole-sequence-at-once
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
level: main
questions: []
examples: [chat-turn.show-the-work-log.x.reduced-motion-resolves-at-once]
sources:
  - pm:request-2026-12-02-chat-flows.md "Under reduced motion the whole sequence resolves at once."
  - pm:request-2026-12-02-chat-flows.md "States: running, done, folded (default once finished). Reduced motion removes the spinner animation."
```

#### chat-turn.show-the-work-log.r.a-step-that-fails-says-so-in-the-log · A step whose read fails says so where it ran
**If** a step cannot do what it says it is doing, **then the system shall** say so on that step rather than leave its ring running or draw its tick.

```rule
id: chat-turn.show-the-work-log.r.a-step-that-fails-says-so-in-the-log
ears: unwanted
uses: []
cases: []
states: [chat-turn.s.running]
status: unknown
decision: none
level: main
questions: [q.chat-asks-work-log-loading-and-error-states]
examples: [chat-turn.show-the-work-log.x.a-step-that-fails-says-so, chat-turn.show-the-work-log.x.a-reading-step-names-the-file-and-the-count]
sources:
  - pm:request-2026-12-02-chat-flows.md "Open: loading and error states for the work log, and the exact wording of the stopped state for a question card, are not designed yet."
```

**Her own open end.** She says the work log's loading and error states are not designed, so this
rule is what must be true of them and no more. Today's built trace, for the template flows, offers
Try again from the step that failed (chat-turn.r.a-failed-step-offers-try-again), which is the
recommended option of the question.

#### chat-turn.show-the-work-log.r.a-step-names-everything-it-read · A step names everything it read, whoever is looking at the log
**When** a step reports what it read, **the system shall** name the file, the channel, the thread or the person it read, whether or not the person looking at the log could open that thing themselves.

```rule
id: chat-turn.show-the-work-log.r.a-step-names-everything-it-read
ears: event
uses: []
cases: [who-may, outside-must-not-hold]
states: []
status: decided
decision: dec.2026-12-02.a-citation-is-free-of-the-readers-permissions
level: main
questions: []
examples: [chat-turn.show-the-work-log.x.a-step-names-a-channel-the-reader-cannot-open]
sources:
  - pm:answers.md "yes, same as citations: if Clavia read it the log says what it read, whoever is looking"
```

**Why this rule names a decision instead of arguing it.** She gave the work log the same answer she
gave citations, in the same breath, so one decision carries both:
dec.2026-12-02.a-citation-is-free-of-the-readers-permissions. What it chose, what the book had
recommended instead, what it costs and what it leaves against her own decision 6 are written there
and on chat-turn.cite-a-source, and are not written again here.

**Of the two, this is the broader.** A chip names a record; a step names channels, threads and
people. So the same answer reaches further here: the log can tell a reader which channel a
conversation happened in, and who was in it, where a chip would only have told them which record a
number came from. She was asked the two halves separately and answered them the same way.

## 3. Examples

```example
id: chat-turn.show-the-work-log.x.the-box-runs-then-folds
rules: [chat-turn.show-the-work-log.r.a-hairline-box-of-steps-that-folds, chat-turn.show-the-work-log.r.every-flow-shows-it-before-its-first-card, chat-turn.show-the-work-log.r.a-step-shows-a-ring-then-a-tick-and-its-count]
case: time
states: [chat-turn.s.running]
given:
  - a flow with three steps to run before its first question
when: the person presses send
then:
  - the hairline box appears before any card or message, with its heading line and the three steps
  - the step that is running carries a ring, and the ones that have landed carry a drawn tick and their own result on the right
  - once the third step lands the box folds to its one line
  - only then does the first question card open
proof: none
```

```example
id: chat-turn.show-the-work-log.x.a-flow-that-asks-nothing-still-shows-its-work
rules: [chat-turn.show-the-work-log.r.every-flow-shows-it-before-its-first-card]
case: empty-input
states: [chat-turn.s.running]
given:
  - a flow that asks nothing at all, such as one that reads a request and says where it stands
when: the person presses send
then:
  - the work log is still shown, with what it read as its steps
  - the answer follows it
proof: none
```

```example
id: chat-turn.show-the-work-log.x.a-reading-step-names-the-file-and-the-count
rules: [chat-turn.show-the-work-log.r.a-step-that-reads-a-file-names-it-and-counts-what-it-found, chat-turn.show-the-work-log.r.a-step-that-matched-says-how-many-of-how-many, chat-turn.show-the-work-log.r.a-step-that-fails-says-so-in-the-log]
case: deleted-link
states: []
given:
  - a template with seven fields, a record that answers five of them, and a second file the step cannot open
when: the work log runs
then:
  - the step that read the template names the template and says it holds seven fields
  - the step that filled from the record says five of seven
  - the step that could not open the second file says so on that step, and neither rings on nor ticks
proof: none
```

```example
id: chat-turn.show-the-work-log.x.a-matching-step-says-how-many-of-how-many
rules: [chat-turn.show-the-work-log.r.a-step-that-matched-says-how-many-of-how-many, chat-turn.show-the-work-log.r.a-step-may-fold-open-an-aside]
case: time
states: []
given:
  - a reading that placed five of nine clauses it found
when: that step lands
then:
  - the step says five of nine, not a tick alone
  - an aside folds open under it for the four it could not place
proof: none
```

```example
id: chat-turn.show-the-work-log.x.a-fast-step-is-still-readable
rules: [chat-turn.show-the-work-log.r.a-step-keeps-its-own-timing-and-a-minimum-dwell]
case: time
states: [chat-turn.s.running]
given:
  - a step whose work lands almost at once
when: the work log runs
then:
  - the step is still shown long enough to be read before the next one starts
  - a step whose work takes longer is shown for as long as it takes, because the timing comes from the step
proof: none
```

```example
id: chat-turn.show-the-work-log.x.reduced-motion-resolves-at-once
rules: [chat-turn.show-the-work-log.r.reduced-motion-resolves-the-whole-sequence-at-once]
case: time
states: [chat-turn.s.running]
given:
  - a person whose machine asks for reduced motion, and a flow with four steps
when: the work log runs
then:
  - the four steps resolve at once rather than one after another
  - no ring is animated
  - every word and every count is the same as for anyone else
proof: none
```

```example
id: chat-turn.show-the-work-log.x.a-step-that-fails-says-so
rules: [chat-turn.show-the-work-log.r.a-step-that-fails-says-so-in-the-log]
case: call-fails
states: [chat-turn.s.running]
given:
  - a step that looks up what we hold on a counterparty, and a lookup that does not answer
when: the step gives up
then:
  - the step says it could not read it, in place
  - no tick is drawn on it and no ring is left running
  - what the rest of the turn then does is the flow's own, and nothing is drafted from what was not read
proof: none
```

```example
id: chat-turn.show-the-work-log.x.a-step-names-a-channel-the-reader-cannot-open
rules: [chat-turn.show-the-work-log.r.a-step-names-everything-it-read]
case: who-may
states: []
given:
  - a flow that read a deal channel and a mail thread, neither of which the person watching the log can open themselves
when: those two steps land
then:
  - the step that read the channel names that channel and says how much it found in it
  - the step that read the mail thread names the thread and the person whose mail it was
  - the log reads the same for this person as it would for somebody who could open both
  - nothing in the log opens either of them, and neither step offers a way in
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The log is drawn for a turn, and a turn stores only its
conversation and, where it has one, a playbook.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to
them is chat-thread.reach.running-turn, on the conversation. The work log is what that state looks
like from the outside: a person inside it is watching these steps.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.show-the-work-log.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.show-the-work-log.k.copy | copy | n/a: a work log is never copied; each turn draws its own, and a turn is never copied as a record (00-about.md section 10) |
| chat-turn.show-the-work-log.k.outside | outside | n/a: the log says what the turn did and sends nothing itself. The reads a step reports are the flow's, on the flow's page |
| chat-turn.show-the-work-log.k.who-may | who-may | chat-turn.show-the-work-log.r.a-step-names-everything-it-read |
| chat-turn.show-the-work-log.k.time | time | chat-turn.show-the-work-log.r.a-step-keeps-its-own-timing-and-a-minimum-dwell |
| chat-turn.show-the-work-log.k.empty-input | empty-input | chat-turn.show-the-work-log.x.a-flow-that-asks-nothing-still-shows-its-work |
| chat-turn.show-the-work-log.k.deleted-link | deleted-link | chat-turn.show-the-work-log.x.a-reading-step-names-the-file-and-the-count |
| chat-turn.show-the-work-log.k.call-fails | call-fails | chat-turn.show-the-work-log.r.a-step-that-fails-says-so-in-the-log |
| chat-turn.show-the-work-log.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.show-the-work-log.k.outside-value | outside-value | n/a: nothing goes out of the app from the work log |
| chat-turn.show-the-work-log.k.outside-must-not-hold | outside-must-not-hold | chat-turn.show-the-work-log.r.a-step-names-everything-it-read |
| chat-turn.show-the-work-log.k.keyboard | keyboard | q.chat-asks-work-log-by-keyboard |

The call-fails row is written although this action writes no field, because a step's own failure is
what the log shows and her PRD leaves it open.

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-turn.show-the-work-log.t.heading-line | screen.work-log.heading | the heading line names the work in two or three words | it is what the box says when folded, and the only thing a person sees of the work once the turn has finished | chat-turn.show-the-work-log.r.a-hairline-box-of-steps-that-folds | yes |
| chat-turn.show-the-work-log.t.step-result | screen.work-log.step | each step's own result, on the right | what that step found, counted by the step: how many clauses, how many values, or how many of how many were placed; never a tick on its own | chat-turn.show-the-work-log.r.a-step-that-matched-says-how-many-of-how-many | yes |
| chat-turn.show-the-work-log.t.step-aside | screen.work-log.step-aside | an aside that folds open under a step | what that step could not place, held under the step rather than in the answer, so the count above it stays readable | chat-turn.show-the-work-log.r.a-step-may-fold-open-an-aside | yes |

## 8. Open questions

```question
id: q.chat-asks-work-log-loading-and-error-states
blocks: [chat-turn.show-the-work-log.r.a-step-that-fails-says-so-in-the-log]
ask: Her section 9 says the work log's loading and error states are not designed yet. What does a step do when its read fails, times out or is refused, and what does the turn do then?
options: [the step says why it failed and offers Try again from that step, as the template flows trace does today (chat-turn.r.a-failed-step-offers-try-again) | the step says why it failed and the turn carries on without what it could not read, saying so in the answer | the whole turn stops and says what it could not read]
recommended: the step says why it failed and offers Try again from that step, as the template flows trace does today (chat-turn.r.a-failed-step-offers-try-again)
default_if_no_answer: the step says why it failed and offers Try again from that step, as the template flows trace does today (chat-turn.r.a-failed-step-offers-try-again)
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-work-log-minimum-dwell
blocks: [chat-turn.show-the-work-log.r.a-step-keeps-its-own-timing-and-a-minimum-dwell]
ask: The work log needs a per-step minimum dwell so a fast step stays readable. Her PRD names no figure. How long is it?
options: [about half a second per step | about a second per step | no fixed figure: the dwell is whatever keeps the step readable, and the build picks it]
recommended: about half a second per step
default_if_no_answer: about half a second per step
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-asks-work-log-what-a-step-may-name
blocks: [chat-turn.show-the-work-log.r.a-step-names-everything-it-read]
ask: A step names the file it read and counts what it found. Her open decision 6 says a person may only redline documents they can already open. May a step name a file, a channel, a thread or a person the reader may not themselves open, when the agent reached it through a connected account that can?
options: [a step names only what the reader may open themselves, and says that something it read is not theirs to open without naming it | a step names everything it read, because the agent read it on their behalf | a step names everything it read and marks what the reader cannot open]
recommended: a step names only what the reader may open themselves, and says that something it read is not theirs to open without naming it
default_if_no_answer: wait
door: one-way
level: main
who: [product, legal]
status: answered
answer: a step names everything it read, because the agent read it on their behalf — pm:answers.md "yes, same as citations: if Clavia read it the log says what it read, whoever is looking". Apoorva Ankit on 2026-12-02, carried by dec.2026-12-02.a-citation-is-free-of-the-readers-permissions, the same decision that carries her citations answer. **She chose against the recommendation:** the narrow reading was recommended and she took the wide one, for citations and for the log alike. This is the broader of the two, because a step names channels, threads and people where a chip names a record
```

```question
id: q.chat-asks-work-log-by-keyboard
blocks: [chat-turn.show-the-work-log.k.keyboard]
ask: The work log folds out and back, and a step can fold an aside open under it. Her PRD gives no keys for any of it. How is the work log used from the keyboard: folding the box, moving between steps and folding a step's aside?
options: [the box and each aside are buttons reached by tab and worked with Enter or space, and the steps themselves are read-only text | the steps are a list the arrow keys move through, with Enter folding an aside | the work log is not reachable from the keyboard at all, because nothing in it has to be pressed]
recommended: the box and each aside are buttons reached by tab and worked with Enter or space, and the steps themselves are read-only text
default_if_no_answer: the box and each aside are buttons reached by tab and worked with Enter or space, and the steps themselves are read-only text
door: two-way
level: main
who: [product]
status: open
answer: none
```
