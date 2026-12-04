---
id: book.answer-chat-thread-say-where-a-request-stands
kind: generated
title: What happens when someone does this: Say where a request stands, and what it did not read
status: generated
---

# What happens when: Say where a request stands, and what it did not read

Action `chat-thread.say-where-a-request-stands`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/say-where-a-request-stands.md](../part-1-chat/chat-thread/say-where-a-request-stands.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** the Where a request stands kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 10 (9 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A person asks what the latest is on a request. Clavia reads the request and everything it touches,
sorts what the request's state is from what has merely been happening on it, and writes a short
summary for somebody senior. It asks nothing, and it writes nothing to the request. It ends by
naming what it did not read.

This is the first of the six flows of Apoorva Ankit's section W, which start from a piece of work
rather than from a document, and which share one spine:
`pm:request-2026-12-02-chat-flows.md "read the record, say what it holds, and never write to it without a press"`.

**What a request's fields and states are, and what their rules are, is part-4-requests.** The
request thing is [legal-request](../part-4-requests/legal-request/00-about.md); its eight
statuses, its due date, its assignee, its activity thread and its waits are written there and are
not written again here. This page holds only what the chat does with them: what it reads, how it
sorts them, what it says it did not read, and that it changes nothing.

**Where it says where a value came from, that is chat-turn.cite-a-source**, which holds the chip and
its tooltip. The rule below says only which source said what, which is Apoorva Ankit's own addition
for this group.

**Nothing on this page is built.** Her PRD records the flow as the prototype ran it on sample data
on 2026-12-02 and says it is not the product book, so no rule here has status `today`. RQ-1047 is
sample data and is not a rule.

(from [part-1-chat/chat-thread/say-where-a-request-stands.md](../part-1-chat/chat-thread/say-where-a-request-stands.md))

## 2. Rules it follows

#### chat-thread.say-where-a-request-stands.r.reads-the-request-and-everything-it-touches · It reads the request and everything it touches, and asks nothing
**When** a person asks where a request stands, **the system shall** read that request and everything it touches — its documents, its mail, its channel thread — and **shall** ask no question, because the record is read first and only what the record cannot settle is ever asked.
- Status: decided.
- Example chat-thread.say-where-a-request-stands.x.a-status-is-read-and-nothing-is-asked: Given a request R1 is Waiting on the other side, has three documents, and had four comments yesterday; R1 is named in the person's message. When a lawyer asks what the latest is on R1. Then R1, its documents, its mail and its channel thread are read; the summary says the state is Waiting on the other side, and says the four comments are activity and not a move; each thing it says names the source it came from; no question card opens; read back: nothing on R1 changed; its activity thread has no new line from the reading.

#### chat-thread.say-where-a-request-stands.r.sorts-state-from-activity · It sorts what the request's state is from what has merely been happening on it
**When** the reading is done, **the system shall** say what the state of the request is apart from the activity on it, so a request that has been busy and has not moved does not read as one that has moved, and **shall** say which source said what.
- Status: decided.
- Example chat-thread.say-where-a-request-stands.x.a-status-is-read-and-nothing-is-asked: Given a request R1 is Waiting on the other side, has three documents, and had four comments yesterday; R1 is named in the person's message. When a lawyer asks what the latest is on R1. Then R1, its documents, its mail and its channel thread are read; the summary says the state is Waiting on the other side, and says the four comments are activity and not a move; each thing it says names the source it came from; no question card opens; read back: nothing on R1 changed; its activity thread has no new line from the reading.

#### chat-thread.say-where-a-request-stands.r.ends-by-naming-what-it-did-not-read · It ends by naming what it did not read, and that is a rule and not a courtesy
**When** one request's summary is written, **the system shall** close it by naming what it could not read of that request — anything said on a call, and anything in a system that is not connected — so the edge of the reading sits on the page and nobody reads the summary as the whole of what is known.
- Status: decided.
- Example chat-thread.say-where-a-request-stands.x.a-call-and-an-unconnected-system-are-named: Given R1's deal was last discussed on a call, which nothing in the app holds; R1's mail is in a mailbox whose connector is not connected. When a lawyer asks what the latest is on R1. Then the gate for that provider is raised once, with no reading done and nothing assumed; the summary ends by naming the call, and the mailbox it could not read; read back: nothing on R1 changed.

#### chat-thread.say-where-a-request-stands.r.a-source-behind-a-connector-is-gated-and-then-named · A source it cannot reach is gated, and then named among what it did not read
**Where** the reading would reach a source behind a connector, **the system shall** gate that source as chat-turn.gate-a-source says, and **shall** name a source it still could not read among what it did not read.
- Status: decided.
- Example chat-thread.say-where-a-request-stands.x.a-call-and-an-unconnected-system-are-named: Given R1's deal was last discussed on a call, which nothing in the app holds; R1's mail is in a mailbox whose connector is not connected. When a lawyer asks what the latest is on R1. Then the gate for that provider is raised once, with no reading done and nothing assumed; the summary ends by naming the call, and the mailbox it could not read; read back: nothing on R1 changed.

#### chat-thread.say-where-a-request-stands.r.it-is-written-for-somebody-senior · The summary is written for somebody senior
**When** the summary is written, **the system shall** write it for somebody senior: what the state is, what is waiting on whom, and what would go wrong, rather than a list of everything that has happened.
- Status: decided; open: q.chat-thread-say-where-a-request-stands-what-the-summary-holds.
- Example chat-thread.say-where-a-request-stands.x.a-status-is-read-and-nothing-is-asked: Given a request R1 is Waiting on the other side, has three documents, and had four comments yesterday; R1 is named in the person's message. When a lawyer asks what the latest is on R1. Then R1, its documents, its mail and its channel thread are read; the summary says the state is Waiting on the other side, and says the four comments are activity and not a move; each thing it says names the source it came from; no question card opens; read back: nothing on R1 changed; its activity thread has no new line from the reading.

#### chat-thread.say-where-a-request-stands.r.writes-nothing-to-the-request · Reading where a request stands writes nothing to it
**While** a person is only asking where a request stands, **the system shall** write nothing to the request: no field changed, no tag, no line on its activity thread, nothing filed and nothing sent.
- Status: decided.
- Example chat-thread.say-where-a-request-stands.x.nothing-is-written-by-the-reading: Given a lawyer who is not R1's assignee, and is not a legal admin, may read R1. When she asks what the latest is on R1. Then the summary is written; no field of R1 is changed, and no activity line is written; read back: R1's activity thread, reopened, has no line for the reading.

#### chat-thread.say-where-a-request-stands.r.as-a-document-is-offered-and-never-done · As a document is offered after the summary and never done on its own
**When** a request's summary is written, **the system shall** offer As a document as a pill the person may press or ignore, and **shall** write that one summary out as a document when that pill is pressed, and not before.
- Status: decided.
- Example chat-thread.say-where-a-request-stands.x.as-a-document-is-offered: Given the summary of R1 has been written. When the lawyer reads it and presses nothing. Then the pill As a document sits under the answer; no document is made; read back: nothing new is in History until the pill is pressed.

#### chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only · A page made from one of these readings carries state and short source names only
**When** a reading is turned into something that can leave the chat — a page, a dashboard or a note to send — **the system shall** carry into it the state, the dates, the people inside our business and each source's short name, and **shall not** carry an internal address, a file path, a channel name or the words of somebody else's message.
- Status: decided.
- Example chat-thread.say-where-a-request-stands.x.a-page-carries-short-names-only: Given a summary read from a request whose sources were a mail thread in a named internal mailbox, a file on a drive path, and a message somebody wrote in a deal channel. When the person presses As a document. Then the page holds the request's state, its dates, the people inside our business by name, and each source under its own short name; the mailbox address, the drive path and the channel's name are nowhere on the page; no words of the message somebody else wrote are on the page; read back: the page as a file, opened outside the app, still holds none of the four.

#### chat-thread.say-where-a-request-stands.r.the-request-is-read-from-the-sentence-or-asked · The request is read from the sentence, and asked for only when the sentence does not say
**If** the person's message names no request and no counterparty with one open request, **then the system shall** ask which request they mean before it reads anything, and **shall** never pick one for them.
- Status: unknown; open: q.chat-thread-say-where-a-request-stands-no-request-named.
- Example chat-thread.say-where-a-request-stands.x.no-request-is-named: Given a lawyer has four open requests and names none of them. When she asks what the latest is. Then a question card asks which request she means; nothing is read until she answers.
- Example chat-thread.say-where-a-request-stands.x.a-status-is-read-and-nothing-is-asked: Given a request R1 is Waiting on the other side, has three documents, and had four comments yesterday; R1 is named in the person's message. When a lawyer asks what the latest is on R1. Then R1, its documents, its mail and its channel thread are read; the summary says the state is Waiting on the other side, and says the four comments are activity and not a move; each thing it says names the source it came from; no question card opens; read back: nothing on R1 changed; its activity thread has no new line from the reading.

#### chat-thread.say-where-a-request-stands.r.it-reads-only-what-that-person-could-read · It reads only what that person could already read
**When** the request and the things it touches are read, **the system shall** read them as the signed-in person, so the summary holds nothing that person could not have opened themselves.
- Status: decided.
- Example chat-thread.say-where-a-request-stands.x.it-reads-as-the-person: Given R1 has a document in a folder the person may open and a mail thread they may not. When the person asks what the latest is on R1. Then the document is read; nothing from the mail thread is in the summary, and the thread is named among what it did not read; read back: every line of the summary can be traced to something that person could have opened.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Where a request stands (kind.chat-flow.flow-38-where-a-request-stands): the Where a request stands kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-38-where-a-request-stands](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the flow is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-say-where-a-request-stands-the-request-is-gone](../part-1-chat/chat-thread/say-where-a-request-stands.md). Open question: A request named in a chat message is deleted, or the person may no longer read it, by the time the reading runs. A delete of a request is for good (dec.2026-10-28.delete-is-a-hard-delete). What does the thread say?
- **empty-input**: [chat-thread.say-where-a-request-stands.r.the-request-is-read-from-the-sentence-or-asked](../part-1-chat/chat-thread/say-where-a-request-stands.md) · The request is read from the sentence, and asked for only when the sentence does not say (unknown; open: q.chat-thread-say-where-a-request-stands-no-request-named).
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **outside**: [chat-thread.say-where-a-request-stands.r.a-source-behind-a-connector-is-gated-and-then-named](../part-1-chat/chat-thread/say-where-a-request-stands.md) · A source it cannot reach is gated, and then named among what it did not read (decided).
- **outside-must-not-hold**: [chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only](../part-1-chat/chat-thread/say-where-a-request-stands.md) · A page made from one of these readings carries state and short source names only (decided).
- **outside-value**: n/a, the flow sends nothing out; the summary is written in the thread, and As a document is made only when the pill is pressed (chat-thread.say-where-a-request-stands.r.as-a-document-is-offered-and-never-done).
- **read-cap**: [q.chat-thread-say-where-a-request-stands-how-much-it-reads](../part-1-chat/chat-thread/say-where-a-request-stands.md). Open question: The status reads the request and everything it touches: its documents, its comments, its mail and its channel thread. A request with two hundred activity lines and forty documents is not unusual. Does the reading stop at some number, and does the summary say so?
- **same-time**: [chat-thread.say-where-a-request-stands.r.writes-nothing-to-the-request](../part-1-chat/chat-thread/say-where-a-request-stands.md) · Reading where a request stands writes nothing to it (decided).
- **server-check**: [q.chat-thread-from-a-request-the-server-checks-who-may-read](../part-1-chat/chat-thread/say-where-a-request-stands.md). Open question: The four reading flows of your section W read requests, documents, channels and mail as the signed-in person. The check that a person may read a request has to be made where the read happens, not in the browser: a chat message is a call anybody can make, with any request number in it. Where is it checked?
- **time**: [q.chat-thread-say-where-a-request-stands-how-fresh-the-reading-is](../part-1-chat/chat-thread/say-where-a-request-stands.md). Open question: The summary is written at a moment, and the request moves afterwards. Does the summary say when it was read, and does asking again read again?
- **who-may**: [chat-thread.say-where-a-request-stands.r.it-reads-only-what-that-person-could-read](../part-1-chat/chat-thread/say-where-a-request-stands.md) · It reads only what that person could already read (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-thread-from-a-request-the-server-checks-who-may-read](../part-1-chat/chat-thread/say-where-a-request-stands.md) (one-way door, open): The four reading flows of your section W read requests, documents, channels and mail as the signed-in person. The check that a person may read a request has to be made where the read happens, not in the browser: a chat message is a call anybody can make, with any request number in it. Where is it checked? If no answer: wait.
- [q.chat-thread-from-a-request-what-a-page-may-hold](../part-1-chat/chat-thread/say-where-a-request-stands.md) (one-way door, answered): As a document, As a dashboard and An email to send it with each turn one of these readings into something that leaves the chat and can be forwarded. Your principle 15 wants every claim cited; a citation to an internal mailbox, a channel name or a file path is also a thing somebody outside may read. What may a page made from one of these readings hold? If no answer: wait.
- [q.chat-thread-say-where-a-request-stands-how-fresh-the-reading-is](../part-1-chat/chat-thread/say-where-a-request-stands.md) (two-way door, open): The summary is written at a moment, and the request moves afterwards. Does the summary say when it was read, and does asking again read again? If no answer: it says when it was read, and asking again reads again.
- [q.chat-thread-say-where-a-request-stands-how-much-it-reads](../part-1-chat/chat-thread/say-where-a-request-stands.md) (two-way door, open): The status reads the request and everything it touches: its documents, its comments, its mail and its channel thread. A request with two hundred activity lines and forty documents is not unusual. Does the reading stop at some number, and does the summary say so? If no answer: it reads every document and every line, however many, and the summary says what it covered.
- [q.chat-thread-say-where-a-request-stands-no-request-named](../part-1-chat/chat-thread/say-where-a-request-stands.md) (two-way door, open): Your section W says a status reads the request, and your flow 38 names RQ-1047 in the sentence. It does not say what happens when somebody asks what the latest is and names no request. Your section N does say it for a note: a request that is not named is asked for, with up to four requests offered. Does the status ask the same way? If no answer: it asks which request, the same way the note does, offering up to four, each with its counterparty and type, and reads nothing until it is answered.
- [q.chat-thread-say-where-a-request-stands-the-request-is-gone](../part-1-chat/chat-thread/say-where-a-request-stands.md) (two-way door, open): A request named in a chat message is deleted, or the person may no longer read it, by the time the reading runs. A delete of a request is for good (dec.2026-10-28.delete-is-a-hard-delete). What does the thread say? If no answer: it says that request is gone, or is no longer theirs to read, shows nothing of it, and offers nothing.
- [q.chat-thread-say-where-a-request-stands-the-requester-view-limit](../part-1-chat/chat-thread/say-where-a-request-stands.md) (two-way door, open): In Slack, Teams and mail the book already holds that Clavia says about a request only what its requester view shows (legal-request.answer-update-ask.r.only-the-requester-view-is-said-about-a-request), and points a person at Clavia for anything more. Your flow 38 is in the chat, where the asker is usually a lawyer. Is the chat's status answer held to the same requester-view limit, or to the person's own access to the request? If no answer: to the person's own access: a lawyer or a legal admin who may open the request is told everything the request page would show them, and a requester gets what their requester view shows.
- [q.chat-thread-say-where-a-request-stands-what-the-summary-holds](../part-1-chat/chat-thread/say-where-a-request-stands.md) (two-way door, open): You say the status is a summary written for somebody senior, and that it sorts state from activity. What must it hold, so that two runs of it can be compared and a proof row can read it? A senior reader needs the state, who it is waiting on, what is due and what would go wrong if nobody moved it. If no answer: the state, who it is waiting on, the due date and what would go wrong if nobody moves it, then the documents and the last activity, then what it did not read.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
