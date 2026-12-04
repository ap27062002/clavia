---
id: chat-turn.show-proposals-on-a-document
kind: action
thing: chat-turn
verb: domain
title: Open a person's own document as it was sent, with proposals that wait until they are applied
feature: feat.chat-flows.scope.output-proposals-on-a-document
who_may: [actor.clavia, actor.lawyer, actor.legal-admin]
started_from: [screen.document-editor.proposals-apply, screen.document-editor.proposals-skip, screen.document-editor.proposals-apply-all, screen.document-editor.proposals-skip-all]
started_by: [chat-thread.edit-a-document]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-thread.edit-a-document.r.a-document-opened-to-edit-is-untouched -> chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched, chat-thread.edit-a-document.r.a-proposal-changes-nothing-until-it-is-applied -> chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied, chat-thread.edit-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note -> chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note, chat-thread.edit-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting -> chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting, chat-turn.mark-up-a-document.r.a-document-opened-to-edit-is-untouched -> chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched, chat-turn.mark-up-a-document.r.a-proposal-changes-nothing-until-it-is-applied -> chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied, chat-turn.mark-up-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note -> chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note, chat-turn.mark-up-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting -> chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting, chat-turn.mark-up-a-document.x.an-edit-opens-untouched-and-proposals-wait -> chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait, chat-turn.mark-up-a-document.x.an-applied-revision-can-still-be-rejected -> chat-turn.show-proposals-on-a-document.x.an-applied-revision-can-still-be-rejected]
---

# Open a person's own document as it was sent, with proposals that wait until they are applied

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-show-proposals-on-a-document.md](../../answers/chat-turn-show-proposals-on-a-document.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When the edit job (chat-thread.edit-a-document) opens a person's own document, Clavia shows it exactly
as it was sent. Each instruction the person then types becomes proposals on it. A
proposal changes nothing until the person applies it, and an applied one becomes a tracked change or a
note in the margin.

**Why a page of its own.** A proposal and a tracked change are not the same thing. A redline and a
comparison arrive as tracked changes to accept or reject; an edit arrives as proposals that have not
touched the document at all. This page was split from chat-turn.mark-up-a-document on 2026-11-19
(chg.2026-11-19.split-mark-up-a-document): the old page held 11 main rules, one more than a ticket may reach.

The rules the edit job shares with the redline and the comparison live on chat-turn.show-tracked-changes-on-a-document. They say the agent may
work on the file, its marks sit on the words as sent, the document editor shows it, and the state of each
change is kept. How an
instruction becomes proposals of three kinds stays on chat-thread.edit-a-document.

**The person's four controls.** Apply and Skip on each proposal card, and Apply all and Skip all on the bar above
them, are the screen controls a person presses (screen.document-editor). They were written as control rows on
2026-11-19 (chg.2026-11-19.chat-panel-actions), so the build of this page also builds them.

## 2. Rules

#### chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched · A document opened to be edited opens exactly as it was uploaded
**When** a document is opened so that a person can edit it, **the system shall** show it exactly as it arrived, with nothing changed, nothing proposed and nothing marked, so the first thing they read is their own document and not a review of it.

```rule
id: chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-edit-a-document-what-the-first-reply-offers]
examples: [chat-thread.edit-a-document.x.an-instruction-becomes-three-proposals, chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-4.1 Open the document as uploaded, with no changes."
```

#### chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied · A proposal changes nothing until it is applied, one by one or all at once
**While** proposals are waiting on a document, **the system shall** leave the document as it was, **shall** show how many are waiting with a way to apply or skip them all, and **shall** let each one be applied or skipped on its own, so a person who agrees with two of five takes two.

```rule
id: chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-edit-a-document-the-proposals-card-in-the-chat, q.chat-thread-edit-a-document-applying-by-words]
examples: [chat-thread.edit-a-document.x.an-instruction-becomes-three-proposals, chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-4.3 Proposals change nothing until applied."
```

**A proposal and a change are not the same thing, and the difference is the whole job.** A redline
arrives as tracked changes to accept or reject (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card);
an edit arrives as proposals that have not touched the document at all. The first is a review of
somebody else's paper, the second is help with your own.

#### chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note · An applied revision becomes a tracked change; an applied comment becomes a note in the margin
**When** a proposal is applied, **the system shall** put a revision or a new section into the document as a tracked change like any other, and **shall** put a comment in the margin against the paragraph it is about, so what was applied can still be read, argued with and taken back.

```rule
id: chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-edit-a-document-where-a-new-sections-words-come-from, q.chat-thread-edit-a-document-the-comments-in-the-margin]
examples: [chat-thread.edit-a-document.x.two-proposals-are-applied-and-one-skipped, chat-turn.show-proposals-on-a-document.x.an-applied-revision-can-still-be-rejected]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-4.4 Applied revisions become tracked changes; applied comments show as a margin marker on the paragraph."
```

#### chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting · The change column opens itself when there are proposals to read
**When** proposals are made on a document, **the system shall** open the change column without being asked, so nothing is waiting behind a switch the person has to know about.

```rule
id: chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.edit-a-document.x.an-instruction-becomes-three-proposals, chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "Open it automatically when proposals exist."
```

**This one comes from her own list of what the prototype gets wrong**, and it is the fix she wrote
there: today the column is off until the person turns Show changes on, and the reply has to tell
them to. A reply that has to explain where its own work went is the symptom; this is the cure.

## 3. Examples

```example
id: chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait
rules: [chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched, chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied, chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting]
case: outside
states: []
given:
  - a lawyer sends her own draft services agreement and asks to edit it
when: it opens, and she then asks in one message to shorten the payment terms and to note a doubt on the cap
then:
  - the agreement opens exactly as she sent it, with nothing proposed and nothing marked
  - two proposals wait, and the change column opens by itself
  - a bar says two are waiting, with Apply all and Skip all, and each proposal has its own Apply and Skip
  - the words of the agreement have not changed
  - read back: opening the agreement again shows the same two proposals waiting and the same words
proof: none
```

```example
id: chat-turn.show-proposals-on-a-document.x.an-applied-revision-can-still-be-rejected
rules: [chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note]
case: outside
states: []
given:
  - the two proposals above, a revision of the payment terms and a comment on the cap
when: she applies both
then:
  - the revision goes into the agreement as a tracked change, with its own Accept and Reject
  - the comment shows in the margin, against the paragraph on the cap
  - read back: the change list holds the revision, still open, and pressing its Reject puts the payment terms back as she sent them
proof: none
```

## 4. Ripple
None: it sets no link row of this book. What a reload keeps of each proposal is
q.canvas-what-a-reload-keeps, and where the document is kept is q.chat-turn-where-an-output-is-kept.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. Its one starter, chat-thread.edit-a-document, holds it
(chat-thread.edit-a-document~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.show-proposals-on-a-document.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.show-proposals-on-a-document.k.copy | copy | n/a: a document with proposals on it is never copied |
| chat-turn.show-proposals-on-a-document.k.outside | outside | n/a: the document stays in the app. It leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request) |
| chat-turn.show-proposals-on-a-document.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.show-proposals-on-a-document.k.time | time | n/a: nothing turns on a date or a timer |
| chat-turn.show-proposals-on-a-document.k.empty-input | empty-input | canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made |
| chat-turn.show-proposals-on-a-document.k.deleted-link | deleted-link | n/a: it reads no other stored thing. Its document is the file sent in the chat |
| chat-turn.show-proposals-on-a-document.k.read-cap | read-cap | n/a: it works on one document, never a list |
| chat-turn.show-proposals-on-a-document.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the words in the document are the person's and the proposals the rules above make. The editor's
own controls are the canvas page's rules.

## 8. Open questions
None of its own. The questions on its rules are on chat-thread.edit-a-document. Which editor shows the
document is q.canvas-the-chat-editor-is-the-request-pages-editor, on the canvas page.
