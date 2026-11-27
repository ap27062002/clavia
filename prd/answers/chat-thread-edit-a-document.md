---
id: book.answer-chat-thread-edit-a-document
kind: generated
title: What happens when someone does this: Edit a document: open it as uploaded, and turn an instruction into proposals
status: generated
---

# What happens when: Edit a document: open it as uploaded, and turn an instruction into proposals

Action `chat-thread.edit-a-document`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/edit-a-document.md](../part-1-chat/chat-thread/edit-a-document.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the open a document as uploaded and turn an instruction into proposals to apply or skip — the document editor kind on The jobs Chat does, and the surface each one ends in; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 1 (1 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer sends a document and asks to edit it. Clavia opens it in the document editor exactly as it came, and turns each instruction the lawyer gives into proposals that change nothing until applied. This is the job kind.chat-job.edit-a-document.

Its document is made by chat-turn.show-tracked-changes-on-a-document, the same action that makes the redline and the comparison. Its proposals are chat-turn.show-proposals-on-a-document: the document opens as uploaded, proposals wait until applied, the change column opens by itself, and an applied proposal becomes a change or a margin note. This page keeps how an instruction becomes proposals.

The editor's shared rules — tracked-change cards, a second author, the More menu, Export and the clause chips — are on the panel's own action pages (canvas.settle-a-change, canvas.switch-show-or-track-changes, canvas.settle-every-change, canvas.export-a-document, canvas.open-the-clause-a-chip-cites), and the redline job's page lists them.

(from [part-1-chat/chat-thread/edit-a-document.md](../part-1-chat/chat-thread/edit-a-document.md))

## 2. Rules it follows

#### chat-thread.edit-a-document.r.an-instruction-becomes-proposals-of-three-kinds · An instruction with several parts becomes separate proposals, each saying what kind it is
**When** a person asks for several things at once, **the system shall** split the instruction into one proposal per thing and give each the kind it is — a revision of words that are there, a new section, or a comment on a paragraph — each marked so the three can be told apart at a glance.
- Status: decided; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-thread-edit-a-document-a-part-it-cannot-follow.
- Example chat-thread.edit-a-document.x.an-instruction-becomes-three-proposals: Given a lawyer uploads an NDA and asks to edit it. When it opens, and she then asks in one message to tighten the confidentiality clause, add a clause about returning materials, and note her doubt about the governing law. Then the document opens exactly as uploaded, with nothing proposed and nothing marked; her one message becomes three proposals: a revision, a new section and a comment, each marked as its kind; the change column opens by itself, without her turning anything on; the document is still untouched: a bar says three are waiting, with a way to apply or skip all three, and each has its own Apply and Skip; read back: closing and reopening the document shows the same three waiting and the same untouched text.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows): **While** a reply in an open conversation of the chat store is still running, **when** somebody sends a message from the box docked under it, **then the system shall** refuse to take it, leave what they typed in the box, and say that Clavia is still answering.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- open a document as uploaded and turn an instruction into proposals to apply or skip — the document editor (kind.chat-job.edit-a-document): the open a document as uploaded and turn an instruction into proposals to apply or skip — the document editor kind on The jobs Chat does, and the surface each one ends in. Home: [kind.chat-job.edit-a-document](../part-1-chat/kinds-chat-job.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md). Open question: A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do?
- **empty-input**: [canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made](../part-1-chat/canvas/open-an-output-from-its-card.md). Given a person asks Clavia in a chat to summarise a contract it has not been given. When the turn comes back. Then no artifact card is drawn: there is no doc, so there is nothing to name; the turn says what it needs instead, and the person gives it; read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist.
- **outside**: n/a, the job sends nothing out of the app; the document leaves only by the editor's Export, which the panel does for every job (canvas.r.what-the-panel-shows-is-what-leaves).
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing in the job turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [canvas.r.what-the-panel-shows-is-what-leaves](../part-1-chat/canvas/00-about.md) · What the panel shows is what leaves it, with each author's marks kept apart (decided; open: q.canvas-each-kind-of-document-is-named-for-what-it-is, q.canvas-the-export-dialog-keys-and-states, q.canvas-asking-in-the-chat-to-export).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-asking-in-the-chat-to-export](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype asking in the chat to export or download a redline, a memo or a summary answers with one press per format, such as "Download the redline as Word (.docx)" and "Download the redline as PDF", and says the browser will ask before saving. For a summary it opens the Export options instead. What does asking in the chat do? If no answer: it answers with a press per format, as the shared Chat prototype does.
- [q.canvas-each-kind-of-document-is-named-for-what-it-is](../part-1-chat/canvas/00-about.md) (two-way door, open): chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source names a redline. The shared Chat prototype names the others the same way: "(edited).docx", "(compared with v1).docx", "- contract summary.docx", "- summary memo.docx", each with a note under the title saying where it came from. A saved file is named after the short name of the document with "- Clavia redline", "- edited", "- compared with v1" or "- summary memo", and "(clean)" for a clean copy. A PDF has the name and "Page i of n" at the foot. Is that how each is named? If no answer: as the shared Chat prototype does.
- [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works? If no answer: as the shared Chat prototype does.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-edit-a-document-a-part-it-cannot-follow](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype a part of an instruction it cannot follow gets a reason, shown under the proposals it could make: "I couldn't tell which clause to comment on", "I couldn't find" the quoted words, a clause that "already matches our playbook", or "I'm not sure what to change". A comment with no words given says "Please explain the reasoning behind this clause." Is that what happens? If no answer: as the shared Chat prototype does.
- [q.chat-thread-edit-a-document-applying-by-words](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype proposals can be applied in words: "apply all", "next" (the oldest waiting one, saying how many are left), or "apply 2" and "skip 3" from the last list. A number not in the list says "I couldn't find that one in the last list." Is that what the chat takes? If no answer: as the shared Chat prototype does.
- [q.chat-thread-edit-a-document-the-comments-in-the-margin](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype an applied comment has Delete and Resolve. Resolved, it folds to "Resolved" with Reopen and its mark in the page fades. Delete takes the comment and its mark away. Pressing the mark opens its card, turning Show changes on. The margin is in clause order, proposals first, then comments, then changes. Is that how margin comments work? If no answer: as the shared Chat prototype does.
- [q.chat-thread-edit-a-document-the-proposals-card-in-the-chat](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype the reply holds a card of its own with the proposals: how many, how many applied and pending, and Apply all. Each row has its number, kind (Revise, New section, Comment), clause and a preview, with Skip and Apply; then "Applied" with View, or "Skipped". Apply all and Skip all show only when two or more wait, here and on the panel's bar. Is that the chat card? If no answer: as the shared Chat prototype does.
- [q.chat-thread-edit-a-document-what-the-first-reply-offers](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype when the first message holds more than "open it", the rest after "and" or "then" is taken as the first instruction. Otherwise the reply offers four follow-ups: a three-part edit, "Align the whole NDA with our playbook", a comment on one clause, and a change of quoted words. Is that what the first reply offers? If no answer: as the shared Chat prototype does.
- [q.chat-thread-edit-a-document-where-a-new-sections-words-come-from](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype a new section takes its words from a list of ready clauses, or else a general sentence about following the law and the parties' own policies on the topic. It goes in after the last section, numbered next, marked "Drafted from chat". Where do a new section's words come from? If no answer: as the shared Chat prototype does.
- [q.chat-thread-which-playbook-a-summary-memo-or-list-uses](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A summary ends with where the contract differs from the playbook, and a memo, an issues list and "Align the whole NDA with our playbook" in an edit all check against one. In the shared Chat prototype they use its one playbook without asking. The PM said on 2026-11-18 that Clavia never picks a playbook by itself and asks in the chat when the person has not named one. Her words are general, but the book carries them on the redline job only (chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about), and no card saved them for the other jobs. These jobs cannot be built without knowing which playbook they read, which is why this is main. What do they do? If no answer: they ask which playbook in the chat when none was named, as the redline job does.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
