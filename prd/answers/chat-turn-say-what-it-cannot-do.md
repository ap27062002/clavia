---
id: book.answer-chat-turn-say-what-it-cannot-do
kind: generated
title: What happens when someone does this: Say everything it cannot do once, together, and get on with the rest
status: generated
---

# What happens when: Say everything it cannot do once, together, and get on with the rest

Action `chat-turn.say-what-it-cannot-do`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/say-what-it-cannot-do.md](../part-1-chat/chat-turn/say-what-it-cannot-do.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Where some of what Clavia was given cannot be read — a locked file, a scan, an archive it has to
open first, something it cannot tell the kind of, something that is not ours to mark up — it says
all of it in one message, before any question, and carries on with everything else. Only the
blocked parts wait. There is never one question per file.

**Nothing of this is built**, and the file names, counts and kinds in her PRD are sample data. What
then happens to each blocked thing belongs to the flow that was given it: a locked file to
chat-thread.unlock-a-locked-file, an archive and the batch's own list to
chat-thread.redline-a-batch, and a scan, which is read as far as it can be and ends in an issues
memo rather than a redline, to chat-thread.redline-a-batch.r.a-scan-ends-in-an-issues-memo. This
page is the one message that names them all.

(from [part-1-chat/chat-turn/say-what-it-cannot-do.md](../part-1-chat/chat-turn/say-what-it-cannot-do.md))

## 2. Rules it follows

#### chat-turn.say-what-it-cannot-do.r.said-once-together-and-never-one-question-per-file · Everything blocked is said once, together, and never asked file by file
**When** some of what a turn was given cannot be read, **the system shall** say all of it in one message before any question, and **shall not** raise a question or a message for each blocked thing on its own.
- Status: decided.
- Example chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message: Given one turn given an archive, a scan, a locked file and an invoice, among documents it can read. When the reading finishes. Then one message says all four, before any question; it names each one, says what is wrong with it, and says what becomes of it: the archive opened and counted, the scan read as far as it can be, the locked file waiting for its password, the invoice left out as not ours to mark up with a way to put it back; no question is raised for any of them yet, and none of them is asked about on its own; nothing is drafted from any of them.

#### chat-turn.say-what-it-cannot-do.r.only-the-blocked-parts-wait · Only the blocked parts wait, and the rest of the work goes on
**While** something it was given is blocked, **the system shall** carry on with everything that is not, and **shall** hold only the blocked parts.
- Status: decided.
- Example chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message: Given one turn given an archive, a scan, a locked file and an invoice, among documents it can read. When the reading finishes. Then one message says all four, before any question; it names each one, says what is wrong with it, and says what becomes of it: the archive opened and counted, the scan read as far as it can be, the locked file waiting for its password, the invoice left out as not ours to mark up with a way to put it back; no question is raised for any of them yet, and none of them is asked about on its own; nothing is drafted from any of them.
- Example chat-turn.say-what-it-cannot-do.x.the-rest-runs-while-one-file-waits: Given three documents it can read and one locked file. When the message has been said. Then the three it can read go on through their own reading and redlines; only the locked one waits, on its own card; a password that is never given leaves the three finished and the locked one handed back.

#### chat-turn.say-what-it-cannot-do.r.each-blocked-thing-is-named-with-what-is-wrong-with-it · Each blocked thing is named, with what is wrong with it and what becomes of it
**When** the message is written, **the system shall** name each blocked thing, say what is wrong with it, and say what will become of it: left out, handed back, read as far as it can be, or waiting on something the person does.
- Status: decided.
- Example chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message: Given one turn given an archive, a scan, a locked file and an invoice, among documents it can read. When the reading finishes. Then one message says all four, before any question; it names each one, says what is wrong with it, and says what becomes of it: the archive opened and counted, the scan read as far as it can be, the locked file waiting for its password, the invoice left out as not ours to mark up with a way to put it back; no question is raised for any of them yet, and none of them is asked about on its own; nothing is drafted from any of them.

#### chat-turn.say-what-it-cannot-do.r.something-left-out-can-be-put-back-by-the-person · Something left out as not ours to mark up can be put back by the person
**While** something has been left out because it is not ours to mark up, **the system shall** leave the person a way to put it back.
- Status: decided.
- Example chat-turn.say-what-it-cannot-do.x.an-invoice-is-left-out-and-can-be-put-back: Given an invoice and an agreement between two other parties among the documents given. When the message has been said. Then both are named and left out, each with its reason; the person can put either back, and the work then treats it as one of theirs to mark up.
- Example chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message: Given one turn given an archive, a scan, a locked file and an invoice, among documents it can read. When the reading finishes. Then one message says all four, before any question; it names each one, says what is wrong with it, and says what becomes of it: the archive opened and counted, the scan read as far as it can be, the locked file waiting for its password, the invoice left out as not ours to mark up with a way to put it back; no question is raised for any of them yet, and none of them is asked about on its own; nothing is drafted from any of them.

#### chat-turn.say-what-it-cannot-do.r.an-archive-is-opened-and-counted-before-anything-runs · An archive or a folder is opened and counted before anything in it runs
**If** what was given is an archive or a folder, **then the system shall** open it, count what is inside, say the count, and ask before running any of it.
- Status: decided.
- Example chat-turn.say-what-it-cannot-do.x.an-archive-is-counted-and-asked-about: Given an archive holding several documents, attached with one of them also attached on its own. When the message has been said. Then the archive has been opened and what is inside it counted, and the count is said; nothing inside it has been run; a question asks whether to run what it can read or only the one that was attached.
- Example chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message: Given one turn given an archive, a scan, a locked file and an invoice, among documents it can read. When the reading finishes. Then one message says all four, before any question; it names each one, says what is wrong with it, and says what becomes of it: the archive opened and counted, the scan read as far as it can be, the locked file waiting for its password, the invoice left out as not ours to mark up with a way to put it back; no question is raised for any of them yet, and none of them is asked about on its own; nothing is drafted from any of them.

#### chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card · A locked file is named in this message and its password asked for on its own card afterwards
**When** a locked file is among what was given, **the system shall** name it in this one message with the rest, and **shall** ask for its password afterwards on a card of its own rather than here.
- Status: decided.
- Example chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message: Given one turn given an archive, a scan, a locked file and an invoice, among documents it can read. When the reading finishes. Then one message says all four, before any question; it names each one, says what is wrong with it, and says what becomes of it: the archive opened and counted, the scan read as far as it can be, the locked file waiting for its password, the invoice left out as not ours to mark up with a way to put it back; no question is raised for any of them yet, and none of them is asked about on its own; nothing is drafted from any of them.
- Example chat-turn.say-what-it-cannot-do.x.the-rest-runs-while-one-file-waits: Given three documents it can read and one locked file. When the message has been said. Then the three it can read go on through their own reading and redlines; only the locked one waits, on its own card; a password that is never given leaves the three finished and the locked one handed back.

#### chat-turn.say-what-it-cannot-do.r.a-link-it-cannot-open-is-never-drafted-from · Something it was not allowed to read is never drafted from
**If** Clavia could not read something it was given, **then the system shall** draft nothing from it and **shall** say so rather than work from what the address or the file name suggests.
- Status: decided.
- Example chat-turn.say-what-it-cannot-do.x.nothing-is-drafted-from-what-was-not-read: Given a link whose file Clavia was not allowed to open, named as if it were a template. When the person asks for a draft from it. Then nothing is drafted from it; the message says it could not read it, and nothing is inferred from its name or its address; a file the person uploads instead is read and drafted from.
- Example chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message: Given one turn given an archive, a scan, a locked file and an invoice, among documents it can read. When the reading finishes. Then one message says all four, before any question; it names each one, says what is wrong with it, and says what becomes of it: the archive opened and counted, the scan read as far as it can be, the locked file waiting for its password, the invoice left out as not ours to mark up with a way to put it back; no question is raised for any of them yet, and none of them is asked about on its own; nothing is drafted from any of them.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, the message is never copied; one turn writes one of them.
- **deleted-link**: [chat-turn.say-what-it-cannot-do.r.a-link-it-cannot-open-is-never-drafted-from](../part-1-chat/chat-turn/say-what-it-cannot-do.md) · Something it was not allowed to read is never drafted from (decided).
- **empty-input**: [chat-turn.say-what-it-cannot-do.x.four-blocked-things-in-one-message](../part-1-chat/chat-turn/say-what-it-cannot-do.md). Given one turn given an archive, a scan, a locked file and an invoice, among documents it can read. When the reading finishes. Then one message says all four, before any question; it names each one, says what is wrong with it, and says what becomes of it: the archive opened and counted, the scan read as far as it can be, the locked file waiting for its password, the invoice left out as not ours to mark up with a way to put it back; no question is raised for any of them yet, and none of them is asked about on its own; nothing is drafted from any of them.
- **outside**: n/a, it says what it could not read and sends nothing. A source behind a connector is the gate's instead (chat-turn.gate-a-source.r.the-live-connection-is-checked-before-every-read).
- **outside-must-not-hold**: [q.chat-asks-work-log-what-a-step-may-name](../part-1-chat/chat-turn/show-the-work-log.md). Answered question: A step names the file it read and counts what it found. Her open decision 6 says a person may only redline documents they can already open. May a step name a file, a channel, a thread or a person the reader may not themselves open, when the agent reached it through a connected account that can?
- **outside-value**: n/a, nothing goes out of the app from this message.
- **read-cap**: [chat-turn.say-what-it-cannot-do.x.an-archive-is-counted-and-asked-about](../part-1-chat/chat-turn/say-what-it-cannot-do.md). Given an archive holding several documents, attached with one of them also attached on its own. When the message has been said. Then the archive has been opened and what is inside it counted, and the count is said; nothing inside it has been run; a question asks whether to run what it can read or only the one that was attached.
- **same-time**: [chat-turn.say-what-it-cannot-do.x.the-rest-runs-while-one-file-waits](../part-1-chat/chat-turn/say-what-it-cannot-do.md). Given three documents it can read and one locked file. When the message has been said. Then the three it can read go on through their own reading and redlines; only the locked one waits, on its own card; a password that is never given leaves the three finished and the locked one handed back.
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing here turns on the time; a blocked thing is blocked whenever it is given.
- **who-may**: [q.chat-asks-work-log-what-a-step-may-name](../part-1-chat/chat-turn/show-the-work-log.md). Answered question: A step names the file it read and counts what it found. Her open decision 6 says a person may only redline documents they can already open. May a step name a file, a channel, a thread or a person the reader may not themselves open, when the agent reached it through a connected account that can?

## 8. Where the screen says something else

- screen.list-card.row shows: something left out is yours to put back. What really happens: the person ticks its row on the list card and it joins the work; where no list card is drawn there is no control that does this yet (rule [chat-turn.say-what-it-cannot-do.r.something-left-out-can-be-put-back-by-the-person](../part-1-chat/chat-turn/say-what-it-cannot-do.md)).
- screen.bot-turn shows: a locked file is named and handed back. What really happens: today nothing asks for its password: the file leaves the run, which is what flow 59 is specified to replace. Since dec.2026-12-02.a-locked-file-is-asked-for-its-password the rule it sits under is settled for every surface that takes a file, so these words are what the product does until that flow is built, and not what the book asks for (rule [chat-turn.say-what-it-cannot-do.r.a-locked-file-is-named-in-the-message-and-asked-for-on-its-own-card](../part-1-chat/chat-turn/say-what-it-cannot-do.md)).

## 9. Rules on other pages that decide part of this

- [chat-turn.gate-a-source.r.the-live-connection-is-checked-before-every-read](../part-1-chat/chat-turn/gate-a-source.md) · Before every read, the live connection for that provider is checked (decided).

## 10. Open questions on the way

- [q.chat-asks-cannot-do-which-surfaces-the-unlock-card-reaches](../part-1-chat/chat-turn/say-what-it-cannot-do.md) (one-way door, answered): Her new rule 4 and her open decision 2 reverse never ask for a password: a locked file gets its own card with a masked field. Her templates ruling of 2026-11-26 leaves a locked file out and offers no way to bring it back in that chat. Which surfaces does the unlock card reach? If no answer: wait.
- [q.chat-asks-work-log-what-a-step-may-name](../part-1-chat/chat-turn/show-the-work-log.md) (one-way door, answered): A step names the file it read and counts what it found. Her open decision 6 says a person may only redline documents they can already open. May a step name a file, a channel, a thread or a person the reader may not themselves open, when the agent reached it through a connected account that can? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-asks-cannot-do-how-something-left-out-is-put-back](../part-1-chat/chat-turn/say-what-it-cannot-do.md) (two-way door, open): Something left out as not ours to mark up is the person's to put back. Her PRD says that is done by ticking its row, which is a row of the list card. A single document, or a batch whose pairing was plain, has no list card. How is it put back then? If no answer: the message names it with a control of its own that puts it back, drawn whether or not a list card exists.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
