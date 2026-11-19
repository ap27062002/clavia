---
id: canvas.tag-a-document-to-a-request
kind: action
thing: canvas
verb: domain
title: Tag a document to an Intake request from the editor
feature: feat.chat-canvas.scope.tag
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.document-editor.tag-pick]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Tag a document to an Intake request from the editor

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-tag-a-document-to-a-request.md](../../answers/canvas-tag-a-document-to-a-request.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

Tag opens a searchable list of Intake requests, likely matches first, and the person picks one. Whether the tag reaches the request in Intake, or stays on the page, is a one-way door for the PM: q.canvas-a-redline-tag-writes-to-intake, and the conflict row canvas.conflict.a-tag-stays-on-the-page-or-reaches-intake.

## 2. Rules

#### canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request · A document can be tagged to an Intake request picked from a searchable list, with the likely matches first
**When** a person presses Tag in the editor, **the system shall** offer a searchable list of Intake requests with the likely matches first, and **shall** tag the document to the one they pick.

```rule
id: canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request
ears: event
uses: []
cases: []
states: []
status: conflict
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-a-redline-tag-writes-to-intake, q.canvas-a-tag-row-tells-two-requests-apart, q.canvas-a-tagged-redline-shows-its-request]
examples: [canvas.tag-a-document-to-a-request.x.a-redline-is-tagged-to-a-request]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.8 Export: Word (tracked or clean), PDF, or Tag to an Intake request"
  - pm:request-2026-11-18-chat-prd.md "searchable list with suggested matches first"
```

**The picker needs something to tell two requests apart.** The PM's fifth prototype issue was that tagging to "the Northwind request" offered two requests with the same title. That is q.canvas-a-tag-row-tells-two-requests-apart.

## 3. Examples

```example
id: canvas.tag-a-document-to-a-request.x.a-redline-is-tagged-to-a-request
rules: [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request]
case: outside
states: []
given:
  - a redline of the Northwind NDA, and two Intake requests about Northwind
when: the lawyer presses Tag, types Northwind, and picks one of the two
then:
  - the list shows the likely matches first
  - the redline shows the request she picked as its tag
  - read back: whether the request itself then holds the redline waits on q.canvas-a-redline-tag-writes-to-intake
proof: none
```

## 4. Ripple
None: it sets no link row of this book.

## 5. People part way through
None: it acts in one person's own panel, and nobody else is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.tag-a-document-to-a-request.k.same-time | same-time | q.chat-thread-who-may-run-a-job |
| canvas.tag-a-document-to-a-request.k.copy | copy | n/a: it makes no record that could be copied |
| canvas.tag-a-document-to-a-request.k.outside | outside | q.canvas-a-redline-tag-writes-to-intake |
| canvas.tag-a-document-to-a-request.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| canvas.tag-a-document-to-a-request.k.time | time | n/a: nothing turns on a date or a timer |
| canvas.tag-a-document-to-a-request.k.empty-input | empty-input | n/a: the tag is set only by picking a row; with no row picked nothing is tagged |
| canvas.tag-a-document-to-a-request.k.deleted-link | deleted-link | q.canvas-a-tagged-redline-shows-its-request |
| canvas.tag-a-document-to-a-request.k.server-check | server-check | q.chat-thread-a-job-checks-who-may-on-the-server |
| canvas.tag-a-document-to-a-request.k.outside-value | outside-value | q.canvas-a-redline-tag-writes-to-intake |
| canvas.tag-a-document-to-a-request.k.outside-must-not-hold | outside-must-not-hold | q.canvas-a-redline-tag-writes-to-intake |
| canvas.tag-a-document-to-a-request.k.input-while-busy | input-while-busy | q.canvas-a-redline-tag-writes-to-intake |
| canvas.tag-a-document-to-a-request.k.read-cap | read-cap | q.canvas-a-tag-row-tells-two-requests-apart |

## 7. Screen text that must match
None: the words on its controls are the PRD's, and the rules above say what each does.

## 8. Open questions
None of its own. Its questions are on the canvas page.
