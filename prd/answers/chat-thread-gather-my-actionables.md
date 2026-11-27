---
id: book.answer-chat-thread-gather-my-actionables
kind: generated
title: What happens when someone does this: Gather the asks that mention me, wherever they came from
status: generated
---

# What happens when: Gather the asks that mention me, wherever they came from

Action `chat-thread.gather-my-actionables`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/gather-my-actionables.md](../part-1-chat/chat-thread/gather-my-actionables.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the gather the asks that mention the person, wherever they came from — the actionables inbox kind on The jobs Chat does, and the surface each one ends in; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 3 (2 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer asks what their actionables are. Clavia gathers the asks that mention them, from the places they can already read, and opens them in the actionables inbox, grouped by when they fall due. This is the job kind.chat-job.my-actionables. It takes no input: its pill stages nothing.

Every claim in a drafted reply names its clause (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on), and it is on its own action page.

Clavia lays out the inbox with chat-turn.build-an-actionables-inbox, which holds the inbox's own rules.
Its tiles, its source chips, its groups by due, Reply and Post reply are rules there. This page keeps only
what is about the job as a whole: which asks are gathered, from where, and what the reply counts.

(from [part-1-chat/chat-thread/gather-my-actionables.md](../part-1-chat/chat-thread/gather-my-actionables.md))

## 2. Rules it follows

#### chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start · The inbox's reply counts what is waiting, merges the same ask twice, and names where to start
**When** the asks are gathered, **the system shall** say how many are to do, how many are only for information, how many are overdue and how many fall today; **shall** merge asks that are the same thing arriving twice and say that one answer clears both; and **shall** name the few to start with.
- Status: decided; open: q.chat-thread-gather-my-actionables-the-follow-ups, q.chat-thread-gather-my-actionables-refreshing-the-inbox, q.chat-thread-gather-my-actionables-an-ask-that-became-a-request.
- Example chat-thread.build-a-renewal-calendar.x.a-calendar-reply-and-an-inbox-reply: Given a person asks for a renewal calendar, and then for their actionables; one contract's notice window closed last week, and the same review has been asked for in two places. When each reply comes back. Then the calendar's reply says how many renew themselves, what is due inside thirty days, the first few dates with the days left, and that one notice window has already gone; the inbox's reply counts what is to do, what is for information, what is overdue and what falls today; the review asked for twice is counted once, and the reply says one answer clears both; the reply names the few to start with; read back: the counts in each reply match what the panel shows when it opens.

#### chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read · The asks gathered are only the ones that person could already read, wherever they came from
**When** a person asks what is waiting for them, **the system shall** gather the asks that name them from the places they are reachable — the chat tool, their mail, the signing service, the front door and this app — and **shall** gather only what that person could already have read in each, so the inbox never shows anybody a message that was not theirs.
- Status: decided.
- Example chat-thread.gather-my-actionables.x.the-inbox-gathers-only-what-was-theirs: Given a lawyer is named in a message in a channel she is in, and in another in a channel she is not; a request in the front door is assigned to somebody else and names her nowhere. When she asks what her actionables are. Then the message from her own channel is gathered; the one from the channel she is not in is not, and nothing says it exists; the request that is not hers and does not name her is not gathered either; read back: every ask in the inbox can be traced to something she could have opened herself, in the place it came from.

#### chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection · Each outside place is read only through a connection to it, and a place with none is said
**When** the asks are gathered, **the system shall** read Slack, Gmail and DocuSign only through a connection to each, and Intake and Clavia inside the app; **when** a place has no connection, it **shall** gather from the others and say which place was not read.
- Status: unknown; open: q.chat-thread-gather-my-actionables-a-place-not-connected, q.chat-thread-gather-my-actionables-whose-connection-reads.
- Example chat-thread.gather-my-actionables.x.a-place-is-not-connected: Given a lawyer has asks waiting in Slack and in Gmail, and there is no Gmail connection. When she asks what her actionables are. Then nothing is read from Gmail; no ask in the inbox came from Gmail; read back: every ask in the inbox came from a place that has a connection.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows): **While** a reply in an open conversation of the chat store is still running, **when** somebody sends a message from the box docked under it, **then the system shall** refuse to take it, leave what they typed in the box, and say that Clavia is still answering.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- gather the asks that mention the person, wherever they came from — the actionables inbox (kind.chat-job.my-actionables): the gather the asks that mention the person, wherever they came from — the actionables inbox kind on The jobs Chat does, and the surface each one ends in. Home: [kind.chat-job.my-actionables](../part-1-chat/kinds-chat-job.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-gather-my-actionables-the-ask-is-gone](../part-1-chat/chat-thread/gather-my-actionables.md). Open question: An ask is in the inbox, and the message or the contract behind it is deleted, or the person may no longer read it, before they reply or press Post reply. What does the inbox do?
- **empty-input**: n/a, the job takes no input. Its pill stages nothing, and the prompt names no file.
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **outside**: [chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection](../part-1-chat/chat-thread/gather-my-actionables.md) · Each outside place is read only through a connection to it, and a place with none is said (unknown; open: q.chat-thread-gather-my-actionables-a-place-not-connected, q.chat-thread-gather-my-actionables-whose-connection-reads).
- **outside-must-not-hold**: [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md). Open question: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
- **outside-value**: [chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from](../part-1-chat/chat-turn/build-an-actionables-inbox.md) · Post reply posts once, as the person, where the ask came from (unknown; open: q.chat-thread-gather-my-actionables-post-reply-as-the-person).
- **read-cap**: [q.chat-thread-gather-my-actionables-how-many-asks](../part-1-chat/chat-thread/gather-my-actionables.md). Open question: The job reads the asks that mention the person across five places. Does it stop at some number, and what does the person see past it?
- **same-time**: [chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from](../part-1-chat/chat-turn/build-an-actionables-inbox.md) · Post reply posts once, as the person, where the ask came from (unknown; open: q.chat-thread-gather-my-actionables-post-reply-as-the-person).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from](../part-1-chat/chat-turn/build-an-actionables-inbox.md) · The inbox groups asks by when they are due, and every one says where it came from and what it says (unknown; open: q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-gather-my-actionables-what-each-due-group-holds, q.chat-thread-gather-my-actionables-what-the-tiles-count, q.chat-thread-gather-my-actionables-what-a-quick-action-starts, q.chat-thread-gather-my-actionables-undoing-a-done-tick, q.chat-thread-gather-my-actionables-narrowing-it-in-words, q.chat-thread-gather-my-actionables-snooze).
- **who-may**: [chat-thread.gather-my-actionables.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read](../part-1-chat/chat-thread/gather-my-actionables.md) · The asks gathered are only the ones that person could already read, wherever they came from (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from](../part-1-chat/chat-turn/build-an-actionables-inbox.md) · Post reply posts once, as the person, where the ask came from (unknown; open: q.chat-thread-gather-my-actionables-post-reply-as-the-person).
- [chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from](../part-1-chat/chat-turn/build-an-actionables-inbox.md) · The inbox groups asks by when they are due, and every one says where it came from and what it says (unknown; open: q.chat-turn-calendar-and-inbox-are-built-as, q.chat-thread-gather-my-actionables-what-each-due-group-holds, q.chat-thread-gather-my-actionables-what-the-tiles-count, q.chat-thread-gather-my-actionables-what-a-quick-action-starts, q.chat-thread-gather-my-actionables-undoing-a-done-tick, q.chat-thread-gather-my-actionables-narrowing-it-in-words, q.chat-thread-gather-my-actionables-snooze).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-gather-my-actionables-post-reply-as-the-person](../part-1-chat/chat-thread/gather-my-actionables.md) (one-way door, open): Post reply sends words to real people in Slack or Gmail, under the lawyer's name. The PRD keeps "posting to Slack" out of v1, and also says "v1 needs real send, post and tag, or clear labels". For v1, does Post reply really post, as the person, in the thread the ask came from? If no answer: wait.
- [q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app](../part-1-chat/chat-thread/gather-my-actionables.md) (one-way door, open): In the shared Chat prototype the inbox exports as CSV, whose Message column holds each sender's own words, or as a Markdown checklist, and "email me a digest" drafts an email to the person. The checklist and the digest hold Clavia's one-line ask, its source, the sender and the due date, not the message. All three take what other people asked out of the app. That is privacy, so it waits for you, and it is main. What may leave? If no answer: wait.
- [q.chat-thread-gather-my-actionables-whose-connection-reads](../part-1-chat/chat-thread/gather-my-actionables.md) (one-way door, open): The job may show only what the person could read in each place. DocuSign is the organization's connection, and Intake part 2 reads Slack across every channel the business talks in. A shared connection reads more than one person may see. Whose connection reads each place, and how is a shared one kept to what this person may read? That is privacy, so it waits for you, and it is main. If no answer: wait.
- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-gather-my-actionables-a-place-not-connected](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): The job reads Slack, Gmail and DocuSign through a connection to each. The book makes DocuSign the organization's connection. You kept only SharePoint, Outlook and DocuSign on Connectors, so a Slack or Gmail connection means reopening that answer. When one of the three has no connection, what does the person see? If no answer: the inbox gathers from the places that are connected, and the reply and that place's chip say it is not connected.
- [q.chat-thread-gather-my-actionables-a-reply-to-an-email-ask](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype a reply to a Gmail ask opens as an email in the panel ("Re:" and the matter). A reply to a Slack, Clavia or Intake ask is a card with the words, Copy and Post reply. Asking to reply to all of them drafts the Slack, Clavia and Intake ones and leaves Gmail to ask for one by one. No match says "Which one? Name the person or the matter". Is that how replies are drafted? If no answer: as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-an-ask-that-became-a-request](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): Intake part 2 turns an ask in Slack or Gmail into a request in Intake. When one ask makes two requests there, you said legal joins or cancels one by hand (q.intake-channels-the-same-ask-twice). This job reads both Slack or Gmail and Intake, so the same ask can reach it twice: as the message and as the request made from it. The reply merges "duplicates". Is a message and the request made from it one ask? If no answer: yes: they are one ask, counted once, and it opens the request.
- [q.chat-thread-gather-my-actionables-how-many-asks](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): The job reads the asks that mention the person across five places. Does it stop at some number, and what does the person see past it? If no answer: it reads every open ask that mentions the person, however many, and the counts in the reply cover all of them.
- [q.chat-thread-gather-my-actionables-narrowing-it-in-words](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype the inbox can be narrowed in words: by source (emails means Gmail, comments means Clavia), by overdue, today or this week, by sender, or to where the person is tagged. The panel then says "showing" the filter with Show all. The reply lists what is left, or "Nothing open for" the filter. An empty view says "Nothing in this view." Is that how it narrows? If no answer: as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-nothing-waiting](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): The job gathers no ask at all: nothing names the person in any place it reads. What does the person see? If no answer: the reply says nothing is waiting for them, and the inbox opens with its tiles at 0.
- [q.chat-thread-gather-my-actionables-refreshing-the-inbox](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype the inbox says "updated" with the time it was gathered, and asking "what are my actionables" or "refresh" again gathers it again. Is that how it stays fresh? If no answer: it is gathered when asked, and says when, as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-snooze](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype an ask can be snoozed in words, to Monday, tomorrow or seven days on, and the reply says "Snoozed until" the day. Snoozing writes over the ask's due date. The PRD does not name snooze. Is it offered? If no answer: yes, as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-the-ask-is-gone](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): An ask is in the inbox, and the message or the contract behind it is deleted, or the person may no longer read it, before they reply or press Post reply. What does the inbox do? If no answer: the ask says its source is gone or no longer theirs to read, shows none of its words, and Post reply is off.
- [q.chat-thread-gather-my-actionables-the-follow-ups](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype the inbox's reply offers: reply to one ask, start one review, show only one source, what is due today, and email me a digest. Are those the follow-ups? If no answer: as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-undoing-a-done-tick](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype the tick marks an ask done and says "Marked done". A done ask shows "Done" with Undo, which opens it again. When every ask is done, only the Done group shows. Saying "mark … done" does the same. Is that how done works? If no answer: as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-what-a-quick-action-starts](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype an ask's quick action depends on its kind: Start review stages the contract with the playbook and sends it, Summarise, Check dates and Draft NDA send the matching job, and Open in DocuSign says it opens once DocuSign is connected. Saying "start the next one" starts the most urgent. Is that what a quick action starts? If no answer: it starts the matching job in the chat, as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-what-each-due-group-holds](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype "This week" means due within seven days, an ask with no due date goes in Later, each group heading shows its count, an empty group is hidden, and a Done group comes last. Due shows as "Overdue · was due", "Due today", "Due tomorrow" or the day. Is that how the groups work? If no answer: as the shared Chat prototype does.
- [q.chat-thread-gather-my-actionables-what-the-tiles-count](../part-1-chat/chat-thread/gather-my-actionables.md) (two-way door, open): In the shared Chat prototype the tiles are Overdue, Due today, Due this week and "Tagged and waiting on you", counting open asks only. The last counts asks that tag the person. Overdue turns red above 0. Each source chip counts its open asks. Is that what the tiles count? If no answer: as the shared Chat prototype does.
- [q.chat-turn-calendar-and-inbox-are-built-as](../part-1-chat/chat-turn/build-a-calendar.md) (two-way door, open): The renewal calendar (R-9.3) and the actionables inbox (R-10.3) are panels beside the chat. No platform artifact type is a calendar or an inbox: the types are HTML, Markdown, a sheet, PDF, Word, PowerPoint, an email, the document editor and a few others. The platform has an interactive HTML artifact the agent can build (Build_App), but it is switched off. Both panels need live actions: Open contract, Draft notice and Add to calendar on a date; Start review, Reply, Post reply and the done tick on an ask. A file the agent makes cannot run those. For v1, what are the calendar and the inbox built as? If no answer: a page of Legal Brain's own beside the chat, which the agent fills with what the job read.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
