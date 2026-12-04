---
id: chat-thread.build-a-deal-review-pack
kind: action
thing: chat-thread
verb: domain
title: Build a deal review pack from a redline: issues table, deck, memo and email
feature: feat.chat-flows.scope.job-deal-review-pack
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [canvas.r.a-deal-review-pack-is-four-things-from-one-redline -> chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline, canvas.r.the-packs-deck-is-five-slides-in-a-fixed-order -> chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order, canvas.r.the-packs-email-says-the-high-risk-points-plainly -> chat-turn.draft-an-email.r.the-packs-email-says-the-high-risk-points-plainly, canvas.r.a-packs-four-things-are-built-from-one-review-state -> chat-thread.build-a-deal-review-pack.r.a-packs-four-things-are-built-from-one-review-state, canvas.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves -> chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves, canvas.x.a-pack-is-built-and-opened -> chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened, canvas.x.the-redline-moves-under-a-built-pack -> chat-thread.build-a-deal-review-pack.x.the-redline-moves-under-a-built-pack]
---

# Build a deal review pack from a redline: issues table, deck, memo and email

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-build-a-deal-review-pack.md](../../answers/chat-thread-build-a-deal-review-pack.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer asks for the deal review pack, from its starter pill or as a follow-up to a redline. Clavia builds four things from the redline as it stands, opens the memo in the document editor, and puts the table, the deck and the email on their own cards. This is the job kind.chat-job.deal-review-pack.

Each of the four is its own action of the reply, with its own rules: chat-turn.build-a-table,
chat-turn.build-a-deck, chat-turn.write-a-document and chat-turn.draft-an-email. Each is the platform's
own artifact (dec.2026-11-19.chat-outputs-are-platform-artifacts). This page keeps only what is about
the pack as a whole: four from one review state, one Send, four cards, and a snapshot.

What every surface does is on the canvas page and the panel's action pages: anything built out of a review says when it was built (canvas.r.a-derived-thing-says-when-it-was-built), what leaves the panel is what it shows (canvas.r.what-the-panel-shows-is-what-leaves), and every claim names its clause (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on).

## 2. Rules

#### chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline · A deal review pack is four things built from the redline as it stands, each in its own surface
**When** a deal review pack is asked for, **the system shall** build four things from the redline as it stands — an issues table, a deck, a summary memo and an email to the other side's contact — and **shall** open the memo in the document editor while the other three wait on their own cards, each opening in the surface it belongs to.

```rule
id: chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-build-a-deal-review-pack-from-a-comparison]
examples: [chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact."
  - pm:request-2026-11-18-chat-prd.md "R-2.2 The memo opens in the editor; the other three open in their own surfaces from their cards."
```

**This is the one job that fills more than one surface**, which is why it is written here rather
than with the redline: one Send produces four outputs and four cards, and the panel shows whichever
was opened last. What each of the four holds, and what a person may then do with it, is on its own
action page: chat-turn.build-a-table, chat-turn.build-a-deck, chat-turn.write-a-document and
chat-turn.draft-an-email.

#### chat-thread.build-a-deal-review-pack.r.a-packs-four-things-are-built-from-one-review-state · All four read the same review state, so they agree with each other
**When** a pack is built, **the system shall** build all four of its things from the same review state at that moment — the same accepted, rejected and still-open changes — so the table's statuses, the deck's counts, the memo's account and the email's points cannot disagree with one another.

```rule
id: chat-thread.build-a-deal-review-pack.r.a-packs-four-things-are-built-from-one-review-state
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.5 Artifacts reflect accept/reject state at build time. Status columns and deck counts must read from the same review state."
```

**The hand-over of that state to the agent is its own action**, chat-turn.hand-the-review-state-to-the-agent.

#### chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves · A pack is a snapshot: the redline may move afterwards and none of the four changes or warns
**While** a pack exists, **the system shall** leave its table, deck, memo and email exactly as they were built, **shall not** rebuild them when the redline changes afterwards, and **shall not** mark them as out of date, so what a person sent yesterday reads tomorrow as it read when they sent it.

```rule
id: chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.build-a-deal-review-pack.x.the-redline-moves-under-a-built-pack]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "snapshots, silently"
  - pm:request-2026-11-18-chat-prd.md "A lawyer can send a deck that no longer matches the"
```

**This is the PM's own choice, and it cuts against her own goal.** Her PRD's fourth goal is that
outputs are derived from one source of truth so the memo, tracker, deck and email agree with the
redline as it stands — and after the redline moves they do not. She was offered the three ways
through this on 2026-11-18 (rebuild them, stale them with a banner, or leave them) and chose to
leave them, with nothing said. So **a person can send a deck that no longer matches the redline and
the product will not tell them**, and that is written here rather than discovered later. What
holds the four together at the moment of building is
chat-thread.build-a-deal-review-pack.r.a-packs-four-things-are-built-from-one-review-state; nothing holds them together after it.

## 3. Examples

```example
id: chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened
rules: [chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline, chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order, chat-turn.draft-an-email.r.the-packs-email-says-the-high-risk-points-plainly, chat-thread.build-a-deal-review-pack.r.a-packs-four-things-are-built-from-one-review-state]
case: outside
states: []
given:
  - a redline with nine changes, of which the lawyer has accepted six and rejected one
when: she asks for the deal review pack
then:
  - four things are built from the review as it stands: an issues table, a deck, a summary memo and an email to the other side's contact
  - the memo opens in the editor; the table, the deck and the email wait on their own cards and open in their own surfaces
  - the deck reads title, where we stand, high risk, medium and low, next steps
  - the deck's counts and the table's statuses both say six accepted and one rejected, because both were built from the same state
  - the email gives the high-risk points in plain words, says the rest are in the margin, and reminds her to attach the redline from Export
  - read back: opening each card afterwards shows the same four, with the same counts
proof: none
```

```example
id: chat-thread.build-a-deal-review-pack.x.the-redline-moves-under-a-built-pack
rules: [chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves]
case: outside
states: []
given:
  - the pack above, built when six changes were accepted and one rejected
when: the lawyer goes back to the redline and accepts two more, then reopens the deck and the table
then:
  - the deck still says six accepted and one rejected, and so does the table
  - neither says it is out of date, and nothing offers to rebuild them
  - the redline now stands at eight accepted, and nothing in the pack knows that
  - read back: the deck downloads as it was built, and a person reading it cannot tell from it that the redline has moved
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.build-a-deal-review-pack~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.build-a-deal-review-pack.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.build-a-deal-review-pack.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.build-a-deal-review-pack.k.outside | outside | q.chat-thread-a-job-email-is-really-sent |
| chat-thread.build-a-deal-review-pack.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.build-a-deal-review-pack.k.time | time | n/a: nothing in the job turns on a date or a timer. What it keeps of time is the moment it was built (canvas.r.a-derived-thing-says-when-it-was-built) |
| chat-thread.build-a-deal-review-pack.k.empty-input | empty-input | canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made |
| chat-thread.build-a-deal-review-pack.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.build-a-deal-review-pack.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.build-a-deal-review-pack.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.build-a-deal-review-pack.k.outside-value | outside-value | q.chat-thread-a-job-email-is-really-sent |
| chat-thread.build-a-deal-review-pack.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |

## 7. Screen text that must match
None: the words a person sees before Send are the pill's prompt, which kinds-chat-job.md lists, and
the words of the reply are the rules above.

## 8. Open questions

```question
id: q.chat-thread-build-a-deal-review-pack-nothing-to-build-from
blocks: [chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline, chat-turn.write-a-document.k.empty-input, chat-turn.draft-an-email.k.empty-input, chat-turn.build-a-table.k.empty-input]
ask: In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens?
options: [it says there is nothing to build from and names the job to run first, as the shared Chat prototype does | it runs the review first, then builds what was asked]
recommended: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does
default_if_no_answer: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option, decided by engineering (Harshal Kotti) on 2026-11-30: no card is drawn, and the reply says "There's nothing to build a pack from yet. Run a review or comparison first." (pm:engineering-2026-11-30-lb-1186.md "There's nothing to build a pack from yet. Run a review or comparison first."). Carried by dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so
```

```question
id: q.chat-thread-build-a-deal-review-pack-from-a-comparison
blocks: [chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline]
ask: The book builds a pack from a redline. In the shared Chat prototype a pack, a deck or an issues table can also be built from a comparison, and then the deck counts "Edits by" the other side, "Break the playbook" and "Clauses touched", and the email thanks them for their markup. May a pack be built from a comparison?
options: [yes, from a redline or a comparison, each with its own counts, as the shared Chat prototype does | from a redline only]
recommended: yes, from a redline or a comparison, each with its own counts, as the shared Chat prototype does
default_if_no_answer: yes, from a redline or a comparison, each with its own counts, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-deal-review-pack-what-each-slide-holds
blocks: [chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order]
ask: In the shared Chat prototype the high-risk slide holds up to five items and the medium and low slide up to six. The last slide, "Decisions for this meeting", says what is still open, which fallbacks are ready, whether the redline is tagged to its request, and to send it back as Word. Every slide but the title has a foot with the firm's name, "Confidential" and "i / n". What a deck with no high risk shows is q.chat-thread-build-a-deal-review-pack-always-five-slides. Is that what each slide holds?
options: [as the shared Chat prototype does | every issue on the slides, with no limit]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-build-a-deal-review-pack-always-five-slides
blocks: [chat-thread.conflict.the-deck-drops-a-slide, chat-turn.build-a-deck.k.empty-input]
ask: chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order says five slides, ending with next steps. In the shared Chat prototype the medium and low slide is left out when there is no high risk or nothing else, so a deck can have four. Which holds?
options: [the PRD: always five slides, and an empty slide says there is nothing at that risk | as the shared Chat prototype does: a slide with nothing to show is left out]
recommended: the PRD: always five slides, and an empty slide says there is nothing at that risk
default_if_no_answer: the PRD: always five slides, and an empty slide says there is nothing at that risk
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
