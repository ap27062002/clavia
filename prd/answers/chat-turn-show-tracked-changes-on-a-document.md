---
id: book.answer-chat-turn-show-tracked-changes-on-a-document
kind: generated
title: What happens when someone does this: Show a document with tracked changes beside the chat, for the person to accept or reject one by one
status: generated
---

# What happens when: Show a document with tracked changes beside the chat, for the person to accept or reject one by one

Action `chat-turn.show-tracked-changes-on-a-document`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/show-tracked-changes-on-a-document.md](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the a Word-like page the person reads and edits kind on What the panel beside the chat can be; the action Redline a contract against a playbook, and flag what is off-position; the action Edit a document: open it as uploaded, and turn an instruction into proposals; the action Compare two versions, and show their edits as tracked changes on ours; the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Clavia shows a document with tracked changes beside the chat, inside a reply, when a job asks for one.
Today the jobs that ask are a redline against a playbook (chat-thread.redline-against-a-playbook), an edit
of the person's own document (chat-thread.edit-a-document), and a comparison of two versions
(chat-thread.compare-two-versions). A chat instruction later adds a change to the same document, so
chat-thread.ask starts it too. For the edit job, chat-turn.show-proposals-on-a-document holds the
proposals; one the person applies becomes a tracked change here.
The person then settles each change on its own.

**Why a page of its own.** chat-turn.write-a-document writes a new document with the platform's
document tool, which cannot mark a change for Accept or Reject. legal-document.propose-edits-by-chat
writes tracked changes, but only into a request's own stored document, and these jobs work on a file
sent in the chat. So neither fits, and this action is the one place the three jobs' document is made.

**What it shares with the edit job's proposals.** This page holds what is true of the document for all
three jobs: the agent may mark it up, the marks sit on the words that were sent, it opens in the
document editor, and each change's state is kept. An edit's proposals, which wait until they are
applied, are their own action, chat-turn.show-proposals-on-a-document, which the edit job also starts. Both were split from
chat-turn.mark-up-a-document on 2026-11-19 (chg.2026-11-19.split-mark-up-a-document).

What each job does as a whole stays on its own page: the redline's count line and follow-ups, how an
instruction becomes proposals, and what a comparison's reply says. What the change cards do for every
job is on the panel's action pages: each change and its card (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card),
the person's own edits (canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author), the More menu
(canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole) and Export
(canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request).

(from [part-1-chat/chat-turn/show-tracked-changes-on-a-document.md](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md))

## 2. Rules it follows

#### chat-turn.show-tracked-changes-on-a-document.r.the-agent-may-mark-up-a-document · The agent may work on a document the person sent, and writes the result as tracked changes or proposals
**The system shall** let the Clavia agent work on a document the person sent in the chat — review it against a playbook, edit it as asked, or set another version against it — and **shall** have it write the result into that document as tracked changes, or for an edit as proposals that wait to be applied, never as plain words.
- Status: decided.
- Example chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract: Given a lawyer sends northwind-nda.docx with the NDA playbook, version 3, which has eleven positions; nine of the positions are off in the contract and two already match. When the redline job runs. Then the agent is handed the playbook's eleven positions, each with its fallback, and its version 3, which Ana may see; the editor opens "northwind-nda (Clavia redline).docx", and the note under the title names northwind-nda.docx and version 3 of the NDA playbook; the contract holds nine tracked changes, and every other word reads as it was sent; the card of each change shows the playbook's position and fallback for its clause; the list of positions shows nine Redlined and two Matches; read back: the agent's setup holds a tool that writes tracked changes into a document sent in the chat, and opening the redline again shows the same nine changes and the same list.

#### chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-is-made-on-the-document-that-was-sent · The changes sit on the words the person sent, not on words the agent wrote again
**When** a job marks up a document, **the system shall** put its changes on the words of the document the person sent — the contract for a redline, their own paper for an edit, the version we sent for a comparison — and **shall** leave every word the changes do not touch exactly as it came, so each change the person settles is a change to the words they sent.
- Status: decided.
- Example chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract: Given a lawyer sends northwind-nda.docx with the NDA playbook, version 3, which has eleven positions; nine of the positions are off in the contract and two already match. When the redline job runs. Then the agent is handed the playbook's eleven positions, each with its fallback, and its version 3, which Ana may see; the editor opens "northwind-nda (Clavia redline).docx", and the note under the title names northwind-nda.docx and version 3 of the NDA playbook; the contract holds nine tracked changes, and every other word reads as it was sent; the card of each change shows the playbook's position and fallback for its clause; the list of positions shows nine Redlined and two Matches; read back: the agent's setup holds a tool that writes tracked changes into a document sent in the chat, and opening the redline again shows the same nine changes and the same list.
- Example chat-turn.show-tracked-changes-on-a-document.x.their-edits-sit-on-our-version: Given version 1 of an NDA, which we sent, and version 2, which Northwind sent back with four clauses changed. When the two are compared. Then the editor shows the words of version 1, with four tracked changes on it; each of the four is authored by Northwind; every word Northwind did not change reads as it did in version 1; read back: rejecting all four leaves the document word for word as version 1.

#### chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept · Each change's state is kept with the document, so the pack and a reopened document read it
**When** a person accepts, rejects or undoes a change, or applies or skips a proposal, **the system shall** keep that change's state with the marked-up document, so the deal review pack is built from it (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state) and the document reads the same when it is opened again.
- Status: decided.
- Example chat-turn.show-tracked-changes-on-a-document.x.the-review-state-reaches-the-pack: Given a redline with nine changes, beside the chat. When the lawyer accepts six and rejects one, closes the editor, opens it again from its card, and then asks for the deal review pack. Then the reopened redline shows six accepted, one rejected and two still open (under the recommended answer of q.canvas-what-a-reload-keeps); the pack is built from the same six, one and two; read back: the pack's table shows six accepted, one rejected and two open, the same as the redline.

#### chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor · A marked-up document opens beside the chat in the document editor, where each change is settled on its own
**When** a job has marked up a document, **the system shall** open it beside the chat in the document editor, where each change has its own card with Accept and Reject (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card), and each proposal its own Apply and Skip.
- Status: decided; open: q.chat-turn-which-chat-shows-the-outputs.
- Example chat-turn.show-tracked-changes-on-a-document.x.each-change-is-settled-on-its-own: Given a redline with nine changes, beside the chat in the document editor. When the lawyer accepts change 2 and rejects change 5. Then only change 2 is accepted, and its card folds to a line with Undo; change 5 is gone, and its clause reads as it did before the review; the other seven changes are still open, each with its own Accept and Reject; read back: opening the redline again shows change 2 accepted, change 5 rejected and seven open.

#### chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source · A redline opens in the editor named after the file it came from, and says underneath what it was reviewed against
**When** a redline is made, **the system shall** open it in the document editor under the name of the source file with "(Clavia redline)" after it, and **shall** show a note beneath the title naming the source file and the version of the playbook it was reviewed against, so a document that leaves the app says where it came from without anybody being asked.
- Status: decided.
- Example canvas.x.a-redline-is-read-and-worked-through: Given a lawyer has sent northwind-nda.docx with the NDA playbook, and the redline has come back. When they open the editor, read the changes, accept one, then open the list of playbook positions. Then the editor is titled "northwind-nda (Clavia redline).docx", with a note under it naming the source file and the playbook version it was reviewed against; each change is struck through and underlined in the page, with a card beside it carrying the edit, the playbook position behind it and its fallback, a Reject and an Accept; the accepted one collapses to a line naming its clause, with Undo; the positions list shows every position that was checked, including the ones that already matched and the one that was not found in this document; the whole review can be accepted, rejected or put back as drafted from one menu; read back: reopening the editor shows the accepted change settled and the rest still proposed, and the positions list says the same.
- Example chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract: Given a lawyer sends northwind-nda.docx with the NDA playbook, version 3, which has eleven positions; nine of the positions are off in the contract and two already match. When the redline job runs. Then the agent is handed the playbook's eleven positions, each with its fallback, and its version 3, which Ana may see; the editor opens "northwind-nda (Clavia redline).docx", and the note under the title names northwind-nda.docx and version 3 of the NDA playbook; the contract holds nine tracked changes, and every other word reads as it was sent; the card of each change shows the playbook's position and fallback for its clause; the list of positions shows nine Redlined and two Matches; read back: the agent's setup holds a tool that writes tracked changes into a document sent in the chat, and opening the redline again shows the same nine changes and the same list.

#### chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did · The editor lists every playbook position and what became of it in this document
**The system shall** offer, from the editor, a list of every position in the playbook that was checked, each saying what became of it here — redlined, already matching, or not found in the document — so the positions that produced no change are as visible as the ones that did.
- Status: decided; open: q.chat-thread-redline-against-a-playbook-a-missing-clause-is-put-in.
- Example canvas.x.a-redline-is-read-and-worked-through: Given a lawyer has sent northwind-nda.docx with the NDA playbook, and the redline has come back. When they open the editor, read the changes, accept one, then open the list of playbook positions. Then the editor is titled "northwind-nda (Clavia redline).docx", with a note under it naming the source file and the playbook version it was reviewed against; each change is struck through and underlined in the page, with a card beside it carrying the edit, the playbook position behind it and its fallback, a Reject and an Accept; the accepted one collapses to a line naming its clause, with Undo; the positions list shows every position that was checked, including the ones that already matched and the one that was not found in this document; the whole review can be accepted, rejected or put back as drafted from one menu; read back: reopening the editor shows the accepted change settled and the rest still proposed, and the positions list says the same.
- Example chat-turn.show-tracked-changes-on-a-document.x.a-redline-is-marked-up-on-the-contract: Given a lawyer sends northwind-nda.docx with the NDA playbook, version 3, which has eleven positions; nine of the positions are off in the contract and two already match. When the redline job runs. Then the agent is handed the playbook's eleven positions, each with its fallback, and its version 3, which Ana may see; the editor opens "northwind-nda (Clavia redline).docx", and the note under the title names northwind-nda.docx and version 3 of the NDA playbook; the contract holds nine tracked changes, and every other word reads as it was sent; the card of each change shows the playbook's position and fallback for its clause; the list of positions shows nine Redlined and two Matches; read back: the agent's setup holds a tool that writes tracked changes into a document sent in the chat, and opening the redline again shows the same nine changes and the same list.

#### chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version · A comparison shows the other side's edits as tracked changes on our version, in their name
**When** two versions are compared, **the system shall** show what the other side changed as tracked changes on the version we sent, authored in their name, so the document a lawyer reads is still ours with their marks on it rather than theirs with ours lost inside it.
- Status: decided; open: q.chat-thread-compare-two-versions-checking-their-edits-against-a-playbook, q.chat-thread-compare-two-versions-how-the-two-are-matched.
- Example chat-thread.compare-two-versions.x.a-counterpartys-version-is-compared: Given the version we sent, and the one that came back from the other side with their markup in it. When the two are compared. Then the editor shows our version with their edits on it as tracked changes, authored in their name; the reply says plainly that accepting takes their wording and rejecting keeps ours; accepting one of their changes leaves their words in the document; rejecting it leaves ours; read back: the change list holds one entry per clause they touched, each attributed to them, and what is accepted reads as they wrote it.
- Example chat-turn.show-tracked-changes-on-a-document.x.their-edits-sit-on-our-version: Given version 1 of an NDA, which we sent, and version 2, which Northwind sent back with four clauses changed. When the two are compared. Then the editor shows the words of version 1, with four tracked changes on it; each of the four is authored by Northwind; every word Northwind did not change reads as it did in version 1; read back: rejecting all four leaves the document word for word as version 1.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- a Word-like page the person reads and edits (kind.panel-surface.document-editor): the a Word-like page the person reads and edits kind on What the panel beside the chat can be. Home: [kind.panel-surface.document-editor](../part-1-chat/kinds-panel-surface.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a marked-up document is never copied. A template made from a redline is its own job (canvas.r.a-template-from-a-redline-keeps-the-reviewed-wording).
- **deleted-link**: [q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md). Open question: A document is marked up against a playbook. Later the playbook's clause is changed, or the playbook is archived or deleted. What does a change card's View playbook clause show then?
- **empty-input**: [canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made](../part-1-chat/canvas/open-an-output-from-its-card.md). Given a person asks Clavia in a chat to summarise a contract it has not been given. When the turn comes back. Then no artifact card is drawn: there is no doc, so there is nothing to name; the turn says what it needs instead, and the person gives it; read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist.
- **outside**: n/a, the document stays in the app. It leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request).
- **read-cap**: n/a, it reads one playbook, the one the job hands it, and never a list. Which playbooks the redline job offers is chat-thread.redline-against-a-playbook.k.read-cap.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: n/a, settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input.
- **time**: n/a, nothing turns on a date or a timer; the document is marked up as it was sent.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [canvas.r.a-template-from-a-redline-keeps-the-reviewed-wording](../part-1-chat/canvas/00-about.md) · A template built from a redline keeps the wording that was just reviewed and blanks only the party detail (decided).
- [canvas.export-a-document.r.a-document-leaves-as-word-or-pdf](../part-1-chat/canvas/export-a-document.md) · A document leaves the editor as Word with or without its marks, or as PDF (decided; open: q.canvas-a-clean-export-takes-open-changes-as-proposed, q.canvas-the-export-dialog-keys-and-states).
- [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request](../part-1-chat/canvas/tag-a-document-to-a-request.md) · A document can be tagged to an Intake request picked from a searchable list, with the likely matches first (decided; open: q.canvas-a-tag-row-tells-two-requests-apart, q.canvas-a-tagged-redline-shows-its-request).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-a-clean-export-takes-open-changes-as-proposed](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype a clean Word or PDF export puts every change that is still open in as Clavia proposed it, and leaves deleted words out. The dialog says "Open changes are applied as proposed; deleted text is left out." So a clean copy can hold wording the person never accepted, which canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone rules out. What does a clean export do with changes still open? If no answer: the PRD: it leaves them out, keeping the words as they were before the change, and the dialog says so.
- [q.canvas-a-tag-row-tells-two-requests-apart](../part-1-chat/canvas/00-about.md) (two-way door, open): The PM's fifth prototype issue: the tag list offered two requests both titled "Northwind Ltd — NDA", with nothing to choose between them, and she asked for a date, an owner or a status. In the shared Chat prototype a row shows the request's key, its title and its status, likely matches come first marked "Suggested" and then show no status, and an empty search says "No requests match." What does a row show? If no answer: the key and title, plus the date it was opened, its owner and its status, on every row, as the PM's fifth issue asks.
- [q.canvas-a-tagged-redline-shows-its-request](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Tag button reads the request's key once the redline is tagged, and the chat says "Tagged the redline to" the request. Asking in the chat to tag it works too: before any review it says "Run a review first, then I can tag the redline to a request."; with two matches it shows up to four to pick from. A new chat clears the tag. Is that how tagging shows? If no answer: as the shared Chat prototype does.
- [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works? If no answer: as the shared Chat prototype does.
- [q.chat-thread-compare-two-versions-checking-their-edits-against-a-playbook](../part-1-chat/chat-thread/compare-two-versions.md) (two-way door, open): In the shared Chat prototype when a playbook was chosen with the two versions, each of their edits that breaks it is marked "Off playbook", the reply says how many "move away from" the playbook, Context colours those clauses, and the follow-ups offer "Reject the edits that break the playbook" and "Accept the rest". With no playbook, it offers "Review v2 against the NDA playbook". "Export the comparison as Word" is always offered. Is that what a comparison with a playbook does? If no answer: as the shared Chat prototype does.
- [q.chat-thread-compare-two-versions-how-the-two-are-matched](../part-1-chat/chat-thread/compare-two-versions.md) (two-way door, open): In the shared Chat prototype clauses are matched by heading, and paragraphs with no heading in order. Words are compared one by one, and edits close together are joined into one. A clause only in theirs is one insertion ("added a … clause"), and one only in ours is one deletion. Their name comes from the preamble of their version, or else its file name. Is that how the two are matched? If no answer: as the shared Chat prototype does.
- [q.chat-thread-redline-against-a-playbook-a-missing-clause-is-put-in](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): The PM's eighth prototype issue: a review said one position was not found, with no way to put our clause in. In the shared Chat prototype, when the playbook holds wording for a missing clause, the review adds it as a new numbered clause, as a tracked change. Only a position with no such wording is "Not found". What happens to a missing clause? If no answer: the review adds our clause as a tracked change when the playbook has wording for it, and marks the rest Not found, as the shared Chat prototype does.
- [q.chat-turn-mark-up-a-document-a-card-keeps-the-playbooks-words](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md) (two-way door, open): A document is marked up against a playbook. Later the playbook's clause is changed, or the playbook is archived or deleted. What does a change card's View playbook clause show then? If no answer: the position and fallback the agent was handed when the document was marked up, with a line saying the playbook has changed, is archived or is gone.
- [q.chat-turn-mark-up-a-document-which-playbook-version](../part-1-chat/chat-turn/show-tracked-changes-on-a-document.md) (two-way door, open): A playbook can have a published version and a newer draft its owner is still writing. Anyone but the owner reads the published version (canvas.s.older-version). When a job marks up a document against a playbook, which version is the agent handed, and named under the title? If no answer: the published version, for everyone, the owner too.
- [q.chat-turn-which-chat-shows-the-outputs](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md) (two-way door, open): The platform's outputs can be shown two ways. Clavia keeps its own chat and shows each output beside it with the platform's one-output viewer, which the app has wrapped and no screen uses yet (fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"). Or Clavia's chat becomes the platform's own chat, which has its canvas beside it. Which do we build? If no answer: keep Clavia's own chat, and show each output beside it with the platform's one-output viewer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
