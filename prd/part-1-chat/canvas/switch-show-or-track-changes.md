---
id: canvas.switch-show-or-track-changes
kind: action
thing: canvas
verb: domain
title: Turn Show changes or Track changes on or off in the editor
feature: feat.chat-canvas.scope.show-or-track-changes
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.document-editor.show-changes, screen.document-editor.track-changes]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [canvas.r.the-persons-own-edits-are-a-second-author -> canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author, canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes -> canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes, canvas.x.a-summary-does-not-claim-a-review -> canvas.switch-show-or-track-changes.x.a-summary-does-not-claim-a-review]
---

# Turn Show changes or Track changes on or off in the editor

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-switch-show-or-track-changes.md](../../answers/canvas-switch-show-or-track-changes.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

Two toggles below the editor's header. Show changes shows or hides the column of change cards. Track changes marks the person's own edits in a second author's colour. Where each one starts is open: q.canvas-show-changes-starts-off and q.canvas-track-changes-starts-on-for-which-documents.

## 2. Rules

#### canvas.switch-show-or-track-changes.r.show-changes-shows-the-change-cards · Show changes shows the column of change cards, and turning it off hides them
**While** Show changes is on, **the system shall** show a card for each change beside the page, and **while** it is off, **shall** hide the cards and leave every change as it is.

```rule
id: canvas.switch-show-or-track-changes.r.show-changes-shows-the-change-cards
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-show-changes-starts-off]
examples: [canvas.switch-show-or-track-changes.x.show-changes-hides-and-shows-the-cards]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "With Show changes on, a card per change shows the edit"
```

#### canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author · The person's own edits are tracked as a second author and export as their revisions
**While** Track changes is on, **the system shall** mark the person's own edits in a second author's colour, apart from Clavia's, and **shall** export them as revisions under that person's name, so a counterparty opening the file in Word sees who wrote what.

```rule
id: canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-track-changes-starts-on-for-which-documents, q.canvas-what-typing-can-do-in-the-page]
examples: [canvas.export-a-document.x.a-redline-leaves-the-app, canvas.switch-show-or-track-changes.x.her-own-edits-show-in-a-second-colour]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.5 The user's own edits with Track changes on appear in a second author colour (blue)"
  - pm:request-2026-11-18-chat-prd.md "Export parity: what the panel shows is what exports, including the user's tracked edits as a separate author."
  - pm:answers.md "one editor, the request page's way: it also opens a document sent in the chat, with editing and the playbook on for that document only"
```

#### canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes · A document nobody reviewed says nothing about changes, and never that it matches the playbook
**While** a document has never been reviewed against a playbook, **the system shall not** say anything in its change column about whether it matches one, and in particular **shall not** report that there are no changes because the document matches the playbook, since nothing has been compared with anything.

```rule
id: canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes
ears: state
uses: []
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [canvas.switch-show-or-track-changes.x.a-summary-does-not-claim-a-review]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "in the change column, though they were never reviewed."
```

**Her fourth prototype issue, and the worst kind of wrong answer: a true-sounding one.** A summary
and a memo both show an empty change column reading that the document has no changes and matches
the playbook — when neither was ever reviewed. A lawyer reading it has been told their contract is
on-playbook by a product that never looked. The rule is the plain reading of her complaint: say
nothing rather than say that.

## 3. Examples

```example
id: canvas.switch-show-or-track-changes.x.show-changes-hides-and-shows-the-cards
rules: [canvas.switch-show-or-track-changes.r.show-changes-shows-the-change-cards]
case: outside
states: []
given:
  - a redline of the Northwind NDA with nine changes, Show changes on
when: the lawyer turns Show changes off, then on again
then:
  - with it off, the cards are hidden and the page still shows its marks
  - with it on again, the nine cards are back as they were
  - read back: no change was accepted or rejected by the toggle
proof: none
```

```example
id: canvas.switch-show-or-track-changes.x.her-own-edits-show-in-a-second-colour
rules: [canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author]
case: outside
states: []
given:
  - the same redline, with Track changes on
when: the lawyer types a sentence into §4
then:
  - her sentence is marked in a second author's colour, apart from Clavia's changes
  - read back: exporting as Word with the marks shows her sentence as a revision under her name
proof: none
```

```example
id: canvas.switch-show-or-track-changes.x.a-summary-does-not-claim-a-review
rules: [canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes]
case: bad-input
states: []
given:
  - a contract summary, written from a contract that was never run against a playbook
when: the lawyer opens it and looks at the change column
then:
  - the column says nothing about matching a playbook, and does not report that there are no changes
  - it is empty because nothing has been reviewed, and that is what it looks like
  - read back: running the redline job on the same contract afterwards fills the column with real changes, and only then does it say anything about positions
proof: none
```

## 4. Ripple
None: it sets no link row of this book.

## 5. People part way through
None: it acts in one person's own panel, and nobody else is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.switch-show-or-track-changes.k.same-time | same-time | q.chat-thread-who-may-run-a-job |
| canvas.switch-show-or-track-changes.k.copy | copy | n/a: it makes no record that could be copied |
| canvas.switch-show-or-track-changes.k.outside | outside | n/a: it acts inside the app and sends nothing out |
| canvas.switch-show-or-track-changes.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| canvas.switch-show-or-track-changes.k.time | time | n/a: nothing turns on a date or a timer |
| canvas.switch-show-or-track-changes.k.empty-input | empty-input | n/a: a toggle takes no input |
| canvas.switch-show-or-track-changes.k.deleted-link | deleted-link | n/a: it reads no stored thing; it changes what the panel shows |
| canvas.switch-show-or-track-changes.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| canvas.switch-show-or-track-changes.k.input-while-busy | input-while-busy | n/a: a toggle acts at once, with no call to wait for |

## 7. Screen text that must match
None: the words on its controls are the PRD's, and the rules above say what each does.

## 8. Open questions
None of its own. Its questions are on the canvas page.
