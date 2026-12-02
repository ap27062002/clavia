---
id: chat-thread.compare-two-versions
kind: action
thing: chat-thread
verb: domain
title: Compare two versions, and show their edits as tracked changes on ours
feature: feat.chat-flows.scope.job-compare-two-versions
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
old_ids: [canvas.r.a-comparison-puts-their-edits-on-our-version -> chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version, canvas.r.accepting-a-comparison-change-takes-their-wording -> chat-thread.compare-two-versions.r.accepting-a-comparison-change-takes-their-wording, chat-turn.r.a-comparison-reply-names-the-clauses-that-changed -> chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed, chat-thread.r.reviewing-the-new-version-runs-the-redline-job-on-it -> chat-thread.compare-two-versions.r.reviewing-the-new-version-runs-the-redline-job-on-it, canvas.x.a-counterpartys-version-is-compared -> chat-thread.compare-two-versions.x.a-counterpartys-version-is-compared, chat-turn.x.a-comparison-reply-lists-the-clauses -> chat-thread.compare-two-versions.x.a-comparison-reply-lists-the-clauses, chat-thread.x.the-returned-version-is-reviewed -> chat-thread.compare-two-versions.x.the-returned-version-is-reviewed]
---

# Compare two versions, and show their edits as tracked changes on ours

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-compare-two-versions.md](../../answers/chat-thread-compare-two-versions.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer sends the version we sent and the one that came back, and asks what changed. Clavia shows the other side's edits as tracked changes on our version, in their name, and the reply names the clauses they touched. This is the job kind.chat-job.compare-two-versions.

Our version with their marks on it is made by chat-turn.show-tracked-changes-on-a-document, which also makes the redline and the edit. Their edits on our version, in their name, are chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version. This page keeps what is about the job as a whole: what Accept means here and the reply says, the clause chips, and the review of their version.

Accept and Reject sit on the same change cards as a redline's (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card); what they mean on a comparison is the rule below.

## 2. Rules

#### chat-thread.compare-two-versions.r.accepting-a-comparison-change-takes-their-wording · On a comparison, Accept takes their wording and Reject keeps ours, and the reply says so
**While** a comparison is open, **the system shall** treat Accept as taking the other side's wording and Reject as keeping ours, and **shall** say which is which in the reply, because the two words mean the opposite of what they mean on a redline of our own drafting.

```rule
id: chat-thread.compare-two-versions.r.accepting-a-comparison-change-takes-their-wording
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compare-two-versions.x.a-counterpartys-version-is-compared]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-5.2 Accept takes the counterparty wording; Reject keeps ours. Say this in the reply."
```

**Why it is worth a rule of its own.** On a redline Accept takes Clavia's suggestion and Reject
keeps the document as it came; on a comparison Accept gives ground to the other side. The buttons
are the same and the stakes are not, which is why the reply has to say it in words rather than
leave a lawyer to work it out from the colours.

#### chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed · A comparison's reply names which clauses the other side touched, each as a chip
**When** a comparison comes back, **the system shall** say which clauses changed, each one as a chip that opens that clause in the panel, so a lawyer can see the shape of what the other side did before reading a word of it.

```rule
id: chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed
ears: event
uses: [chat-turn.f.cites]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-compare-two-versions-two-identical-versions]
examples: [chat-thread.compare-two-versions.x.a-comparison-reply-lists-the-clauses]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-5.3 Summarise which clauses changed with chips."
```

#### chat-thread.compare-two-versions.r.reviewing-the-new-version-runs-the-redline-job-on-it · Reviewing the version that came back runs the redline job on it and says which positions are missing
**When** a person asks for the version that came back to be reviewed against the playbook, **the system shall** run the redline job on that version rather than on the one we sent, and **shall** say which of the playbook's positions it could not find in it, because a clause the other side deleted shows up as nothing at all.

```rule
id: chat-thread.compare-two-versions.r.reviewing-the-new-version-runs-the-redline-job-on-it
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.compare-two-versions.x.the-returned-version-is-reviewed]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "runs flow 1 on v2 and reports positions not found."
```

## 3. Examples

```example
id: chat-thread.compare-two-versions.x.a-counterpartys-version-is-compared
rules: [chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version, chat-thread.compare-two-versions.r.accepting-a-comparison-change-takes-their-wording]
case: outside
states: []
given:
  - the version we sent, and the one that came back from the other side with their markup in it
when: the two are compared
then:
  - the editor shows our version with their edits on it as tracked changes, authored in their name
  - the reply says plainly that accepting takes their wording and rejecting keeps ours
  - accepting one of their changes leaves their words in the document; rejecting it leaves ours
  - read back: the change list holds one entry per clause they touched, each attributed to them, and what is accepted reads as they wrote it
proof: none
```

```example
id: chat-thread.compare-two-versions.x.a-comparison-reply-lists-the-clauses
rules: [chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed]
case: outside
states: []
given:
  - the other side has returned our NDA with four clauses marked up
when: the comparison comes back
then:
  - the reply names the four clauses that changed, each as a chip
  - pressing a chip opens that clause in the panel, with their edit on it
  - read back: the four chips match the four entries in the change list, and no clause they left alone is named
proof: none
```

```example
id: chat-thread.compare-two-versions.x.the-returned-version-is-reviewed
rules: [chat-thread.compare-two-versions.r.reviewing-the-new-version-runs-the-redline-job-on-it]
case: outside
states: []
given:
  - a comparison is open, showing what the other side changed in the version they returned
  - one of the playbook's positions covers a clause they deleted outright
when: the lawyer asks for their version to be reviewed against the playbook
then:
  - the redline job runs on their version, not on ours
  - the reply says which positions were not found in it, the deleted clause among them
  - read back: the editor holds a second review, of their version, and the comparison is still there to go back to
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.compare-two-versions~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.compare-two-versions.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.compare-two-versions.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.compare-two-versions.k.outside | outside | n/a: the job sends nothing out of the app; the comparison leaves only by the editor's Export (canvas.r.what-the-panel-shows-is-what-leaves) |
| chat-thread.compare-two-versions.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.compare-two-versions.k.time | time | n/a: nothing in the job turns on a date or a timer |
| chat-thread.compare-two-versions.k.empty-input | empty-input | canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made |
| chat-thread.compare-two-versions.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.compare-two-versions.k.read-cap | read-cap | n/a: it reads one playbook, the one the person names for the review of their version, and never a list |
| chat-thread.compare-two-versions.k.server-check | server-check | q.chat-thread-a-job-checks-who-may-on-the-server |

## 7. Screen text that must match
None: the words a person sees before Send are the pill's prompt, which kinds-chat-job.md lists, and
the words of the reply are the rules above.

## 8. Open questions

```question
id: q.chat-thread-compare-two-versions-checking-their-edits-against-a-playbook
blocks: [chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version]
ask: In the shared Chat prototype when a playbook was chosen with the two versions, each of their edits that breaks it is marked "Off playbook", the reply says how many "move away from" the playbook, Context colours those clauses, and the follow-ups offer "Reject the edits that break the playbook" and "Accept the rest". With no playbook, it offers "Review v2 against the NDA playbook". "Export the comparison as Word" is always offered. Is that what a comparison with a playbook does?
options: [as the shared Chat prototype does | a comparison never checks a playbook; that is the review of v2]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-compare-two-versions-how-the-two-are-matched
blocks: [chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version]
ask: In the shared Chat prototype clauses are matched by heading, and paragraphs with no heading in order. Words are compared one by one, and edits close together are joined into one. A clause only in theirs is one insertion ("added a … clause"), and one only in ours is one deletion. Their name comes from the preamble of their version, or else its file name. Is that how the two are matched?
options: [as the shared Chat prototype does | the two are compared word by word from top to bottom, with no matching of headings]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-compare-two-versions-two-identical-versions
blocks: [chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed]
ask: In the shared Chat prototype two versions that are the same get "The two versions are identical.", and no editor opens. Whether that reply still offers follow-ups is q.chat-turn-every-reply-offers-follow-ups. Is that what happens?
options: [as the shared Chat prototype does | the editor opens on our version, with a note that nothing changed]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-compare-two-versions-one-change-per-clause-or-several
blocks: [chat-thread.conflict.a-clause-holds-several-of-their-edits]
ask: The comparison's examples (chat-thread.compare-two-versions.x.a-counterpartys-version-is-compared, chat-thread.compare-two-versions.x.a-comparison-reply-lists-the-clauses) say the change list holds one entry per clause they touched. In the shared Chat prototype one clause can hold several of their edits, each its own tracked change, and Context says "N edits by" the other side for each clause. Which holds?
options: [the book's examples: one change per clause they touched | as the shared Chat prototype does: one change per edit, several in a clause, grouped by clause in Context]
recommended: the book's examples: one change per clause they touched
default_if_no_answer: the book's examples: one change per clause they touched
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
