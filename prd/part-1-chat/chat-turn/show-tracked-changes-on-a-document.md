---
id: chat-turn.show-tracked-changes-on-a-document
kind: action
thing: chat-turn
verb: domain
title: Show a document with tracked changes beside the chat, for the person to accept or reject one by one
feature: feat.chat-flows.scope.output-marked-up-document
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.redline-against-a-playbook, chat-thread.edit-a-document, chat-thread.compare-two-versions, chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: [chat-thread.redline-against-a-playbook.r.a-redline-opens-named-after-its-source -> chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source, chat-thread.redline-against-a-playbook.r.the-editor-says-what-every-playbook-position-did -> chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did, chat-thread.compare-two-versions.r.a-comparison-puts-their-edits-on-our-version -> chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version, chat-turn.mark-up-a-document.r.the-agent-may-mark-up-a-document -> chat-turn.show-tracked-changes-on-a-document.r.the-agent-may-mark-up-a-document, chat-turn.mark-up-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent -> chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent, chat-turn.mark-up-a-document.r.the-review-state-is-kept -> chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept, chat-turn.mark-up-a-document.r.a-mark-up-opens-in-the-document-editor -> chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor, chat-turn.mark-up-a-document.r.a-redline-opens-named-after-its-source -> chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source, chat-turn.mark-up-a-document.r.the-editor-says-what-every-playbook-position-did -> chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did, chat-turn.mark-up-a-document.r.a-comparison-puts-their-edits-on-our-version -> chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version, chat-turn.mark-up-a-document.x.a-redline-is-marked-up-on-the-contract -> chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract, chat-turn.mark-up-a-document.x.their-edits-sit-on-our-version -> chat-turn.show-tracked-changes-on-a-document.x.their-edits-sit-on-our-version, chat-turn.mark-up-a-document.x.the-review-state-reaches-the-pack -> chat-turn.show-tracked-changes-on-a-document.x.the-review-state-reaches-the-pack, chat-turn.mark-up-a-document.x.each-change-is-settled-on-its-own -> chat-turn.show-tracked-changes-on-a-document.x.each-change-is-settled-on-its-own, chat-turn.mark-up-a-document.k.same-time -> chat-turn.show-tracked-changes-on-a-document.k.same-time, chat-turn.mark-up-a-document.k.copy -> chat-turn.show-tracked-changes-on-a-document.k.copy, chat-turn.mark-up-a-document.k.outside -> chat-turn.show-tracked-changes-on-a-document.k.outside, chat-turn.mark-up-a-document.k.who-may -> chat-turn.show-tracked-changes-on-a-document.k.who-may, chat-turn.mark-up-a-document.k.time -> chat-turn.show-tracked-changes-on-a-document.k.time, chat-turn.mark-up-a-document.k.empty-input -> chat-turn.show-tracked-changes-on-a-document.k.empty-input, chat-turn.mark-up-a-document.k.deleted-link -> chat-turn.show-tracked-changes-on-a-document.k.deleted-link, chat-turn.mark-up-a-document.k.read-cap -> chat-turn.show-tracked-changes-on-a-document.k.read-cap, chat-turn.mark-up-a-document.k.server-check -> chat-turn.show-tracked-changes-on-a-document.k.server-check]
---

# Show a document with tracked changes beside the chat, for the person to accept or reject one by one

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-show-tracked-changes-on-a-document.md](../../answers/chat-turn-show-tracked-changes-on-a-document.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia shows a document with tracked changes beside the chat, inside a reply, when a job asks for one.
Today the jobs that ask are a redline against a playbook (chat-thread.redline-against-a-playbook), an edit
of the person's own document (chat-thread.edit-a-document), and a comparison of two versions
(chat-thread.compare-two-versions). A chat instruction later adds a change to the same document, so
chat-thread.ask starts it too. For the edit job, chat-turn.show-proposals-on-a-document holds the
proposals; one the person applies becomes a tracked change here.
The person then settles each change on its own.

**Why a page of its own.** chat-turn.write-a-document writes a new document with the platform's
document tool, which cannot mark a change for Accept or Reject. legal-document.propose-edits-by-chat
writes tracked changes, but only into a request's own stored document, and these jobs work on a file
sent in the chat. So neither fits, and this action is the one place the three jobs' document is made.

**What it shares with the edit job's proposals.** This page holds what is true of the document for all
three jobs: the agent may mark it up, the marks sit on the words that were sent, it opens in the
document editor, and each change's state is kept. An edit's proposals, which wait until they are
applied, are their own action, chat-turn.show-proposals-on-a-document, which the edit job also starts. Both were split from
chat-turn.mark-up-a-document on 2026-11-19 (chg.2026-11-19.split-mark-up-a-document).

What each job does as a whole stays on its own page: the redline's count line and follow-ups, how an
instruction becomes proposals, and what a comparison's reply says. What the change cards do for every
job is on the panel's action pages: each change and its card (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card),
the person's own edits (canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author), the More menu
(canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole) and Export
(canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request).

## 2. Rules

#### chat-turn.show-tracked-changes-on-a-document.r.the-agent-may-mark-up-a-document · The agent may work on a document the person sent, and writes the result as tracked changes or proposals
**The system shall** let the Clavia agent work on a document the person sent in the chat — review it against a playbook, edit it as asked, or set another version against it — and **shall** have it write the result into that document as tracked changes, or for an edit as proposals that wait to be applied, never as plain words.

```rule
id: chat-turn.show-tracked-changes-on-a-document.r.the-agent-may-mark-up-a-document
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.1 On Send with a contract and a playbook, show steps: read file, split into clauses, check N playbook positions, draft M tracked changes."
  - pm:request-2026-11-18-chat-prd.md "R-1.4 Each change is a tracked change (red strike, green underline)."
  - pm:request-2026-11-18-chat-prd.md "R-4.3 Proposals change nothing until applied."
```

**Today the agent does neither, and this is named, not asked.** Its instructions say it never judges a
document against a playbook outside Word: see chat-thread.conflict.which-chat-runs-the-jobs. Its tools
that write tracked changes reach only a request's own document: see
chat-turn.conflict.the-agent-marks-up-only-a-requests-document. The job tickets change both.

#### chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent · The changes sit on the words the person sent, not on words the agent wrote again
**When** a job marks up a document, **the system shall** put its changes on the words of the document the person sent — the contract for a redline, their own paper for an edit, the version we sent for a comparison — and **shall** leave every word the changes do not touch exactly as it came, so each change the person settles is a change to the words they sent.

```rule
id: chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract, chat-turn.show-tracked-changes-on-a-document.x.their-edits-sit-on-our-version]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.3 Open the redline in the editor, named `<file> (Clavia redline).docx`, with a note under the title naming the source file and playbook version."
  - pm:request-2026-11-18-chat-prd.md "R-4.1 Open the document as uploaded, with no changes."
  - pm:request-2026-11-18-chat-prd.md "R-5.1 Diff v2 against v1 and present v2's edits as tracked changes on v1"
```

#### chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept · Each change's state is kept with the document, so the pack and a reopened document read it
**When** a person accepts, rejects or undoes a change, or applies or skips a proposal, **the system shall** keep that change's state with the marked-up document, so the deal review pack is built from it (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state) and the document reads the same when it is opened again.

```rule
id: chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload
questions: []
examples: [chat-turn.show-tracked-changes-on-a-document.x.the-review-state-reaches-the-pack]
proofs: []
sources:
  - pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it"
  - pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it"
  - pm:request-2026-11-18-chat-prd.md "R-2.5 Artifacts reflect accept/reject state at build time."
```

**Where it is kept waits for the PM.** Saving a person's accept and reject state is the shape of stored
data, so it is the one-way question q.canvas-what-a-reload-keeps. The pack needs the state at the
moment it is built, whatever that answer is.

#### chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor · A marked-up document opens beside the chat in the document editor, where each change is settled on its own
**When** a job has marked up a document, **the system shall** open it beside the chat in the document editor, where each change has its own card with Accept and Reject (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card), and each proposal its own Apply and Skip.

```rule
id: chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload
questions: [q.chat-turn-which-chat-shows-the-outputs]
examples: [chat-turn.show-tracked-changes-on-a-document.x.each-change-is-settled-on-its-own]
proofs: []
sources:
  - pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it"
  - pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it"
  - pm:request-2026-11-18-chat-prd.md "R-1.3 Open the redline in the editor"
  - pm:request-2026-11-18-chat-prd.md "With Show changes on, a card per change shows the edit"
  - pm:answers.md "one editor, the request page's way: it also opens a document sent in the chat, with editing and the playbook on for that document only"
```

**Which editor is the main question for the PM**: q.canvas-the-chat-editor-is-the-request-pages-editor.
It names what each of the editors lacks today.

#### chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source · A redline opens in the editor named after the file it came from, and says underneath what it was reviewed against
**When** a redline is made, **the system shall** open it in the document editor under the name of the source file with "(Clavia redline)" after it, and **shall** show a note beneath the title naming the source file and the version of the playbook it was reviewed against, so a document that leaves the app says where it came from without anybody being asked.

```rule
id: chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.x.a-redline-is-read-and-worked-through, chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.3 Open the redline in the editor, named `<file> (Clavia redline).docx`, with a note under the title naming the source file and playbook version."
```

#### chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did · The editor lists every playbook position and what became of it in this document
**The system shall** offer, from the editor, a list of every position in the playbook that was checked, each saying what became of it here — redlined, already matching, or not found in the document — so the positions that produced no change are as visible as the ones that did.

```rule
id: chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-redline-against-a-playbook-a-missing-clause-is-put-in]
examples: [canvas.x.a-redline-is-read-and-worked-through, chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.6 Context menu lists every playbook position with its status for this document (Redlined, Matches, Not found)."
```

**A position that was not found is the one that matters.** Running the prototype the PM saw a
review report that one position "wasn't found" with no way to see which, or to put our clause in —
her eighth prototype issue. This rule is why that list exists; what a person may then do about a
missing clause is not settled here.

#### chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version · A comparison shows the other side's edits as tracked changes on our version, in their name
**When** two versions are compared, **the system shall** show what the other side changed as tracked changes on the version we sent, authored in their name, so the document a lawyer reads is still ours with their marks on it rather than theirs with ours lost inside it.

```rule
id: chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-compare-two-versions-checking-their-edits-against-a-playbook, q.chat-thread-compare-two-versions-how-the-two-are-matched]
examples: [chat-thread.compare-two-versions.x.a-counterpartys-version-is-compared, chat-turn.show-tracked-changes-on-a-document.x.their-edits-sit-on-our-version]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-5.1 Diff v2 against v1 and present v2's edits as tracked changes on v1, authored by the counterparty"
```

## 3. Examples

```example
id: chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract
rules: [chat-turn.show-tracked-changes-on-a-document.r.the-agent-may-mark-up-a-document, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent, chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook, chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source, chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did]
case: outside
states: []
given:
  - a lawyer sends northwind-nda.docx with the NDA playbook, version 3, which has eleven positions
  - nine of the positions are off in the contract and two already match
when: the redline job runs
then:
  - the agent is handed the playbook's eleven positions, each with its fallback, and its version 3, which Ana may see
  - the editor opens "northwind-nda (Clavia redline).docx", and the note under the title names northwind-nda.docx and version 3 of the NDA playbook
  - the contract holds nine tracked changes, and every other word reads as it was sent
  - the card of each change shows the playbook's position and fallback for its clause
  - the list of positions shows nine Redlined and two Matches
  - read back: the agent's setup holds a tool that writes tracked changes into a document sent in the chat, and opening the redline again shows the same nine changes and the same list
proof: none
```

```example
id: chat-turn.show-tracked-changes-on-a-document.x.their-edits-sit-on-our-version
rules: [chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent]
case: outside
states: []
given:
  - version 1 of an NDA, which we sent, and version 2, which Northwind sent back with four clauses changed
when: the two are compared
then:
  - the editor shows the words of version 1, with four tracked changes on it
  - each of the four is authored by Northwind
  - every word Northwind did not change reads as it did in version 1
  - read back: rejecting all four leaves the document word for word as version 1
proof: none
```

```example
id: chat-turn.show-tracked-changes-on-a-document.x.the-review-state-reaches-the-pack
rules: [chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept]
case: outside
states: []
given:
  - a redline with nine changes, beside the chat
when: the lawyer accepts six and rejects one, closes the editor, opens it again from its card, and then asks for the deal review pack
then:
  - the reopened redline shows six accepted, one rejected and two still open (under the recommended answer of q.canvas-what-a-reload-keeps)
  - the pack is built from the same six, one and two
  - read back: the pack's table shows six accepted, one rejected and two open, the same as the redline
proof: none
```

```example
id: chat-turn.show-tracked-changes-on-a-document.x.each-change-is-settled-on-its-own
rules: [chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor]
case: outside
states: []
given:
  - a redline with nine changes, beside the chat in the document editor
when: the lawyer accepts change 2 and rejects change 5
then:
  - only change 2 is accepted, and its card folds to a line with Undo
  - change 5 is gone, and its clause reads as it did before the review
  - the other seven changes are still open, each with its own Accept and Reject
  - read back: opening the redline again shows change 2 accepted, change 5 rejected and seven open
proof: none
```

## 4. Ripple
None: it sets no link row of this book. What a reload keeps of each change's state is
q.canvas-what-a-reload-keeps. Where the document itself is kept, who may open it and what erases it is
q.chat-turn-where-an-output-is-kept.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. Each of the three jobs that start this has that row
(chat-thread.redline-against-a-playbook~chat-turn.s.running, chat-thread.edit-a-document~chat-turn.s.running,
chat-thread.compare-two-versions~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.show-tracked-changes-on-a-document.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.show-tracked-changes-on-a-document.k.copy | copy | n/a: a marked-up document is never copied. A template made from a redline is its own job (canvas.r.a-template-from-a-redline-keeps-the-reviewed-wording) |
| chat-turn.show-tracked-changes-on-a-document.k.outside | outside | n/a: the document stays in the app. It leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request) |
| chat-turn.show-tracked-changes-on-a-document.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.show-tracked-changes-on-a-document.k.time | time | n/a: nothing turns on a date or a timer; the document is marked up as it was sent |
| chat-turn.show-tracked-changes-on-a-document.k.empty-input | empty-input | canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made |
| chat-turn.show-tracked-changes-on-a-document.k.deleted-link | deleted-link | q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words |
| chat-turn.show-tracked-changes-on-a-document.k.read-cap | read-cap | n/a: it reads one playbook, the one the job hands it, and never a list. Which playbooks the redline job offers is chat-thread.redline-against-a-playbook.k.read-cap |
| chat-turn.show-tracked-changes-on-a-document.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the words in the document are the person's and the changes the rules above make. The editor's own
controls are the canvas page's rules.

## 8. Open questions
The main one is q.canvas-the-chat-editor-is-the-request-pages-editor, on the canvas page, because the
change cards it asks about are shared by all three jobs. Where the document is kept, who may open it and
what erases it is q.chat-turn-where-an-output-is-kept. Two edge questions are this page's own.

```question
id: q.chat-turn-mark-up-a-document-which-playbook-version
blocks: [chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook]
ask: A playbook can have a published version and a newer draft its owner is still writing. Anyone but the owner reads the published version (canvas.s.older-version). When a job marks up a document against a playbook, which version is the agent handed, and named under the title?
options: [the published version, for everyone, the owner too | the owner gets their newest draft, and everyone else the published version]
recommended: the published version, for everyone, the owner too
default_if_no_answer: the published version, for everyone, the owner too
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words
blocks: [chat-turn.hand-the-playbook-to-the-agent.r.the-agent-is-handed-the-playbook, chat-turn.show-tracked-changes-on-a-document.k.deleted-link]
ask: A document is marked up against a playbook. Later the playbook's clause is changed, or the playbook is archived or deleted. What does a change card's View playbook clause show then?
options: [the position and fallback the agent was handed when the document was marked up, with a line saying the playbook has changed, is archived or is gone | the playbook as it is now, and nothing when it is gone]
recommended: the position and fallback the agent was handed when the document was marked up, with a line saying the playbook has changed, is archived or is gone
default_if_no_answer: the position and fallback the agent was handed when the document was marked up, with a line saying the playbook has changed, is archived or is gone
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
