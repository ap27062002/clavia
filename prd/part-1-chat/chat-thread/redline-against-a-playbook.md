---
id: chat-thread.redline-against-a-playbook
kind: action
thing: chat-thread
verb: domain
title: Redline a contract against a playbook, and flag what is off-position
feature: feat.chat-flows.scope.job-playbook-redline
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
old_ids: [chat-thread.r.a-file-with-no-playbook-is-asked-about -> chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about, chat-thread.x.a-contract-arrives-with-no-playbook -> chat-thread.redline-against-a-playbook.x.a-contract-arrives-with-no-playbook, canvas.r.a-redline-opens-named-after-its-source -> chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source, canvas.r.the-editor-says-what-every-playbook-position-did -> chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did, canvas.r.a-chat-edit-lands-as-the-next-numbered-change -> chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change, chat-turn.r.a-redline-reply-leads-with-the-count-and-groups-by-risk -> chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk, canvas.x.a-chat-edit-joins-the-review -> chat-thread.redline-against-a-playbook.x.a-chat-edit-joins-the-review, chat-turn.x.a-redline-reply-counts-and-groups -> chat-thread.redline-against-a-playbook.x.a-redline-reply-counts-and-groups]
---

# Redline a contract against a playbook, and flag what is off-position

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-redline-against-a-playbook.md](../../answers/chat-thread-redline-against-a-playbook.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer sends a contract and a playbook from the composer, and Clavia reviews the contract against the playbook's positions. It drafts a tracked change for each position the contract misses, says in the reply how many needed changes, and opens the redline in the document editor. This is the job kind.chat-job.playbook-redline. Three starter pills reach it, and so does typing the words (chat-thread.r.a-starter-pill-stages-and-never-runs).

Marked `ours: no-code-yet`: nothing runs this job today. Send starts it, through chat-thread.ask, which writes the person's message and the reply into the conversation, so this page writes no field of its own.

The document it ends in is its own action of the reply, chat-turn.show-tracked-changes-on-a-document, which the edit and comparison jobs share. What is about that document stays there: its name and note (chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source), the list of positions (chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did), the playbook the agent is handed, and the review state kept for the pack. This page keeps what is about the job as a whole: asking for a playbook, the count line, chat edits and the follow-ups.

What the document editor does for every job it serves is on the panel's own action pages and the canvas page, and is not repeated here: each change as a tracked change with its card (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card), the person's own edits as a second author (canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author), the More menu (canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole), Export and Tag to an Intake request (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request), and the clause chips (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on).

## 2. Rules

#### chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about · A contract sent with no playbook is asked about, with the likely one offered in a press
**If** a contract arrives with no playbook named, **then the system shall** ask which playbook to review it against before reviewing anything, and **shall** offer the likely one as a single press, so the question costs a click rather than a sentence.

```rule
id: chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-redline-against-a-playbook-the-playbook-chip, q.chat-thread-redline-against-a-playbook-no-contract-sent]
examples: [chat-thread.redline-against-a-playbook.x.a-contract-arrives-with-no-playbook]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.9 If a file is sent without a playbook, ask which playbook and offer a one-click"
  - pm:request-2026-11-18-chat-prd.md "the choice is always the user"
```

**Asking is right even when only one playbook exists.** The prototype asks which playbook when only
one can run, and the PM listed that as an issue — then answered the question behind it the other
way on 2026-11-18: Clavia never picks a playbook by itself, and asks in the chat when the person
has not said. So the asking stays, and what the sixth prototype issue wanted is not what is built.

#### chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change · An instruction typed in the chat lands as the next numbered change at the end of the list
**When** a person asks in the chat for a change to a redline, **the system shall** make it as a tracked change like any other, numbered next and placed at the end of the change list, so the review reads in the order it was built whoever asked for each part of it.

```rule
id: chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-redline-against-a-playbook-asking-what-is-still-open, q.chat-thread-redline-against-a-playbook-the-chat-edits-it-takes]
examples: [chat-thread.redline-against-a-playbook.x.a-chat-edit-joins-the-review]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "land as a new numbered tracked change at the end of the change list"
```

#### chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk · A redline reply says how many positions needed changing, then groups the fixes by risk
**When** a redline comes back, **the system shall** lead the reply with how many of the playbook's positions needed changes and how many already matched, and **shall** then group what it changed by risk — high, then medium, then low — each one carrying the clause chip it came from; and **shall** show, while it works, the steps it is taking: reading the file, splitting it into clauses, checking the positions, drafting the changes.

```rule
id: chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk
ears: event
uses: [chat-turn.f.steps, chat-turn.f.cites]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-redline-against-a-playbook-what-the-count-says]
examples: [chat-thread.redline-against-a-playbook.x.a-redline-reply-counts-and-groups]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "then groups fixes by risk (high, medium, low), each with a clause chip."
  - pm:request-2026-11-18-chat-prd.md "R-1.1 On Send with a contract and a playbook, show steps: read file, split into clauses, check N playbook positions, draft M tracked changes."
```

#### chat-thread.redline-against-a-playbook.r.the-reply-offers-the-next-jobs · A redline's reply offers the next jobs as follow-ups
**When** a redline comes back, **the system shall** offer among its follow-ups to build the deal review pack, an issues table and a deck, to add an AI-use clause, to tag the redline to the request, and to turn it into a template.

```rule
id: chat-thread.redline-against-a-playbook.r.the-reply-offers-the-next-jobs
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-playbook.x.the-reply-offers-the-next-jobs]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.10 Follow-ups: build the deal review pack, issues table, deck, add an AI-use clause, tag to the request, turn into a template."
```

**The second half of R-1.10 is already a rule.** A chat edit such as "add a clause covering AI"
landing as the next numbered change is chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change.
That a follow-up is sent as the person's own message is true of every reply, and stays on the turn
page (chat-turn.draw-a-reply.r.every-reply-has-the-same-five-parts).

#### chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs · A redline whose playbook is gone says so and runs nothing until another is picked
**If** the playbook named for a redline is deleted, or is not the person's to open, before Send, **then the system shall** say in the reply which input is gone or is not theirs to open, and **shall** run nothing until the person picks another playbook.

```rule
id: chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs
ears: unwanted
uses: []
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs
questions: []
examples: [chat-thread.redline-against-a-playbook.x.the-playbook-was-put-away-before-send]
proofs: [proof.a-redline-whose-playbook-was-put-away-before-send-says-so-and-runs-nothing]
sources:
  - pm:engineering-2026-11-30-lb-1187.md "the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another"
```

**Nothing runs on what is left.** The person picked the playbook before pressing Send, so a press
that quietly dropped it would review the contract against a question nobody asked. Naming the input
that is gone costs one press — pick another — and the same answer serves every chat job whose chip
names a thing that can be deleted or is not theirs to open (dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs).

## 3. Examples

```example
id: chat-thread.redline-against-a-playbook.x.a-contract-arrives-with-no-playbook
rules: [chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about]
case: bad-input
states: []
given:
  - a lawyer drags a contract into the composer and sends it with no playbook chip
when: the reply comes back
then:
  - nothing is reviewed yet: the reply asks which playbook to review it against
  - the likely one is offered as a single press, and the others can be named instead
  - read back: once she presses it the review runs against that playbook, and the redline's note under the title names it
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.a-chat-edit-joins-the-review
rules: [chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change]
case: outside
states: []
given:
  - a redline with nine changes on it, three of them already accepted
when: the lawyer types "add a clause covering AI" in the chat
then:
  - the clause is drafted as a tracked change like the others, numbered tenth, at the end of the change list
  - the three accepted changes stay accepted and nothing is renumbered
  - read back: the change list reads one to ten in the order they were made, and the tenth is the AI clause, waiting to be accepted like any other
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.a-redline-reply-counts-and-groups
rules: [chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk]
case: outside
states: []
given:
  - a lawyer has sent an NDA with a playbook of eleven positions, two of which the document already meets
when: the reply comes back
then:
  - while it works, the steps show it reading the file, splitting it into clauses, checking the eleven positions and drafting the changes
  - the reply opens by saying nine of the eleven need changes and two already match
  - the fixes read in three groups, high risk first, then medium, then low, each carrying the clause chip it came from
  - read back: pressing any chip takes the reader to that clause in the panel, and the counts in the reply match the change list in the editor
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.the-reply-offers-the-next-jobs
rules: [chat-thread.redline-against-a-playbook.r.the-reply-offers-the-next-jobs]
case: outside
states: []
given:
  - a lawyer has sent an NDA with the NDA playbook, and the redline has come back
when: she reads the follow-ups under the reply, and presses the one that builds the deal review pack
then:
  - the follow-ups offer the deal review pack, an issues table, a deck, an AI-use clause, a tag to the request and a template
  - pressing the pack's follow-up sends it as her own message
  - read back: the conversation shows her message as the next turn, and the reply to it is the deal review pack job's
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.the-playbook-was-put-away-before-send
rules: [chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs]
case: deleted-link
states: []
given:
  - a lawyer adds the NDA playbook as a chip in the composer and drags a contract in beside it
  - before she presses Send the playbook is put away, so the chip names a playbook that is gone
when: she presses Send
then:
  - the reply says the playbook the chip names is gone, or is not hers to open, and names it
  - nothing is reviewed: no redline is drafted and no editor opens
  - read back: once she picks another playbook and presses Send once more, the review runs against that one
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.redline-against-a-playbook~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.redline-against-a-playbook.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-against-a-playbook.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.redline-against-a-playbook.k.outside | outside | n/a: the job sends nothing out of the app. A redline leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request) |
| chat-thread.redline-against-a-playbook.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.redline-against-a-playbook.k.time | time | n/a: nothing in the job turns on a date or a timer; it reviews the contract as it was sent |
| chat-thread.redline-against-a-playbook.k.empty-input | empty-input | chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about |
| chat-thread.redline-against-a-playbook.k.deleted-link | deleted-link | chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs |
| chat-thread.redline-against-a-playbook.k.read-cap | read-cap | q.chat-thread-redline-against-a-playbook-how-many-playbooks |
| chat-thread.redline-against-a-playbook.k.server-check | server-check | q.chat-thread-a-job-checks-who-may-on-the-server |

## 7. Screen text that must match
None: the words a person sees before Send are the pill's prompt, which kinds-chat-job.md lists, and
the words of the reply are the rules above.

## 8. Open questions

```question
id: q.chat-thread-redline-against-a-playbook-how-many-playbooks
blocks: [chat-thread.redline-against-a-playbook.k.read-cap]
ask: When no playbook is named, the job asks which one and offers the likely one, so it reads the list of playbooks the person may open. The PM said "there will be more playbooks". Does that read stop at some number, and how does the person reach a playbook past it?
options: [it reads every playbook the person may open, offers the likely one as one press, and lets the person name any other (recommended); it reads up to a fixed number, and a search reaches the rest]
recommended: it reads every playbook the person may open, offers the likely one as one press, and lets the person name any other
default_if_no_answer: it reads every playbook the person may open, offers the likely one as one press, and lets the person name any other
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-redline-against-a-playbook-the-playbook-chip
blocks: [chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about]
ask: In the shared Chat prototype a playbook picked for the review shows as a chip in the composer, with its name, version and number of positions, and a cross that takes it off. The sent message's file chip then names the playbook too. Is that how a chosen playbook shows?
options: [as the shared Chat prototype does | the playbook is named only in the reply, not as a chip]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-redline-against-a-playbook-no-contract-sent
blocks: [chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about]
ask: In the shared Chat prototype a message that asks for a review but sends no contract gets "Attach the contract and I'll check each clause against the" playbook, "then open the redline beside this chat." Is that what the person sees?
options: [a reply asking for the contract, which names the playbook, as the shared Chat prototype does | a reply that also offers the Repository's recent contracts to pick from]
recommended: a reply asking for the contract, which names the playbook, as the shared Chat prototype does
default_if_no_answer: a reply asking for the contract, which names the playbook, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-redline-against-a-playbook-what-the-count-says
blocks: [chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk]
ask: In the shared Chat prototype the count line also says how many positions were not found ("1 wasn't found"), and ends "Each fix is a tracked change you can accept or reject in the editor." With nothing off, it says "No clauses are off-position.", names what is met and what was not found, and the editor does not open by itself. What does the count say?
options: [as the shared Chat prototype does | the count names only what needs changing and what matches, and the editor always opens]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-redline-against-a-playbook-a-missing-clause-is-put-in
blocks: [chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did]
ask: The PM's eighth prototype issue: a review said one position was not found, with no way to put our clause in. In the shared Chat prototype, when the playbook holds wording for a missing clause, the review adds it as a new numbered clause, as a tracked change. Only a position with no such wording is "Not found". What happens to a missing clause?
options: [the review adds our clause as a tracked change when the playbook has wording for it, and marks the rest Not found, as the shared Chat prototype does | every missing clause is marked Not found, with a press to add our clause]
recommended: the review adds our clause as a tracked change when the playbook has wording for it, and marks the rest Not found, as the shared Chat prototype does
default_if_no_answer: the review adds our clause as a tracked change when the playbook has wording for it, and marks the rest Not found, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-redline-against-a-playbook-asking-what-is-still-open
blocks: [chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change]
ask: In the shared Chat prototype the chat answers questions about the redline. "Why change 3?" gives the change, its clause, its reason and the playbook position, and says when a fallback exists. Asking for the fallback gives its words and a press to swap it in, or "The playbook has no fallback" and that the position is firm. Asking which changes are still open lists them, or says "Nothing is open. Every change has been accepted or rejected, so the draft is ready to copy from Export." Asking about a change with none picked says "Pick a change in the document, or name one (for example “why change 3?”)". Is that how the chat answers?
options: [as the shared Chat prototype does | the chat sends the person to the change column instead of listing]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-redline-against-a-playbook-the-chat-edits-it-takes
blocks: [chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change]
ask: In the shared Chat prototype a redline takes three chat edits: add a clause, strike a clause (it puts in "Intentionally omitted."), and change quoted words to other words. It refuses with a reason when the clause does not exist ("There's no clause"), when the quoted words are not found, or when the clause already has a change on it (see q.canvas-words-that-already-have-a-change-take-no-other). Are those the edits it takes?
options: [as the shared Chat prototype does | any instruction in words, turned into a tracked change wherever it fits]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
