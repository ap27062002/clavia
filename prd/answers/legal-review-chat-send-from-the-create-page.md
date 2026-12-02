---
id: book.answer-legal-review-chat-send-from-the-create-page
kind: generated
title: What happens when someone does this: Send from the Create page, which opens a new chat for the table
status: generated
---

# What happens when: Send from the Create page, which opens a new chat for the table

Action `legal-review-chat.send-from-the-create-page`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/send-from-the-create-page.md](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send, on once there is text or a chip" on New review table page (the Create page) (ours: the ask box's corner).
- **Where the code starts it:** `screen.review-create-page.send`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

New review table › Start from a template ends on the Create page, titled New review table: an ask box with chips
above its text for what was chosen (the template, documents from the Repository, files added), its + menu and Send
(dec.2026-12-02.new-review-table-has-two-ways). Start in chat no longer comes here: it opens the question-first Start in
chat page (legal-review-chat.send-from-the-question-page), and Start from the Repository is no longer a way to start.
Send is on once there is text or a chip. Send opens a new chat
with the person's words as its first message, or words made for them when there are chips only, and starts the table
start that fits: documents sent (legal-review-table.start-from-sent-documents), a search when there are words only
(legal-review-table.search-for-documents), or a template (legal-review-table.start-from-a-template). Leaving the page
keeps what was typed as a draft for that person. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/send-from-the-create-page.md](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md))

## 2. Rules it follows

#### legal-review-chat.send-from-the-create-page.r.chips-show-what-was-chosen · Chips above the text show what was chosen
**While** the Create page is open, **the system shall** show above the ask box's text one chip per template chosen, one chip N documents from the Repository for the Repository documents chosen, and one chip per added file; a chip's × (screen.review-create-page.chip-remove) takes it off.
- Status: decided.
- Example legal-review-chat.send-from-the-create-page.x.chips-only: Given Grace Coleman picked the NDA renewal template and 14 NDAs from the Repository; the chips read NDA renewal and 14 documents from the Repository. When Grace removes nothing, types nothing and presses Send. Then a new chat opens whose first message is Set up a review table from the NDA renewal template. with the 14 documents as chips; a table of 14 rows is made with the template's columns first (legal-review-table.start-from-a-template); read back: the chat is in Grace's History, and reopening it shows that first message with its chips.

#### legal-review-chat.send-from-the-create-page.r.the-create-page-refuses-other-types · The Create page refuses a file that is not PDF, DOC or DOCX
**If** a person adds a file that is not PDF, DOC or DOCX to the Create page's ask box (from its + menu, Upload files, SharePoint or Google Drive, or by dragging it onto the box), **then the system shall** refuse that file before it is uploaded, show no chip for it and say legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx; the PDF, DOC and DOCX files of the same pick or drop are added as chips.
- Status: decided.
- Example legal-review-chat.send-from-the-create-page.x.a-png-is-refused: Given Grace Coleman, a Legal Senior, is on the Create page with no chip. When she drags Brightline MSA.pdf and a PNG image of a signed page onto the ask box. Then the box says Only PDF, DOC and DOCX files can be added.; one chip shows, for Brightline MSA.pdf; the image is not uploaded and has no chip; read back: she presses Send; the new chat's first message holds Brightline MSA.pdf only, and the table has 1 row.

#### legal-review-chat.send-from-the-create-page.r.send-is-on-with-text-or-a-chip · Send is on once there is text or a chip
**While** the ask box on the Create page has no text other than spaces and no chip, **the system shall** keep Send (screen.review-create-page.send) off; it turns on once there is text or a chip.
- Status: decided.
- Example legal-review-chat.send-from-the-create-page.x.only-spaces: Given the Create page's ask box holds three spaces and no chip. When Grace looks at Send, then picks one template. Then Send is off with the spaces only; it turns on once the template's chip shows.
- Example legal-review-chat.send-from-the-create-page.x.chips-only: Given Grace Coleman picked the NDA renewal template and 14 NDAs from the Repository; the chips read NDA renewal and 14 documents from the Repository. When Grace removes nothing, types nothing and presses Send. Then a new chat opens whose first message is Set up a review table from the NDA renewal template. with the 14 documents as chips; a table of 14 rows is made with the template's columns first (legal-review-table.start-from-a-template); read back: the chat is in Grace's History, and reopening it shows that first message with its chips.

#### legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words · Send opens a new chat with the person's words, or words made for them
**When** a Legal person presses Send on the Create page, **the system shall** open a new chat with the person's words as its first message, the chips' documents sent with it; with chips only, the first message is made for them: legal-review-chat.send-from-the-create-page.t.from-the-template for one template, .t.from-the-templates for several, and .t.for-these-documents for Repository documents, with the documents as chips.
- Status: decided.
- Example legal-review-chat.send-from-the-create-page.x.chips-only: Given Grace Coleman picked the NDA renewal template and 14 NDAs from the Repository; the chips read NDA renewal and 14 documents from the Repository. When Grace removes nothing, types nothing and presses Send. Then a new chat opens whose first message is Set up a review table from the NDA renewal template. with the 14 documents as chips; a table of 14 rows is made with the template's columns first (legal-review-table.start-from-a-template); read back: the chat is in Grace's History, and reopening it shows that first message with its chips.
- Example legal-review-chat.send-from-the-create-page.x.words-and-files: Given Matt Rivera picked Start from a template, took the template's chip off, and added 6 PDFs from his computer on the Create page. When Matt types "find the notice period and governing law" and presses Send. Then a new chat opens with his words and the 6 files as its first message; a 6-row table opens beside it with Notice period and Governing law; read back: reopening the chat from History shows his words as the first message.

#### legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat · Which table start the send begins
**When** the new chat's first message is sent, **the system shall** start the table start that fits what was sent: documents added on the Create page, in the words or as chips (files, or N documents from the Repository from its + menu), start legal-review-table.start-from-sent-documents; words only start legal-review-table.search-for-documents, which searches the Repository and asks with its card; a template chip, or a template named in the words ("use my NDA renewal template"), starts legal-review-table.start-from-a-template, whose columns come first; a template with documents does both, the template's columns first; **if** that start is refused or fails, the chat stays with the first message, Clavia says I couldn't set up the table. with Try again, and the draft is cleared, since the message was sent.
- Status: decided.
- Example legal-review-chat.send-from-the-create-page.x.chips-only: Given Grace Coleman picked the NDA renewal template and 14 NDAs from the Repository; the chips read NDA renewal and 14 documents from the Repository. When Grace removes nothing, types nothing and presses Send. Then a new chat opens whose first message is Set up a review table from the NDA renewal template. with the 14 documents as chips; a table of 14 rows is made with the template's columns first (legal-review-table.start-from-a-template); read back: the chat is in Grace's History, and reopening it shows that first message with its chips.
- Example legal-review-chat.send-from-the-create-page.x.words-and-files: Given Matt Rivera picked Start from a template, took the template's chip off, and added 6 PDFs from his computer on the Create page. When Matt types "find the notice period and governing law" and presses Send. Then a new chat opens with his words and the 6 files as its first message; a 6-row table opens beside it with Notice period and Governing law; read back: reopening the chat from History shows his words as the first message.
- Example legal-review-chat.send-from-the-create-page.x.words-only: Given Grace took the template's chip off the Create page, so no chip is on it. When Grace types "all our DPAs" and presses Send. Then Clavia searches the Repository and asks Put these documents in a review table? before any table is made (legal-review-table.search-for-documents); read back: the new chat's first message is all our DPAs.

#### legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft · What was typed is kept as a draft until sent or cleared
**When** the person leaves the Create page by its back link (screen.review-create-page.back) or the navigation without sending, **the system shall** keep what they typed, with its chips, as a draft for that person in their browser, and show it in the ask box the next time they open the Create page, until it is sent or cleared; a chip whose template or document is gone by then is dropped from the draft.
- Status: decided.
- Example legal-review-chat.send-from-the-create-page.x.grace-leaves-and-comes-back: Given Grace typed "supplier MSAs renewing next year" on the Create page. When Grace presses ‹ Review Tables, signs out, signs in the next day and opens the Create page again. Then the ask box holds supplier MSAs renewing next year; read back: after she clears the box and leaves, the next opening shows an empty box.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md) · Which table start the send begins (decided).
- **changed-while-open**: n/a, the Create page shows no table; a template or document chosen and changed by someone else meanwhile is read when the table start runs.
- **copy**: n/a, a send makes a new chat; it copies nothing.
- **deleted-link**: [legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md) · What was typed is kept as a draft until sent or cleared (decided).
- **empty-input**: [legal-review-chat.send-from-the-create-page.r.send-is-on-with-text-or-a-chip](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md) · Send is on once there is text or a chip (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **part-done**: [legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md) · Which table start the send begins (decided).
- **read-cap**: n/a, it reads only the chips' names; the documents are read by the table start, up to its 10,000 (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.legal-people-only-non-legal-person](../conventions/review-table-chat.md) · Review-table work is for Legal people only (decided).
- **time**: [legal-review-chat.send-from-the-create-page.r.typed-words-are-kept-as-a-draft](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md) · What was typed is kept as a draft until sent or cleared (decided).
- **who-may**: [conv.review-table-chat.r.legal-people-only-non-legal-person](../conventions/review-table-chat.md) · Review-table work is for Legal people only (decided).

## 8. Where the screen says something else

- screen.review-create-page.send shows: Set up a review table from the <template> template.. What really happens: the first message made for a person who chose one template and typed nothing; the template's columns are added first (rule [legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md)).
- screen.review-create-page.send shows: Set up a review table from the <A> and <B> templates.. What really happens: the same for several templates; the request writes it …from the <A> and <B> templates. after the first message's opening words (rule [legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md)).
- screen.review-create-page.send shows: Set up a review table for these N documents from the Repository.. What really happens: the first message for Repository documents chosen with no words; the documents are its chips and become the rows (rule [legal-review-chat.send-from-the-create-page.r.send-opens-new-chat-person-words](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md)).

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.clavia-never-hangs-limit-100-columns](../conventions/review-table-chat.md) · At 100 columns or 10,000 documents, Clavia says so and stops (decided).
- [conv.review-table-chat.r.legal-people-only-non-legal-person](../conventions/review-table-chat.md) · Review-table work is for Legal people only (decided).

## 10. Open questions on the way

- [q.legal-review-chat-create-page-draft-where-kept](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md) (two-way door, answered): Where is the Create page's draft kept, and are its chips (templates, documents) kept with the words? What happens to a chip whose template or document is gone by the time the person comes back? If no answer: in the browser, for that person, words and chips; a chip whose template or document is gone is dropped from the draft.
- [q.legal-review-chat-create-page-send-stops-part-way](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md) (two-way door, answered): Send has made the new chat with its first message, but the table start it begins is refused or fails (or never answers). What does the person see, and is the Create page's draft still kept? If no answer: the chat stays with the first message, Clavia says it couldn't set up the table and offers Try again; the draft is cleared, as the message was sent.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
