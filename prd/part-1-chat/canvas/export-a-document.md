---
id: canvas.export-a-document
kind: action
thing: canvas
verb: domain
title: Export a document from the editor, as Word with or without its tracked changes, or as PDF
feature: feat.chat-canvas.scope.export
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.document-editor.export-word-tracked, screen.document-editor.export-word-clean, screen.document-editor.export-pdf]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [canvas.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves -> canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves, canvas.x.a-cited-memo-is-exported -> canvas.export-a-document.x.a-cited-memo-is-exported, canvas.r.a-redline-leaves-as-word-pdf-or-a-tag-on-a-request -> canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.x.a-redline-leaves-the-app -> canvas.export-a-document.x.a-redline-leaves-the-app]
---

# Export a document from the editor, as Word with or without its tracked changes, or as PDF

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/canvas-export-a-document.md](../../answers/canvas-export-a-document.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`).

The editor's Export menu makes a Word file with the tracked changes, a clean Word file, or a PDF. What leaves is what the panel shows (canvas.r.what-the-panel-shows-is-what-leaves). Tagging a document to a request is its own action, canvas.tag-a-document-to-a-request. What a clause chip becomes in the file is the footnote rule below, which holds for every output that leaves.

## 2. Rules

#### canvas.export-a-document.r.a-document-leaves-as-word-or-pdf · A document leaves the editor as Word with or without its marks, or as PDF
**The system shall** let a document leave the editor as a Word file either carrying its tracked changes or cleaned of them, or as a PDF. Tagging it to an Intake request is canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request.

```rule
id: canvas.export-a-document.r.a-document-leaves-as-word-or-pdf
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.canvas-a-clean-export-takes-open-changes-as-proposed, q.canvas-the-export-dialog-keys-and-states]
examples: [canvas.export-a-document.x.a-redline-leaves-the-app, canvas.export-a-document.x.a-clean-word-file-and-a-pdf]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-1.8 Export: Word (tracked or clean), PDF"
```

#### canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves · When a cited piece of work leaves the app, each chip goes with it as a footnote naming the clause
**When** a document, a table, a deck or an email that carries clause chips is exported to Word, PDF or .pptx, or sent as an email, **the system shall** keep each chip as a footnote that names the clause and its document, and **shall not** carry a link into the app, so a reader outside can still see what each claim rests on.

```rule
id: canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-12-03.a-chip-is-taken-out-when-the-work-leaves
questions: []
examples: [canvas.export-a-document.x.a-cited-memo-is-exported]
proofs: []
sources:
  - pm:answers.md "a chip is taken out, so the file holds only the prose"
  - pm:request-2026-11-18-chat-prd.md "5. Export parity: what the panel shows is what exports"
  - pm:request-2026-11-18-chat-prd.md "1. Traceability: every claim in chat, memo, table, deck or email cites a clause"
```

## 3. Examples

```example
id: canvas.export-a-document.x.a-redline-leaves-the-app
rules: [canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author, canvas.export-a-document.r.a-document-leaves-as-word-or-pdf]
case: outside
states: []
given:
  - the same redline, with Track changes on, and the lawyer has typed two sentences of her own into it
when: she exports it as Word with the marks kept, and then tags it to an Intake request
then:
  - her two sentences are in a second colour in the panel, apart from Clavia's changes
  - the exported file carries them as revisions under her name, beside Clavia's, so Word shows who wrote what
  - the tag offers a searchable list of requests with the likely matches first, and the one she picks takes the redline
  - read back: opening the exported file in Word shows two authors on the revisions, and the tag names the request she chose (the request itself then holds the redline, as dec.2026-12-04.a-redline-tag-really-reaches-the-intake-request settles)
proof: none
```

```example
id: canvas.export-a-document.x.a-clean-word-file-and-a-pdf
rules: [canvas.export-a-document.r.a-document-leaves-as-word-or-pdf]
case: outside
states: []
given:
  - a redline of the Northwind NDA with all nine changes settled
when: the lawyer exports it as clean Word, then as PDF
then:
  - the Word file holds the settled wording with no revisions
  - the PDF holds the same wording
  - read back: opening both files shows the same words as the panel, and no marks
proof: none
```

```example
id: canvas.export-a-document.x.a-cited-memo-is-exported
rules: [canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves]
case: outside
states: []
given:
  - a memo whose second paragraph carries a chip to §3 of the Northwind NDA
when: the lawyer exports the memo to Word
then:
  - the paragraph ends with a footnote that names §3 of the Northwind NDA
  - the file holds no link into the app
  - read back: opening the file in Word shows the footnote, and nothing in it points at an address inside the app
proof: none
```

## 4. Ripple
None: it sets no link row of this book.

## 5. People part way through
None: it acts in one person's own panel, and nobody else is part way through it.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| canvas.export-a-document.k.same-time | same-time | q.chat-thread-who-may-run-a-job |
| canvas.export-a-document.k.copy | copy | n/a: it makes no record that could be copied |
| canvas.export-a-document.k.outside | outside | canvas.export-a-document.x.a-redline-leaves-the-app |
| canvas.export-a-document.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| canvas.export-a-document.k.time | time | n/a: nothing turns on a date or a timer |
| canvas.export-a-document.k.empty-input | empty-input | q.canvas-a-clean-export-takes-open-changes-as-proposed |
| canvas.export-a-document.k.deleted-link | deleted-link | n/a: it reads no other stored thing; it exports the document in the panel |
| canvas.export-a-document.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| canvas.export-a-document.k.outside-value | outside-value | canvas.r.what-the-panel-shows-is-what-leaves |
| canvas.export-a-document.k.outside-must-not-hold | outside-must-not-hold | canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves |
| canvas.export-a-document.k.input-while-busy | input-while-busy | q.canvas-the-export-dialog-keys-and-states |

## 7. Screen text that must match
None: the words on its controls are the PRD's, and the rules above say what each does.

## 8. Open questions
None of its own. Its questions are on the canvas page.
