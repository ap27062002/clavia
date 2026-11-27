---
id: book.answer-chat-thread-write-a-memo-on-a-document
kind: generated
title: What happens when someone does this: Write a memo on a document, in the house format
status: generated
---

# What happens when: Write a memo on a document, in the house format

Action `chat-thread.write-a-memo-on-a-document`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/write-a-memo-on-a-document.md](../part-1-chat/chat-thread/write-a-memo-on-a-document.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the write a memo on a document, in the house format where one is attached — the document editor, with a redline card beside it kind on The jobs Chat does, and the surface each one ends in; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 1 (1 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer sends a document, and a memo format file when there is one, and asks for a memo. Clavia writes the memo as a document beside the chat, and the reply carries a redline card beside it (canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline, which this job shares with the issues list and so stays on the turn page). This is the job kind.chat-job.memo-from-a-document.

Clavia writes the memo as the platform's own document, which is chat-turn.write-a-document
(dec.2026-11-19.chat-outputs-are-platform-artifacts). What the memo holds is a rule of that page,
because it is about the document itself: chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given.
The one rule left here is about the memo job itself: the files the agent gets.

A memo was never reviewed, so its change column says nothing about matching a playbook (canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes), and every claim names its clause (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on). Both are on their own action pages.

(from [part-1-chat/chat-thread/write-a-memo-on-a-document.md](../part-1-chat/chat-thread/write-a-memo-on-a-document.md))

## 2. Rules it follows

#### chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file · The agent is handed the document, its redline and, when one is attached, the format file
**When** a memo is asked for, **the system shall** hand the Clavia agent the document sent with the message, its redline, and, when one is attached, the memo format file, so the memo is written on that document, each issue in it can be traced to its tracked change, and it is laid out from that file.
- Status: decided; open: q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known, q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later.
- Example chat-thread.write-a-memo-on-a-document.x.the-agent-is-handed-the-document-and-its-format-file: Given a redline of an NDA in the conversation, with nine tracked changes; the lawyer attaches the firm's memo format file, and asks for a memo on the NDA in that format. When she presses Send. Then the agent is handed the NDA, its nine tracked changes, and the format file; each issue in the memo names the tracked change it comes from; the memo is about the NDA, and none of it is about the format file's own words; read back: the memo's card opens a memo on the NDA, laid out with the format file's headings.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows): **While** a reply in an open conversation of the chat store is still running, **when** somebody sends a message from the box docked under it, **then the system shall** refuse to take it, leave what they typed in the box, and say that Clavia is still answering.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- write a memo on a document, in the house format where one is attached — the document editor, with a redline card beside it (kind.chat-job.memo-from-a-document): the write a memo on a document, in the house format where one is attached — the document editor, with a redline card beside it kind on The jobs Chat does, and the surface each one ends in. Home: [kind.chat-job.memo-from-a-document](../part-1-chat/kinds-chat-job.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md). Open question: A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do?
- **empty-input**: [chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given](../part-1-chat/chat-turn/write-a-document.md) · A memo follows the format file it was given, and falls back to the house layout when it was given none (decided; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-thread-write-a-memo-on-a-document-the-default-layout, q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known, q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later, q.chat-thread-write-a-memo-on-a-document-reshaping-it-in-the-chat, q.chat-thread-write-a-memo-on-a-document-the-reply-and-follow-ups).
- **outside**: n/a, the job sends nothing out of the app; the memo leaves only by the editor's Export (canvas.r.what-the-panel-shows-is-what-leaves).
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing in the job turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given](../part-1-chat/chat-turn/write-a-document.md) · A memo follows the format file it was given, and falls back to the house layout when it was given none (decided; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-thread-write-a-memo-on-a-document-the-default-layout, q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known, q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later, q.chat-thread-write-a-memo-on-a-document-reshaping-it-in-the-chat, q.chat-thread-write-a-memo-on-a-document-the-reply-and-follow-ups).
- [canvas.r.what-the-panel-shows-is-what-leaves](../part-1-chat/canvas/00-about.md) · What the panel shows is what leaves it, with each author's marks kept apart (decided; open: q.canvas-each-kind-of-document-is-named-for-what-it-is, q.canvas-the-export-dialog-keys-and-states, q.canvas-asking-in-the-chat-to-export).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-asking-in-the-chat-to-export](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype asking in the chat to export or download a redline, a memo or a summary answers with one press per format, such as "Download the redline as Word (.docx)" and "Download the redline as PDF", and says the browser will ask before saving. For a summary it opens the Export options instead. What does asking in the chat do? If no answer: it answers with a press per format, as the shared Chat prototype does.
- [q.canvas-each-kind-of-document-is-named-for-what-it-is](../part-1-chat/canvas/00-about.md) (two-way door, open): chat-turn.show-tracked-changes-on-a-document.r.a-redline-opens-named-after-its-source names a redline. The shared Chat prototype names the others the same way: "(edited).docx", "(compared with v1).docx", "- contract summary.docx", "- summary memo.docx", each with a note under the title saying where it came from. A saved file is named after the short name of the document with "- Clavia redline", "- edited", "- compared with v1" or "- summary memo", and "(clean)" for a clean copy. A PDF has the name and "Page i of n" at the foot. Is that how each is named? If no answer: as the shared Chat prototype does.
- [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works? If no answer: as the shared Chat prototype does.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-which-playbook-a-summary-memo-or-list-uses](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A summary ends with where the contract differs from the playbook, and a memo, an issues list and "Align the whole NDA with our playbook" in an edit all check against one. In the shared Chat prototype they use its one playbook without asking. The PM said on 2026-11-18 that Clavia never picks a playbook by itself and asks in the chat when the person has not named one. Her words are general, but the book carries them on the redline job only (chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about), and no card saved them for the other jobs. These jobs cannot be built without knowing which playbook they read, which is why this is main. What do they do? If no answer: they ask which playbook in the chat when none was named, as the redline job does.
- [q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) (two-way door, open): In the shared Chat prototype a format file sent on its own reshapes the newest memo to its headings and says which. With no memo but a review in the conversation, it writes one. With no review it says "There's no review in this conversation to write a memo from yet. Attach the contract with your format file and ask for a memo." Is that what happens? If no answer: as the shared Chat prototype does.
- [q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) (two-way door, open): The platform's document tool builds a document from sections, tables and charts, on one global template, so what a memo takes from a format file reaches it through the sections the agent writes. In the shared Chat prototype a file is taken as a memo format when its name holds format, style, layout or house style. The memo takes the first five headings of another format file, and shows the issues as a table when a heading speaks of issues or risk. How is a format file known, and what is taken from it? If no answer: as the shared Chat prototype does.
- [q.chat-thread-write-a-memo-on-a-document-reshaping-it-in-the-chat](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) (two-way door, open): In the shared Chat prototype a memo can be reshaped in the chat: shorter (the summary, the top three issues and next steps), the full memo back, issues as a table or as bullets, the house format or the plain layout, or addressed to someone else (the general counsel, the chief executive, the board). The reply says what was changed. Which reshapes are offered? If no answer: those, as the shared Chat prototype does.
- [q.chat-thread-write-a-memo-on-a-document-the-default-layout](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) (two-way door, open): With no format file, the shared Chat prototype writes a memo titled "Review summary:" and the short name, with To, From, Date and Re, then Bottom line, Key risks, What we proposed, Decisions needed and Next steps. Its issues table has Clause, Issue, Risk and the playbook position, one row per change, or three high-risk rows when it is made shorter. The pack's memo is the same. Is that the default layout? If no answer: as the shared Chat prototype does.
- [q.chat-thread-write-a-memo-on-a-document-the-reply-and-follow-ups](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) (two-way door, open): In the shared Chat prototype the memo's reply says it is laid out like the format file, names how many issues and how many are high risk, and offers "Make it shorter", bullets (or "Use our memo format" when none was given), email it to a named person, and download it as PDF. Is that the reply? If no answer: as the shared Chat prototype does.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
