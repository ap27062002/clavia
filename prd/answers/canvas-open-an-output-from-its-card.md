---
id: book.answer-canvas-open-an-output-from-its-card
kind: generated
title: What happens when someone does this: Press an output card under a reply to open its output beside the chat
status: generated
---

# What happens when: Press an output card under a reply to open its output beside the chat

Action `canvas.open-an-output-from-its-card`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/canvas/open-an-output-from-its-card.md](../part-1-chat/canvas/open-an-output-from-its-card.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the output's icon, title, type and formats, with an Open or Close toggle" on One reply (ours: not built yet. One card per output, under the reply's words. It is not today's screen.bot-turn.artifact-card, which opens a playbook or a request).
- **Where the code starts it:** `screen.bot-turn.output-card`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`).

Each output a reply made has one card under the reply: its icon, title, type and formats, and an Open or Close toggle. A press opens that output in the panel. The deal review pack's reply has a card for each of its outputs. A memo and an issues list also carry a redline card.

(from [part-1-chat/canvas/open-an-output-from-its-card.md](../part-1-chat/canvas/open-an-output-from-its-card.md))

## 2. Rules it follows

#### canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made · A card names only a thing that exists, and the agent makes none up
**The system shall** draw an artifact card only for a thing it has really made or really found, with an id that resolves, and **shall not** draw one for a kind it cannot open, for a thing it did not make, or for a name it invented, so a card the chat shows is always something the person can go to.
- Status: decided; open: q.canvas-which-card-kinds-open-beside-the-conversation; answered: q.chat-three-card-kinds-leave-the-chat.
- Example canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made: Given a person asks Clavia in a chat to summarise a contract it has not been given. When the turn comes back. Then no artifact card is drawn: there is no doc, so there is nothing to name; the turn says what it needs instead, and the person gives it; read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist.

#### canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces · The panel beside the chat is one of six surfaces, and every flow ends in one of them
**The system shall** open, beside a conversation, one of six panels and no other — a document editor, a table, a deck, an email, a calendar or an actionables inbox — so every flow ends the same way: a short answer in the chat, a card for each output, and the output itself open on the right, ready to edit, export, send or tag.
- Status: decided; open: q.canvas-what-context-shows-for-each-kind, q.canvas-the-deck-pages-and-keys, q.canvas-the-email-panel-fields-and-copy, q.canvas-what-an-email-a-job-drafts-holds, q.canvas-a-toast-says-what-a-press-did.
- Example canvas.lay-out-the-chat-and-the-panel.x.a-redline-opens-in-the-document-editor: Given a lawyer sends an NDA and the NDA playbook from the composer, in a window 1440 pixels wide. When the reply comes back and its redline card is pressed. Then the document editor opens on the right, one of the six and the one seven of the eleven jobs end in; the chat narrows to 30 per cent of the space beside the rail, and the editor takes the other 70; dragging the line towards the editor stops when each side has 50 per cent; dragging it back stops at 30 for the chat and 70 for the editor; pressing Expand hides the chat and gives the editor the whole window; pressing Close gives the chat its width back; read back: the conversation is unchanged either way, and the card still reopens the same editor.
- Example canvas.open-an-output-from-its-card.x.the-packs-four-cards-each-open-their-own: Given the deal review pack has been built from the Northwind redline, so its reply has four cards: the memo, the issues table, the deck and the email. When the lawyer presses the deck card, then the table card, then the deck card again. Then the deck opens in the panel, then the table takes its place, then the same deck opens again; each card shows its icon, title, type and formats, and Close while its own output is open; read back: the memo card still opens the memo, and the conversation holds the same four cards.

#### canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline · A memo and an issues list each carry a redline card, so every point can be traced to the change behind it
**When** a memo or an issues list is made from a document, **the system shall** put a redline card beside it, so every issue named can be followed back to the tracked change it came from.
- Status: decided.
- Example canvas.open-an-output-from-its-card.x.an-issue-is-traced-back-to-its-change: Given an issues list made from a reviewed NDA. When the lawyer wants to see the wording behind the third issue. Then the redline card sits beside the issues list and opens the review; the third issue leads to the tracked change it was drawn from; read back: every row of the table can be followed to a change in the redline, and none of them stands on nothing.

#### canvas.open-an-output-from-its-card.r.each-card-reopens-its-own-output · A press on an output card opens that card's own output, however many a conversation holds
**When** a person presses an output card under a reply, **the system shall** open that card's own output in the panel, even when the conversation holds several documents and outputs, so every card always leads to the same thing.
- Status: decided; open: q.chat-turn-an-output-card-opens-and-closes-its-output.
- Example canvas.open-an-output-from-its-card.x.the-packs-four-cards-each-open-their-own: Given the deal review pack has been built from the Northwind redline, so its reply has four cards: the memo, the issues table, the deck and the email. When the lawyer presses the deck card, then the table card, then the deck card again. Then the deck opens in the panel, then the table takes its place, then the same deck opens again; each card shows its icon, title, type and formats, and Close while its own output is open; read back: the memo card still opens the memo, and the conversation holds the same four cards.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [canvas.history.none](../part-1-chat/canvas/00-about.md): none: not one of them writes a history, audit, log or activity row anywhere, and the store has no history of its own either — each call replaces a value and the value before it is gone. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **copy**: n/a, it makes no record that could be copied.
- **deleted-link**: [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md). Answered question: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.
- **empty-input**: [canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made](../part-1-chat/canvas/open-an-output-from-its-card.md). Given a person asks Clavia in a chat to summarise a contract it has not been given. When the turn comes back. Then no artifact card is drawn: there is no doc, so there is nothing to name; the turn says what it needs instead, and the person gives it; read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist.
- **input-while-busy**: n/a, a press only opens an output; a second press on another card opens that one.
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

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md) (one-way door, answered): The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages. If no answer: wait.
- [q.canvas-a-toast-says-what-a-press-did](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype a short message shows at the bottom of the screen after many presses (saved, copied, marked done). It stays for about 2.6 seconds, a new one replaces the one showing, and a screen reader reads it without moving focus. Is that how these messages work? If no answer: one at a time, at the bottom, for about 2.6 seconds, read out politely, as the shared Chat prototype does.
- [q.canvas-the-deck-pages-and-keys](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the deck shows thumbnails down the side, a main slide, back and next buttons and a counter "1 / n". The left and right arrow keys move between slides and wrap around from the last to the first, but not while typing in a field. Download .pptx says "PowerPoint saved", or "Couldn't build the deck. Check your connection and try again." Is that how the deck works? If no answer: as the shared Chat prototype does.
- [q.canvas-the-email-panel-fields-and-copy](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype the email panel has To filled in, Cc empty with "Add people", Subject filled in, and a body the person can edit. A file chip under it says to attach the file from Export before sending. Send email opens the mail app and also copies the text, saying so. Copy copies To, Cc, Subject and body and says "Email copied. Paste it into your mail app." Is that the panel? Who really sends is q.chat-thread-a-job-email-is-really-sent. If no answer: as the shared Chat prototype does.
- [q.canvas-what-an-email-a-job-drafts-holds](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype each email a job drafts has its own subject and a short body: the high-risk points, or the first three when there are none (the pack); up to six issues and "…and N more" (an issues list); four points (a memo); dates in the next 120 days (the calendar). Each ends with the person's first name. When the job does not know the person it is for, To reads "Business owner" with no address, and it starts "Hi there,". Is that what a drafted email holds? If no answer: as the shared Chat prototype does.
- [q.canvas-what-context-shows-for-each-kind](../part-1-chat/canvas/00-about.md) (two-way door, open): In the shared Chat prototype Context shows something different for each kind of document. A redline: the playbook and its version, "N positions applied to" the file, and a row per position. An edited document: counts of tracked changes, open ones and comments. A summary or a memo: a line on where it came from. A comparison: a row per changed clause, Added, Deleted or Changed, with "N edits by" the other side. Is that what Context shows? If no answer: as the shared Chat prototype does, a list of positions for a redline and a short account for every other kind.
- [q.canvas-which-card-kinds-open-beside-the-conversation](../part-1-chat/canvas/00-about.md) (two-way door, open): Of the card kinds a bot turn can name, the canvas opens the playbook, the request, since the Templates request of 2026-11-26 the template, and since the Review tables request of 2026-11-30 the review table beside the conversation; a contract card navigates to its own page instead, which closes the canvas and the conversation with it. Asked about this on 2026-11-18 you answered the doc card half - the agent may not name a thing it did not make - and not this half. Put to the PM on 2026-11-18 she declined it and handed it to the developers: pm:answers.md "leave it to devs". The template half is now settled by Hitansh Chandra's request for the PM team (canvas.r.it-takes-four-of-the-six-kinds-a-turn-can-card). What is left is the contract card. Should a contract card open beside the conversation too? Until the developers settle it, today stands for the contract card: it navigates away and takes the canvas with it. If no answer: yes, a contract card opens in the canvas too, so nothing the chat points at costs the conversation.
- [q.chat-three-card-kinds-leave-the-chat](../part-1-chat/canvas/00-about.md) (two-way door, answered): A bot turn's artifact card can name five kinds of thing — playbook, template, contract, doc and request — and the canvas takes two of them. A card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and that navigation closes whatever canvas was open, so reading a template the chat just pointed at costs both the canvas and the conversation. A card for a doc is declared and never produced. Should all five open in the canvas? If no answer: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation.
- [q.chat-turn-an-output-card-opens-and-closes-its-output](../part-1-chat/chat-turn/00-about.md) (two-way door, open): In the shared Chat prototype pressing an output card opens its output in the panel, and pressing it again while that output is showing closes the panel. Enter does the same. Its label reads Open, and Close while its output is showing. The PM's seventh prototype issue says Close reads like dismissing the card. In a grid of four cards the label is hidden. What does the card say and do? If no answer: a press opens and closes the output, Enter does the same, and the label reads Open, and Hide panel while it is showing, so it does not read like dismissing the card, as the PM's seventh issue asks.

See also: [the canvas page](../part-1-chat/canvas/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
