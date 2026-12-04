---
id: book.answer-chat-thread-redline-a-batch
kind: generated
title: What happens when someone does this: Redline several documents at once, each against the playbook on its row
status: generated
---

# What happens when: Redline several documents at once, each against the playbook on its row

Action `chat-thread.redline-a-batch`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/redline-a-batch.md](../part-1-chat/chat-thread/redline-a-batch.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the 6 · Several documents, several playbooks kind on Every chat journey that can happen, one row each; the 6b · You say which goes with which kind on Every chat journey that can happen, one row each; the 6c · Several documents, one playbook kind on Every chat journey that can happen, one row each; the 6d · One of them is not ours to mark up kind on Every chat journey that can happen, one row each; the 7 · A folder, an archive, a locked file kind on Every chat journey that can happen, one row each; the 11b · Three drafts against the one we signed kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`, `screen.composer.upload-file`.
- **Its own rules:** 12 (11 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer sends several documents, and one or more playbooks, and gets one redline per document. A
batch is not the single journey run several times: three documents run as one journey would mean
fifteen questions to get four redlines. So the questions about the negotiation are asked once for
the whole batch, the questions about one document's reading are asked for that document with its
name on the question, and everything that cannot be marked up is said once, together, before any
question is asked.

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. Her sample document names and counts are never rules.

What a batch shares with one document against one playbook is written once and not repeated:
the setup run, the halt when the playbook is read from the wrong end, what is drafted and what is
left alone are chat-thread.redline-against-a-playbook's; the reading of each document is
chat-thread.settle-a-clause-reading's; the doubts and ripples are chat-thread.settle-a-ripple's;
the pairing list card itself is chat-turn.ask-a-list's, and a locked file's password card is
chat-thread.unlock-a-locked-file's.

(from [part-1-chat/chat-thread/redline-a-batch.md](../part-1-chat/chat-thread/redline-a-batch.md))

## 2. Rules it follows

#### chat-thread.redline-a-batch.r.one-redline-per-document-against-the-playbook-on-its-row · One redline per document, each against the playbook on its row
**When** several documents are sent to be marked up, **the system shall** produce one redline per document, each read against the playbook paired to that document, and **shall** leave out a document the person has unticked.
- Status: decided.
- Example chat-thread.redline-a-batch.x.four-documents-and-two-playbooks: Given a lawyer attaches three agreements of three kinds and tags three playbooks, and asks for each to be marked up against the right playbook for it; no archive and no scan is among them, and the pairing of each agreement to its playbook is unambiguous. When she sends the message. Then the pairing is said rather than asked, one playbook per document; which position to draft to is asked once, and the answer is used for all three; how to work through them is asked once, all at once or one at a time; each document's reading is settled for that document, with its name on every question; whose paper each one is, is read from that document and shown on its row with the reason and a tap to correct; read back: three redlines come back, one per document, each with its own issues list and pills, and each drafted to the one position she chose.

#### chat-thread.redline-a-batch.r.a-plain-pairing-is-said-and-only-the-rest-is-asked · A pairing the message or the files already settle is said, and only what is left to settle is asked
**If** the pairing of documents to playbooks is plain, or the message says which goes with which, **then the system shall** state the pairing rather than ask about it, and **shall** open the pairing list card only for what is left to settle, running nothing until the person applies it.
- Status: decided.
- Example chat-thread.redline-a-batch.x.the-message-says-which-goes-with-which: Given the same three files, and a message that names which two go with which playbook and says to leave the third for now. When she sends it. Then her direction is followed: two documents are paired as she said and the third is left out as she said; no pairing card opens at all, because nothing is left to settle; the file left out is named with the reason that she said to leave it, and ticking it puts it back; read back: two redlines come back and no third, and the one left out is still there to tick.
- Example chat-thread.redline-a-batch.x.four-documents-and-two-playbooks: Given a lawyer attaches three agreements of three kinds and tags three playbooks, and asks for each to be marked up against the right playbook for it; no archive and no scan is among them, and the pairing of each agreement to its playbook is unambiguous. When she sends the message. Then the pairing is said rather than asked, one playbook per document; which position to draft to is asked once, and the answer is used for all three; how to work through them is asked once, all at once or one at a time; each document's reading is settled for that document, with its name on every question; whose paper each one is, is read from that document and shown on its row with the reason and a tap to correct; read back: three redlines come back, one per document, each with its own issues list and pills, and each drafted to the one position she chose.

#### chat-thread.redline-a-batch.r.a-document-with-no-clear-match-is-asked-about-never-guessed · A document with no clear match, or two playbooks that fit it equally, is asked about on its own card
**If** a document has no clear playbook match, or two playbooks fit it equally well, **then the system shall** ask one question card for that document, naming it, with the candidate playbooks as options each carrying one line on why it fits and none of these last, and **shall** never guess that document into a row of the pairing card.
- Status: decided.
- Example chat-thread.redline-a-batch.x.one-document-has-no-clear-playbook: Given a batch of three documents and two playbooks, in which two playbooks fit the third document equally well and the message says nothing about it. When the pairing is worked out. Then one question card is asked for that document by name, with each candidate playbook as an option carrying one line on why it fits, and none of these last; the document is not guessed into a row of the pairing card; the other two documents are read and drafted while that question waits; read back: her answer fills that document's row, the card shows it as answered, and its redline follows the other two.
- Example chat-thread.redline-a-batch.x.the-message-says-which-goes-with-which: Given the same three files, and a message that names which two go with which playbook and says to leave the third for now. When she sends it. Then her direction is followed: two documents are paired as she said and the third is left out as she said; no pairing card opens at all, because nothing is left to settle; the file left out is named with the reason that she said to leave it, and ticking it puts it back; read back: two redlines come back and no third, and the one left out is still there to tick.

#### chat-thread.redline-a-batch.r.the-negotiation-question-is-asked-once-for-the-batch · Which position to draft to is asked once and applied to every document
**When** a batch is run, **the system shall** ask which position to draft to a single time and apply that answer to every document in the batch, because it is a question about the negotiation rather than about any one document.
- Status: decided.
- Example chat-thread.redline-a-batch.x.four-documents-and-two-playbooks: Given a lawyer attaches three agreements of three kinds and tags three playbooks, and asks for each to be marked up against the right playbook for it; no archive and no scan is among them, and the pairing of each agreement to its playbook is unambiguous. When she sends the message. Then the pairing is said rather than asked, one playbook per document; which position to draft to is asked once, and the answer is used for all three; how to work through them is asked once, all at once or one at a time; each document's reading is settled for that document, with its name on every question; whose paper each one is, is read from that document and shown on its row with the reason and a tap to correct; read back: three redlines come back, one per document, each with its own issues list and pills, and each drafted to the one position she chose.

#### chat-thread.redline-a-batch.r.how-to-work-through-them-is-asked-for-two-or-more · How to work through them is asked once, and only when there are two or more
**While** two or more documents are to be marked up, **the system shall** ask once how to work through them — all at once, where one reading covers every document and approving it drafts every redline, or one at a time, where a reading and its redline are finished before the next document starts — and **shall** not ask it for a single document.
- Status: decided; open: q.chat-thread-redline-a-batch-a-remembered-answer-for-how-to-work-through-them.
- Example chat-thread.redline-a-batch.x.four-documents-and-two-playbooks: Given a lawyer attaches three agreements of three kinds and tags three playbooks, and asks for each to be marked up against the right playbook for it; no archive and no scan is among them, and the pairing of each agreement to its playbook is unambiguous. When she sends the message. Then the pairing is said rather than asked, one playbook per document; which position to draft to is asked once, and the answer is used for all three; how to work through them is asked once, all at once or one at a time; each document's reading is settled for that document, with its name on every question; whose paper each one is, is read from that document and shown on its row with the reason and a tap to correct; read back: three redlines come back, one per document, each with its own issues list and pills, and each drafted to the one position she chose.
- Example chat-thread.redline-a-batch.x.one-at-a-time-is-chosen: Given a batch of three agreements against one playbook, and the question of how to work through them has been asked. When she answers one at a time. Then the first document's reading is settled, its redline is drafted, and only then does the second document's reading start; what she settled on the first document's reading is reused where the same pairing comes up on the second; read back: the conversation reads reading, redline, reading, redline, reading, redline in that order, and three redlines are there at the end.

#### chat-thread.redline-a-batch.r.the-reading-is-never-skipped-for-a-batch · Each document's reading is asked for that document and never skipped because it is a batch
**When** a batch runs, **the system shall** settle the reading for each document separately, with the document's name on each question, and **shall** never skip a document's reading because other documents are in the same batch.
- Status: decided.
- Example chat-thread.redline-a-batch.x.four-documents-and-two-playbooks: Given a lawyer attaches three agreements of three kinds and tags three playbooks, and asks for each to be marked up against the right playbook for it; no archive and no scan is among them, and the pairing of each agreement to its playbook is unambiguous. When she sends the message. Then the pairing is said rather than asked, one playbook per document; which position to draft to is asked once, and the answer is used for all three; how to work through them is asked once, all at once or one at a time; each document's reading is settled for that document, with its name on every question; whose paper each one is, is read from that document and shown on its row with the reason and a tap to correct; read back: three redlines come back, one per document, each with its own issues list and pills, and each drafted to the one position she chose.
- Example chat-thread.redline-a-batch.x.one-at-a-time-is-chosen: Given a batch of three agreements against one playbook, and the question of how to work through them has been asked. When she answers one at a time. Then the first document's reading is settled, its redline is drafted, and only then does the second document's reading start; what she settled on the first document's reading is reused where the same pairing comes up on the second; read back: the conversation reads reading, redline, reading, redline, reading, redline in that order, and three redlines are there at the end.

#### chat-thread.redline-a-batch.r.whose-paper-is-read-per-document · Whose paper it is, is read from each document and shown on its row, and never asked once for the batch
**When** a batch runs, **the system shall** read whose paper each document is from that document, show it on that document's row with the reason, with one tap to correct it, and **shall** not ask it once for the whole batch.
- Status: decided.
- Example chat-thread.redline-a-batch.x.four-documents-and-two-playbooks: Given a lawyer attaches three agreements of three kinds and tags three playbooks, and asks for each to be marked up against the right playbook for it; no archive and no scan is among them, and the pairing of each agreement to its playbook is unambiguous. When she sends the message. Then the pairing is said rather than asked, one playbook per document; which position to draft to is asked once, and the answer is used for all three; how to work through them is asked once, all at once or one at a time; each document's reading is settled for that document, with its name on every question; whose paper each one is, is read from that document and shown on its row with the reason and a tap to correct; read back: three redlines come back, one per document, each with its own issues list and pills, and each drafted to the one position she chose.

#### chat-thread.redline-a-batch.r.the-persons-own-direction-beats-the-default · The person's own direction beats the default pairing, and an ambiguous direction is asked about
**When** the message says which document goes with which playbook, or which to leave out, **the system shall** follow that direction rather than its own default pairing; and **if** the direction is ambiguous, **then the system shall** ask about it rather than pick a reading of it.
- Status: decided; open: q.chat-thread-redline-a-batch-a-direction-per-clause.
- Example chat-thread.redline-a-batch.x.the-message-says-which-goes-with-which: Given the same three files, and a message that names which two go with which playbook and says to leave the third for now. When she sends it. Then her direction is followed: two documents are paired as she said and the third is left out as she said; no pairing card opens at all, because nothing is left to settle; the file left out is named with the reason that she said to leave it, and ticking it puts it back; read back: two redlines come back and no third, and the one left out is still there to tick.
- Example chat-thread.redline-a-batch.x.one-document-has-no-clear-playbook: Given a batch of three documents and two playbooks, in which two playbooks fit the third document equally well and the message says nothing about it. When the pairing is worked out. Then one question card is asked for that document by name, with each candidate playbook as an option carrying one line on why it fits, and none of these last; the document is not guessed into a row of the pairing card; the other two documents are read and drafted while that question waits; read back: her answer fills that document's row, the card shows it as answered, and its redline follows the other two.

#### chat-thread.redline-a-batch.r.what-is-not-ours-to-mark-up-is-named-left-out-and-put-back-by-ticking · A file that is not ours to mark up is named, left out with its reason, and can be put back by ticking it
**If** a file in a batch is not ours to mark up — an invoice, an agreement between two other parties, one already signed — **then the system shall** name it, leave it out with the reason, and **shall** let the person put it back by ticking it.
- Status: decided.
- Example chat-thread.redline-a-batch.x.an-invoice-in-the-batch: Given a batch of four files: one agreement of ours to mark up, an invoice, an agreement between two other parties, and a copy of one we have already signed. When she asks for whichever of them are ours to mark up. Then the invoice, the agreement between two other parties and the signed one are each named and left out, each with its own reason; the agreement that is ours runs; each of the three left out can be put back by ticking it, and then it runs too; read back: one redline comes back, and a line says why each of the other three is out.
- Example chat-thread.redline-a-batch.x.the-message-says-which-goes-with-which: Given the same three files, and a message that names which two go with which playbook and says to leave the third for now. When she sends it. Then her direction is followed: two documents are paired as she said and the third is left out as she said; no pairing card opens at all, because nothing is left to settle; the file left out is named with the reason that she said to leave it, and ticking it puts it back; read back: two redlines come back and no third, and the one left out is still there to tick.

#### chat-thread.redline-a-batch.r.an-archive-is-opened-and-counted-before-anything-runs · An archive or a folder is opened and counted, and what to run is asked before anything runs
**If** a batch holds an archive or a folder, **then the system shall** open it, count what is inside and say so, run nothing blind, and **shall** ask whether to run the ones it can read or only what was attached.
- Status: decided.
- Example chat-thread.redline-a-batch.x.an-archive-is-counted-first: Given a lawyer attaches a zip of counterparty documents and one loose agreement, with several playbooks, and asks for what is inside the pack to be marked up. When she sends it. Then the archive is opened and counted, and the thread says how many documents are in it and that nothing has run yet; one card asks whether to run the ones it can read or only the one she attached; no redline is drafted before that answer; read back: the number of redlines that come back is the number she chose to run, and the count the thread said matches what the pairing card lists.
- Example chat-thread.redline-a-batch.x.four-documents-and-two-playbooks: Given a lawyer attaches three agreements of three kinds and tags three playbooks, and asks for each to be marked up against the right playbook for it; no archive and no scan is among them, and the pairing of each agreement to its playbook is unambiguous. When she sends the message. Then the pairing is said rather than asked, one playbook per document; which position to draft to is asked once, and the answer is used for all three; how to work through them is asked once, all at once or one at a time; each document's reading is settled for that document, with its name on every question; whose paper each one is, is read from that document and shown on its row with the reason and a tap to correct; read back: three redlines come back, one per document, each with its own issues list and pills, and each drafted to the one position she chose.

#### chat-thread.redline-a-batch.r.one-document-waiting-does-not-hold-up-the-others · A document waiting on a question does not hold up the rest of the batch
**While** one document's question waits to be answered, **the system shall** carry on with the other documents of the batch rather than stop the whole run.
- Status: decided.
- Example chat-thread.redline-a-batch.x.one-document-has-no-clear-playbook: Given a batch of three documents and two playbooks, in which two playbooks fit the third document equally well and the message says nothing about it. When the pairing is worked out. Then one question card is asked for that document by name, with each candidate playbook as an option carrying one line on why it fits, and none of these last; the document is not guessed into a row of the pairing card; the other two documents are read and drafted while that question waits; read back: her answer fills that document's row, the card shows it as answered, and its redline follows the other two.

#### chat-thread.redline-a-batch.r.a-scan-ends-in-an-issues-memo · A scan or a photograph is read as far as it can be and ends in an issues memo, not a redline
**If** a document in a batch is a scan or a photograph, **then the system shall** read it as far as it can, say how confident that reading is, and **shall** end it in an issues memo rather than a redline, because tracked changes cannot honestly go into an image.
- Status: unknown; open: q.chat-thread-redline-a-batch-what-a-scan-ends-in.
- Example chat-thread.redline-a-batch.x.a-scan-ends-in-a-memo: Given a batch holding one Word agreement and one photograph of a signed agreement. When the batch runs. Then the photograph is read as far as it can be, and the thread says how confident that reading is; it ends in an issues memo, with no tracked changes anywhere in it; the Word agreement ends in a redline as usual; read back: two things come back, a redline for the Word file and an issues memo for the photograph, and the memo says what it could not read.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 6 · Several documents, several playbooks (kind.chat-flow.flow-08-6-several-documents-several-playbooks): the 6 · Several documents, several playbooks kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-08-6-several-documents-several-playbooks](../part-1-chat/kinds-chat-flow.md).
- 6b · You say which goes with which (kind.chat-flow.flow-09-6b-you-say-which-goes-with-which): the 6b · You say which goes with which kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-09-6b-you-say-which-goes-with-which](../part-1-chat/kinds-chat-flow.md).
- 6c · Several documents, one playbook (kind.chat-flow.flow-10-6c-several-documents-one-playbook): the 6c · Several documents, one playbook kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-10-6c-several-documents-one-playbook](../part-1-chat/kinds-chat-flow.md).
- 6d · One of them is not ours to mark up (kind.chat-flow.flow-11-6d-one-of-them-is-not-ours-to-mark-up): the 6d · One of them is not ours to mark up kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-11-6d-one-of-them-is-not-ours-to-mark-up](../part-1-chat/kinds-chat-flow.md).
- 7 · A folder, an archive, a locked file (kind.chat-flow.flow-12-7-a-folder-an-archive-a-locked-file): the 7 · A folder, an archive, a locked file kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-12-7-a-folder-an-archive-a-locked-file](../part-1-chat/kinds-chat-flow.md).
- 11b · Three drafts against the one we signed (kind.chat-flow.flow-21-11b-three-drafts-against-the-one-we-signed): the 11b · Three drafts against the one we signed kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-21-11b-three-drafts-against-the-one-we-signed](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- **empty-input**: [chat-thread.redline-a-batch.r.what-is-not-ours-to-mark-up-is-named-left-out-and-put-back-by-ticking](../part-1-chat/chat-thread/redline-a-batch.md) · A file that is not ours to mark up is named, left out with its reason, and can be put back by ticking it (decided).
- **outside**: n/a, the job sends nothing out of the app. A redline leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request).
- **read-cap**: [q.chat-thread-redline-a-batch-how-many-is-too-many](../part-1-chat/chat-thread/redline-a-batch.md). Open question: Her open decision 5: where does a batch stop being a turn in a conversation — ten documents, fifty? Her own recommendation sets no number.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: n/a, settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input.
- **time**: n/a, nothing in the batch turns on a date or a timer; each document is read as it was sent.
- **who-may**: [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md). Open question: Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [canvas.export-a-document.r.a-document-leaves-as-word-or-pdf](../part-1-chat/canvas/export-a-document.md) · A document leaves the editor as Word with or without its marks, or as PDF (decided; open: q.canvas-a-clean-export-takes-open-changes-as-proposed, q.canvas-the-export-dialog-keys-and-states).
- [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request](../part-1-chat/canvas/tag-a-document-to-a-request.md) · A document can be tagged to an Intake request picked from a searchable list, with the likely matches first (decided; open: q.canvas-a-tag-row-tells-two-requests-apart, q.canvas-a-tagged-redline-shows-its-request).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.canvas-a-clean-export-takes-open-changes-as-proposed](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype a clean Word or PDF export puts every change that is still open in as Clavia proposed it, and leaves deleted words out. The dialog says "Open changes are applied as proposed; deleted text is left out." So a clean copy can hold wording the person never accepted, which canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone rules out. What does a clean export do with changes still open? If no answer: the PRD: it leaves them out, keeping the words as they were before the change, and the dialog says so.
- [q.canvas-a-tag-row-tells-two-requests-apart](../part-1-chat/canvas/00-about.md) (two-way door, open): The PM's fifth prototype issue: the tag list offered two requests both titled "Northwind Ltd — NDA", with nothing to choose between them, and she asked for a date, an owner or a status. In the shared Chat prototype a row shows the request's key, its title and its status, likely matches come first marked "Suggested" and then show no status, and an empty search says "No requests match." What does a row show? If no answer: the key and title, plus the date it was opened, its owner and its status, on every row, as the PM's fifth issue asks.
- [q.canvas-a-tagged-redline-shows-its-request](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Tag button reads the request's key once the redline is tagged, and the chat says "Tagged the redline to" the request. Asking in the chat to tag it works too: before any review it says "Run a review first, then I can tag the redline to a request."; with two matches it shows up to four to pick from. A new chat clears the tag. Is that how tagging shows? If no answer: as the shared Chat prototype does.
- [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works? If no answer: as the shared Chat prototype does.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, answered): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-redline-a-batch-a-direction-per-clause](../part-1-chat/chat-thread/redline-a-batch.md) (two-way door, open): Her open decision 8: a message such as using one playbook for confidentiality and another for data is a direction per clause, not per document. Does a direction reach inside a document? If no answer: one direction per document in the first version, which is her own recommendation: a per-clause direction is read back as what it cannot do and the person is asked which playbook the document is read against.
- [q.chat-thread-redline-a-batch-a-remembered-answer-for-how-to-work-through-them](../part-1-chat/chat-thread/redline-a-batch.md) (two-way door, open): Her open decision 13: all at once or one at a time is asked of every batch of two or more. Should there be a default, remembered per person? If no answer: keep asking until we know which people choose, which is her own recommendation.
- [q.chat-thread-redline-a-batch-how-many-is-too-many](../part-1-chat/chat-thread/redline-a-batch.md) (two-way door, open): Her open decision 5: where does a batch stop being a turn in a conversation — ten documents, fifty? Her own recommendation sets no number. If no answer: past a limit it becomes a piece of work with a progress line and a notification, and the limit is unset until we see real batches, which is her own recommendation.
- [q.chat-thread-redline-a-batch-what-a-scan-ends-in](../part-1-chat/chat-thread/redline-a-batch.md) (two-way door, open): Her open decision 1: must a scan or a photograph still end in something redline-shaped? Tracked changes cannot honestly go into an image, and a memo is not what the person asked for. If no answer: read it, say the confidence, produce an issues memo, and offer turning it into a Word file first as the route to a real redline, which is her own recommendation and what the prototype does.
- [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open. If no answer: only those they can already open, which is her own recommendation: a document the person may not open is named as one we cannot read for them rather than redlined.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
