---
id: chat-turn.hand-the-review-state-to-the-agent
kind: action
thing: chat-turn
verb: domain
title: Hand the agent the redline's review state, so every output agrees with it
feature: feat.chat-flows.scope.foundation-review-state
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.build-a-deal-review-pack, chat-thread.pull-an-issues-list, chat-thread.write-a-memo-on-a-document]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-thread.build-a-deal-review-pack.r.the-agent-is-handed-the-review-state -> chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state, chat-thread.build-a-deal-review-pack.x.the-agent-is-handed-the-review-state -> chat-turn.hand-the-review-state-to-the-agent.x.the-agent-is-handed-the-review-state, chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-is-handed-its-review-the-same-way -> chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review]
---

# Hand the agent the redline's review state, so every output agrees with it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-hand-the-review-state-to-the-agent.md](../../answers/chat-turn-hand-the-review-state-to-the-agent.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). When a job builds outputs from a redline, Clavia is given the review
state as it stands: each change, and whether it is accepted, rejected or still open. None of the platform's
output tools reads the app's own state, so this hand-over is its own piece of work. The deal review pack
starts it, so its table, deck, memo and email agree. The issues list and memo jobs start it too, with the review of their document (chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review says what
that review is).

Where the state is kept is chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept. That the pack does not
change when the redline moves later is
chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves.

## 2. Rules

#### chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state · The agent is handed the review state, so all four are built from it
**When** a pack is built, **the system shall** hand the Clavia agent the redline's review state as it stands — each change, and whether it is accepted, rejected or still open — so the four outputs are built from that state and not from what the agent remembers of the conversation.

```rule
id: chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.hand-the-review-state-to-the-agent.x.the-agent-is-handed-the-review-state]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.5 Artifacts reflect accept/reject state at build time. Status columns and deck counts must read from the same review state."
```

**Something must hand it over, because nothing does today.** None of the platform's four output tools
reads the app's own state, so the review state reaches the agent only in what it is given with the
job, or through a tool of its own that reads it. Nothing gives it yet: this page has no code.

#### chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review · An issues list and a memo on a document are handed their review, in the same way as a pack
**When** an issues list is pulled from a document, or a memo is written on one, **the system shall** hand the Clavia agent the tracked changes of that document's review, each with its state, in the same way a pack is handed its redline's state, so every issue in the list or the memo traces to one change.

```rule
id: chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-03.a-memo-asked-cold-asks-which-playbook-then-reviews
questions: []
examples: [chat-turn.hand-the-review-state-to-the-agent.x.an-issues-list-is-handed-its-review]
proofs: []
sources:
  - pm:answers.md "asks which playbook to use, then reviews the document against it, then writes the memo with its redline card"
  - pm:request-2026-11-18-chat-prd.md "R-8.3 Both show a redline card so every issue can be traced to its tracked change."
  - pm:answers.md "they ask which playbook in the chat when none was named, as the redline job does"
```

**The job makes or finds the review; this action hands it over.** That the issues list first reviews the
document against a playbook is chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review;
the memo's inputs are chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file.
The hand-over of the review itself is built here, once, for the three jobs.

## 3. Examples

```example
id: chat-turn.hand-the-review-state-to-the-agent.x.the-agent-is-handed-the-review-state
rules: [chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state]
case: outside
states: []
given:
  - a redline with nine changes; in the chat the lawyer first said she would reject change 4, then accepted it in the panel
when: she asks for the deal review pack
then:
  - the agent is handed the nine changes with their state as the panel holds it: change 4 is accepted
  - the table, the deck, the memo and the email all count change 4 as accepted, not rejected
  - read back: the deck's where-we-stand slide and the table's status column both say change 4 is accepted
proof: none
```

```example
id: chat-turn.hand-the-review-state-to-the-agent.x.an-issues-list-is-handed-its-review
rules: [chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review]
case: who-may
states: []
given:
  - an NDA with no review yet, and the playbook it is checked against
when: Ana asks "Pull the issues from this NDA into an issues list."
then:
  - the job reviews the NDA and finds five issues, each a tracked change
  - the agent is handed those five changes, each with its state
  - read back: the table has five rows, and each row's redline card opens its own tracked change
proof: none
```

## 4. Ripple
None: this action changes no link. It reads the review state and writes nothing.

## 5. People part way through
None: the hand-over is one step of a reply that is already running (chat-turn.s.running), whose reach row is
chat-thread.reach.running-turn.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.hand-the-review-state-to-the-agent.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.hand-the-review-state-to-the-agent.k.copy | copy | n/a: nothing is stored, so nothing is copied |
| chat-turn.hand-the-review-state-to-the-agent.k.outside | outside | n/a: the state goes to the app's own agent and to nothing outside the app |
| chat-turn.hand-the-review-state-to-the-agent.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.hand-the-review-state-to-the-agent.k.time | time | n/a: it hands the state at the moment the job runs; nothing turns on a date or a timer |
| chat-turn.hand-the-review-state-to-the-agent.k.empty-input | empty-input | q.chat-thread-build-a-deal-review-pack-nothing-to-build-from |
| chat-turn.hand-the-review-state-to-the-agent.k.deleted-link | deleted-link | chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves |
| chat-turn.hand-the-review-state-to-the-agent.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.hand-the-review-state-to-the-agent.k.read-cap | read-cap | n/a: it hands every change of one review, and no part of the state is left out |

## 7. Screen text that must match
None: the hand-over draws nothing. What the outputs show is on their own pages.

## 8. Open questions

```question
id: q.chat-turn-hand-the-review-state-a-memo-with-no-review
blocks: [chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review]
ask: A memo on a document carries a redline card (R-8.3), but the memo job may be sent a document with no review yet. The issues list reviews the document first; the memo has no such rule. Does the memo job review the document against a playbook first, as the issues list does, or does it only use a redline already in the conversation? (Left open by the book review, finding r3.03.)
options: [the memo job reviews the document against a playbook first, as the issues list does | the memo uses only a redline already in the conversation, and says when there is none | the memo job asks which playbook to use when none is named and no redline is in the conversation, then reviews the document against it, then writes the memo]
recommended: the memo job reviews the document against a playbook first, as the issues list does
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "asks which playbook to use, then reviews the document against it, then writes the memo with its redline card": Apoorva Ankit, 2026-12-03, a third option she gave herself, neither of the two the book offered. Carried by dec.2026-12-03.a-memo-asked-cold-asks-which-playbook-then-reviews
```
