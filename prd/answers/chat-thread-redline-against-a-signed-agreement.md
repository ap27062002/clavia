---
id: book.answer-chat-thread-redline-against-a-signed-agreement
kind: generated
title: What happens when someone does this: Redline a draft against an agreement we have signed, which has one rung
status: generated
---

# What happens when: Redline a draft against an agreement we have signed, which has one rung

Action `chat-thread.redline-against-a-signed-agreement`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/redline-against-a-signed-agreement.md](../part-1-chat/chat-thread/redline-against-a-signed-agreement.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the 11 · Their draft against the one we signed kind on Every chat journey that can happen, one row each; the 11c · Two SharePoint links, no playbook kind on Every chat journey that can happen, one row each; the 11b · Three drafts against the one we signed kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`, `screen.composer.upload-file`, `screen.composer.drive-row`.
- **Its own rules:** 7 (6 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer sends a draft and an agreement we have already signed, and asks for the draft to be marked
up against what we signed. The signed agreement stands in for the playbook, and that changes the
shape of the whole journey: a signed agreement has one rung, because nobody wrote down what else we
would have taken. So there is no question about which position to draft to, and a difference from
what we signed is reported as a difference and never graded acceptable.

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. Her sample clause names, dates and counts are never rules.

The job question comes first, because the same two files can be two different jobs: two versions of
one agreement to compare, or an older one standing as the position. That question and what a
comparison is are chat-thread.compare-two-versions'. The reading is
chat-thread.settle-a-clause-reading's, the doubts and ripples are chat-thread.settle-a-ripple's,
and three drafts against one signed agreement run as a batch
(chat-thread.redline-a-batch). What a playbook is, once a signed agreement is kept as one, is
part-2-playbooks' (obj-lb-playbook).

(from [part-1-chat/chat-thread/redline-against-a-signed-agreement.md](../part-1-chat/chat-thread/redline-against-a-signed-agreement.md))

## 2. Rules it follows

#### chat-thread.redline-against-a-signed-agreement.r.which-document-is-the-yardstick-is-asked-never-guessed · Which of the two documents is the yardstick is asked and never guessed
**If** both files are agreements and the message does not say which is the yardstick, **then the system shall** ask which one is held as our position, and **shall** never guess it.
- Status: decided.
- Example chat-thread.redline-against-a-signed-agreement.x.the-yardstick-is-asked: Given a lawyer attaches two agreements of the same kind with the same counterparty, one signed and one a draft, and asks for one to be marked up against the other without saying which is which. When she sends the message. Then one card asks which of the two is held as our position; nothing is read as the yardstick before she answers, and no redline is drafted; read back: the thread says which document it is measuring against and which it is marking up, and the redline is on the other one.
- Example chat-thread.redline-against-a-signed-agreement.x.the-message-names-the-signed-one: Given a lawyer attaches their draft and the agreement we signed with the same counterparty, and her message names the signed one as the position; the signed agreement answers no topic twice. When she sends the message. Then which is the yardstick is not asked: her message names it, and the thread says so and that it is the only signed one there; the setup run asks whose paper it is and which side we are, two questions, and no position question at all; Clavia says how many of the signed agreement's clauses it proposes to hold as positions, and she can turn any of them off; read back: the redline on the draft is measured against the clauses she left on, and the issues list names no rung other than what we signed.

#### chat-thread.redline-against-a-signed-agreement.r.a-yardstick-has-one-rung-so-no-position-is-asked · A signed agreement has one rung, so the setup run asks no position question
**While** a signed agreement is the yardstick, **the system shall** leave the position question out of the setup run, because one rung would make its three answers mean the same thing, and **shall** ask only whose paper it is and which side we are.
- Status: decided.
- Example chat-thread.redline-against-a-signed-agreement.x.the-message-names-the-signed-one: Given a lawyer attaches their draft and the agreement we signed with the same counterparty, and her message names the signed one as the position; the signed agreement answers no topic twice. When she sends the message. Then which is the yardstick is not asked: her message names it, and the thread says so and that it is the only signed one there; the setup run asks whose paper it is and which side we are, two questions, and no position question at all; Clavia says how many of the signed agreement's clauses it proposes to hold as positions, and she can turn any of them off; read back: the redline on the draft is measured against the clauses she left on, and the issues list names no rung other than what we signed.

#### chat-thread.redline-against-a-signed-agreement.r.a-departure-is-never-graded-acceptable · A departure from what we signed is reported as a departure and never graded acceptable
**If** the draft departs from what we signed, **then the system shall** report it as a departure from what we signed, and **shall** never grade it acceptable, within what we accept, or any other rung, because the yardstick has only the one.
- Status: decided.
- Example chat-thread.redline-against-a-signed-agreement.x.a-departure-is-reported-not-graded: Given a draft whose liability cap is lower than the cap in the agreement we signed with the same counterparty. When the findings are written. Then the finding says the cap differs from the one we signed, and what it was; it is not graded acceptable, nor within what we accept, nor anything else that would imply a second rung; it is not called a breach: what we signed is the yardstick, not an obligation this draft is under; read back: the issues list holds that finding as a difference, and nowhere in it does a departure carry a grade.
- Example chat-thread.redline-against-a-signed-agreement.x.a-ladder-with-rungs-does-grade: Given the same draft, read this time against one of our playbooks, whose liability ladder has a starting position, a fallback and a red line. When the findings are written. Then the run goes ahead with the position question asked, because this ladder has three rungs; each finding says where the clause sits: at our position, within what we accept, or below it; read back: the issues list grades each clause against the rung it met, which is what a signed agreement can never be read to do.

#### chat-thread.redline-against-a-signed-agreement.r.every-finding-is-a-difference-from-what-we-signed · Every finding is phrased as a difference from what we signed, not as a breach
**When** the findings are written, **the system shall** phrase each one as a difference from what we signed rather than as a breach of it.
- Status: decided.
- Example chat-thread.redline-against-a-signed-agreement.x.a-departure-is-reported-not-graded: Given a draft whose liability cap is lower than the cap in the agreement we signed with the same counterparty. When the findings are written. Then the finding says the cap differs from the one we signed, and what it was; it is not graded acceptable, nor within what we accept, nor anything else that would imply a second rung; it is not called a breach: what we signed is the yardstick, not an obligation this draft is under; read back: the issues list holds that finding as a difference, and nowhere in it does a departure carry a grade.

#### chat-thread.redline-against-a-signed-agreement.r.a-topic-answered-twice-is-one-card-each · A topic the signed agreement answers twice gets one card, offering the two clauses in their own wording
**If** the signed agreement answers one topic in two clauses, **then the system shall** ask on a card of its own which of them is held as our position, with each clause's own wording as an option, one card per topic answered twice.
- Status: decided.
- Example chat-thread.redline-against-a-signed-agreement.x.fees-are-answered-twice: Given a signed agreement that answers fees and payment in two clauses, once in the body and once in an order form bound into it. When it is read as the yardstick. Then one card asks which of the two is held as our position on fees and payment, with each clause's own wording as an option; a second topic answered twice would get its own card, not a row on this one; read back: the position the redline holds on fees is the clause she picked, and the issues list quotes that clause.
- Example chat-thread.redline-against-a-signed-agreement.x.the-message-names-the-signed-one: Given a lawyer attaches their draft and the agreement we signed with the same counterparty, and her message names the signed one as the position; the signed agreement answers no topic twice. When she sends the message. Then which is the yardstick is not asked: her message names it, and the thread says so and that it is the only signed one there; the setup run asks whose paper it is and which side we are, two questions, and no position question at all; Clavia says how many of the signed agreement's clauses it proposes to hold as positions, and she can turn any of them off; read back: the redline on the draft is measured against the clauses she left on, and the issues list names no rung other than what we signed.

#### chat-thread.redline-against-a-signed-agreement.r.which-clauses-are-worth-holding-is-proposed · Which clauses are worth holding is proposed, and the person turns the rest off
**When** a signed agreement is read as the yardstick, **the system shall** propose which of its clauses are positions worth holding and say how many, and **shall** let the person turn the rest off, because not every clause of a signed agreement is a position.
- Status: decided.
- Example chat-thread.redline-against-a-signed-agreement.x.the-message-names-the-signed-one: Given a lawyer attaches their draft and the agreement we signed with the same counterparty, and her message names the signed one as the position; the signed agreement answers no topic twice. When she sends the message. Then which is the yardstick is not asked: her message names it, and the thread says so and that it is the only signed one there; the setup run asks whose paper it is and which side we are, two questions, and no position question at all; Clavia says how many of the signed agreement's clauses it proposes to hold as positions, and she can turn any of them off; read back: the redline on the draft is measured against the clauses she left on, and the issues list names no rung other than what we signed.

#### chat-thread.redline-against-a-signed-agreement.r.keep-this-as-a-playbook-is-offered-once · Keeping the yardstick as a playbook is offered afterwards, once, as a button nobody presses for the person
**When** the work is finished, **the system shall** offer keeping the file that stood in for the playbook as a playbook, afterwards, as a button, offered a single time, and **shall** add nothing to Playbooks unless the person presses it.
- Status: unknown; open: q.chat-thread-redline-keep-a-file-as-a-playbook.
- Example chat-thread.redline-against-a-signed-agreement.x.keep-this-as-a-playbook: Given a redline measured against a signed agreement has come back, and nothing has been added to Playbooks. When she reads the pills under the reply. Then one of them offers keeping this as a playbook, offered once; nothing is in Playbooks until she presses it; what a playbook holds once it is kept is part-2-playbooks', not this page's; read back: with the pill unpressed, Playbooks holds no new playbook; pressed, the playbook it makes is the one part-2-playbooks describes.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 11 · Their draft against the one we signed (kind.chat-flow.flow-19-11-their-draft-against-the-one-we-signed): the 11 · Their draft against the one we signed kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-19-11-their-draft-against-the-one-we-signed](../part-1-chat/kinds-chat-flow.md).
- 11c · Two SharePoint links, no playbook (kind.chat-flow.flow-20-11c-two-sharepoint-links-no-playbook): the 11c · Two SharePoint links, no playbook kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-20-11c-two-sharepoint-links-no-playbook](../part-1-chat/kinds-chat-flow.md).
- 11b · Three drafts against the one we signed (kind.chat-flow.flow-21-11b-three-drafts-against-the-one-we-signed): the 11b · Three drafts against the one we signed kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-21-11b-three-drafts-against-the-one-we-signed](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- **empty-input**: [chat-thread.redline-against-a-signed-agreement.r.which-document-is-the-yardstick-is-asked-never-guessed](../part-1-chat/chat-thread/redline-against-a-signed-agreement.md) · Which of the two documents is the yardstick is asked and never guessed (decided).
- **outside**: n/a, the job sends nothing out of the app. A redline leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request).
- **read-cap**: [chat-thread.redline-against-a-signed-agreement.r.which-clauses-are-worth-holding-is-proposed](../part-1-chat/chat-thread/redline-against-a-signed-agreement.md) · Which clauses are worth holding is proposed, and the person turns the rest off (decided).
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing in the job turns on a date or a timer. That one agreement is signed and the other is a draft is read from the documents, not from their dates.
- **who-may**: [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md). Open question: Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [canvas.export-a-document.r.a-document-leaves-as-word-or-pdf](../part-1-chat/canvas/export-a-document.md) · A document leaves the editor as Word with or without its marks, or as PDF (decided; open: q.canvas-a-clean-export-takes-open-changes-as-proposed, q.canvas-the-export-dialog-keys-and-states).
- [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request](../part-1-chat/canvas/tag-a-document-to-a-request.md) · A document can be tagged to an Intake request picked from a searchable list, with the likely matches first (conflict; open: q.canvas-a-redline-tag-writes-to-intake, q.canvas-a-tag-row-tells-two-requests-apart, q.canvas-a-tagged-redline-shows-its-request).

## 10. Open questions on the way

- [q.canvas-a-redline-tag-writes-to-intake](../part-1-chat/canvas/00-about.md) (one-way door, open): canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request says a document can be tagged to an Intake request (R-1.8). The Chat PRD's non-goals for v1 leave out "writing to Intake directly", and say the PM's prototype keeps tags on the page only. Its ninth prototype issue says v1 needs a real tag or a clear label. That rule is a conflict until you answer. The shared Chat prototype keeps the tag on the page and says so in the tag pane. A real tag writes to another part's record, so it waits for you. Which holds for v1? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.canvas-a-clean-export-takes-open-changes-as-proposed](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype a clean Word or PDF export puts every change that is still open in as Clavia proposed it, and leaves deleted words out. The dialog says "Open changes are applied as proposed; deleted text is left out." So a clean copy can hold wording the person never accepted, which canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone rules out. What does a clean export do with changes still open? If no answer: the PRD: it leaves them out, keeping the words as they were before the change, and the dialog says so.
- [q.canvas-a-tag-row-tells-two-requests-apart](../part-1-chat/canvas/00-about.md) (two-way door, open): The PM's fifth prototype issue: the tag list offered two requests both titled "Northwind Ltd — NDA", with nothing to choose between them, and she asked for a date, an owner or a status. In the shared Chat prototype a row shows the request's key, its title and its status, likely matches come first marked "Suggested" and then show no status, and an empty search says "No requests match." What does a row show? If no answer: the key and title, plus the date it was opened, its owner and its status, on every row, as the PM's fifth issue asks.
- [q.canvas-a-tagged-redline-shows-its-request](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Tag button reads the request's key once the redline is tagged, and the chat says "Tagged the redline to" the request. Asking in the chat to tag it works too: before any review it says "Run a review first, then I can tag the redline to a request."; with two matches it shows up to four to pick from. A new chat clears the tag. Is that how tagging shows? If no answer: as the shared Chat prototype does.
- [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works? If no answer: as the shared Chat prototype does.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, answered): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-redline-keep-a-file-as-a-playbook](../part-1-chat/chat-thread/redline-against-a-signed-agreement.md) (two-way door, open): Her open decision 4: a playbook that arrived as a spreadsheet, a document or a signed agreement was used for this run. Is it kept, and how? If no answer: use it for this run, and offer once afterwards, as a button, to add it to Playbooks, which is her own recommendation and what the prototype does.
- [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open. If no answer: only those they can already open, which is her own recommendation: a document the person may not open is named as one we cannot read for them rather than redlined.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
