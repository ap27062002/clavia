---
id: chat-thread.redline-a-batch
kind: action
thing: chat-thread
verb: domain
title: Redline several documents at once, each against the playbook on its row
feature: feat.chat-redline-journeys.scope.a-batch
who_may: [actor.lawyer]
started_from: [screen.composer.send, screen.composer.upload-file]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Redline several documents at once, each against the playbook on its row

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-redline-a-batch.md](../../answers/chat-thread-redline-a-batch.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer sends several documents, and one or more playbooks, and gets one redline per document. A
batch is not the single journey run several times: three documents run as one journey would mean
fifteen questions to get four redlines. So the questions about the negotiation are asked once for
the whole batch, the questions about one document's reading are asked for that document with its
name on the question, and everything that cannot be marked up is said once, together, before any
question is asked.

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. Her sample document names and counts are never rules.

What a batch shares with one document against one playbook is written once and not repeated:
the setup run, the halt when the playbook is read from the wrong end, what is drafted and what is
left alone are chat-thread.redline-against-a-playbook's; the reading of each document is
chat-thread.settle-a-clause-reading's; the doubts and ripples are chat-thread.settle-a-ripple's;
the pairing list card itself is chat-turn.ask-a-list's, and a locked file's password card is
chat-thread.unlock-a-locked-file's.

## 2. Rules

#### chat-thread.redline-a-batch.r.one-redline-per-document-against-the-playbook-on-its-row · One redline per document, each against the playbook on its row
**When** several documents are sent to be marked up, **the system shall** produce one redline per document, each read against the playbook paired to that document, and **shall** leave out a document the person has unticked.

```rule
id: chat-thread.redline-a-batch.r.one-redline-per-document-against-the-playbook-on-its-row
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-a-batch.x.four-documents-and-two-playbooks]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Pairing. One redline per document against the playbook on its row."
```

#### chat-thread.redline-a-batch.r.a-plain-pairing-is-said-and-only-the-rest-is-asked · A pairing the message or the files already settle is said, and only what is left to settle is asked
**If** the pairing of documents to playbooks is plain, or the message says which goes with which, **then the system shall** state the pairing rather than ask about it, and **shall** open the pairing list card only for what is left to settle, running nothing until the person applies it.

```rule
id: chat-thread.redline-a-batch.r.a-plain-pairing-is-said-and-only-the-rest-is-asked
ears: unwanted
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-a-batch.x.the-message-says-which-goes-with-which, chat-thread.redline-a-batch.x.four-documents-and-two-playbooks]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "If the pairing is plain, or the message says which goes with which, it is said."
  - pm:request-2026-12-02-chat-flows.md "Nothing runs until you apply it."
```

#### chat-thread.redline-a-batch.r.a-document-with-no-clear-match-is-asked-about-never-guessed · A document with no clear match, or two playbooks that fit it equally, is asked about on its own card
**If** a document has no clear playbook match, or two playbooks fit it equally well, **then the system shall** ask one question card for that document, naming it, with the candidate playbooks as options each carrying one line on why it fits and none of these last, and **shall** never guess that document into a row of the pairing card.

```rule
id: chat-thread.redline-a-batch.r.a-document-with-no-clear-match-is-asked-about-never-guessed
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-a-batch.x.one-document-has-no-clear-playbook, chat-thread.redline-a-batch.x.the-message-says-which-goes-with-which]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Where a document has no clear match, or two playbooks fit it equally, that document is not guessed into a row"
  - pm:request-2026-12-02-chat-flows.md "each with one line on why it fits"
  - pm:request-2026-12-02-chat-flows.md "One question per unclear document, asked one at a time."
```

#### chat-thread.redline-a-batch.r.the-negotiation-question-is-asked-once-for-the-batch · Which position to draft to is asked once and applied to every document
**When** a batch is run, **the system shall** ask which position to draft to a single time and apply that answer to every document in the batch, because it is a question about the negotiation rather than about any one document.

```rule
id: chat-thread.redline-a-batch.r.the-negotiation-question-is-asked-once-for-the-batch
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-a-batch.x.four-documents-and-two-playbooks]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "The negotiation question, asked once and applied to every document."
```

#### chat-thread.redline-a-batch.r.how-to-work-through-them-is-asked-for-two-or-more · How to work through them is asked once, and only when there are two or more
**While** two or more documents are to be marked up, **the system shall** ask once how to work through them — all at once, where one reading covers every document and approving it drafts every redline, or one at a time, where a reading and its redline are finished before the next document starts — and **shall** not ask it for a single document.

```rule
id: chat-thread.redline-a-batch.r.how-to-work-through-them-is-asked-for-two-or-more
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-redline-a-batch-a-remembered-answer-for-how-to-work-through-them]
examples: [chat-thread.redline-a-batch.x.four-documents-and-two-playbooks, chat-thread.redline-a-batch.x.one-at-a-time-is-chosen]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Asked only when there are two or more."
```

#### chat-thread.redline-a-batch.r.the-reading-is-never-skipped-for-a-batch · Each document's reading is asked for that document and never skipped because it is a batch
**When** a batch runs, **the system shall** settle the reading for each document separately, with the document's name on each question, and **shall** never skip a document's reading because other documents are in the same batch.

```rule
id: chat-thread.redline-a-batch.r.the-reading-is-never-skipped-for-a-batch
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-a-batch.x.four-documents-and-two-playbooks, chat-thread.redline-a-batch.x.one-at-a-time-is-chosen]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "The reading, per document. Never skipped for a batch: it is the one approval everything else is built on."
```

#### chat-thread.redline-a-batch.r.whose-paper-is-read-per-document · Whose paper it is, is read from each document and shown on its row, and never asked once for the batch
**When** a batch runs, **the system shall** read whose paper each document is from that document, show it on that document's row with the reason, with one tap to correct it, and **shall** not ask it once for the whole batch.

```rule
id: chat-thread.redline-a-batch.r.whose-paper-is-read-per-document
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-a-batch.x.four-documents-and-two-playbooks]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Whose paper is read from each document, shown on its row with the reason, one tap to correct. It is not asked once for the batch."
```

#### chat-thread.redline-a-batch.r.the-persons-own-direction-beats-the-default · The person's own direction beats the default pairing, and an ambiguous direction is asked about
**When** the message says which document goes with which playbook, or which to leave out, **the system shall** follow that direction rather than its own default pairing; and **if** the direction is ambiguous, **then the system shall** ask about it rather than pick a reading of it.

```rule
id: chat-thread.redline-a-batch.r.the-persons-own-direction-beats-the-default
ears: complex
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-redline-a-batch-a-direction-per-clause]
examples: [chat-thread.redline-a-batch.x.the-message-says-which-goes-with-which, chat-thread.redline-a-batch.x.one-document-has-no-clear-playbook]
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "the person's own direction beats the default. An ambiguous direction is asked about."
```

#### chat-thread.redline-a-batch.r.what-is-not-ours-to-mark-up-is-named-left-out-and-put-back-by-ticking · A file that is not ours to mark up is named, left out with its reason, and can be put back by ticking it
**If** a file in a batch is not ours to mark up — an invoice, an agreement between two other parties, one already signed — **then the system shall** name it, leave it out with the reason, and **shall** let the person put it back by ticking it.

```rule
id: chat-thread.redline-a-batch.r.what-is-not-ours-to-mark-up-is-named-left-out-and-put-back-by-ticking
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-a-batch.x.an-invoice-in-the-batch, chat-thread.redline-a-batch.x.the-message-says-which-goes-with-which]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "Not ours to mark up (an invoice; an agreement between two other parties): named, left out, and yours to put back by ticking it."
```

#### chat-thread.redline-a-batch.r.an-archive-is-opened-and-counted-before-anything-runs · An archive or a folder is opened and counted, and what to run is asked before anything runs
**If** a batch holds an archive or a folder, **then the system shall** open it, count what is inside and say so, run nothing blind, and **shall** ask whether to run the ones it can read or only what was attached.

```rule
id: chat-thread.redline-a-batch.r.an-archive-is-opened-and-counted-before-anything-runs
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-a-batch.x.an-archive-is-counted-first, chat-thread.redline-a-batch.x.four-documents-and-two-playbooks]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "An archive or folder: opened and counted, never run blind."
  - pm:request-2026-12-02-chat-flows.md "with All 10 or Only the 1 I attached."
```

#### chat-thread.redline-a-batch.r.one-document-waiting-does-not-hold-up-the-others · A document waiting on a question does not hold up the rest of the batch
**While** one document's question waits to be answered, **the system shall** carry on with the other documents of the batch rather than stop the whole run.

```rule
id: chat-thread.redline-a-batch.r.one-document-waiting-does-not-hold-up-the-others
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.redline-a-batch.x.one-document-has-no-clear-playbook]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "The other documents carry on while the question waits."
```

#### chat-thread.redline-a-batch.r.a-scan-ends-in-an-issues-memo · A scan or a photograph is read as far as it can be and ends in an issues memo, not a redline
**If** a document in a batch is a scan or a photograph, **then the system shall** read it as far as it can, say how confident that reading is, and **shall** end it in an issues memo rather than a redline, because tracked changes cannot honestly go into an image.

```rule
id: chat-thread.redline-a-batch.r.a-scan-ends-in-an-issues-memo
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: unknown
decision: none
questions: [q.chat-thread-redline-a-batch-what-a-scan-ends-in]
examples: [chat-thread.redline-a-batch.x.a-scan-ends-in-a-memo]
level: edge
proofs: []
sources:
  - pm:request-2026-12-02-chat-flows.md "A scan or photograph: read as far as it can be, with the confidence said. It ends in an issues memo, not a redline, because tracked changes cannot honestly go into an image."
```

**What cannot be read is said once, together.** The one message that names everything blocked —
locked, a scan, an archive, something it cannot place — before any question is asked, is
chat-turn.say-what-it-cannot-do's, and is not written again here. The rules above say what the
batch then does with each of them.

**A locked file is asked for its password, and that is not built.** The card, the masked field and
the three tries are chat-thread.unlock-a-locked-file (her flow 59), which her open decision 17 and
the collision F-2026-12-02-854786 still hold open. In the prototype the locked file is simply
handed back.

## 3. Examples

```example
id: chat-thread.redline-a-batch.x.four-documents-and-two-playbooks
rules: [chat-thread.redline-a-batch.r.one-redline-per-document-against-the-playbook-on-its-row, chat-thread.redline-a-batch.r.a-plain-pairing-is-said-and-only-the-rest-is-asked, chat-thread.redline-a-batch.r.the-negotiation-question-is-asked-once-for-the-batch, chat-thread.redline-a-batch.r.how-to-work-through-them-is-asked-for-two-or-more, chat-thread.redline-a-batch.r.the-reading-is-never-skipped-for-a-batch, chat-thread.redline-a-batch.r.whose-paper-is-read-per-document, chat-thread.redline-a-batch.r.an-archive-is-opened-and-counted-before-anything-runs]
case: outside
states: []
given:
  - a lawyer attaches three agreements of three kinds and tags three playbooks, and asks for each to be marked up against the right playbook for it
  - no archive and no scan is among them, and the pairing of each agreement to its playbook is unambiguous
when: she sends the message
then:
  - the pairing is said rather than asked, one playbook per document
  - which position to draft to is asked once, and the answer is used for all three
  - how to work through them is asked once, all at once or one at a time
  - each document's reading is settled for that document, with its name on every question
  - whose paper each one is, is read from that document and shown on its row with the reason and a tap to correct
  - read back: three redlines come back, one per document, each with its own issues list and pills, and each drafted to the one position she chose
proof: none
```

```example
id: chat-thread.redline-a-batch.x.the-message-says-which-goes-with-which
rules: [chat-thread.redline-a-batch.r.the-persons-own-direction-beats-the-default, chat-thread.redline-a-batch.r.a-plain-pairing-is-said-and-only-the-rest-is-asked, chat-thread.redline-a-batch.r.a-document-with-no-clear-match-is-asked-about-never-guessed, chat-thread.redline-a-batch.r.what-is-not-ours-to-mark-up-is-named-left-out-and-put-back-by-ticking]
case: bad-input
states: []
given:
  - the same three files, and a message that names which two go with which playbook and says to leave the third for now
when: she sends it
then:
  - her direction is followed: two documents are paired as she said and the third is left out as she said
  - no pairing card opens at all, because nothing is left to settle
  - the file left out is named with the reason that she said to leave it, and ticking it puts it back
  - read back: two redlines come back and no third, and the one left out is still there to tick
proof: none
```

```example
id: chat-thread.redline-a-batch.x.one-document-has-no-clear-playbook
rules: [chat-thread.redline-a-batch.r.a-document-with-no-clear-match-is-asked-about-never-guessed, chat-thread.redline-a-batch.r.one-document-waiting-does-not-hold-up-the-others, chat-thread.redline-a-batch.r.the-persons-own-direction-beats-the-default]
case: bad-input
states: []
given:
  - a batch of three documents and two playbooks, in which two playbooks fit the third document equally well and the message says nothing about it
when: the pairing is worked out
then:
  - one question card is asked for that document by name, with each candidate playbook as an option carrying one line on why it fits, and none of these last
  - the document is not guessed into a row of the pairing card
  - the other two documents are read and drafted while that question waits
  - read back: her answer fills that document's row, the card shows it as answered, and its redline follows the other two
proof: none
```

```example
id: chat-thread.redline-a-batch.x.one-at-a-time-is-chosen
rules: [chat-thread.redline-a-batch.r.how-to-work-through-them-is-asked-for-two-or-more, chat-thread.redline-a-batch.r.the-reading-is-never-skipped-for-a-batch]
case: outside
states: []
given:
  - a batch of three agreements against one playbook, and the question of how to work through them has been asked
when: she answers one at a time
then:
  - the first document's reading is settled, its redline is drafted, and only then does the second document's reading start
  - what she settled on the first document's reading is reused where the same pairing comes up on the second
  - read back: the conversation reads reading, redline, reading, redline, reading, redline in that order, and three redlines are there at the end
proof: none
```

```example
id: chat-thread.redline-a-batch.x.an-invoice-in-the-batch
rules: [chat-thread.redline-a-batch.r.what-is-not-ours-to-mark-up-is-named-left-out-and-put-back-by-ticking]
case: bad-input
states: []
given:
  - a batch of four files: one agreement of ours to mark up, an invoice, an agreement between two other parties, and a copy of one we have already signed
when: she asks for whichever of them are ours to mark up
then:
  - the invoice, the agreement between two other parties and the signed one are each named and left out, each with its own reason
  - the agreement that is ours runs
  - each of the three left out can be put back by ticking it, and then it runs too
  - read back: one redline comes back, and a line says why each of the other three is out
proof: none
```

```example
id: chat-thread.redline-a-batch.x.an-archive-is-counted-first
rules: [chat-thread.redline-a-batch.r.an-archive-is-opened-and-counted-before-anything-runs]
case: bad-input
states: []
given:
  - a lawyer attaches a zip of counterparty documents and one loose agreement, with several playbooks, and asks for what is inside the pack to be marked up
when: she sends it
then:
  - the archive is opened and counted, and the thread says how many documents are in it and that nothing has run yet
  - one card asks whether to run the ones it can read or only the one she attached
  - no redline is drafted before that answer
  - read back: the number of redlines that come back is the number she chose to run, and the count the thread said matches what the pairing card lists
proof: none
```

```example
id: chat-thread.redline-a-batch.x.a-scan-ends-in-a-memo
rules: [chat-thread.redline-a-batch.r.a-scan-ends-in-an-issues-memo]
case: bad-input
states: []
given:
  - a batch holding one Word agreement and one photograph of a signed agreement
when: the batch runs
then:
  - the photograph is read as far as it can be, and the thread says how confident that reading is
  - it ends in an issues memo, with no tracked changes anywhere in it
  - the Word agreement ends in a redline as usual
  - read back: two things come back, a redline for the Word file and an issues memo for the photograph, and the memo says what it could not read
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.redline-a-batch~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.redline-a-batch.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.redline-a-batch.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.redline-a-batch.k.outside | outside | n/a: the job sends nothing out of the app. A redline leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request) |
| chat-thread.redline-a-batch.k.who-may | who-may | q.chat-thread-redline-who-may-redline-what |
| chat-thread.redline-a-batch.k.time | time | n/a: nothing in the batch turns on a date or a timer; each document is read as it was sent |
| chat-thread.redline-a-batch.k.empty-input | empty-input | chat-thread.redline-a-batch.r.what-is-not-ours-to-mark-up-is-named-left-out-and-put-back-by-ticking |
| chat-thread.redline-a-batch.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.redline-a-batch.k.read-cap | read-cap | q.chat-thread-redline-a-batch-how-many-is-too-many |
| chat-thread.redline-a-batch.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

**Nothing to mark up.** A batch whose every file is left out runs nothing and says why for each.
An archive that opens empty is counted all the same
(chat-thread.redline-a-batch.r.an-archive-is-opened-and-counted-before-anything-runs).

## 7. Screen text that must match
None: the words of the batch's own cards are the rules above, the pairing list card's own words are
chat-turn.ask-a-list's, and the message that names what cannot be read is
chat-turn.say-what-it-cannot-do's.
The controls it needs are listed in `prd-work/notes/cf-redline.md` for cf-front.

## 8. Open questions

```question
id: q.chat-thread-redline-a-batch-how-many-is-too-many
blocks: [chat-thread.redline-a-batch.k.read-cap, chat-thread.redline-a-batch.r.one-redline-per-document-against-the-playbook-on-its-row]
ask: Her open decision 5: where does a batch stop being a turn in a conversation — ten documents, fifty? Her own recommendation sets no number.
options: [past a limit it becomes a piece of work with a progress line and a notification, and the limit is unset until we see real batches, which is her own recommendation (recommended) | every batch runs in the conversation however many documents it holds, with no progress line and no notification]
recommended: past a limit it becomes a piece of work with a progress line and a notification, and the limit is unset until we see real batches, which is her own recommendation
default_if_no_answer: past a limit it becomes a piece of work with a progress line and a notification, and the limit is unset until we see real batches, which is her own recommendation
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-redline-a-batch-a-direction-per-clause
blocks: [chat-thread.redline-a-batch.r.the-persons-own-direction-beats-the-default]
ask: Her open decision 8: a message such as using one playbook for confidentiality and another for data is a direction per clause, not per document. Does a direction reach inside a document?
options: [one direction per document in the first version, which is her own recommendation: a per-clause direction is read back as what it cannot do and the person is asked which playbook the document is read against (recommended) | a direction may name clauses, and one document is read against two playbooks clause by clause]
recommended: one direction per document in the first version, which is her own recommendation: a per-clause direction is read back as what it cannot do and the person is asked which playbook the document is read against
default_if_no_answer: one direction per document in the first version, which is her own recommendation: a per-clause direction is read back as what it cannot do and the person is asked which playbook the document is read against
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-redline-a-batch-a-remembered-answer-for-how-to-work-through-them
blocks: [chat-thread.redline-a-batch.r.how-to-work-through-them-is-asked-for-two-or-more]
ask: Her open decision 13: all at once or one at a time is asked of every batch of two or more. Should there be a default, remembered per person?
options: [keep asking until we know which people choose, which is her own recommendation (recommended) | the answer is remembered per person and the question is asked only the first time]
recommended: keep asking until we know which people choose, which is her own recommendation
default_if_no_answer: keep asking until we know which people choose, which is her own recommendation
door: two-way
level: edge
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-redline-a-batch-what-a-scan-ends-in
blocks: [chat-thread.redline-a-batch.r.a-scan-ends-in-an-issues-memo]
ask: Her open decision 1: must a scan or a photograph still end in something redline-shaped? Tracked changes cannot honestly go into an image, and a memo is not what the person asked for.
options: [read it, say the confidence, produce an issues memo, and offer turning it into a Word file first as the route to a real redline, which is her own recommendation and what the prototype does (recommended) | a scan ends in a redline drawn on a text layer read out of the image, with the confidence said on every change]
recommended: read it, say the confidence, produce an issues memo, and offer turning it into a Word file first as the route to a real redline, which is her own recommendation and what the prototype does
default_if_no_answer: read it, say the confidence, produce an issues memo, and offer turning it into a Word file first as the route to a real redline, which is her own recommendation and what the prototype does
door: two-way
level: main
who: [product]
status: open
answer: none
```
