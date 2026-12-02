---
id: book.answer-canvas-switch-show-or-track-changes
kind: generated
title: What happens when someone does this: Turn Show changes or Track changes on or off in the editor
status: generated
---

# What happens when: Turn Show changes or Track changes on or off in the editor

Action `canvas.switch-show-or-track-changes`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/switch-show-or-track-changes.md](../part-1-chat/canvas/switch-show-or-track-changes.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Show changes, a toggle" on The document editor, the target (ours: not built yet. below the editor's header); "Track changes, a toggle" on The document editor, the target (ours: not built yet. below the editor's header).
- **Where the code starts it:** `screen.document-editor.show-changes`, `screen.document-editor.track-changes`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`).

Two toggles below the editor's header. Show changes shows or hides the column of change cards. Track changes marks the person's own edits in a second author's colour. Where each one starts is open: q.canvas-show-changes-starts-off and q.canvas-track-changes-starts-on-for-which-documents.

(from [part-1-chat/canvas/switch-show-or-track-changes.md](../part-1-chat/canvas/switch-show-or-track-changes.md))

## 2. Rules it follows

#### canvas.switch-show-or-track-changes.r.show-changes-shows-the-change-cards · Show changes shows the column of change cards, and turning it off hides them
**While** Show changes is on, **the system shall** show a card for each change beside the page, and **while** it is off, **shall** hide the cards and leave every change as it is.
- Status: decided; open: q.canvas-show-changes-starts-off.
- Example canvas.switch-show-or-track-changes.x.show-changes-hides-and-shows-the-cards: Given a redline of the Northwind NDA with nine changes, Show changes on. When the lawyer turns Show changes off, then on again. Then with it off, the cards are hidden and the page still shows its marks; with it on again, the nine cards are back as they were; read back: no change was accepted or rejected by the toggle.

#### canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author · The person's own edits are tracked as a second author and export as their revisions
**While** Track changes is on, **the system shall** mark the person's own edits in a second author's colour, apart from Clavia's, and **shall** export them as revisions under that person's name, so a counterparty opening the file in Word sees who wrote what.
- Status: decided; open: q.canvas-the-chat-editor-is-the-request-pages-editor, q.canvas-track-changes-starts-on-for-which-documents, q.canvas-what-typing-can-do-in-the-page.
- Example canvas.export-a-document.x.a-redline-leaves-the-app: Given the same redline, with Track changes on, and the lawyer has typed two sentences of her own into it. When she exports it as Word with the marks kept, and then tags it to an Intake request. Then her two sentences are in a second colour in the panel, apart from Clavia's changes; the exported file carries them as revisions under her name, beside Clavia's, so Word shows who wrote what; the tag offers a searchable list of requests with the likely matches first, and the one she picks takes the redline; read back: opening the exported file in Word shows two authors on the revisions, and the tag names the request she chose (whether the request itself then holds the redline waits on q.canvas-a-redline-tag-writes-to-intake).
- Example canvas.switch-show-or-track-changes.x.her-own-edits-show-in-a-second-colour: Given the same redline, with Track changes on. When the lawyer types a sentence into §4. Then her sentence is marked in a second author's colour, apart from Clavia's changes; read back: exporting as Word with the marks shows her sentence as a revision under her name.

#### canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes · A document nobody reviewed says nothing about changes, and never that it matches the playbook
**While** a document has never been reviewed against a playbook, **the system shall not** say anything in its change column about whether it matches one, and in particular **shall not** report that there are no changes because the document matches the playbook, since nothing has been compared with anything.
- Status: decided.
- Example canvas.switch-show-or-track-changes.x.a-summary-does-not-claim-a-review: Given a contract summary, written from a contract that was never run against a playbook. When the lawyer opens it and looks at the change column. Then the column says nothing about matching a playbook, and does not report that there are no changes; it is empty because nothing has been reviewed, and that is what it looks like; read back: running the redline job on the same contract afterwards fills the column with real changes, and only then does it say anything about positions.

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
- **deleted-link**: n/a, it reads no stored thing; it changes what the panel shows.
- **empty-input**: n/a, a toggle takes no input.
- **input-while-busy**: n/a, a toggle acts at once, with no call to wait for.
- **outside**: n/a, it acts inside the app and sends nothing out.
- **same-time**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-show-changes-starts-off](../part-1-chat/canvas/00-about.md) (two-way door, open): The shared Chat prototype opens every document with Show changes off, so the change cards are hidden, except a document opened to edit, which opens with it on. Each document remembers its own setting when the person moves between documents. While it is off, a reply about a new change says "Turn on Show changes to accept or reject it from the list." Should a redline, a comparison, a memo and a summary open with the change column off? If no answer: off, except a document opened to edit and a document with proposals waiting; each document keeps its own setting; a reply says how to turn it on, as the shared Chat prototype does.
- [q.canvas-the-chat-editor-is-the-request-pages-editor](../part-1-chat/canvas/00-about.md) (two-way door, open): The redline, edit and comparison jobs each end in a document with tracked changes, settled one change at a time (chat-turn.show-tracked-changes-on-a-document). Three editors could show it. First, the request page's editor: the chat's side panel already opens it for a request's document (fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "the same editor (LiveDocEditor, with Show changes, Accept and Reject)"), and you asked for that (pm:answers.md "the artifact which opens in the right should be the same editing engine we have inside request"). It has four limits today. Its editing is switched off by default (fe:clavia/intake/documentEditing.ts "The document is view only for now"). The playbook is not on its change cards but in a side pane, which is also switched off (fe:clavia/intake/commentWriting.ts "export const SIDE_PANE: boolean"). Only the legal side may accept or reject. It works on a request's stored document, not on a file sent in the chat. For a request's own document you also decided, as one-way doors, that the chat's panel shows it read only and every change is settled in Word (pm:answers.md "a tracked change is accepted or rejected in Word only"). This question does not change that: it is only about a document sent in the chat. On the request page, View playbook clause opens a sheet with the three positions, each one's response redline and a one-click Apply (proto:README.md "the three positions with a capsule on the one their draft is on"). Its PM answers also settle its toolbar (q.legal-document-toolbar), people's marks in red and green (q.legal-document-people-marks-colour) where the Chat PRD says blue, Track changes on by default, and Accept all for Clavia's changes only. Second, the platform's own document editor has versions, shows the changes between versions, saves as you type and exports. Engineering found it has no Accept or Reject for one change and no playbook card, so those would be added to it. Third, Legal Brain builds a second editor for the chat, as the shared Chat prototype does, with View playbook clause inside the change card. The pack's memo asks the same of its own editor (q.chat-turn-write-a-document-opens-in-the-editor), and recommends the platform's editor, so with both recommended answers the chat has two editors: one for marked-up documents, one for written ones. Who may settle a change in the chat is q.chat-thread-who-may-run-a-job. The chat cannot show a marked-up document without this answer, which is why it is main. Which editor shows a marked-up document in the chat? If no answer: one editor, the request page's way: it also opens a document sent in the chat, with editing and the playbook on for that document only; View playbook clause opens the sheet with the three positions, and the toolbar and the colour of people's marks are the request page's answers.
- [q.canvas-track-changes-starts-on-for-which-documents](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype Track changes starts on for every document, and a press shows "Track changes is on. Your edits are marked in blue." or "Track changes is off. Edits go straight into the document." The request file records the PM's answer of 2026-11-18 for Chat as on for redlines and comparisons only, but no card saved it. The request page's editor has a saved answer of its own, "Track changes is ON by default" (q.legal-document-track-changes-who-sees), so if the two are one editor (q.canvas-the-chat-editor-is-the-request-pages-editor) one default must win. Where does Track changes start on in Chat? If no answer: on in a redline and a comparison only, and off in a memo, a summary and a template draft.
- [q.canvas-what-typing-can-do-in-the-page](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the person can type in the page with Track changes on, but Enter does nothing, pasted text is joined into one line, typing inside one of Clavia's changes is ignored, and deleting their own inserted words removes them outright. Is that what typing may do? If no answer: Enter adds nothing, a paste becomes one line, Clavia's changes cannot be typed into until decided, and deleting your own new words removes them, as the shared Chat prototype does.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
