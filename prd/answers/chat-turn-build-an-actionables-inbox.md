---
id: book.answer-chat-turn-build-an-actionables-inbox
kind: generated
title: What happens when someone does this: Build the actionables inbox a chat job asks for, beside the chat
status: generated
---

# What happens when: Build the actionables inbox a chat job asks for, beside the chat

Action `chat-turn.build-an-actionables-inbox`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/build-an-actionables-inbox.md](../part-1-chat/chat-turn/build-an-actionables-inbox.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the asks that mention the person, from every place they come from kind on What the panel beside the chat can be; the action Gather the asks that mention me, wherever they came from; the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 5 (5 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Clavia lays out the actionables inbox inside a chat reply, when the actionables job asks for one. It takes
the asks the job gathered, and opens them beside the chat: tiles, a chip for each source, and the asks
grouped by when they are due. Each ask has a quick action, Reply and a done tick. A follow-up in the chat
narrows it or replies to one ask, so chat-thread.ask starts it too.

**No other output is an inbox.** None of chat-turn.build-a-table,
chat-turn.build-a-deck, chat-turn.write-a-document or chat-turn.draft-an-email is an inbox: none groups
asks by when they are due, or has a done tick. What it is built as is the PM's question
q.chat-turn-calendar-and-inbox-are-built-as, asked once for the calendar and the inbox on
chat-turn.build-a-calendar.

What the whole job does stays on chat-thread.gather-my-actionables: which asks are gathered, from where,
and what the reply counts. A reply drafted from the inbox cites its clause too:
canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on asks it of every output.

(from [part-1-chat/chat-turn/build-an-actionables-inbox.md](../part-1-chat/chat-turn/build-an-actionables-inbox.md))

## 2. Rules it follows

#### chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat · The agent has a way to open an inbox beside the chat
**The system shall** give the Clavia agent a way to open the actionables inbox beside the chat, from the reply's card, built from the asks it hands over.
- Status: unknown; open: q.chat-turn-calendar-and-inbox-are-built-as, q.canvas-what-a-reload-keeps, q.chat-turn-where-an-output-is-kept, q.chat-turn-which-chat-shows-the-outputs.
- Example chat-turn.build-an-actionables-inbox.x.the-job-opens-its-inbox: Given the job gathered eleven asks for a lawyer: some from Slack, some from Gmail, one from Intake. When the reply comes back. Then the reply has a card for the inbox, and the inbox opens beside the chat; it is handed the eleven asks, each with its source, sender, channel, matter, words and due date; it shows those eleven and no others; read back: the agent's setup holds a way to open an inbox, and opening the card again shows the same eleven asks.

#### chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from · The inbox is given each ask with where it came from, and shows only those
**When** an inbox is built, **the system shall** hand it each ask the job gathered, with its source, who sent it, the channel, the matter, the words they used and when it is due, and the inbox **shall** show only those asks.
- Status: unknown; open: q.chat-turn-calendar-and-inbox-are-built-as.
- Example chat-turn.build-an-actionables-inbox.x.the-job-opens-its-inbox: Given the job gathered eleven asks for a lawyer: some from Slack, some from Gmail, one from Intake. When the reply comes back. Then the reply has a card for the inbox, and the inbox opens beside the chat; it is handed the eleven asks, each with its source, sender, channel, matter, words and due date; it shows those eleven and no others; read back: the agent's setup holds a way to open an inbox, and opening the card again shows the same eleven asks.

#### chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from · The inbox groups asks by when they are due, and every one says where it came from and what it says
**The system shall** show, in the actionables inbox, tiles counting what is there, a chip per source with its count, and the asks grouped by when they fall due — overdue, today, this week, later, and the ones that are only for information; and **shall** give every ask its source, who sent it, where they sent it, what matter it is about, the words they used, one action that starts the work, a way to reply and a way to mark it done.
- Status: unknown; open: q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-gather-my-actionables-what-each-due-group-holds, q.chat-thread-gather-my-actionables-what-the-tiles-count, q.chat-thread-gather-my-actionables-what-a-quick-action-starts, q.chat-thread-gather-my-actionables-undoing-a-done-tick, q.chat-thread-gather-my-actionables-narrowing-it-in-words, q.chat-thread-gather-my-actionables-snooze.
- Example chat-turn.build-an-actionables-inbox.x.an-ask-is-answered-from-the-inbox: Given the inbox holds asks gathered from the places the person is reachable, one of them a question about a contract. When they open that ask and reply to it. Then the ask sits in the group for when it is due, saying where it came from, who sent it, where, what matter, and the words they used; the draft answers out of that contract, naming the dates and the clause it rests on; copying it or posting it are both offered, and posting marks the ask done; read back: the ask reads as done afterwards, and the quote on it still matches the message it was gathered from.

#### chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask · A reply drafted from the inbox is grounded in the contract, and posting it marks the ask done
**When** a person replies to an ask from the inbox, **the system shall** draft the answer out of the contract it is about, naming the dates and the clause it rests on, **shall** let them copy it or post it where the ask came from, and **shall** mark the ask done once it is posted.
- Status: unknown; open: q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-gather-my-actionables-a-reply-to-an-email-ask.
- Example chat-turn.build-an-actionables-inbox.x.an-ask-is-answered-from-the-inbox: Given the inbox holds asks gathered from the places the person is reachable, one of them a question about a contract. When they open that ask and reply to it. Then the ask sits in the group for when it is due, saying where it came from, who sent it, where, what matter, and the words they used; the draft answers out of that contract, naming the dates and the clause it rests on; copying it or posting it are both offered, and posting marks the ask done; read back: the ask reads as done afterwards, and the quote on it still matches the message it was gathered from.

#### chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from · Post reply posts once, as the person, where the ask came from
**When** a person presses Post reply on an ask, **the system shall** post the drafted reply as it stands on the panel, once, in the thread or conversation the ask came from, under that person's own name and through their own account, and **shall** send nothing more on a second press.
- Status: unknown; open: q.chat-thread-gather-my-actionables-post-reply-as-the-person.
- Example chat-turn.build-an-actionables-inbox.x.a-reply-is-posted-once: Given an ask came from a Slack thread, and a reply grounded in its contract is drafted on the panel. When the lawyer presses Post reply, and then presses it again. Then the reply goes to that Slack thread once, under her own name, as it stood on the panel; the second press sends nothing more; read back: the Slack thread shows one reply from her, and the ask reads as done in the inbox.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- asks that mention the person, from every place they come from (kind.panel-surface.actionables-inbox): the asks that mention the person, from every place they come from kind on What the panel beside the chat can be. Home: [kind.panel-surface.actionables-inbox](../part-1-chat/kinds-panel-surface.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, an inbox is never copied; asking again gathers it again (q.chat-thread-gather-my-actionables-refreshing-the-inbox).
- **deleted-link**: [q.chat-thread-gather-my-actionables-the-ask-is-gone](../part-1-chat/chat-thread/gather-my-actionables.md). Open question: An ask is in the inbox, and the message or the contract behind it is deleted, or the person may no longer read it, before they reply or press Post reply. What does the inbox do?
- **empty-input**: [q.chat-thread-gather-my-actionables-nothing-waiting](../part-1-chat/chat-thread/gather-my-actionables.md). Open question: The job gathers no ask at all: nothing names the person in any place it reads. What does the person see?
- **outside**: [chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from](../part-1-chat/chat-turn/build-an-actionables-inbox.md) · Post reply posts once, as the person, where the ask came from (unknown; open: q.chat-thread-gather-my-actionables-post-reply-as-the-person).
- **outside-must-not-hold**: [q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app](../part-1-chat/chat-thread/gather-my-actionables.md). Open question: In the shared Chat prototype the inbox exports as CSV, whose Message column holds each sender's own words, or as a Markdown checklist, and "email me a digest" drafts an email to the person. The checklist and the digest hold Clavia's one-line ask, its source, the sender and the due date, not the message. All three take what other people asked out of the app. That is privacy, so it waits for you, and it is main. What may leave?
- **outside-value**: [chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from](../part-1-chat/chat-turn/build-an-actionables-inbox.md) · Post reply posts once, as the person, where the ask came from (unknown; open: q.chat-thread-gather-my-actionables-post-reply-as-the-person).
- **same-time**: [chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from](../part-1-chat/chat-turn/build-an-actionables-inbox.md) · Post reply posts once, as the person, where the ask came from (unknown; open: q.chat-thread-gather-my-actionables-post-reply-as-the-person).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from](../part-1-chat/chat-turn/build-an-actionables-inbox.md) · The inbox groups asks by when they are due, and every one says where it came from and what it says (unknown; open: q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-gather-my-actionables-what-each-due-group-holds, q.chat-thread-gather-my-actionables-what-the-tiles-count, q.chat-thread-gather-my-actionables-what-a-quick-action-starts, q.chat-thread-gather-my-actionables-undoing-a-done-tick, q.chat-thread-gather-my-actionables-narrowing-it-in-words, q.chat-thread-gather-my-actionables-snooze).
- **who-may**: [chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from](../part-1-chat/chat-turn/build-an-actionables-inbox.md) · The inbox is given each ask with where it came from, and shows only those (unknown; open: q.chat-turn-calendar-and-inbox-are-built-as).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md) (one-way door, open): In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-gather-my-actionables-post-reply-as-the-person](../part-1-chat/chat-thread/gather-my-actionables.md) (one-way door, open): Post reply sends words to real people in Slack or Gmail, under the lawyer's name. The PRD keeps "posting to Slack" out of v1, and also says "v1 needs real send, post and tag, or clear labels". For v1, does Post reply really post, as the person, in the thread the ask came from? If no answer: wait.
- [q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app](../part-1-chat/chat-thread/gather-my-actionables.md) (one-way door, open): In the shared Chat prototype the inbox exports as CSV, whose Message column holds each sender's own words, or as a Markdown checklist, and "email me a digest" drafts an email to the person. The checklist and the digest hold Clavia's one-line ask, its source, the sender and the due date, not the message. All three take what other people asked out of the app. That is privacy, so it waits for you, and it is main. What may leave? If no answer: wait.
- [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md) (one-way door, open): The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages. If no answer: wait.
- [q.chat-thread-gather-my-actionables-a-reply-to-an-email-ask](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype a reply to a Gmail ask opens as an email in the panel ("Re:" and the matter). A reply to a Slack, Clavia or Intake ask is a card with the words, Copy and Post reply. Asking to reply to all of them drafts the Slack, Clavia and Intake ones and leaves Gmail to ask for one by one. No match says "Which one? Name the person or the matter". Is that how replies are drafted? If no answer: as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-narrowing-it-in-words](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype the inbox can be narrowed in words: by source (emails means Gmail, comments means Clavia), by overdue, today or this week, by sender, or to where the person is tagged. The panel then says "showing" the filter with Show all. The reply lists what is left, or "Nothing open for" the filter. An empty view says "Nothing in this view." Is that how it narrows? If no answer: as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-nothing-waiting](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): The job gathers no ask at all: nothing names the person in any place it reads. What does the person see? If no answer: the reply says nothing is waiting for them, and the inbox opens with its tiles at 0.
- [q.chat-thread-gather-my-actionables-refreshing-the-inbox](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype the inbox says "updated" with the time it was gathered, and asking "what are my actionables" or "refresh" again gathers it again. Is that how it stays fresh? If no answer: it is gathered when asked, and says when, as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-snooze](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype an ask can be snoozed in words, to Monday, tomorrow or seven days on, and the reply says "Snoozed until" the day. Snoozing writes over the ask's due date. The PRD does not name snooze. Is it offered? If no answer: yes, as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-the-ask-is-gone](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): An ask is in the inbox, and the message or the contract behind it is deleted, or the person may no longer read it, before they reply or press Post reply. What does the inbox do? If no answer: the ask says its source is gone or no longer theirs to read, shows none of its words, and Post reply is off.
- [q.chat-thread-gather-my-actionables-undoing-a-done-tick](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype the tick marks an ask done and says "Marked done". A done ask shows "Done" with Undo, which opens it again. When every ask is done, only the Done group shows. Saying "mark … done" does the same. Is that how done works? If no answer: as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-what-a-quick-action-starts](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype an ask's quick action depends on its kind: Start review stages the contract with the playbook and sends it, Summarise, Check dates and Draft NDA send the matching job, and Open in DocuSign says it opens once DocuSign is connected. Saying "start the next one" starts the most urgent. Is that what a quick action starts? If no answer: it starts the matching job in the chat, as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-what-each-due-group-holds](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype "This week" means due within seven days, an ask with no due date goes in Later, each group heading shows its count, an empty group is hidden, and a Done group comes last. Due shows as "Overdue · was due", "Due today", "Due tomorrow" or the day. Is that how the groups work? If no answer: as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-what-the-tiles-count](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype the tiles are Overdue, Due today, Due this week and "Tagged and waiting on you", counting open asks only. The last counts asks that tag the person. Overdue turns red above 0. Each source chip counts its open asks. Is that what the tiles count? If no answer: as the shared Chat prototype does.
- [q.chat-turn-calendar-and-inbox-are-built-as](../part-1-chat/chat-turn/build-a-calendar.md) (two-way door, open): The renewal calendar (R-9.3) and the actionables inbox (R-10.3) are panels beside the chat. No platform artifact type is a calendar or an inbox: the types are HTML, Markdown, a sheet, PDF, Word, PowerPoint, an email, the document editor and a few others. The platform has an interactive HTML artifact the agent can build (Build_App), but it is switched off. Both panels need live actions: Open contract, Draft notice and Add to calendar on a date; Start review, Reply, Post reply and the done tick on an ask. A file the agent makes cannot run those. For v1, what are the calendar and the inbox built as? If no answer: a page of Legal Brain's own beside the chat, which the agent fills with what the job read.
- [q.chat-turn-which-chat-shows-the-outputs](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md) (two-way door, open): The platform's outputs can be shown two ways. Clavia keeps its own chat and shows each output beside it with the platform's one-output viewer, which the app has wrapped and no screen uses yet (fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"). Or Clavia's chat becomes the platform's own chat, which has its canvas beside it. Which do we build? If no answer: keep Clavia's own chat, and show each output beside it with the platform's one-output viewer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
