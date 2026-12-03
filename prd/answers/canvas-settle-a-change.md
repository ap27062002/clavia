---
id: book.answer-canvas-settle-a-change
kind: generated
title: What happens when someone does this: Accept, reject or undo one change on its card, or take its fallback
status: generated
---

# What happens when: Accept, reject or undo one change on its card, or take its fallback

Action `canvas.settle-a-change`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/settle-a-change.md](../part-1-chat/canvas/settle-a-change.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Accept" on The document editor, the target (ours: not built yet. on each change card); "Reject" on The document editor, the target (ours: not built yet. on each change card); "Undo, on the folded line Accepted · §<n> · Undo" on The document editor, the target (ours: not built yet. on a change card once it is accepted); "Use fallback" on The document editor, the target (ours: not built yet. on a change card, inside View playbook clause, when the position has a fallback).
- **Where the code starts it:** `screen.document-editor.change-accept`, `screen.document-editor.change-reject`, `screen.document-editor.change-use-fallback`, `screen.document-editor.change-undo`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`).

Each change Clavia drafted has a card: the edit, View playbook clause, Reject and Accept. An accepted card folds to a line naming the clause, with Undo. Use fallback is offered inside View playbook clause when the position has a fallback; what it does is open.

(from [part-1-chat/canvas/settle-a-change.md](../part-1-chat/canvas/settle-a-change.md))

## 2. Rules it follows

#### canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card · Every change is a tracked change, and each one has a card that shows the playbook position behind it
**The system shall** make every change of its own a tracked change, struck through where words go and underlined where they come, and **shall** give each one a card carrying the edit, a way to the playbook clause behind it with its position and its fallback, a Reject and an Accept; and **when** one is accepted, the card shall collapse to a line naming the clause and offering Undo.
- Status: decided; open: q.canvas-the-chat-editor-is-the-request-pages-editor, q.canvas-show-changes-starts-off, q.canvas-a-rejected-change-folds-too, q.canvas-after-a-decision-the-next-change-is-picked.
- Example canvas.x.a-redline-is-read-and-worked-through: Given a lawyer has sent northwind-nda.docx with the NDA playbook, and the redline has come back. When they open the editor, read the changes, accept one, then open the list of playbook positions. Then the editor is titled "northwind-nda (Clavia redline).docx", with a note under it naming the source file and the playbook version it was reviewed against; each change is struck through and underlined in the page, with a card beside it carrying the edit, the playbook position behind it and its fallback, a Reject and an Accept; the accepted one collapses to a line naming its clause, with Undo; the positions list shows every position that was checked, including the ones that already matched and the one that was not found in this document; the whole review can be accepted, rejected or put back as drafted from one menu; read back: reopening the editor shows the accepted change settled and the rest still proposed, and the positions list says the same.
- Example canvas.settle-a-change.x.one-change-is-accepted-and-undone: Given a redline of the Northwind NDA with nine open changes, Show changes on. When the lawyer presses Accept on the §2 card, then Undo on its folded line, then Reject on the same card. Then after Accept, the card folds to Accepted · §2 · Undo, and the wording of §2 is Clavia's; after Undo, the card is open again with its Accept and Reject; after Reject, §2 reads as it did in the file she sent; read back: reopening the editor shows §2 rejected and the other eight changes still open.

#### canvas.settle-a-change.r.use-fallback-puts-the-fallback-wording-in · Use fallback puts the playbook's fallback wording in place of the change Clavia drafted
**When** a person presses Use fallback on a change card, **the system shall** put the fallback wording of that playbook position in place of the change, as a tracked change the person still accepts or rejects.
- Status: unknown; open: q.canvas-what-use-fallback-does.
- Example canvas.settle-a-change.x.a-change-takes-its-fallback: Given the §3 change on the Northwind NDA, whose playbook position has a fallback. When the lawyer opens View playbook clause and presses Use fallback. Then §3 now shows the fallback wording as a tracked change, still open; read back: the card still has Accept and Reject, and pressing Reject puts §3 back as she sent it.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md). Answered question: In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep?
- **copy**: n/a, it makes no record that could be copied.
- **deleted-link**: [q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md). Open question: A document is marked up against a playbook. Later the playbook's clause is changed, or the playbook is archived or deleted. What does a change card's View playbook clause show then?
- **empty-input**: n/a, each control acts on its own card; there is no input to leave empty.
- **input-while-busy**: [q.canvas-after-a-decision-the-next-change-is-picked](../part-1-chat/canvas/00-about.md). Open question: In the shared Chat prototype, after Accept or Reject the next open change is picked and brought into view. Pressing a tracked change in the page picks it too. When the last open change is decided, a message says "All changes resolved. Copy the clean draft from Export." Is that what happens?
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

- [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md) (one-way door, answered): In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-a-rejected-change-folds-too](../part-1-chat/canvas/00-about.md) (two-way door, open): The Chat PRD folds only an accepted change card, to a short line with Undo (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card). In the shared Chat prototype a rejected card folds too, and the line says which: "Accepted", "Accepted with fallback" or "Rejected", then the clause and Undo. An open card also shows a few words either side of the change. Is that how a card reads? If no answer: an accepted or rejected card folds to one line: Accepted, Accepted with fallback or Rejected, the clause, and Undo; an open card shows a few words either side of the change, as the shared Chat prototype does.
- [q.canvas-after-a-decision-the-next-change-is-picked](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype, after Accept or Reject the next open change is picked and brought into view. Pressing a tracked change in the page picks it too. When the last open change is decided, a message says "All changes resolved. Copy the clean draft from Export." Is that what happens? If no answer: the next open change is picked after each decision, a press on a change in the page picks it, and a message says when every change is decided, as the shared Chat prototype does.
- [q.canvas-show-changes-starts-off](../part-1-chat/canvas/00-about.md) (two-way door, open): The shared Chat prototype opens every document with Show changes off, so the change cards are hidden, except a document opened to edit, which opens with it on. Each document remembers its own setting when the person moves between documents. While it is off, a reply about a new change says "Turn on Show changes to accept or reject it from the list." Should a redline, a comparison, a memo and a summary open with the change column off? If no answer: off, except a document opened to edit and a document with proposals waiting; each document keeps its own setting; a reply says how to turn it on, as the shared Chat prototype does.
- [q.canvas-the-chat-editor-is-the-request-pages-editor](../part-1-chat/canvas/00-about.md) (two-way door, open): The redline, edit and comparison jobs each end in a document with tracked changes, settled one change at a time (chat-turn.show-tracked-changes-on-a-document). Three editors could show it. First, the request page's editor: the chat's side panel already opens it for a request's document (fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "the same editor (LiveDocEditor, with Show changes, Accept and Reject)"), and you asked for that (pm:answers.md "the artifact which opens in the right should be the same editing engine we have inside request"). It has four limits today. Its editing is switched off by default (fe:clavia/intake/documentEditing.ts "The document is view only for now"). The playbook is not on its change cards but in a side pane, which is also switched off (fe:clavia/intake/commentWriting.ts "export const SIDE_PANE: boolean"). Only the legal side may accept or reject. It works on a request's stored document, not on a file sent in the chat. For a request's own document you also decided, as one-way doors, that the chat's panel shows it read only and every change is settled in Word (pm:answers.md "a tracked change is accepted or rejected in Word only"). This question does not change that: it is only about a document sent in the chat. On the request page, View playbook clause opens a sheet with the three positions, each one's response redline and a one-click Apply (proto:README.md "the three positions with a capsule on the one their draft is on"). Its PM answers also settle its toolbar (q.legal-document-toolbar), people's marks in red and green (q.legal-document-people-marks-colour) where the Chat PRD says blue, Track changes on by default, and Accept all for Clavia's changes only. Second, the platform's own document editor has versions, shows the changes between versions, saves as you type and exports. Engineering found it has no Accept or Reject for one change and no playbook card, so those would be added to it. Third, Legal Brain builds a second editor for the chat, as the shared Chat prototype does, with View playbook clause inside the change card. The pack's memo asks the same of its own editor (q.chat-turn-write-a-document-opens-in-the-editor), and recommends the platform's editor, so with both recommended answers the chat has two editors: one for marked-up documents, one for written ones. Who may settle a change in the chat is q.chat-thread-who-may-run-a-job. The chat cannot show a marked-up document without this answer, which is why it is main. Which editor shows a marked-up document in the chat? If no answer: one editor, the request page's way: it also opens a document sent in the chat, with editing and the playbook on for that document only; View playbook clause opens the sheet with the three positions, and the toolbar and the colour of people's marks are the request page's answers.
- [q.canvas-what-use-fallback-does](../part-1-chat/canvas/settle-a-change.md) (two-way door, open): The Chat PRD names Use fallback on a change card and does not say what it does. In the shared Chat prototype it puts the fallback wording in place of the change, and the switch then reads Use preferred, which puts the preferred wording back. What does Use fallback do? If no answer: it puts the fallback wording in place of the change as a tracked change still to accept or reject, and the switch then reads Use preferred to put the first wording back, as the shared Chat prototype does.
- [q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md) (two-way door, open): A document is marked up against a playbook. Later the playbook's clause is changed, or the playbook is archived or deleted. What does a change card's View playbook clause show then? If no answer: the position and fallback the agent was handed when the document was marked up, with a line saying the playbook has changed, is archived or is gone.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
