---
id: chat-thread.redline-against-a-playbook
kind: action
thing: chat-thread
verb: domain
title: Redline a contract against a playbook, and flag what is off-position
feature: feat.chat-redline-journeys.scope.one-document-one-playbook
who_may: [actor.lawyer]
started_from: [screen.composer.send, screen.composer.upload-file, screen.composer.drive-row, screen.composer.source-window, screen.composer.box]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook, obj-lb-request, legal-repository-document]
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

Marked `ours: no-code-yet`: nothing runs this job today. chat-thread.ask starts it, so this page writes no field.

The document it ends in is its own action of the reply, chat-turn.show-tracked-changes-on-a-document, which the edit and comparison jobs share. What is about that document stays there: its name and note (chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source), the list of positions (chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did), the playbook the agent is handed, and the review state kept for the pack. This page keeps what is about the job as a whole: asking for a playbook, the count line, chat edits and the follow-ups.

**Where the document and the playbook come from, and why that is not six journeys.** Apoorva
Ankit's PRD of 2026-12-02 says it in her own section 4: the redline cases are one journey with four
forks, and where the document came from is one of them. Her flows 1, 2, 3, 3b, 4 and 37 differ only
in that: a file from this laptop (screen.composer.upload-file), a file from the Repository, a file
from SharePoint or a Google Drive link (screen.composer.drive-row, and the link pasted into the box,
screen.composer.box), something made in an earlier chat in this thread
(screen.composer.source-window), and the latest document on a request, which the work log takes by
its last version rather than by the order they were attached (`pm:request-2026-12-02-chat-flows.md "The work log takes the newest document by its last version, not by the order they were attached"`).
Each is a start, and the sequence below is written once for all of them. What the connector gate
does before a read, and the two confirmations for a channel, a DM or an email thread, are
chat-turn.gate-a-source's. The Repository's own row in the add menu has no control id in this book
yet; it is listed for cf-front in `prd-work/notes/cf-redline.md`.

**Nothing of her PRD is built.** It records a prototype running on made-up data and says so itself,
so no rule added here from it is `today`, and her sample names, counts and clause numbers are never
rules. The rules below that carry a code quote are the ones that were already here, and they keep
the status they had.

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

**The eleven outputs are pills after a redline, and the demo menu is not.** Her open decision 14:
`pm:request-2026-12-02-chat-flows.md "The eleven outputs re-run the full redline in the demo menu."`
and `pm:request-2026-12-02-chat-flows.md "In the product they are only pills after a redline."` The
chooser behind the pill, and what each of the eleven makes, is chat-thread.make-something-else-from-this.
Re-running the whole redline to produce one of them is the demo's own shape and is not a rule here.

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

#### chat-thread.redline-against-a-playbook.r.the-setup-run-is-asked-in-one-order · The questions that change what the redline says are asked first, in one order, one per card
**When** a redline starts, **the system shall** ask what changes the redline's content before it asks the reading, and the reading before the consequences, in one order — the history with this counterparty, only where the file holds earlier agreements with them, then which side we are, then which position to draft to — one question per card, each numbered n of m over however many of them applied.

```rule
id: chat-thread.redline-against-a-playbook.r.the-setup-run-is-asked-in-one-order
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-playbook.x.the-setup-run-in-order, chat-thread.redline-against-a-signed-agreement.x.a-ladder-with-rungs-does-grade]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Questions that change what a redline says come first, then the reading, then the consequences, because the consequences only exist once it is settled what is changing."
  - pm:request-2026-12-02-chat-flows.md "History (only if the file holds earlier agreements with this counterparty)."
```

#### chat-thread.redline-against-a-playbook.r.whose-paper-is-read-and-said-not-asked · Whose paper it is, is read and said with one tap to correct, and asked only when nothing tells it
**When** the ticket, the sender or the document tells whose paper this is, **the system shall** read it from there, say it in the work log with one tap to correct it, and **shall** ask it as a question only where none of those tells it.

```rule
id: chat-thread.redline-against-a-playbook.r.whose-paper-is-read-and-said-not-asked
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-playbook.x.whose-paper-is-read-from-the-request, chat-thread.redline-against-a-playbook.x.nothing-tells-whose-paper-so-it-is-asked]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Whose paper is no longer its own question: it is read from the ticket, the sender or the document and said in the work log, one tap to correct, and asked only when none of those tell it."
  - pm:request-2026-12-02-chat-flows.md "Never silently choose a playbook, a side, or whose paper it is. Say it and make it correctable."
```

**Whose paper it is decides whether an absent clause is an ask or a restoration**, which is why it
is settled before the reading: on their paper a clause the playbook wants and the document lacks
was never offered, and on ours it was taken out.

**The prototype asks it of our own draft, and she names that a defect.** Her section 7:
`pm:request-2026-12-02-chat-flows.md "it is read as our own draft and says so, yet"` the question
is still asked. An artifact made in an earlier chat in this thread is ours, and saying so and then
asking is the target this rule misses in the demo.

#### chat-thread.redline-against-a-playbook.r.the-side-question-is-skipped-when-the-playbook-binds-both-ways · Which side we are is asked once, and skipped where the playbook is written for either end
**If** the playbook is written for either end, as a mutual agreement that binds both ways, **then the system shall** ask nothing about which side we are, and **shall** otherwise ask it once, as the question that also settles whose paper this is.

```rule
id: chat-thread.redline-against-a-playbook.r.the-side-question-is-skipped-when-the-playbook-binds-both-ways
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-playbook.x.an-nda-binds-both-ways, chat-thread.redline-against-a-playbook.x.the-setup-run-in-order]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Which side, which also settles whose paper this is (skipped when the playbook is written for either end, as an NDA that binds both ways)."
```

#### chat-thread.redline-against-a-playbook.r.the-position-question-is-skipped-when-the-ladder-has-one-rung · Which position to draft to is skipped where the ladder has one rung
**If** the playbook's ladder has one rung, **then the system shall** ask nothing about which position to draft to, because the answers would all mean the same thing.

```rule
id: chat-thread.redline-against-a-playbook.r.the-position-question-is-skipped-when-the-ladder-has-one-rung
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-playbook.x.a-ladder-with-one-rung-asks-no-position, chat-thread.redline-against-a-playbook.x.the-setup-run-in-order]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Which position (skipped when the ladder has one rung)."
```

#### chat-thread.redline-against-a-playbook.r.a-playbook-read-from-the-wrong-end-stops-the-run · A playbook read from the wrong end stops the run, and nothing is drafted
**If** we are not the party the playbook is written for, **then the system shall** stop the run, say that every position in the playbook inverts when read from our end and that what it calls a red line is the thing we would be asking for, draft nothing at all, and **shall** offer starting again with nothing kept.

```rule
id: chat-thread.redline-against-a-playbook.r.a-playbook-read-from-the-wrong-end-stops-the-run
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-playbook.x.the-playbook-is-written-for-the-other-side, chat-thread.redline-against-a-playbook.x.we-are-the-party-the-playbook-is-written-for]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Read a playbook from the wrong end and stop. If we are not the party it is written for, every position inverts, so nothing is drafted."
  - pm:request-2026-12-02-chat-flows.md "A card offers Start again, with nothing kept."
```

#### chat-thread.redline-against-a-playbook.r.a-clause-better-than-our-position-is-left-alone · A clause better for us than our own position is left alone, and said to be
**If** a clause of the document is better for us than our own position, **then the system shall** leave it alone and say that it is better than our position, and **shall** draft nothing on it.

```rule
id: chat-thread.redline-against-a-playbook.r.a-clause-better-than-our-position-is-left-alone
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-playbook.x.a-better-clause-is-left-alone, chat-thread.redline-against-a-playbook.x.only-what-cannot-be-signed-is-drafted]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "A clause that is better than our position is left alone and said to be."
  - pm:request-2026-12-02-chat-flows.md "Never make a favourable term worse. A clause better than our position is left alone and says so."
```

#### chat-thread.redline-against-a-playbook.r.a-commercial-term-is-never-redlined · A commercial term is never redlined, because it is not legal's to move
**If** a clause carries a commercial term — a price, a date, a volume — **then the system shall** redline none of it, because that is not legal's to move, and **shall** leave the legal terms of the same clause open to a change like any other.

```rule
id: chat-thread.redline-against-a-playbook.r.a-commercial-term-is-never-redlined
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-playbook.x.a-price-is-not-redlined, chat-thread.redline-against-a-playbook.x.only-what-cannot-be-signed-is-drafted]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Commercial terms (price, dates, volumes) are not legal's to move and are never redlined."
```

#### chat-thread.redline-against-a-playbook.r.only-what-cannot-be-signed-is-drafted · Only what cannot be signed is drafted, and two documents come out of it
**When** the drafting runs, **the system shall** draft only what cannot be signed, saying for each clause whether it sits at our position, within what we accept, or below it, and **shall** end in two documents, the redlined agreement and the issues list, with the follow-on pills under them.

```rule
id: chat-thread.redline-against-a-playbook.r.only-what-cannot-be-signed-is-drafted
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-playbook.x.only-what-cannot-be-signed-is-drafted]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Only what cannot be signed is drafted. Two documents result: the redlined agreement and the issues list, plus the follow-on pills."
```

#### chat-thread.redline-against-a-playbook.r.a-change-is-never-accepted-for-the-person · A change is never accepted for the person, however harmless, and a clause is replaced whole
**If** a change would be accepted on the person's behalf, however obviously harmless it looks, **then the system shall** not accept it, **shall** say who proposed what, and **shall** replace a clause whole rather than patch it.

```rule
id: chat-thread.redline-against-a-playbook.r.a-change-is-never-accepted-for-the-person
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-against-a-playbook.x.nothing-is-accepted-for-her, chat-thread.redline-against-a-playbook.x.she-accepts-it-herself]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Never accept a change for the person, even an obviously harmless one. Say who proposed what; replace a clause whole rather than patching it."
  - pm:request-2026-12-02-chat-flows.md "Never patch a clause. Replace it whole, with their marks still legible inside it."
```

**The reading, the doubts and the ripples are their own pages.** The reading of this document
against this playbook, said in one line or asked one position at a time, is
chat-thread.settle-a-clause-reading; the doubts a clause raises and the clauses that move with a
change are chat-thread.settle-a-ripple. They were split out of this page because one action may
reach at most ten main rules (R39), and the reading alone owes more than that.

**Where this redline reaches another part, it names it and stops.** What a playbook holds, its
rungs and its fallback wording, is part-2-playbooks' (obj-lb-playbook); filing a redline back onto
a request as its next version is part-4-requests' (obj-lb-request), reached only by the pill a
person presses; a template made from this work is part-3-templates' (legal-template).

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

```example
id: chat-thread.redline-against-a-playbook.x.the-setup-run-in-order
rules: [chat-thread.redline-against-a-playbook.r.the-setup-run-is-asked-in-one-order, chat-thread.redline-against-a-playbook.r.the-side-question-is-skipped-when-the-playbook-binds-both-ways, chat-thread.redline-against-a-playbook.r.the-position-question-is-skipped-when-the-ladder-has-one-rung]
case: outside
states: []
given:
  - a lawyer picks an agreement from the Repository whose file holds the notice of non-renewal we served on that counterparty, and names a one-sided playbook whose ladder has three rungs
when: she sends the message
then:
  - the questions that change what the redline says are asked first, before the reading and before the consequences
  - they are asked one per card, in order: what we did with this counterparty before, then whose paper it is, then which side we are, then which position to draft to
  - each card is numbered over however many applied, four here, and the reading follows them
  - read back: the receipts in the conversation read in that order, and the redline that comes back is drafted to the position she picked on the last of them
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.whose-paper-is-read-from-the-request
rules: [chat-thread.redline-against-a-playbook.r.whose-paper-is-read-and-said-not-asked]
case: outside
states: []
given:
  - a message that asks for the latest document on a request to be fetched and marked up, where the request says the counterparty sent that document
when: the work log runs
then:
  - whose paper it is, is read from the request and said in the work log, with the reason
  - no question card asks it
  - one tap corrects it, and the reading is built on the corrected answer
  - read back: the thread holds the statement rather than a receipt for an answered question, and the issues list reads absent clauses as asks rather than restorations
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.nothing-tells-whose-paper-so-it-is-asked
rules: [chat-thread.redline-against-a-playbook.r.whose-paper-is-read-and-said-not-asked]
case: bad-input
states: []
given:
  - a file dragged in from a laptop with no request behind it, no sender and nothing in the document that says whose paper it is
when: the setup run reaches it
then:
  - one card asks whose paper it is, with theirs and ours as the two options, each saying what it means for a clause the document lacks
  - nothing is guessed and nothing is said about it before she answers
  - read back: the answer shows as its own receipt, and the reading is built on it
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.an-nda-binds-both-ways
rules: [chat-thread.redline-against-a-playbook.r.the-side-question-is-skipped-when-the-playbook-binds-both-ways]
case: outside
states: []
given:
  - a mutual non-disclosure agreement and a playbook written for either end of it
when: the setup run runs
then:
  - no card asks which side we are
  - the other setup questions that apply are asked, and their pager counts only them
  - read back: the conversation holds no side receipt for this run, and the redline reads the playbook as written
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.a-ladder-with-one-rung-asks-no-position
rules: [chat-thread.redline-against-a-playbook.r.the-position-question-is-skipped-when-the-ladder-has-one-rung]
case: outside
states: []
given:
  - a playbook each of whose positions has one rung and no fallback
when: the setup run runs
then:
  - no card asks which position to draft to
  - read back: the conversation holds no position receipt, and every change in the redline is drafted to that one rung
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.the-playbook-is-written-for-the-other-side
rules: [chat-thread.redline-against-a-playbook.r.a-playbook-read-from-the-wrong-end-stops-the-run]
case: bad-input
states: []
given:
  - a playbook written from the provider's end, and a document in which we are the customer
when: she answers the side question with no, we are the customer
then:
  - the run stops there: nothing is drafted, and no redline and no issues list comes back
  - the thread says every position in the playbook inverts read from our end, and that what it calls a red line is the thing we would be asking for
  - a card offers starting again, with nothing kept
  - read back: the conversation holds no document card for this run, and starting again begins from the gathering step with none of the earlier answers carried in
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.we-are-the-party-the-playbook-is-written-for
rules: [chat-thread.redline-against-a-playbook.r.a-playbook-read-from-the-wrong-end-stops-the-run]
case: outside
states: []
given:
  - the same playbook written from the provider's end, and a document in which we are the provider
when: she answers the side question with yes
then:
  - the run goes ahead: the playbook is read the way it is written, and the reading follows
  - read back: the redline and the issues list come back as any other, and nothing in the thread says the run was stopped
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.a-better-clause-is-left-alone
rules: [chat-thread.redline-against-a-playbook.r.a-clause-better-than-our-position-is-left-alone]
case: bad-input
states: []
given:
  - a document whose confidentiality period is longer than our own starting position asks for
when: the drafting runs
then:
  - that clause is left exactly as it is, with no tracked change on it
  - the issues list says it is better than our position, and why it was left alone
  - read back: the change list holds no entry for that clause, and the reply counts it among what was left alone rather than among what needed changing
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.a-price-is-not-redlined
rules: [chat-thread.redline-against-a-playbook.r.a-commercial-term-is-never-redlined]
case: bad-input
states: []
given:
  - a document whose fees clause sets a price we would not have agreed, and whose same clause makes payment due on receipt where our position is thirty days
when: the drafting runs
then:
  - the price is not touched: no tracked change moves it, and the issues list says it is a commercial term rather than ours to move
  - the payment period is drafted to our position like any other legal term
  - read back: the change list holds the payment change and no change to the price, and the issues list names the price as a commercial term
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.only-what-cannot-be-signed-is-drafted
rules: [chat-thread.redline-against-a-playbook.r.only-what-cannot-be-signed-is-drafted, chat-thread.redline-against-a-playbook.r.a-clause-better-than-our-position-is-left-alone, chat-thread.redline-against-a-playbook.r.a-commercial-term-is-never-redlined]
case: outside
states: []
given:
  - a document some clauses of which sit below our position, one of which is better than it, and one of which carries only a commercial term
when: the drafting runs
then:
  - only what cannot be signed is drafted, each change saying where the clause sat: at our position, within what we accept, or below it
  - two documents come out of it, the redlined agreement and the issues list, with the follow-on pills under them
  - the better clause and the commercial term carry no change
  - read back: the issues list and the change list agree on how many clauses were changed, and the document card for each of the two opens it in the panel
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.nothing-is-accepted-for-her
rules: [chat-thread.redline-against-a-playbook.r.a-change-is-never-accepted-for-the-person]
case: bad-input
states: []
given:
  - a redline whose change to the notices clause is a correction of an address, which nobody would argue with
when: the redline comes back
then:
  - that change waits like every other: nothing is accepted for her, however harmless it looks
  - the change says who proposed it, and it replaces the clause whole rather than patching a few words inside it
  - read back: the change list shows every change waiting, including the address one, and the counterparty's own marks are still legible inside the replaced clause
proof: none
```

```example
id: chat-thread.redline-against-a-playbook.x.she-accepts-it-herself
rules: [chat-thread.redline-against-a-playbook.r.a-change-is-never-accepted-for-the-person]
case: outside
states: []
given:
  - the same redline, with the address change waiting
when: she accepts that change herself in the editor
then:
  - the change is accepted, because she pressed it
  - read back: the change list shows it accepted and attributed to her, and nothing else was accepted alongside it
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
| chat-thread.redline-against-a-playbook.k.who-may | who-may | q.chat-thread-redline-who-may-redline-what |
| chat-thread.redline-against-a-playbook.k.time | time | n/a: nothing in the job turns on a date or a timer; it reviews the contract as it was sent |
| chat-thread.redline-against-a-playbook.k.empty-input | empty-input | chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about |
| chat-thread.redline-against-a-playbook.k.deleted-link | deleted-link | chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs |
| chat-thread.redline-against-a-playbook.k.read-cap | read-cap | q.chat-thread-redline-against-a-playbook-how-many-playbooks |
| chat-thread.redline-against-a-playbook.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

**Who may.** Two questions stand over this row: who may run a job at all
(q.chat-thread-who-may-run-a-job), and who may redline which document
(q.chat-thread-redline-who-may-redline-what), which the row names.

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

```question
id: q.chat-thread-redline-who-may-redline-what
blocks: [chat-thread.redline-against-a-playbook.k.who-may]
ask: Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open.
options: [only those they can already open, which is her own recommendation: a document the person may not open is named as one we cannot read for them rather than redlined (recommended) | any document that reaches the chat is redlined, whoever attached it, because attaching it is the person saying they may read it]
recommended: only those they can already open, which is her own recommendation: a document the person may not open is named as one we cannot read for them rather than redlined
default_if_no_answer: only those they can already open, which is her own recommendation: a document the person may not open is named as one we cannot read for them rather than redlined
door: two-way
level: edge
who: [product]
status: open
answer: none
```
