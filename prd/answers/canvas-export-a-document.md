---
id: book.answer-canvas-export-a-document
kind: generated
title: What happens when someone does this: Export a document from the editor, as Word with or without its tracked changes, or as PDF
status: generated
---

# What happens when: Export a document from the editor, as Word with or without its tracked changes, or as PDF

Action `canvas.export-a-document`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/export-a-document.md](../part-1-chat/canvas/export-a-document.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "PDF" on The document editor, the target (ours: not built yet. the Export menu); "Word, clean" on The document editor, the target (ours: not built yet. the Export menu); "Word, with the tracked changes" on The document editor, the target (ours: not built yet. the Export menu).
- **Where the code starts it:** `screen.document-editor.export-word-tracked`, `screen.document-editor.export-word-clean`, `screen.document-editor.export-pdf`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`).

The editor's Export menu makes a Word file with the tracked changes, a clean Word file, or a PDF. What leaves is what the panel shows (canvas.r.what-the-panel-shows-is-what-leaves). Tagging a document to a request is its own action, canvas.tag-a-document-to-a-request. What a clause chip becomes in the file is the footnote rule below, which holds for every output that leaves.

(from [part-1-chat/canvas/export-a-document.md](../part-1-chat/canvas/export-a-document.md))

## 2. Rules it follows

#### canvas.export-a-document.r.a-document-leaves-as-word-or-pdf · A document leaves the editor as Word with or without its marks, or as PDF
**The system shall** let a document leave the editor as a Word file either carrying its tracked changes or cleaned of them, or as a PDF. Tagging it to an Intake request is canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request.
- Status: decided; open: q.canvas-a-clean-export-takes-open-changes-as-proposed, q.canvas-the-export-dialog-keys-and-states.
- Example canvas.export-a-document.x.a-redline-leaves-the-app: Given the same redline, with Track changes on, and the lawyer has typed two sentences of her own into it. When she exports it as Word with the marks kept, and then tags it to an Intake request. Then her two sentences are in a second colour in the panel, apart from Clavia's changes; the exported file carries them as revisions under her name, beside Clavia's, so Word shows who wrote what; the tag offers a searchable list of requests with the likely matches first, and the one she picks takes the redline; read back: opening the exported file in Word shows two authors on the revisions, and the tag names the request she chose (whether the request itself then holds the redline waits on q.canvas-a-redline-tag-writes-to-intake).
- Example canvas.export-a-document.x.a-clean-word-file-and-a-pdf: Given a redline of the Northwind NDA with all nine changes settled. When the lawyer exports it as clean Word, then as PDF. Then the Word file holds the settled wording with no revisions; the PDF holds the same wording; read back: opening both files shows the same words as the panel, and no marks.

#### canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves · When a cited piece of work leaves the app, each chip goes with it as a footnote naming the clause
**When** a document, a table, a deck or an email that carries clause chips is exported to Word, PDF or .pptx, or sent as an email, **the system shall** keep each chip as a footnote that names the clause and its document, and **shall not** carry a link into the app, so a reader outside can still see what each claim rests on.
- Status: unknown; open: q.canvas-citation-chips-on-export.
- Example canvas.export-a-document.x.a-cited-memo-is-exported: Given a memo whose second paragraph carries a chip to §3 of the Northwind NDA. When the lawyer exports the memo to Word. Then the paragraph ends with a footnote that names §3 of the Northwind NDA; the file holds no link into the app; read back: opening the file in Word shows the footnote, and nothing in it points at an address inside the app.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **copy**: n/a, it makes no record that could be copied.
- **deleted-link**: n/a, it reads no other stored thing; it exports the document in the panel.
- **empty-input**: [q.canvas-a-clean-export-takes-open-changes-as-proposed](../part-1-chat/canvas/00-about.md). Open question: In the shared Chat prototype a clean Word or PDF export puts every change that is still open in as Clavia proposed it, and leaves deleted words out. The dialog says "Open changes are applied as proposed; deleted text is left out." So a clean copy can hold wording the person never accepted, which canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone rules out. What does a clean export do with changes still open?
- **input-while-busy**: [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md). Open question: In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works?
- **outside**: [canvas.export-a-document.x.a-redline-leaves-the-app](../part-1-chat/canvas/export-a-document.md). Given the same redline, with Track changes on, and the lawyer has typed two sentences of her own into it. When she exports it as Word with the marks kept, and then tags it to an Intake request. Then her two sentences are in a second colour in the panel, apart from Clavia's changes; the exported file carries them as revisions under her name, beside Clavia's, so Word shows who wrote what; the tag offers a searchable list of requests with the likely matches first, and the one she picks takes the redline; read back: opening the exported file in Word shows two authors on the revisions, and the tag names the request she chose (whether the request itself then holds the redline waits on q.canvas-a-redline-tag-writes-to-intake).
- **outside-must-not-hold**: [canvas.export-a-document.r.a-chip-is-kept-as-a-footnote-when-the-work-leaves](../part-1-chat/canvas/export-a-document.md) · When a cited piece of work leaves the app, each chip goes with it as a footnote naming the clause (unknown; open: q.canvas-citation-chips-on-export).
- **outside-value**: [canvas.r.what-the-panel-shows-is-what-leaves](../part-1-chat/canvas/00-about.md) · What the panel shows is what leaves it, with each author's marks kept apart (decided; open: q.canvas-each-kind-of-document-is-named-for-what-it-is, q.canvas-the-export-dialog-keys-and-states, q.canvas-asking-in-the-chat-to-export).
- **same-time**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [canvas.r.what-the-panel-shows-is-what-leaves](../part-1-chat/canvas/00-about.md) · What the panel shows is what leaves it, with each author's marks kept apart (decided; open: q.canvas-each-kind-of-document-is-named-for-what-it-is, q.canvas-the-export-dialog-keys-and-states, q.canvas-asking-in-the-chat-to-export).

## 10. Open questions on the way

- [q.canvas-citation-chips-on-export](../part-1-chat/canvas/00-about.md) (one-way door, open): When a memo, table, deck or email that carries chips leaves the app — Word, PDF, .pptx, or the email — what does each chip become? The PRD says "what the panel shows is what exports". Whatever is kept leaves the building. The shared Chat prototype does not cover this, so no option is its way. If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-a-clean-export-takes-open-changes-as-proposed](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype a clean Word or PDF export puts every change that is still open in as Clavia proposed it, and leaves deleted words out. The dialog says "Open changes are applied as proposed; deleted text is left out." So a clean copy can hold wording the person never accepted, which canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone rules out. What does a clean export do with changes still open? If no answer: the PRD: it leaves them out, keeping the words as they were before the change, and the dialog says so.
- [q.canvas-asking-in-the-chat-to-export](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype asking in the chat to export or download a redline, a memo or a summary answers with one press per format, such as "Download the redline as Word (.docx)" and "Download the redline as PDF", and says the browser will ask before saving. For a summary it opens the Export options instead. What does asking in the chat do? If no answer: it answers with a press per format, as the shared Chat prototype does.
- [q.canvas-each-kind-of-document-is-named-for-what-it-is](../part-1-chat/canvas/00-about.md) (two-way door, open): chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source names a redline. The shared Chat prototype names the others the same way: "(edited).docx", "(compared with v1).docx", "- contract summary.docx", "- summary memo.docx", each with a note under the title saying where it came from. A saved file is named after the short name of the document with "- Clavia redline", "- edited", "- compared with v1" or "- summary memo", and "(clean)" for a clean copy. A PDF has the name and "Page i of n" at the foot. Is that how each is named? If no answer: as the shared Chat prototype does.
- [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works? If no answer: as the shared Chat prototype does.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
