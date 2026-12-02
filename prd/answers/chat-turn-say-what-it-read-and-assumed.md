---
id: book.answer-chat-turn-say-what-it-read-and-assumed
kind: generated
title: What happens when someone does this: Say what it read and what it assumed, in one sentence, before any question
status: generated
---

# What happens when: Say what it read and what it assumed, in one sentence, before any question

Action `chat-turn.say-what-it-read-and-assumed`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/say-what-it-read-and-assumed.md](../part-1-chat/chat-turn/say-what-it-read-and-assumed.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the said and not asked, in the thread with where it came from, used where the record or the sentence already answers it, and never asked again kind on The six modes a chat flow asks in, and the surface each one uses; the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Before Clavia asks anything, it restates the job in one sentence in the thread: what it read, what
it took that to mean, and what it is about to do. A wrong pairing — the wrong document, the wrong
counterparty, the wrong playbook — is caught there, before a single question has been answered and
before anything has been drafted.

The same sentence is how an answer that could be looked up is given rather than asked. That is
kind.asking-mode.said-not-asked ([kinds-asking-mode.md](../part-1-chat/kinds-asking-mode.md)): the record or
the sentence already answers it, so it is stated with where it came from, made correctable, and
never asked again.

**Nothing of this is built**, and the counterparties and documents in her PRD are sample data. What
each flow says in its sentence is the flow's own; this page is the sentence.

(from [part-1-chat/chat-turn/say-what-it-read-and-assumed.md](../part-1-chat/chat-turn/say-what-it-read-and-assumed.md))

## 2. Rules it follows

#### chat-turn.say-what-it-read-and-assumed.r.one-sentence-before-any-question · One sentence in the thread, before any question, restating the job
**When** a turn has read what it was given, **the system shall** say in one sentence in the thread what it read and what it took the job to be, before it asks anything.
- Status: decided.
- Example chat-turn.say-what-it-read-and-assumed.x.the-sentence-comes-before-the-first-card: Given a message naming a document and a playbook, and a flow that will ask three questions. When the work log finishes. Then one sentence in the thread says which document it read, which playbook it will read it against, and what it is about to do; each of those carries where it was read from; only then does the first question card open.

#### chat-turn.say-what-it-read-and-assumed.r.the-record-is-read-before-anything-is-asked · The record is read before anything is asked, and only what it could not settle is asked
**When** a turn starts, **the system shall** read what it was given first and say so, and **shall** ask only the questions that reading could not settle.
- Status: decided.
- Example chat-turn.say-what-it-read-and-assumed.x.the-reading-comes-first-and-the-questions-are-what-is-left: Given a request whose record holds the counterparty, the type of agreement and the side we are on. When the flow runs. Then none of those three is asked; the questions that are asked are the ones the record could not settle; a person who answers nothing has still been told what was read.
- Example chat-turn.say-what-it-read-and-assumed.x.the-sentence-comes-before-the-first-card: Given a message naming a document and a playbook, and a flow that will ask three questions. When the work log finishes. Then one sentence in the thread says which document it read, which playbook it will read it against, and what it is about to do; each of those carries where it was read from; only then does the first question card open.

#### chat-turn.say-what-it-read-and-assumed.r.what-is-read-is-said-with-where-it-came-from · What is read rather than asked is said with where it came from, and never asked again
**Where** the record or the person's own sentence answers a question, **the system shall** state that answer in the thread with where it came from, so a wrong inference can be caught, and **shall not** ask it again.
- Status: decided.
- Example chat-turn.say-what-it-read-and-assumed.x.what-was-read-is-stated-not-asked: Given a document whose sender and ticket both say whose paper it is. When the flow reaches the point where it would ask. Then it says whose paper it is and where that was read from; one tap corrects it; the question is not asked, then or later in the run.
- Example chat-turn.say-what-it-read-and-assumed.x.the-sentence-comes-before-the-first-card: Given a message naming a document and a playbook, and a flow that will ask three questions. When the work log finishes. Then one sentence in the thread says which document it read, which playbook it will read it against, and what it is about to do; each of those carries where it was read from; only then does the first question card open.

#### chat-turn.say-what-it-read-and-assumed.r.a-stated-answer-is-correctable-in-one-tap · Anything stated rather than asked can be corrected in one tap
**While** an answer has been stated rather than asked, **the system shall** offer one tap to correct it.
- Status: decided; open: q.chat-asks-said-not-asked-how-a-correction-is-made.
- Example chat-turn.say-what-it-read-and-assumed.x.what-was-read-is-stated-not-asked: Given a document whose sender and ticket both say whose paper it is. When the flow reaches the point where it would ask. Then it says whose paper it is and where that was read from; one tap corrects it; the question is not asked, then or later in the run.

#### chat-turn.say-what-it-read-and-assumed.r.it-says-what-it-did-not-read · It says what it did not read
**When** Clavia states what it read, **the system shall** also say what it did not read, naming the kinds of thing that are outside its reach.
- Status: decided.
- Example chat-turn.say-what-it-read-and-assumed.x.it-names-what-it-could-not-read: Given a request whose history includes a call nobody wrote down, and a system that is not connected. When the sentence is written. Then it says what it read; it says that anything said on a call and anything in the system that is not connected is outside what it read; nothing in the sentence stands in for what it did not read.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- said and not asked, in the thread with where it came from, used where the record or the sentence already answers it, and never asked again (kind.asking-mode.said-not-asked): the said and not asked, in the thread with where it came from, used where the record or the sentence already answers it, and never asked again kind on The six modes a chat flow asks in, and the surface each one uses. Home: [kind.asking-mode.said-not-asked](../part-1-chat/kinds-asking-mode.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, the sentence is never copied as a record; each turn writes its own.
- **deleted-link**: [chat-turn.say-what-it-read-and-assumed.r.it-says-what-it-did-not-read](../part-1-chat/chat-turn/say-what-it-read-and-assumed.md) · It says what it did not read (decided).
- **empty-input**: [chat-turn.say-what-it-read-and-assumed.x.the-reading-comes-first-and-the-questions-are-what-is-left](../part-1-chat/chat-turn/say-what-it-read-and-assumed.md). Given a request whose record holds the counterparty, the type of agreement and the side we are on. When the flow runs. Then none of those three is asked; the questions that are asked are the ones the record could not settle; a person who answers nothing has still been told what was read.
- **outside**: n/a, it states what was read and sends nothing. The reads themselves are the flow's.
- **outside-must-not-hold**: [q.chat-asks-work-log-what-a-step-may-name](../part-1-chat/chat-turn/show-the-work-log.md). Answered question: A step names the file it read and counts what it found. Her open decision 6 says a person may only redline documents they can already open. May a step name a file, a channel, a thread or a person the reader may not themselves open, when the agent reached it through a connected account that can?
- **outside-value**: n/a, nothing goes out of the app from the sentence.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.say-what-it-read-and-assumed.x.the-sentence-comes-before-the-first-card](../part-1-chat/chat-turn/say-what-it-read-and-assumed.md). Given a message naming a document and a playbook, and a flow that will ask three questions. When the work log finishes. Then one sentence in the thread says which document it read, which playbook it will read it against, and what it is about to do; each of those carries where it was read from; only then does the first question card open.
- **who-may**: [q.chat-asks-work-log-what-a-step-may-name](../part-1-chat/chat-turn/show-the-work-log.md). Answered question: A step names the file it read and counts what it found. Her open decision 6 says a person may only redline documents they can already open. May a step name a file, a channel, a thread or a person the reader may not themselves open, when the agent reached it through a connected account that can?

## 8. Where the screen says something else

- screen.bot-turn shows: what was read rather than asked, with the way to correct it. What really happens: the answer Clavia has taken for itself, and the one tap that takes it back, which is the only thing standing between a wrong inference and a draft built on it; which control that tap is has still to be settled (rule [chat-turn.say-what-it-read-and-assumed.r.a-stated-answer-is-correctable-in-one-tap](../part-1-chat/chat-turn/say-what-it-read-and-assumed.md)).

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-asks-work-log-what-a-step-may-name](../part-1-chat/chat-turn/show-the-work-log.md) (one-way door, answered): A step names the file it read and counts what it found. Her open decision 6 says a person may only redline documents they can already open. May a step name a file, a channel, a thread or a person the reader may not themselves open, when the agent reached it through a connected account that can? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-asks-said-not-asked-how-a-correction-is-made](../part-1-chat/chat-turn/say-what-it-read-and-assumed.md) (two-way door, open): Anything Clavia states rather than asks has to be correctable in one tap. Her PRD gives the tap a shape once, for whose paper a document is, said in the work log. What is the tap, for every stated answer: whose paper, the counterparty, the request, the playbook, what a translation leaves alone? If no answer: a small correct control beside the stated line, which opens the question card that would have been asked.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
