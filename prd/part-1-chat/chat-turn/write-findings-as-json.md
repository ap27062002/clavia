---
id: chat-turn.write-findings-as-json
kind: action
thing: chat-turn
verb: domain
title: Write the findings of an analysis as JSON, for a system rather than a person
feature: feat.chat-outputs-from-one-analysis.scope.output-findings-json
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.make-something-else-from-this]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: removed
old_ids: []
---

# Write the findings of an analysis as JSON, for a system rather than a person

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-write-findings-as-json.md](../../answers/chat-turn-write-findings-as-json.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

**Its way in is gone this phase, and what it may hold is settled all the same.** The findings file was
reached only through the chooser behind a follow-on pill, and
dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase takes every pill out of this
phase, so the rules below are kept with `status: removed` and nothing here invents another door. Her
answer of 2026-12-02 about whose file this is still stands and is written as a rule, because it decides
what the file may carry whenever somebody builds it.

One of the eleven outputs behind Make something else from this is the findings of the analysis as JSON.
It is the one output whose reader is a system and not a person, which is the whole of why it is its own
action: every other output is written to be read, and this one is written to be parsed.

The chooser is chat-thread.make-something-else-from-this. Why the pills are still offered is
chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place. Where an output is shown and kept is
chat-turn.show-an-output-beside-the-chat and q.chat-turn-where-an-output-is-kept. What an output written
for our own side may say, and what one written for anybody else may not, is
chat-turn.build-a-negotiation-map.r.an-outward-note-carries-none-of-our-playbook. Which of the two this
file is, Apoorva Ankit settled on 2026-12-02: it follows whoever generated it and their role on the
chat (chat-turn.write-findings-as-json.r.the-file-carries-what-the-persons-role-on-the-chat-allows).

## 2. Rules

#### chat-turn.write-findings-as-json.r.the-findings-go-out-as-a-file-for-a-system · The findings of the analysis are written as a file for a system to read
**When** the findings are asked for as JSON, **the system shall** write the findings of the analysis already made as a file for a system rather than for a person, and **shall not** rewrite them as prose for a reader.

```rule
id: chat-turn.write-findings-as-json.r.the-findings-go-out-as-a-file-for-a-system
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.write-findings-as-json.x.the-findings-are-written-as-json]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "The findings as JSON"
  - pm:request-2026-12-02-chat-flows.md "A system rather than a person"
```

**Removed this phase.** dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase takes the chooser out, and the findings file was one of its eleven choices, so nothing writes it now.

#### chat-turn.write-findings-as-json.r.the-file-holds-the-findings-and-their-sources-and-nothing-of-ours · The file holds the findings and where each came from, in one shape, and nothing of ours that was never meant to leave
**While** the findings are being handed to a system to read, **when** the file is written, **the system shall** hold in it the findings of the analysis and the source each one rests on, in one shape a reader can check, and **shall not** hold in it an internal address of ours, a comment or note of ours, a value a fallback branch put there, or a value from a test.

```rule
id: chat-turn.write-findings-as-json.r.the-file-holds-the-findings-and-their-sources-and-nothing-of-ours
ears: complex
uses: []
cases: [outside]
states: []
status: removed
decision: dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase
questions: [q.chat-turn-write-findings-as-json-which-system-reads-it, q.chat-turn-write-findings-as-json-what-shape-the-file-keeps]
examples: [chat-turn.write-findings-as-json.x.the-file-holds-nothing-of-ours]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Say where every value and every claim came from, and what it costs if that is wrong."
```

**Removed this phase** by dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase. What the file may hold is still settled, not left hanging: the rule below carries Apoorva Ankit's answer of 2026-12-02 about whose file it is.

**Her PRD gives this one no rule of its own.** Her table leaves the Rule cell of the findings-as-JSON
row empty, so what the file holds is written here from her principle that every value says where it came
from, and the rest is asked. The shape is nobody's guess to make: a reader that is a system breaks on a
shape that changes, and a file written for a system is exactly where an internal host or a stand-in
value leaves the app without anybody reading it.

#### chat-turn.write-findings-as-json.r.the-file-carries-what-the-persons-role-on-the-chat-allows · What the file carries follows the person who generated it and their role on the chat
**When** the findings file is written, **the system shall** take what it carries from the person who generated it and their role on the chat: an editor or a contributor gets the file with our positions and our fallbacks in it, and anybody else gets the stripped file, carrying the findings and the source of each and none of our playbook.

```rule
id: chat-turn.write-findings-as-json.r.the-file-carries-what-the-persons-role-on-the-chat-allows
ears: event
uses: []
cases: [outside]
states: []
status: removed
decision: dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase
level: main
questions: [q.chat-turn-write-findings-as-json-which-roles-get-which-shape]
examples: []
sources:
  - pm:answers.md "depends on the user who is generated and editor/contributor"
```

**This one is what is wanted, not what is built.** The PM's row of 2026-12-02 ties the file to
whoever generated it, and to whether that person is an editor or a contributor on the chat, the same
pair of roles a shared chat gives. So the file is not one shape for everyone. The rule is kept with `status: removed` like its two siblings,
because dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase leaves nothing to
write the file with; her answer is recorded here all the same, since it decides what the file may hold
on the day somebody does write it. The mapping her words leave open is the question below.

## 3. Examples

```example
id: chat-turn.write-findings-as-json.x.the-findings-are-written-as-json
rules: [chat-turn.write-findings-as-json.r.the-findings-go-out-as-a-file-for-a-system]
case: outside
states: []
given:
  - an analysis of a marked-up agreement with nine findings, two of them serious
when: Ana picks the findings as JSON from the eleven outputs
then:
  - a JSON file is made, holding the nine findings the analysis already found
  - the same nine are not rewritten as a memo or a table: the memo and the table are other choices of the eleven
  - read back: a system reading the file finds nine findings, and their count matches the redline's own
proof: none
```

```example
id: chat-turn.write-findings-as-json.x.the-file-holds-nothing-of-ours
rules: [chat-turn.write-findings-as-json.r.the-file-holds-the-findings-and-their-sources-and-nothing-of-ours]
case: outside
states: []
given:
  - the same analysis, in which one finding was read from our playbook and one from the agreement we signed in 2024
  - one of the nine was found by a fallback branch that had no clause to point at
when: the JSON is written
then:
  - each of the nine findings carries the source it rests on, the playbook one and the signed-agreement one named as such
  - the finding the fallback branch produced carries no made-up clause, and is marked for what it is
  - no internal address of ours is anywhere in the file, in a value, a key or a note
  - no value from a test run is in it
  - read back: reading the file as the system that receives it gets it, there is no internal host anywhere in it, and every finding has a source
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The file is a platform record, and the card that opens it is the
reply's own (chat-turn.f.artifact); where a reply keeps a card and the record behind it is
q.chat-turn-where-an-output-is-kept.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. The chooser that starts this has that row
(chat-thread.make-something-else-from-this~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.write-findings-as-json.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.write-findings-as-json.k.copy | copy | n/a: the file is never copied; picking it again from the same analysis builds another output beside it (chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place) |
| chat-turn.write-findings-as-json.k.outside | outside | chat-turn.write-findings-as-json.r.the-file-holds-the-findings-and-their-sources-and-nothing-of-ours |
| chat-turn.write-findings-as-json.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.write-findings-as-json.k.time | time | n/a: nothing turns on a date or a timer. What it keeps of time is the moment it was built (canvas.r.a-derived-thing-says-when-it-was-built) |
| chat-turn.write-findings-as-json.k.empty-input | empty-input | q.chat-turn-write-findings-as-json-what-shape-the-file-keeps |
| chat-turn.write-findings-as-json.k.deleted-link | deleted-link | n/a: it writes from the analysis the chooser hands it at that moment (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state) and reads nothing later; an analysis changed or gone afterwards leaves the file as it was written (chat-thread.make-something-else-from-this.r.the-redline-and-its-pills-stay-in-place) |
| chat-turn.write-findings-as-json.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-turn.write-findings-as-json.k.outside-value | outside-value | chat-turn.write-findings-as-json.r.the-file-holds-the-findings-and-their-sources-and-nothing-of-ours |
| chat-turn.write-findings-as-json.k.outside-must-not-hold | outside-must-not-hold | chat-turn.write-findings-as-json.r.the-file-holds-the-findings-and-their-sources-and-nothing-of-ours |

**Four of the rows above, said out loud.** The `outside` row: the file is written for a system to
read, and whether that system is ours or somebody else's is settled by whose hand generated the file
(chat-turn.write-findings-as-json.r.the-file-carries-what-the-persons-role-on-the-chat-allows); nothing
goes anywhere until a person presses something. The `empty-input` row: the choice is offered only behind the pill, after an
analysis, so the only empty case left is an analysis with no findings, and what an empty list of
findings looks like to its reader is the question named. The `outside-value` row: every value in the
file is read from the analysis of the document in hand and from the sources it cites, and none is read
from an outside system or fixed at install. The `outside-must-not-hold` row: what no output may hold
whoever reads it is q.chat-thread-what-a-job-sends-out-must-not-hold, and the shape and size this one
must keep is q.chat-turn-write-findings-as-json-what-shape-the-file-keeps.

## 7. Screen text that must match
None: the file's words are its own values, which the rules above say. Nothing in the app says anything
about it beyond the chooser's own row
(chat-thread.make-something-else-from-this.t.the-pill).

## 8. Open questions

```question
id: q.chat-turn-write-findings-as-json-which-system-reads-it
blocks: [chat-turn.write-findings-as-json.r.the-file-holds-the-findings-and-their-sources-and-nothing-of-ours]
ask: The findings as JSON is written for a system rather than a person, and her PRD does not say whose system. That decides what may be in it: an output read on our own side may say our positions, and one that reaches anybody else may carry none of our playbook. Which is it?
options: [ours only: the file is internal, it may carry our positions and our fallbacks, and it reaches nothing outside our side without a person pressing something | anybody's: the file may be handed to a counterparty's or a vendor's system, so it carries none of our playbook and holds only what is in the document and the findings against it | two files: an internal one with our positions and an outward one without them, and the chooser says which is being made]
recommended: ours only: the file is internal, it may carry our positions and our fallbacks, and it reaches nothing outside our side without a person pressing something
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "depends on the user who is generated and editor/contributor" — it follows the person who generated the file and their role on the chat, written as chat-turn.write-findings-as-json.r.the-file-carries-what-the-persons-role-on-the-chat-allows. What her words leave open is q.chat-turn-write-findings-as-json-which-roles-get-which-shape.
```

```question
id: q.chat-turn-write-findings-as-json-which-roles-get-which-shape
blocks: [chat-turn.write-findings-as-json.r.the-file-carries-what-the-persons-role-on-the-chat-allows]
ask: Her answer of 2026-12-02 names two roles, an editor and a contributor, and says what the file carries follows the person who generated it. Two things are left open. Which roles other than those two get the file with our positions, and which get the stripped one? And does the file say inside itself which of the two shapes it is, so that a file forwarded on cannot be read as the other?
options: [the file names its own shape in a field, and every role other than editor and contributor gets the stripped one | the book lists the roles one by one, and the file carries no mark of its own shape | only an editor gets our positions, a contributor gets the stripped file as well, and the field names the shape]
recommended: the file names its own shape in a field, and every role other than editor and contributor gets the stripped one
default_if_no_answer: the file names its own shape in a field, and every role other than editor and contributor gets the stripped one
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-turn-write-findings-as-json-what-shape-the-file-keeps
blocks: [chat-turn.write-findings-as-json.r.the-file-holds-the-findings-and-their-sources-and-nothing-of-ours]
ask: A reader that is a system breaks when the shape changes, and her PRD names no shape for the findings file. What shape does it keep: which keys each finding carries, how a finding with no clause to point at reads, what an analysis with no findings looks like, and does the file say which version of the shape it is?
options: [one object per finding with the clause, what our position is, how it departs, how serious it is and the source it rests on; a finding with no clause carries no clause rather than a made-up one; no findings is an empty list and not a missing one; and the file names its shape version | the file carries whatever the analysis holds, with no fixed keys and no version]
recommended: one object per finding with the clause, what our position is, how it departs, how serious it is and the source it rests on; a finding with no clause carries no clause rather than a made-up one; no findings is an empty list and not a missing one; and the file names its shape version
default_if_no_answer: one object per finding with the clause, what our position is, how it departs, how serious it is and the source it rests on; a finding with no clause carries no clause rather than a made-up one; no findings is an empty list and not a missing one; and the file names its shape version
door: two-way
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```
