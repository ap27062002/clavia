---
id: book.answer-chat-turn-show-proposals-on-a-document
kind: generated
title: What happens when someone does this: Open a person's own document as it was sent, with proposals that wait until they are applied
status: generated
---

# What happens when: Open a person's own document as it was sent, with proposals that wait until they are applied

Action `chat-turn.show-proposals-on-a-document`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/show-proposals-on-a-document.md](../part-1-chat/chat-turn/show-proposals-on-a-document.md).

## In short

- **Who may:** Clavia (`actor.clavia`), Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Apply" on The document editor, the target (ours: not built yet. on each proposal card); "Apply all, in the bar N proposed changes" on The document editor, the target (ours: not built yet. the bar above the proposals); "Skip" on The document editor, the target (ours: not built yet. on each proposal card); "Skip all, in the bar N proposed changes" on The document editor, the target (ours: not built yet. the bar above the proposals); the a Word-like page the person reads and edits kind on What the panel beside the chat can be; the action Edit a document: open it as uploaded, and turn an instruction into proposals.
- **Where the code starts it:** `screen.document-editor.proposals-apply`, `screen.document-editor.proposals-skip`, `screen.document-editor.proposals-apply-all`, `screen.document-editor.proposals-skip-all`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

When the edit job (chat-thread.edit-a-document) opens a person's own document, Clavia shows it exactly
as it was sent. Each instruction the person then types becomes proposals on it. A
proposal changes nothing until the person applies it, and an applied one becomes a tracked change or a
note in the margin.

**Why a page of its own.** A proposal and a tracked change are not the same thing. A redline and a
comparison arrive as tracked changes to accept or reject; an edit arrives as proposals that have not
touched the document at all. This page was split from chat-turn.mark-up-a-document on 2026-11-19
(chg.2026-11-19.split-mark-up-a-document): the old page held 11 main rules, one more than a ticket may reach.

The rules the edit job shares with the redline and the comparison live on chat-turn.show-tracked-changes-on-a-document. They say the agent may
work on the file, its marks sit on the words as sent, the document editor shows it, and the state of each
change is kept. How an
instruction becomes proposals of three kinds stays on chat-thread.edit-a-document.

**The person's four controls.** Apply and Skip on each proposal card, and Apply all and Skip all on the bar above
them, are the screen controls a person presses (screen.document-editor). They were written as control rows on
2026-11-19 (chg.2026-11-19.chat-panel-actions), so the build of this page also builds them.

(from [part-1-chat/chat-turn/show-proposals-on-a-document.md](../part-1-chat/chat-turn/show-proposals-on-a-document.md))

## 2. Rules it follows

#### chat-turn.show-proposals-on-a-document.r.a-document-opened-to-edit-is-untouched · A document opened to be edited opens exactly as it was uploaded
**When** a document is opened so that a person can edit it, **the system shall** show it exactly as it arrived, with nothing changed, nothing proposed and nothing marked, so the first thing they read is their own document and not a review of it.
- Status: decided; open: q.chat-thread-edit-a-document-what-the-first-reply-offers.
- Example chat-thread.edit-a-document.x.an-instruction-becomes-three-proposals: Given a lawyer uploads an NDA and asks to edit it. When it opens, and she then asks in one message to tighten the confidentiality clause, add a clause about returning materials, and note her doubt about the governing law. Then the document opens exactly as uploaded, with nothing proposed and nothing marked; her one message becomes three proposals: a revision, a new section and a comment, each marked as its kind; the change column opens by itself, without her turning anything on; the document is still untouched: a bar says three are waiting, with a way to apply or skip all three, and each has its own Apply and Skip; read back: closing and reopening the document shows the same three waiting and the same untouched text.
- Example chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait: Given a lawyer sends her own draft services agreement and asks to edit it. When it opens, and she then asks in one message to shorten the payment terms and to note a doubt on the cap. Then the agreement opens exactly as she sent it, with nothing proposed and nothing marked; two proposals wait, and the change column opens by itself; a bar says two are waiting, with Apply all and Skip all, and each proposal has its own Apply and Skip; the words of the agreement have not changed; read back: opening the agreement again shows the same two proposals waiting and the same words.

#### chat-turn.show-proposals-on-a-document.r.a-proposal-changes-nothing-until-it-is-applied · A proposal changes nothing until it is applied, one by one or all at once
**While** proposals are waiting on a document, **the system shall** leave the document as it was, **shall** show how many are waiting with a way to apply or skip them all, and **shall** let each one be applied or skipped on its own, so a person who agrees with two of five takes two.
- Status: decided; open: q.chat-thread-edit-a-document-the-proposals-card-in-the-chat, q.chat-thread-edit-a-document-applying-by-words.
- Example chat-thread.edit-a-document.x.an-instruction-becomes-three-proposals: Given a lawyer uploads an NDA and asks to edit it. When it opens, and she then asks in one message to tighten the confidentiality clause, add a clause about returning materials, and note her doubt about the governing law. Then the document opens exactly as uploaded, with nothing proposed and nothing marked; her one message becomes three proposals: a revision, a new section and a comment, each marked as its kind; the change column opens by itself, without her turning anything on; the document is still untouched: a bar says three are waiting, with a way to apply or skip all three, and each has its own Apply and Skip; read back: closing and reopening the document shows the same three waiting and the same untouched text.
- Example chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait: Given a lawyer sends her own draft services agreement and asks to edit it. When it opens, and she then asks in one message to shorten the payment terms and to note a doubt on the cap. Then the agreement opens exactly as she sent it, with nothing proposed and nothing marked; two proposals wait, and the change column opens by itself; a bar says two are waiting, with Apply all and Skip all, and each proposal has its own Apply and Skip; the words of the agreement have not changed; read back: opening the agreement again shows the same two proposals waiting and the same words.

#### chat-turn.show-proposals-on-a-document.r.an-applied-proposal-becomes-a-change-or-a-margin-note · An applied revision becomes a tracked change; an applied comment becomes a note in the margin
**When** a proposal is applied, **the system shall** put a revision or a new section into the document as a tracked change like any other, and **shall** put a comment in the margin against the paragraph it is about, so what was applied can still be read, argued with and taken back.
- Status: decided; open: q.chat-thread-edit-a-document-where-a-new-sections-words-come-from, q.chat-thread-edit-a-document-the-comments-in-the-margin.
- Example chat-thread.edit-a-document.x.two-proposals-are-applied-and-one-skipped: Given the three proposals above, waiting on the document. When she applies the revision and the comment, and skips the new section. Then the revision goes in as a tracked change, which she can still reject afterwards; the comment appears in the margin against the paragraph it is about; the new section is not added, and nothing is left behind to say it was offered; read back: the change list holds one entry, the margin holds one note, and the clause about returning materials is nowhere in the document.
- Example chat-turn.show-proposals-on-a-document.x.an-applied-revision-can-still-be-rejected: Given the two proposals above, a revision of the payment terms and a comment on the cap. When she applies both. Then the revision goes into the agreement as a tracked change, with its own Accept and Reject; the comment shows in the margin, against the paragraph on the cap; read back: the change list holds the revision, still open, and pressing its Reject puts the payment terms back as she sent them.

#### chat-turn.show-proposals-on-a-document.r.the-change-column-opens-itself-when-proposals-are-waiting · The change column opens itself when there are proposals to read
**When** proposals are made on a document, **the system shall** open the change column without being asked, so nothing is waiting behind a switch the person has to know about.
- Status: decided.
- Example chat-thread.edit-a-document.x.an-instruction-becomes-three-proposals: Given a lawyer uploads an NDA and asks to edit it. When it opens, and she then asks in one message to tighten the confidentiality clause, add a clause about returning materials, and note her doubt about the governing law. Then the document opens exactly as uploaded, with nothing proposed and nothing marked; her one message becomes three proposals: a revision, a new section and a comment, each marked as its kind; the change column opens by itself, without her turning anything on; the document is still untouched: a bar says three are waiting, with a way to apply or skip all three, and each has its own Apply and Skip; read back: closing and reopening the document shows the same three waiting and the same untouched text.
- Example chat-turn.show-proposals-on-a-document.x.an-edit-opens-untouched-and-proposals-wait: Given a lawyer sends her own draft services agreement and asks to edit it. When it opens, and she then asks in one message to shorten the payment terms and to note a doubt on the cap. Then the agreement opens exactly as she sent it, with nothing proposed and nothing marked; two proposals wait, and the change column opens by itself; a bar says two are waiting, with Apply all and Skip all, and each proposal has its own Apply and Skip; the words of the agreement have not changed; read back: opening the agreement again shows the same two proposals waiting and the same words.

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

- **copy**: n/a, a document with proposals on it is never copied.
- **deleted-link**: n/a, it reads no other stored thing. Its document is the file sent in the chat.
- **empty-input**: [canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made](../part-1-chat/canvas/open-an-output-from-its-card.md). Given a person asks Clavia in a chat to summarise a contract it has not been given. When the turn comes back. Then no artifact card is drawn: there is no doc, so there is nothing to name; the turn says what it needs instead, and the person gives it; read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist.
- **outside**: n/a, the document stays in the app. It leaves only by the editor's Export or Tag, which the panel does for every job (canvas.export-a-document.r.a-document-leaves-as-word-or-pdf, canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request).
- **read-cap**: n/a, it works on one document, never a list.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [canvas.export-a-document.r.a-document-leaves-as-word-or-pdf](../part-1-chat/canvas/export-a-document.md) · A document leaves the editor as Word with or without its marks, or as PDF (decided; open: q.canvas-a-clean-export-takes-open-changes-as-proposed, q.canvas-the-export-dialog-keys-and-states).
- [canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request](../part-1-chat/canvas/tag-a-document-to-a-request.md) · A document can be tagged to an Intake request picked from a searchable list, with the likely matches first (conflict; open: q.canvas-a-redline-tag-writes-to-intake, q.canvas-a-tag-row-tells-two-requests-apart, q.canvas-a-tagged-redline-shows-its-request).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.canvas-a-redline-tag-writes-to-intake](../part-1-chat/canvas/00-about.md) (one-way door, open): canvas.tag-a-document-to-a-request.r.a-document-can-be-tagged-to-an-intake-request says a document can be tagged to an Intake request (R-1.8). The Chat PRD's non-goals for v1 leave out "writing to Intake directly", and say the PM's prototype keeps tags on the page only. Its ninth prototype issue says v1 needs a real tag or a clear label. That rule is a conflict until you answer. The shared Chat prototype keeps the tag on the page and says so in the tag pane. A real tag writes to another part's record, so it waits for you. Which holds for v1? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.canvas-a-clean-export-takes-open-changes-as-proposed](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype a clean Word or PDF export puts every change that is still open in as Clavia proposed it, and leaves deleted words out. The dialog says "Open changes are applied as proposed; deleted text is left out." So a clean copy can hold wording the person never accepted, which canvas.r.nothing-changes-without-a-press-and-every-change-can-be-undone rules out. What does a clean export do with changes still open? If no answer: the PRD: it leaves them out, keeping the words as they were before the change, and the dialog says so.
- [q.canvas-a-tag-row-tells-two-requests-apart](../part-1-chat/canvas/00-about.md) (two-way door, open): The PM's fifth prototype issue: the tag list offered two requests both titled "Northwind Ltd — NDA", with nothing to choose between them, and she asked for a date, an owner or a status. In the shared Chat prototype a row shows the request's key, its title and its status, likely matches come first marked "Suggested" and then show no status, and an empty search says "No requests match." What does a row show? If no answer: the key and title, plus the date it was opened, its owner and its status, on every row, as the PM's fifth issue asks.
- [q.canvas-a-tagged-redline-shows-its-request](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Tag button reads the request's key once the redline is tagged, and the chat says "Tagged the redline to" the request. Asking in the chat to tag it works too: before any review it says "Run a review first, then I can tag the redline to a request."; with two matches it shows up to four to pick from. A new chat clears the tag. Is that how tagging shows? If no answer: as the shared Chat prototype does.
- [q.canvas-the-export-dialog-keys-and-states](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the Export dialog's title says what is exported (Export redline, Export memo, Export summary). Its button says "Download .docx", "Download PDF", "Tag to" the request, or "Choose a request" and is off until one is chosen. It reads "Preparing…" while the file is built. Cancel, the cross, Escape or a press outside close it, and Tab stays inside it. It says "Word document saved", "PDF saved", "Download cancelled" or "Couldn't build the file. Check your connection and try again." Is that how the dialog works? If no answer: as the shared Chat prototype does.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-edit-a-document-applying-by-words](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype proposals can be applied in words: "apply all", "next" (the oldest waiting one, saying how many are left), or "apply 2" and "skip 3" from the last list. A number not in the list says "I couldn't find that one in the last list." Is that what the chat takes? If no answer: as the shared Chat prototype does.
- [q.chat-thread-edit-a-document-the-comments-in-the-margin](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype an applied comment has Delete and Resolve. Resolved, it folds to "Resolved" with Reopen and its mark in the page fades. Delete takes the comment and its mark away. Pressing the mark opens its card, turning Show changes on. The margin is in clause order, proposals first, then comments, then changes. Is that how margin comments work? If no answer: as the shared Chat prototype does.
- [q.chat-thread-edit-a-document-the-proposals-card-in-the-chat](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype the reply holds a card of its own with the proposals: how many, how many applied and pending, and Apply all. Each row has its number, kind (Revise, New section, Comment), clause and a preview, with Skip and Apply; then "Applied" with View, or "Skipped". Apply all and Skip all show only when two or more wait, here and on the panel's bar. Is that the chat card? If no answer: as the shared Chat prototype does.
- [q.chat-thread-edit-a-document-what-the-first-reply-offers](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype when the first message holds more than "open it", the rest after "and" or "then" is taken as the first instruction. Otherwise the reply offers four follow-ups: a three-part edit, "Align the whole NDA with our playbook", a comment on one clause, and a change of quoted words. Is that what the first reply offers? If no answer: as the shared Chat prototype does.
- [q.chat-thread-edit-a-document-where-a-new-sections-words-come-from](../part-1-chat/chat-thread/edit-a-document.md) (two-way door, open): In the shared Chat prototype a new section takes its words from a list of ready clauses, or else a general sentence about following the law and the parties' own policies on the topic. It goes in after the last section, numbered next, marked "Drafted from chat". Where do a new section's words come from? If no answer: as the shared Chat prototype does.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
