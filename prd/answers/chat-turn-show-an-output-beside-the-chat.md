---
id: book.answer-chat-turn-show-an-output-beside-the-chat
kind: generated
title: What happens when someone does this: Show an output beside the chat, in the platform's viewer inside Clavia's own chat
status: generated
---

# What happens when: Show an output beside the chat, in the platform's viewer inside Clavia's own chat

Action `chat-turn.show-an-output-beside-the-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/show-an-output-beside-the-chat.md](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** Clavia (agent); the action Build the issues table a chat job asks for, as the platform's own table beside the chat; the action Build the deck a chat job asks for, as the platform's own deck beside the chat; the action Write the memo or document a chat job asks for, as the platform's own document beside the chat; the action Draft the email a chat job asks for, as the platform's own email draft beside the chat.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A table, a deck, a document or an email opens on the right of the conversation.
When each one opens is its own page's rule: the pack opens its memo by itself, and the other three wait
for their cards (chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor,
chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer). The output is
the platform's own record, so the platform's own viewer shows it. The app already wraps that viewer
(fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"), and no
screen uses the wrapper yet. This action is the one piece of work that puts it on Clavia's chat screen and
makes sure the agent's capability that shows an output is on. It has one check per viewer: the document, the
table, the deck and the email (section 3). How the chat and the panel share the width is
canvas.lay-out-the-chat-and-the-panel. Each output action says when it opens and
what its own viewer does; this action is only the place and the viewer.

Today a card opens beside the chat only for a playbook or a request (chat-turn.c.card-opens-beside-the-chat).
The calendar and the inbox are not platform artifacts, so they are not shown this way: what they are built
as is q.chat-turn-calendar-and-inbox-are-built-as.

(from [part-1-chat/chat-turn/show-an-output-beside-the-chat.md](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md))

## 2. Rules it follows

#### chat-turn.show-an-output-beside-the-chat.r.the-agent-may-show-an-output · The agent has the capability that shows an output beside the chat switched on
**The system shall** switch on, on the Clavia agent, the platform's capability that shows an output beside the chat, so each output a reply builds can be opened from its card.
- Status: decided.
- Example chat-turn.show-an-output-beside-the-chat.x.the-pack-opens-its-memo-beside-the-chat: Given a redline with nine changes, and the Clavia agent saved with the capability that shows an output switched on. When Ana asks for the deal review pack. Then the memo opens by itself on the right of Ana's conversation, in the platform's viewer, and the conversation stays on the left; Ana closes it, then presses the deck's card, and the deck opens in the same place; read back: the open viewer shows the deck by the record id its card holds.

#### chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat · An output that opens beside the chat opens in the platform's viewer, on the right of Clavia's own chat
**When** an output opens beside the chat, **the system shall** show it in the platform's one-output viewer, on the right of Clavia's own conversation, by the output's record id, with a close button that gives the conversation its full width back. When each output opens, and from which card, is its own page's rule.
- Status: unknown; open: q.chat-turn-which-chat-shows-the-outputs, q.chat-turn-where-an-output-is-kept, q.canvas-what-a-reload-keeps.
- Example chat-turn.show-an-output-beside-the-chat.x.the-pack-opens-its-memo-beside-the-chat: Given a redline with nine changes, and the Clavia agent saved with the capability that shows an output switched on. When Ana asks for the deal review pack. Then the memo opens by itself on the right of Ana's conversation, in the platform's viewer, and the conversation stays on the left; Ana closes it, then presses the deck's card, and the deck opens in the same place; read back: the open viewer shows the deck by the record id its card holds.
- Example chat-turn.show-an-output-beside-the-chat.x.the-document-viewer: Given a memo the pack wrote, saved as a platform record, with its card under the reply. When Ana presses its card. Then the memo opens in the platform's document viewer, on the right of the conversation, and Ana can read and edit it there; the conversation stays on the left, and Close gives it the full width back; read back: the open viewer shows the record by the id its card holds, and pressing the card again opens the same record.
- Example chat-turn.show-an-output-beside-the-chat.x.the-table-viewer: Given the pack's issues table, saved as a platform record, with its card under the reply. When Ana presses its card. Then the table opens in the platform's table viewer, with its rows and columns; the conversation stays on the left, and Close gives it the full width back; read back: the open viewer shows the record by the id its card holds, and pressing the card again opens the same record.
- Example chat-turn.show-an-output-beside-the-chat.x.the-deck-viewer: Given the pack's five-slide deck, saved as a platform record, with its card under the reply. When Ana presses its card. Then the deck opens in the platform's deck viewer, one slide at a time, with its slides to page through; the conversation stays on the left, and Close gives it the full width back; read back: the open viewer shows the record by the id its card holds, and pressing the card again opens the same record.
- Example chat-turn.show-an-output-beside-the-chat.x.the-email-viewer: Given the pack's email to Northwind, saved as a platform record, with its card under the reply. When Ana presses its card. Then the email draft opens in the platform's email viewer, with its To, Subject and body; the conversation stays on the left, and Close gives it the full width back; read back: the open viewer shows the record by the id its card holds, and pressing the card again opens the same record.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is stored, so nothing is copied.
- **deleted-link**: [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md). Open question: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.
- **empty-input**: [canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made](../part-1-chat/canvas/open-an-output-from-its-card.md). Given a person asks Clavia in a chat to summarise a contract it has not been given. When the turn comes back. Then no artifact card is drawn: there is no doc, so there is nothing to name; the turn says what it needs instead, and the person gives it; read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist.
- **outside**: n/a, it shows a record of the platform inside the app, and sends nothing out.
- **read-cap**: n/a, it reads one record by its id.
- **same-time**: [chat-turn.show-an-output-beside-the-chat.r.an-output-opens-in-the-wrapped-viewer-in-clavias-chat](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md) · An output that opens beside the chat opens in the platform's viewer, on the right of Clavia's own chat (unknown; open: q.chat-turn-which-chat-shows-the-outputs, q.chat-turn-where-an-output-is-kept, q.canvas-what-a-reload-keeps).
- **server-check**: [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md). Open question: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md). Open question: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md) (one-way door, open): In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep? If no answer: wait.
- [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md) (one-way door, open): The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages. If no answer: wait.
- [q.chat-turn-which-chat-shows-the-outputs](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md) (two-way door, open): The platform's outputs can be shown two ways. Clavia keeps its own chat and shows each output beside it with the platform's one-output viewer, which the app has wrapped and no screen uses yet (fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"). Or Clavia's chat becomes the platform's own chat, which has its canvas beside it. Which do we build? If no answer: keep Clavia's own chat, and show each output beside it with the platform's one-output viewer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
