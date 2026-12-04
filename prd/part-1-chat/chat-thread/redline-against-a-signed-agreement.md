---
id: chat-thread.redline-against-a-signed-agreement
kind: action
thing: chat-thread
verb: domain
title: Redline a draft against an agreement we have signed, which has one rung
feature: feat.chat-redline-journeys.scope.the-signed-agreement-yardstick
who_may: [actor.lawyer]
started_from: [screen.composer.send, screen.composer.upload-file, screen.composer.drive-row]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Redline a draft against an agreement we have signed, which has one rung

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-redline-against-a-signed-agreement.md](../../answers/chat-thread-redline-against-a-signed-agreement.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer sends a draft and an agreement we have already signed, and asks for the draft to be marked
up against what we signed. The signed agreement stands in for the playbook, and that changes the
shape of the whole journey: a signed agreement has one rung, because nobody wrote down what else we
would have taken. So there is no question about which position to draft to, and a difference from
what we signed is reported as a difference and never graded acceptable.

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. Her sample clause names, dates and counts are never rules.

The job question comes first, because the same two files can be two different jobs: two versions of
one agreement to compare, or an older one standing as the position. That question and what a
comparison is are chat-thread.compare-two-versions'. The reading is
chat-thread.settle-a-clause-reading's, the doubts and ripples are chat-thread.settle-a-ripple's,
and three drafts against one signed agreement run as a batch
(chat-thread.redline-a-batch). What a playbook is, once a signed agreement is kept as one, is
part-2-playbooks' (obj-lb-playbook).

## 2. Rules

#### chat-thread.redline-against-a-signed-agreement.r.which-document-is-the-yardstick-is-asked-never-guessed · Which of the two documents is the yardstick is asked and never guessed
**If** both files are agreements and the message does not say which is the yardstick, **then the system shall** ask which one is held as our position, and **shall** never guess it.

```rule
id: chat-thread.redline-against-a-signed-agreement.r.which-document-is-the-yardstick-is-asked-never-guessed
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-signed-agreement.x.the-yardstick-is-asked, chat-thread.redline-against-a-signed-agreement.x.the-message-names-the-signed-one]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Which document is the yardstick is asked, never guessed, when both are agreements and the sentence does not say."
  - pm:request-2026-12-02-chat-flows.md "Never silently choose a playbook, a side, or whose paper it is. Say it and make it correctable."
```

#### chat-thread.redline-against-a-signed-agreement.r.a-yardstick-has-one-rung-so-no-position-is-asked · A signed agreement has one rung, so the setup run asks no position question
**While** a signed agreement is the yardstick, **the system shall** leave the position question out of the setup run, because one rung would make its three answers mean the same thing, and **shall** ask only whose paper it is and which side we are.

```rule
id: chat-thread.redline-against-a-signed-agreement.r.a-yardstick-has-one-rung-so-no-position-is-asked
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-signed-agreement.x.the-message-names-the-signed-one]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "A signed agreement used as the yardstick has one rung. So there is no posture question, and a departure is reported as a departure, never graded acceptable."
  - pm:request-2026-12-02-chat-flows.md "The setup run, without the position question (one rung means three answers that mean the same): Whose paper [1 of 2], Are we the Provider? [2 of 2]."
```

#### chat-thread.redline-against-a-signed-agreement.r.a-departure-is-never-graded-acceptable · A departure from what we signed is reported as a departure and never graded acceptable
**If** the draft departs from what we signed, **then the system shall** report it as a departure from what we signed, and **shall** never grade it acceptable, within what we accept, or any other rung, because the yardstick has only the one.

```rule
id: chat-thread.redline-against-a-signed-agreement.r.a-departure-is-never-graded-acceptable
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-signed-agreement.x.a-departure-is-reported-not-graded, chat-thread.redline-against-a-signed-agreement.x.a-ladder-with-rungs-does-grade]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Never grade a departure from a signed agreement as acceptable: it has one rung."
```

#### chat-thread.redline-against-a-signed-agreement.r.every-finding-is-a-difference-from-what-we-signed · Every finding is phrased as a difference from what we signed, not as a breach
**When** the findings are written, **the system shall** phrase each one as a difference from what we signed rather than as a breach of it.

```rule
id: chat-thread.redline-against-a-signed-agreement.r.every-finding-is-a-difference-from-what-we-signed
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-signed-agreement.x.a-departure-is-reported-not-graded]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Every finding is phrased as a difference from what we signed, not as a breach."
```

#### chat-thread.redline-against-a-signed-agreement.r.a-topic-answered-twice-is-one-card-each · A topic the signed agreement answers twice gets one card, offering the two clauses in their own wording
**If** the signed agreement answers one topic in two clauses, **then the system shall** ask on a card of its own which of them is held as our position, with each clause's own wording as an option, one card per topic answered twice.

```rule
id: chat-thread.redline-against-a-signed-agreement.r.a-topic-answered-twice-is-one-card-each
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-signed-agreement.x.fees-are-answered-twice, chat-thread.redline-against-a-signed-agreement.x.the-message-names-the-signed-one]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "One card for each topic answered twice; the options are the two clauses' own wording. A yardstick can have one rung per thing."
```

#### chat-thread.redline-against-a-signed-agreement.r.which-clauses-are-worth-holding-is-proposed · Which clauses are worth holding is proposed, and the person turns the rest off
**When** a signed agreement is read as the yardstick, **the system shall** propose which of its clauses are positions worth holding and say how many, and **shall** let the person turn the rest off, because not every clause of a signed agreement is a position.

```rule
id: chat-thread.redline-against-a-signed-agreement.r.which-clauses-are-worth-holding-is-proposed
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-signed-agreement.x.the-message-names-the-signed-one]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Not every clause in a signed agreement is a position worth holding (notices are furniture, the liability cap is the deal), so it proposes which to hold and the person turns the rest off."
```

#### chat-thread.redline-against-a-signed-agreement.r.keep-this-as-a-playbook-is-offered-once · Keeping the yardstick as a playbook is offered afterwards, once, as a button nobody presses for the person
**When** the work is finished, **the system shall** offer keeping the file that stood in for the playbook as a playbook, afterwards, as a button, offered a single time, and **shall** add nothing to Playbooks unless the person presses it.

```rule
id: chat-thread.redline-against-a-signed-agreement.r.keep-this-as-a-playbook-is-offered-once
ears: event
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.chat-thread-redline-keep-a-file-as-a-playbook]
examples: [chat-thread.redline-against-a-signed-agreement.x.keep-this-as-a-playbook]
remembers: that the offer has been made in this thread, held with the thread, until the thread ends
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Offered afterwards, once, as a button: Keep this as a playbook."
  - pm:request-2026-12-02-chat-flows.md "Use it for this run, and offer once afterwards, as a button, to add it to Playbooks (D4)."
```

## 3. Examples

```example
id: chat-thread.redline-against-a-signed-agreement.x.the-yardstick-is-asked
rules: [chat-thread.redline-against-a-signed-agreement.r.which-document-is-the-yardstick-is-asked-never-guessed]
case: bad-input
states: []
given:
  - a lawyer attaches two agreements of the same kind with the same counterparty, one signed and one a draft, and asks for one to be marked up against the other without saying which is which
when: she sends the message
then:
  - one card asks which of the two is held as our position
  - nothing is read as the yardstick before she answers, and no redline is drafted
  - read back: the thread says which document it is measuring against and which it is marking up, and the redline is on the other one
proof: none
```

```example
id: chat-thread.redline-against-a-signed-agreement.x.the-message-names-the-signed-one
rules: [chat-thread.redline-against-a-signed-agreement.r.which-document-is-the-yardstick-is-asked-never-guessed, chat-thread.redline-against-a-signed-agreement.r.a-yardstick-has-one-rung-so-no-position-is-asked, chat-thread.redline-against-a-signed-agreement.r.which-clauses-are-worth-holding-is-proposed, chat-thread.redline-against-a-signed-agreement.r.a-topic-answered-twice-is-one-card-each]
case: outside
states: []
given:
  - a lawyer attaches their draft and the agreement we signed with the same counterparty, and her message names the signed one as the position
  - the signed agreement answers no topic twice
when: she sends the message
then:
  - which is the yardstick is not asked: her message names it, and the thread says so and that it is the only signed one there
  - the setup run asks whose paper it is and which side we are, two questions, and no position question at all
  - Clavia says how many of the signed agreement's clauses it proposes to hold as positions, and she can turn any of them off
  - read back: the redline on the draft is measured against the clauses she left on, and the issues list names no rung other than what we signed
proof: none
```

```example
id: chat-thread.redline-against-a-signed-agreement.x.fees-are-answered-twice
rules: [chat-thread.redline-against-a-signed-agreement.r.a-topic-answered-twice-is-one-card-each]
case: bad-input
states: []
given:
  - a signed agreement that answers fees and payment in two clauses, once in the body and once in an order form bound into it
when: it is read as the yardstick
then:
  - one card asks which of the two is held as our position on fees and payment, with each clause's own wording as an option
  - a second topic answered twice would get its own card, not a row on this one
  - read back: the position the redline holds on fees is the clause she picked, and the issues list quotes that clause
proof: none
```

```example
id: chat-thread.redline-against-a-signed-agreement.x.a-departure-is-reported-not-graded
rules: [chat-thread.redline-against-a-signed-agreement.r.a-departure-is-never-graded-acceptable, chat-thread.redline-against-a-signed-agreement.r.every-finding-is-a-difference-from-what-we-signed]
case: bad-input
states: []
given:
  - a draft whose liability cap is lower than the cap in the agreement we signed with the same counterparty
when: the findings are written
then:
  - the finding says the cap differs from the one we signed, and what it was
  - it is not graded acceptable, nor within what we accept, nor anything else that would imply a second rung
  - it is not called a breach: what we signed is the yardstick, not an obligation this draft is under
  - read back: the issues list holds that finding as a difference, and nowhere in it does a departure carry a grade
proof: none
```

```example
id: chat-thread.redline-against-a-signed-agreement.x.a-ladder-with-rungs-does-grade
rules: [chat-thread.redline-against-a-signed-agreement.r.a-departure-is-never-graded-acceptable, chat-thread.redline-against-a-playbook.r.the-setup-run-is-asked-in-one-order]
case: outside
states: []
given:
  - the same draft, read this time against one of our playbooks, whose liability ladder has a starting position, a fallback and a red line
when: the findings are written
then:
  - the run goes ahead with the position question asked, because this ladder has three rungs
  - each finding says where the clause sits: at our position, within what we accept, or below it
  - read back: the issues list grades each clause against the rung it met, which is what a signed agreement can never be read to do
proof: none
```

```example
id: chat-thread.redline-against-a-signed-agreement.x.keep-this-as-a-playbook
rules: [chat-thread.redline-against-a-signed-agreement.r.keep-this-as-a-playbook-is-offered-once]
case: outside
states: []
given:
  - a redline measured against a signed agreement has come back, and nothing has been added to Playbooks
when: she reads the pills under the reply
then:
  - one of them offers keeping this as a playbook, offered once
  - nothing is in Playbooks until she presses it
  - what a playbook holds once it is kept is part-2-playbooks', not this page's
  - read back: with the pill unpressed, Playbooks holds no new playbook; pressed, the playbook it makes is the one part-2-playbooks describes
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id. Keeping the yardstick as a playbook is a press that reaches
part-2-playbooks, whose own pages hold what it writes.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.redline-against-a-signed-agreement~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.redline-against-a-signed-agreement.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-a-signed-agreement.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.redline-against-a-signed-agreement.k.outside | outside | n/a: the job sends nothing out of the app. A redline leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request) |
| chat-thread.redline-against-a-signed-agreement.k.who-may | who-may | q.chat-thread-redline-who-may-redline-what |
| chat-thread.redline-against-a-signed-agreement.k.time | time | n/a: nothing in the job turns on a date or a timer. That one agreement is signed and the other is a draft is read from the documents, not from their dates |
| chat-thread.redline-against-a-signed-agreement.k.empty-input | empty-input | chat-thread.redline-against-a-signed-agreement.r.which-document-is-the-yardstick-is-asked-never-guessed |
| chat-thread.redline-against-a-signed-agreement.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.redline-against-a-signed-agreement.k.read-cap | read-cap | chat-thread.redline-against-a-signed-agreement.r.which-clauses-are-worth-holding-is-proposed |
| chat-thread.redline-against-a-signed-agreement.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

**The two rows above, in words.** With no second agreement there is no yardstick, so the question
asks for one rather than read the draft against nothing. How many of the signed agreement's
clauses are held as positions is proposed and said, and the person turns the rest off, so nothing
stops silently at a number.

## 7. Screen text that must match
None: the words of this journey's cards are the rules above, and the card itself is
chat-turn.ask-one-question's.
The controls it needs are listed in `prd-work/notes/cf-redline.md` for cf-front.
The Keep this as a playbook pill is one of them.

## 8. Open questions

```question
id: q.chat-thread-redline-keep-a-file-as-a-playbook
blocks: [chat-thread.redline-against-a-signed-agreement.r.keep-this-as-a-playbook-is-offered-once, chat-thread.settle-a-clause-reading.r.a-playbook-that-is-itself-a-file-is-read-and-agreed-first]
ask: Her open decision 4: a playbook that arrived as a spreadsheet, a document or a signed agreement was used for this run. Is it kept, and how?
options: [use it for this run, and offer once afterwards, as a button, to add it to Playbooks, which is her own recommendation and what the prototype does (recommended) | a file used as a playbook is added to Playbooks as a draft as soon as it is read, and the person deletes it if they did not want it]
recommended: use it for this run, and offer once afterwards, as a button, to add it to Playbooks, which is her own recommendation and what the prototype does
default_if_no_answer: use it for this run, and offer once afterwards, as a button, to add it to Playbooks, which is her own recommendation and what the prototype does
door: two-way
level: main
who: [product]
status: open
answer: none
```
