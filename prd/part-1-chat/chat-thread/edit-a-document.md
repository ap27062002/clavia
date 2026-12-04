---
id: chat-thread.edit-a-document
kind: action
thing: chat-thread
verb: domain
title: Edit a document: open it as uploaded, and turn an instruction into proposals
feature: feat.chat-flows.scope.job-edit-a-document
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
old_ids: [canvas.r.a-document-opened-to-edit-is-untouched -> chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched, canvas.r.an-instruction-becomes-proposals-of-three-kinds -> chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds, canvas.r.a-proposal-changes-nothing-until-it-is-applied -> chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied, canvas.r.an-applied-proposal-becomes-a-change-or-a-margin-note -> chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note, canvas.r.the-change-column-opens-itself-when-proposals-are-waiting -> chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting, canvas.x.an-instruction-becomes-three-proposals -> chat-thread.edit-a-document.x.an-instruction-becomes-three-proposals, canvas.x.two-proposals-are-applied-and-one-skipped -> chat-thread.edit-a-document.x.two-proposals-are-applied-and-one-skipped]
---

# Edit a document: open it as uploaded, and turn an instruction into proposals

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-edit-a-document.md](../../answers/chat-thread-edit-a-document.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer sends a document and asks to edit it. Clavia opens it in the document editor exactly as it came, and turns each instruction the lawyer gives into proposals that change nothing until applied. This is the job kind.chat-job.edit-a-document.

Its document is made by chat-turn.show-tracked-changes-on-a-document, the same action that makes the redline and the comparison. Its proposals are chat-turn.show-proposals-on-a-document: the document opens as uploaded, proposals wait until applied, the change column opens by itself, and an applied proposal becomes a change or a margin note. This page keeps how an instruction becomes proposals.

The editor's shared rules — tracked-change cards, a second author, the More menu, Export and the clause chips — are on the panel's own action pages (canvas.settle-a-change, canvas.switch-show-or-track-changes, canvas.settle-every-change, canvas.export-a-document, canvas.open-the-clause-a-chip-cites), and the redline job's page lists them.

## 2. Rules

#### chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds · An instruction with several parts becomes separate proposals, each saying what kind it is
**When** a person asks for several things at once, **the system shall** split the instruction into one proposal per thing and give each the kind it is — a revision of words that are there, a new section, or a comment on a paragraph — each marked so the three can be told apart at a glance.

```rule
id: chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-edit-a-document-a-part-it-cannot-follow]
examples: [chat-thread.edit-a-document.x.an-instruction-becomes-three-proposals]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-4.2 Split a multi-part instruction into typed proposals: Revision (green), New section (blue), Comment (gold)."
  - pm:answers.md "they ask which playbook in the chat when none was named, as the redline job does"
```

## 3. Examples

```example
id: chat-thread.edit-a-document.x.an-instruction-becomes-three-proposals
rules: [chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched, chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds, chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied, chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting]
case: outside
states: []
given:
  - a lawyer uploads an NDA and asks to edit it
when: it opens, and she then asks in one message to tighten the confidentiality clause, add a clause about returning materials, and note her doubt about the governing law
then:
  - the document opens exactly as uploaded, with nothing proposed and nothing marked
  - her one message becomes three proposals: a revision, a new section and a comment, each marked as its kind
  - the change column opens by itself, without her turning anything on
  - the document is still untouched: a bar says three are waiting, with a way to apply or skip all three, and each has its own Apply and Skip
  - read back: closing and reopening the document shows the same three waiting and the same untouched text
proof: none
```

```example
id: chat-thread.edit-a-document.x.two-proposals-are-applied-and-one-skipped
rules: [chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note]
case: outside
states: []
given:
  - the three proposals above, waiting on the document
when: she applies the revision and the comment, and skips the new section
then:
  - the revision goes in as a tracked change, which she can still reject afterwards
  - the comment appears in the margin against the paragraph it is about
  - the new section is not added, and nothing is left behind to say it was offered
  - read back: the change list holds one entry, the margin holds one note, and the clause about returning materials is nowhere in the document
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.edit-a-document~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.edit-a-document.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.edit-a-document.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.edit-a-document.k.outside | outside | n/a: the job sends nothing out of the app; the document leaves only by the editor's Export, which the panel does for every job (canvas.r.what-the-panel-shows-is-what-leaves) |
| chat-thread.edit-a-document.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.edit-a-document.k.time | time | n/a: nothing in the job turns on a date or a timer |
| chat-thread.edit-a-document.k.empty-input | empty-input | canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made |
| chat-thread.edit-a-document.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.edit-a-document.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the words a person sees before Send are the pill's prompt, which kinds-chat-job.md lists, and
the words of the reply are the rules above.

## 8. Open questions

```question
id: q.chat-thread-edit-a-document-what-the-first-reply-offers
blocks: [chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched]
ask: In the shared Chat prototype when the first message holds more than "open it", the rest after "and" or "then" is taken as the first instruction. Otherwise the reply offers four follow-ups: a three-part edit, "Align the whole NDA with our playbook", a comment on one clause, and a change of quoted words. Is that what the first reply offers?
options: [as the shared Chat prototype does | the document always opens first, and the person gives the first instruction after]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-edit-a-document-a-part-it-cannot-follow
blocks: [chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds]
ask: In the shared Chat prototype a part of an instruction it cannot follow gets a reason, shown under the proposals it could make: "I couldn't tell which clause to comment on", "I couldn't find" the quoted words, a clause that "already matches our playbook", or "I'm not sure what to change". A comment with no words given says "Please explain the reasoning behind this clause." Is that what happens?
options: [as the shared Chat prototype does | nothing is proposed until the whole instruction can be followed]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-edit-a-document-where-a-new-sections-words-come-from
blocks: [chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note]
ask: In the shared Chat prototype a new section takes its words from a list of ready clauses, or else a general sentence about following the law and the parties' own policies on the topic. It goes in after the last section, numbered next, marked "Drafted from chat". Where do a new section's words come from?
options: [as the shared Chat prototype does | the job drafts the words for this contract, and the person places the section]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-edit-a-document-the-proposals-card-in-the-chat
blocks: [chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied]
ask: In the shared Chat prototype the reply holds a card of its own with the proposals: how many, how many applied and pending, and Apply all. Each row has its number, kind (Revise, New section, Comment), clause and a preview, with Skip and Apply; then "Applied" with View, or "Skipped". Apply all and Skip all show only when two or more wait, here and on the panel's bar. Is that the chat card?
options: [as the shared Chat prototype does | the proposals are worked only in the panel, and the reply lists them]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-edit-a-document-applying-by-words
blocks: [chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied]
ask: In the shared Chat prototype proposals can be applied in words: "apply all", "next" (the oldest waiting one, saying how many are left), or "apply 2" and "skip 3" from the last list. A number not in the list says "I couldn't find that one in the last list." Is that what the chat takes?
options: [as the shared Chat prototype does | proposals are applied only by pressing]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-edit-a-document-the-comments-in-the-margin
blocks: [chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note]
ask: In the shared Chat prototype an applied comment has Delete and Resolve. Resolved, it folds to "Resolved" with Reopen and its mark in the page fades. Delete takes the comment and its mark away. Pressing the mark opens its card, turning Show changes on. The margin is in clause order, proposals first, then comments, then changes. Is that how margin comments work?
options: [as the shared Chat prototype does | a comment can be resolved but never deleted]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
