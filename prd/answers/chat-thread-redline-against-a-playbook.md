---
id: book.answer-chat-thread-redline-against-a-playbook
kind: generated
title: What happens when someone does this: Redline a contract against a playbook, and flag what is off-position
status: generated
---

# What happens when: Redline a contract against a playbook, and flag what is off-position

Action `chat-thread.redline-against-a-playbook`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/redline-against-a-playbook.md](../part-1-chat/chat-thread/redline-against-a-playbook.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the redline a contract against a playbook, and flag what is off-position — the document editor kind on The jobs Chat does, and the surface each one ends in; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer sends a contract and a playbook from the composer, and Clavia reviews the contract against the playbook's positions. It drafts a tracked change for each position the contract misses, says in the reply how many needed changes, and opens the redline in the document editor. This is the job kind.chat-job.playbook-redline. Three starter pills reach it, and so does typing the words (chat-thread.r.a-starter-pill-stages-and-never-runs).

Marked `ours: no-code-yet`: nothing runs this job today. Send starts it, through chat-thread.ask, which writes the person's message and the reply into the conversation, so this page writes no field of its own.

The document it ends in is its own action of the reply, chat-turn.show-tracked-changes-on-a-document, which the edit and comparison jobs share. What is about that document stays there: its name and note (chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source), the list of positions (chat-turn.show-tracked-changes-on-a-document.r.the-editor-says-what-every-playbook-position-did), the playbook the agent is handed, and the review state kept for the pack. This page keeps what is about the job as a whole: asking for a playbook, the count line, chat edits and the follow-ups.

What the document editor does for every job it serves is on the panel's own action pages and the canvas page, and is not repeated here: each change as a tracked change with its card (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card), the person's own edits as a second author (canvas.switch-show-or-track-changes.r.the-persons-own-edits-are-a-second-author), the More menu (canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole), Export and Tag to an Intake request (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request), and the clause chips (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on).

(from [part-1-chat/chat-thread/redline-against-a-playbook.md](../part-1-chat/chat-thread/redline-against-a-playbook.md))

## 2. Rules it follows

#### chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about · A contract sent with no playbook is asked about, with the likely one offered in a press
**If** a contract arrives with no playbook named, **then the system shall** ask which playbook to review it against before reviewing anything, and **shall** offer the likely one as a single press, so the question costs a click rather than a sentence.
- Status: decided; open: q.chat-thread-redline-against-a-playbook-the-playbook-chip, q.chat-thread-redline-against-a-playbook-no-contract-sent.
- Example chat-thread.redline-against-a-playbook.x.a-contract-arrives-with-no-playbook: Given a lawyer drags a contract into the composer and sends it with no playbook chip. When the reply comes back. Then nothing is reviewed yet: the reply asks which playbook to review it against; the likely one is offered as a single press, and the others can be named instead; read back: once she presses it the review runs against that playbook, and the redline's note under the title names it.

#### chat-thread.redline-against-a-playbook.r.a-chat-edit-lands-as-the-next-numbered-change · An instruction typed in the chat lands as the next numbered change at the end of the list
**When** a person asks in the chat for a change to a redline, **the system shall** make it as a tracked change like any other, numbered next and placed at the end of the change list, so the review reads in the order it was built whoever asked for each part of it.
- Status: decided; open: q.chat-thread-redline-against-a-playbook-asking-what-is-still-open, q.chat-thread-redline-against-a-playbook-the-chat-edits-it-takes.
- Example chat-thread.redline-against-a-playbook.x.a-chat-edit-joins-the-review: Given a redline with nine changes on it, three of them already accepted. When the lawyer types "add a clause covering AI" in the chat. Then the clause is drafted as a tracked change like the others, numbered tenth, at the end of the change list; the three accepted changes stay accepted and nothing is renumbered; read back: the change list reads one to ten in the order they were made, and the tenth is the AI clause, waiting to be accepted like any other.

#### chat-thread.redline-against-a-playbook.r.a-redline-reply-leads-with-the-count-and-groups-by-risk · A redline reply says how many positions needed changing, then groups the fixes by risk
**When** a redline comes back, **the system shall** lead the reply with how many of the playbook's positions needed changes and how many already matched, and **shall** then group what it changed by risk — high, then medium, then low — each one carrying the clause chip it came from; and **shall** show, while it works, the steps it is taking: reading the file, splitting it into clauses, checking the positions, drafting the changes.
- Status: decided; open: q.chat-thread-redline-against-a-playbook-what-the-count-says.
- Example chat-thread.redline-against-a-playbook.x.a-redline-reply-counts-and-groups: Given a lawyer has sent an NDA with a playbook of eleven positions, two of which the document already meets. When the reply comes back. Then while it works, the steps show it reading the file, splitting it into clauses, checking the eleven positions and drafting the changes; the reply opens by saying nine of the eleven need changes and two already match; the fixes read in three groups, high risk first, then medium, then low, each carrying the clause chip it came from; read back: pressing any chip takes the reader to that clause in the panel, and the counts in the reply match the change list in the editor.

#### chat-thread.redline-against-a-playbook.r.the-reply-offers-the-next-jobs · A redline's reply offers the next jobs as follow-ups
**When** a redline comes back, **the system shall** offer among its follow-ups to build the deal review pack, an issues table and a deck, to add an AI-use clause, to tag the redline to the request, and to turn it into a template.
- Status: decided.
- Example chat-thread.redline-against-a-playbook.x.the-reply-offers-the-next-jobs: Given a lawyer has sent an NDA with the NDA playbook, and the redline has come back. When she reads the follow-ups under the reply, and presses the one that builds the deal review pack. Then the follow-ups offer the deal review pack, an issues table, a deck, an AI-use clause, a tag to the request and a template; pressing the pack's follow-up sends it as her own message; read back: the conversation shows her message as the next turn, and the reply to it is the deal review pack job's.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows): **While** a reply in an open conversation of the chat store is still running, **when** somebody sends a message from the box docked under it, **then the system shall** refuse to take it, leave what they typed in the box, and say that Clavia is still answering.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- redline a contract against a playbook, and flag what is off-position — the document editor (kind.chat-job.playbook-redline): the redline a contract against a playbook, and flag what is off-position — the document editor kind on The jobs Chat does, and the surface each one ends in. Home: [kind.chat-job.playbook-redline](../part-1-chat/kinds-chat-job.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md). Open question: A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do?
- **empty-input**: [chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about](../part-1-chat/chat-thread/redline-against-a-playbook.md) · A contract sent with no playbook is asked about, with the likely one offered in a press (decided; open: q.chat-thread-redline-against-a-playbook-the-playbook-chip, q.chat-thread-redline-against-a-playbook-no-contract-sent).
- **outside**: n/a, the job sends nothing out of the app. A redline leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request).
- **read-cap**: [q.chat-thread-redline-against-a-playbook-how-many-playbooks](../part-1-chat/chat-thread/redline-against-a-playbook.md). Open question: When no playbook is named, the job asks which one and offers the likely one, so it reads the list of playbooks the person may open. The PM said "there will be more playbooks". Does that read stop at some number, and how does the person reach a playbook past it?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing in the job turns on a date or a timer; it reviews the contract as it was sent.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [canvas.export-a-document.r.a-document-leaves-as-word-or-pdf](../part-1-chat/canvas/export-a-document.md) · A document leaves the editor as Word with or without its marks, or as PDF (decided; open: q.canvas-a-clean-export-takes-open-changes-as-proposed, q.canvas-the-export-dialog-keys-and-states).
- [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request](../part-1-chat/canvas/tag-a-document-to-a-request.md) · A document can be tagged to an Intake request picked from a searchable list, with the likely matches first (conflict; open: q.canvas-a-redline-tag-writes-to-intake, q.canvas-a-tag-row-tells-two-requests-apart, q.canvas-a-tagged-redline-shows-its-request).

## 10. Open questions on the way

- [q.canvas-a-redline-tag-writes-to-intake](../part-1-chat/canvas/00-about.md) (one-way door, open): canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request says a document can be tagged to an Intake request (R-1.8). The Chat PRD's non-goals for v1 leave out "writing to Intake directly", and say the PM's prototype keeps tags on the page only. Its ninth prototype issue says v1 needs a real tag or a clear label. That rule is a conflict until you answer. The shared Chat prototype keeps the tag on the page and says so in the tag pane. A real tag writes to another part's record, so it waits for you. Which holds for v1? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-a-clean-export-takes-open-changes-as-proposed](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype a clean Word or PDF export puts every change that is still open in as Clavia proposed it, and leaves deleted words out. The dialog says "Open changes are applied as proposed; deleted text is left out." So a clean copy can hold wording the person never accepted, which canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone rules out. What does a clean export do with changes still open? If no answer: the PRD: it leaves them out, keeping the words as they were before the change, and the dialog says so.
- [q.canvas-a-tag-row-tells-two-requests-apart](../part-1-chat/canvas/00-about.md) (two-way door, open): The PM's fifth prototype issue: the tag list offered two requests both titled "Northwind Ltd — NDA", with nothing to choose between them, and she asked for a date, an owner or a status. In the shared Chat prototype a row shows the request's key, its title and its status, likely matches come first marked "Suggested" and then show no status, and an empty search says "No requests match." What does a row show? If no answer: the key and title, plus the date it was opened, its owner and its status, on every row, as the PM's fifth issue asks.
- [q.canvas-a-tagged-redline-shows-its-request](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Tag button reads the request's key once the redline is tagged, and the chat says "Tagged the redline to" the request. Asking in the chat to tag it works too: before any review it says "Run a review first, then I can tag the redline to a request."; with two matches it shows up to four to pick from. A new chat clears the tag. Is that how tagging shows? If no answer: as the shared Chat prototype does.
- [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works? If no answer: as the shared Chat prototype does.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-redline-against-a-playbook-a-missing-clause-is-put-in](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): The PM's eighth prototype issue: a review said one position was not found, with no way to put our clause in. In the shared Chat prototype, when the playbook holds wording for a missing clause, the review adds it as a new numbered clause, as a tracked change. Only a position with no such wording is "Not found". What happens to a missing clause? If no answer: the review adds our clause as a tracked change when the playbook has wording for it, and marks the rest Not found, as the shared Chat prototype does.
- [q.chat-thread-redline-against-a-playbook-asking-what-is-still-open](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype the chat answers questions about the redline. "Why change 3?" gives the change, its clause, its reason and the playbook position, and says when a fallback exists. Asking for the fallback gives its words and a press to swap it in, or "The playbook has no fallback" and that the position is firm. Asking which changes are still open lists them, or says "Nothing is open. Every change has been accepted or rejected, so the draft is ready to copy from Export." Asking about a change with none picked says "Pick a change in the document, or name one (for example “why change 3?”)". Is that how the chat answers? If no answer: as the shared Chat prototype does.
- [q.chat-thread-redline-against-a-playbook-how-many-playbooks](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): When no playbook is named, the job asks which one and offers the likely one, so it reads the list of playbooks the person may open. The PM said "there will be more playbooks". Does that read stop at some number, and how does the person reach a playbook past it? If no answer: it reads every playbook the person may open, offers the likely one as one press, and lets the person name any other.
- [q.chat-thread-redline-against-a-playbook-no-contract-sent](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype a message that asks for a review but sends no contract gets "Attach the contract and I'll check each clause against the" playbook, "then open the redline beside this chat." Is that what the person sees? If no answer: a reply asking for the contract, which names the playbook, as the shared Chat prototype does.
- [q.chat-thread-redline-against-a-playbook-the-chat-edits-it-takes](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype a redline takes three chat edits: add a clause, strike a clause (it puts in "Intentionally omitted."), and change quoted words to other words. It refuses with a reason when the clause does not exist ("There's no clause"), when the quoted words are not found, or when the clause already has a change on it (see q.canvas-words-that-already-have-a-change-take-no-other). Are those the edits it takes? If no answer: as the shared Chat prototype does.
- [q.chat-thread-redline-against-a-playbook-the-playbook-chip](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype a playbook picked for the review shows as a chip in the composer, with its name, version and number of positions, and a cross that takes it off. The sent message's file chip then names the playbook too. Is that how a chosen playbook shows? If no answer: as the shared Chat prototype does.
- [q.chat-thread-redline-against-a-playbook-what-the-count-says](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): In the shared Chat prototype the count line also says how many positions were not found ("1 wasn't found"), and ends "Each fix is a tracked change you can accept or reject in the editor." With nothing off, it says "No clauses are off-position.", names what is met and what was not found, and the editor does not open by itself. What does the count say? If no answer: as the shared Chat prototype does.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
