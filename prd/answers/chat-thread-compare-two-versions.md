---
id: book.answer-chat-thread-compare-two-versions
kind: generated
title: What happens when someone does this: Compare two versions, and show their edits as tracked changes on ours
status: generated
---

# What happens when: Compare two versions, and show their edits as tracked changes on ours

Action `chat-thread.compare-two-versions`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/compare-two-versions.md](../part-1-chat/chat-thread/compare-two-versions.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the 12 · Two versions of the same agreement kind on Every chat journey that can happen, one row each; the diff a counterparty's version against ours and show their edits as tracked changes on ours — the document editor kind on The jobs Chat does, and the surface each one ends in; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer sends the version we sent and the one that came back, and asks what changed. Clavia shows the other side's edits as tracked changes on our version, in their name, and the reply names the clauses they touched. This is the job kind.chat-job.compare-two-versions.

Our version with their marks on it is made by chat-turn.show-tracked-changes-on-a-document, which also makes the redline and the edit. Their edits on our version, in their name, are chat-turn.show-tracked-changes-on-a-document.r.a-comparison-puts-their-edits-on-our-version. This page keeps what is about the job as a whole: what Accept means here and the reply says, the clause chips, and the review of their version.

**The job question comes first, and it is the fork of this journey.** Apoorva Ankit's PRD of
2026-12-02 puts one question in front of both jobs, because the same two files can be two different
jobs: a comparison, or the older one held as the position. Answered the second way, the journey is
chat-thread.redline-against-a-signed-agreement, where the yardstick has one rung. Nothing of her
PRD is built — it records a prototype on made-up data — so no rule added here from it is `today`,
and her sample version names and clause counts are never rules.

Accept and Reject sit on the same change cards as a redline's (canvas.settle-a-change.r.every-redline-change-is-tracked-and-has-a-card); what they mean on a comparison is the rule below.

(from [part-1-chat/chat-thread/compare-two-versions.md](../part-1-chat/chat-thread/compare-two-versions.md))

## 2. Rules it follows

#### chat-thread.compare-two-versions.r.accepting-a-comparison-change-takes-their-wording · On a comparison, Accept takes their wording and Reject keeps ours, and the reply says so
**While** a comparison is open, **the system shall** treat Accept as taking the other side's wording and Reject as keeping ours, and **shall** say which is which in the reply, because the two words mean the opposite of what they mean on a redline of our own drafting.
- Status: decided.
- Example chat-thread.compare-two-versions.x.a-counterpartys-version-is-compared: Given the version we sent, and the one that came back from the other side with their markup in it. When the two are compared. Then the editor shows our version with their edits on it as tracked changes, authored in their name; the reply says plainly that accepting takes their wording and rejecting keeps ours; accepting one of their changes leaves their words in the document; rejecting it leaves ours; read back: the change list holds one entry per clause they touched, each attributed to them, and what is accepted reads as they wrote it.

#### chat-thread.compare-two-versions.r.a-comparison-reply-names-the-clauses-that-changed · A comparison's reply names which clauses the other side touched, each as a chip
**When** a comparison comes back, **the system shall** say which clauses changed, each one as a chip that opens that clause in the panel, so a lawyer can see the shape of what the other side did before reading a word of it.
- Status: decided; open: q.chat-thread-compare-two-versions-two-identical-versions.
- Example chat-thread.compare-two-versions.x.a-comparison-reply-lists-the-clauses: Given the other side has returned our NDA with four clauses marked up. When the comparison comes back. Then the reply names the four clauses that changed, each as a chip; pressing a chip opens that clause in the panel, with their edit on it; read back: the four chips match the four entries in the change list, and no clause they left alone is named.

#### chat-thread.compare-two-versions.r.reviewing-the-new-version-runs-the-redline-job-on-it · Reviewing the version that came back runs the redline job on it and says which positions are missing
**When** a person asks for the version that came back to be reviewed against the playbook, **the system shall** run the redline job on that version rather than on the one we sent, and **shall** say which of the playbook's positions it could not find in it, because a clause the other side deleted shows up as nothing at all.
- Status: decided.
- Example chat-thread.compare-two-versions.x.the-returned-version-is-reviewed: Given a comparison is open, showing what the other side changed in the version they returned; one of the playbook's positions covers a clause they deleted outright. When the lawyer asks for their version to be reviewed against the playbook. Then the redline job runs on their version, not on ours; the reply says which positions were not found in it, the deleted clause among them; read back: the editor holds a second review, of their version, and the comparison is still there to go back to.

#### chat-thread.compare-two-versions.r.the-job-question-comes-first · The first question is about the job, because the same two files can be two different jobs
**When** two agreements arrive together and the message does not settle what is wanted of them, **the system shall** ask first what the job is, before it reads either of them as a position, because the same two files can be a comparison or a redline against the older one.
- Status: decided.
- Example chat-thread.compare-two-versions.x.the-job-question-is-asked-first: Given a lawyer attaches two agreements with the same counterparty, one of them the version the other side marked up, and asks what changed between them. When the message is sent. Then one card asks first what the job is, before either file is read as a position; the card says what each answer produces: a comparison that judges nothing, or a redline of the newer one against what the older one says; read back: the receipt holds the job she picked, and what comes back is the thing that card said it would be.

#### chat-thread.compare-two-versions.r.the-job-card-states-both-outcomes · The job card says what each answer produces, so the person picks an outcome rather than a label
**When** the job question is asked, **the system shall** state both outcomes on the card: that showing what changed gives a comparison, what moved between the two, with nothing judged, and that holding the older one as the position gives a redline, the newer one marked up against what the older one says.
- Status: decided.
- Example chat-thread.compare-two-versions.x.the-job-question-is-asked-first: Given a lawyer attaches two agreements with the same counterparty, one of them the version the other side marked up, and asks what changed between them. When the message is sent. Then one card asks first what the job is, before either file is read as a position; the card says what each answer produces: a comparison that judges nothing, or a redline of the newer one against what the older one says; read back: the receipt holds the job she picked, and what comes back is the thing that card said it would be.

#### chat-thread.compare-two-versions.r.a-comparison-judges-nothing-and-asks-none-of-the-redlines-questions · A comparison judges nothing, and asks none of the redline's questions
**While** a comparison is the job, **the system shall** show what moved between the two versions, including what is gone from the newer one, and **shall** judge none of it: no playbook is read, no clause reading is settled, and nothing is asked about whose paper it is or which position to draft to.
- Status: decided.
- Example chat-thread.compare-two-versions.x.a-comparison-asks-nothing-else: Given the same two versions, and the job question answered as a comparison. When the comparison runs. Then what moved between the two is shown, including a clause that is gone from the newer one; no playbook is read, no clause reading is settled, and nothing is asked about whose paper it is or which position to draft to; nothing in it says whether a change is good or bad for us; read back: the comparison document holds one entry per clause they touched and the missing clause as a deletion, and the conversation holds no paper, side or position receipt for this run.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 12 · Two versions of the same agreement (kind.chat-flow.flow-15-12-two-versions-of-the-same-agreement): the 12 · Two versions of the same agreement kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-15-12-two-versions-of-the-same-agreement](../part-1-chat/kinds-chat-flow.md).
- diff a counterparty's version against ours and show their edits as tracked changes on ours — the document editor (kind.chat-job.compare-two-versions): the diff a counterparty's version against ours and show their edits as tracked changes on ours — the document editor kind on The jobs Chat does, and the surface each one ends in. Home: [kind.chat-job.compare-two-versions](../part-1-chat/kinds-chat-job.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- **empty-input**: [canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made](../part-1-chat/canvas/open-an-output-from-its-card.md). Given a person asks Clavia in a chat to summarise a contract it has not been given. When the turn comes back. Then no artifact card is drawn: there is no doc, so there is nothing to name; the turn says what it needs instead, and the person gives it; read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist.
- **outside**: n/a, the job sends nothing out of the app; the comparison leaves only by the editor's Export (canvas.r.what-the-panel-shows-is-what-leaves).
- **read-cap**: n/a, it reads one playbook, the one the person names for the review of their version, and never a list.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing in the job turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [canvas.r.what-the-panel-shows-is-what-leaves](../part-1-chat/canvas/00-about.md) · What the panel shows is what leaves it, with each author's marks kept apart (decided; open: q.canvas-each-kind-of-document-is-named-for-what-it-is, q.canvas-the-export-dialog-keys-and-states, q.canvas-asking-in-the-chat-to-export).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-asking-in-the-chat-to-export](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype asking in the chat to export or download a redline, a memo or a summary answers with one press per format, such as "Download the redline as Word (.docx)" and "Download the redline as PDF", and says the browser will ask before saving. For a summary it opens the Export options instead. What does asking in the chat do? If no answer: it answers with a press per format, as the shared Chat prototype does.
- [q.canvas-each-kind-of-document-is-named-for-what-it-is](../part-1-chat/canvas/00-about.md) (two-way door, open): chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source names a redline. The shared Chat prototype names the others the same way: "(edited).docx", "(compared with v1).docx", "- contract summary.docx", "- summary memo.docx", each with a note under the title saying where it came from. A saved file is named after the short name of the document with "- Clavia redline", "- edited", "- compared with v1" or "- summary memo", and "(clean)" for a clean copy. A PDF has the name and "Page i of n" at the foot. Is that how each is named? If no answer: as the shared Chat prototype does.
- [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works? If no answer: as the shared Chat prototype does.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, answered): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-compare-two-versions-checking-their-edits-against-a-playbook](../part-1-chat/chat-thread/compare-two-versions.md) (two-way door, open): In the shared Chat prototype when a playbook was chosen with the two versions, each of their edits that breaks it is marked "Off playbook", the reply says how many "move away from" the playbook, Context colours those clauses, and the follow-ups offer "Reject the edits that break the playbook" and "Accept the rest". With no playbook, it offers "Review v2 against the NDA playbook". "Export the comparison as Word" is always offered. Is that what a comparison with a playbook does? If no answer: as the shared Chat prototype does.
- [q.chat-thread-compare-two-versions-how-the-two-are-matched](../part-1-chat/chat-thread/compare-two-versions.md) (two-way door, open): In the shared Chat prototype clauses are matched by heading, and paragraphs with no heading in order. Words are compared one by one, and edits close together are joined into one. A clause only in theirs is one insertion ("added a … clause"), and one only in ours is one deletion. Their name comes from the preamble of their version, or else its file name. Is that how the two are matched? If no answer: as the shared Chat prototype does.
- [q.chat-thread-compare-two-versions-one-change-per-clause-or-several](../part-1-chat/chat-thread/compare-two-versions.md) (two-way door, open): The comparison's examples (chat-thread.compare-two-versions.x.a-counterpartys-version-is-compared, chat-thread.compare-two-versions.x.a-comparison-reply-lists-the-clauses) say the change list holds one entry per clause they touched. In the shared Chat prototype one clause can hold several of their edits, each its own tracked change, and Context says "N edits by" the other side for each clause. Which holds? If no answer: the book's examples: one change per clause they touched.
- [q.chat-thread-compare-two-versions-two-identical-versions](../part-1-chat/chat-thread/compare-two-versions.md) (two-way door, open): In the shared Chat prototype two versions that are the same get "The two versions are identical.", and no editor opens. Whether that reply still offers follow-ups is q.chat-turn-every-reply-offers-follow-ups. Is that what happens? If no answer: as the shared Chat prototype does.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
