---
id: book.answer-chat-thread-summarise-every-open-request
kind: generated
title: What happens when someone does this: Summarise every open request, grouped by what somebody senior would act on
status: generated
---

# What happens when: Summarise every open request, grouped by what somebody senior would act on

Action `chat-thread.summarise-every-open-request`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/summarise-every-open-request.md](../part-1-chat/chat-thread/summarise-every-open-request.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** the A summary of every open request kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 7 (6 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A person asks for a summary of all their open requests. Clavia reads every one of them and writes one
page, grouped by what somebody senior would act on, in four states, written to be read by somebody
who will not open any of them. It asks nothing and writes nothing to any request.

**What a request is and which of its statuses are open is part-4-requests**
([legal-request](../part-4-requests/legal-request/00-about.md)). Its store declares eight
statuses; the four states Apoorva Ankit's summary groups by are not those eight, and which four they
are is a question below.

**Nothing on this page is built.** Her PRD records the prototype on sample data; no rule here has
status `today`.

(from [part-1-chat/chat-thread/summarise-every-open-request.md](../part-1-chat/chat-thread/summarise-every-open-request.md))

## 2. Rules it follows

#### chat-thread.summarise-every-open-request.r.reads-every-open-request · It reads every open request and asks nothing
**When** a person asks for a summary of their open requests, **the system shall** read every open request that is theirs and **shall** ask nothing.
- Status: decided; open: q.chat-thread-summarise-every-open-request-whose-requests.
- Example chat-thread.summarise-every-open-request.x.the-summary-is-written: Given a lawyer has nine open requests, of which two are waiting on somebody else, one is out for signature and one is overdue. When she asks for a summary of all her open requests. Then all nine are in the page, each in one of four states; the groups are what a senior reader would act on, not a list by counterparty or by date; each request says what it is, where it stands and what is wanted, with nothing to open; read back: no request changed, and no activity thread has a new line.

#### chat-thread.summarise-every-open-request.r.grouped-by-what-somebody-senior-would-act-on · The requests are grouped by what somebody senior would act on
**When** the summary is written, **the system shall** group the requests by what somebody senior would act on, rather than by counterparty, by date or by who holds each one.
- Status: decided.
- Example chat-thread.summarise-every-open-request.x.the-summary-is-written: Given a lawyer has nine open requests, of which two are waiting on somebody else, one is out for signature and one is overdue. When she asks for a summary of all her open requests. Then all nine are in the page, each in one of four states; the groups are what a senior reader would act on, not a list by counterparty or by date; each request says what it is, where it stands and what is wanted, with nothing to open; read back: no request changed, and no activity thread has a new line.

#### chat-thread.summarise-every-open-request.r.four-states · The requests are shown in four states
**When** the requests are grouped, **the system shall** put each one in one of four states, and **shall** use the same four every time, so two summaries a week apart can be read against each other.
- Status: unknown; open: q.chat-thread-summarise-every-open-request-which-four-states.
- Example chat-thread.summarise-every-open-request.x.the-summary-is-written: Given a lawyer has nine open requests, of which two are waiting on somebody else, one is out for signature and one is overdue. When she asks for a summary of all her open requests. Then all nine are in the page, each in one of four states; the groups are what a senior reader would act on, not a list by counterparty or by date; each request says what it is, where it stands and what is wanted, with nothing to open; read back: no request changed, and no activity thread has a new line.

#### chat-thread.summarise-every-open-request.r.written-for-somebody-who-will-not-open-any-of-them · It is written to be read by somebody who will not open any of the requests
**When** the summary is written, **the system shall** write it so that it stands on its own: each request says what it is, where it stands and what is wanted, with no reader expected to open it.
- Status: decided.
- Example chat-thread.summarise-every-open-request.x.the-summary-is-written: Given a lawyer has nine open requests, of which two are waiting on somebody else, one is out for signature and one is overdue. When she asks for a summary of all her open requests. Then all nine are in the page, each in one of four states; the groups are what a senior reader would act on, not a list by counterparty or by date; each request says what it is, where it stands and what is wanted, with nothing to open; read back: no request changed, and no activity thread has a new line.

#### chat-thread.summarise-every-open-request.r.names-what-it-did-not-read · The summary ends by naming what it did not read
**When** the summary across every open request is written, **the system shall** end it by naming what went unread — anything said on a call, and anything in a system that is not connected — and **shall** name each request it could not read in full.
- Status: decided.
- Example chat-thread.summarise-every-open-request.x.a-request-it-could-not-read-in-full: Given two of the nine requests have their mail in a mailbox whose connector is not connected; one of the nine was last moved on a call, which nothing in the app holds. When she asks for a summary of all her open requests. Then all nine are in the page; the two whose mail could not be read say so on their own rows; the page ends by naming the mailbox it did not read, and that anything said on a call is not held anywhere; read back: nothing was read from the mailbox, and no request changed.

#### chat-thread.summarise-every-open-request.r.writes-nothing-to-any-request · The summary writes nothing to any request
**While** the summary is being written, **the system shall** write nothing to any request it read: no field changed, nothing tagged, nothing filed and no line on any activity thread.
- Status: decided.
- Example chat-thread.summarise-every-open-request.x.the-summary-is-written: Given a lawyer has nine open requests, of which two are waiting on somebody else, one is out for signature and one is overdue. When she asks for a summary of all her open requests. Then all nine are in the page, each in one of four states; the groups are what a senior reader would act on, not a list by counterparty or by date; each request says what it is, where it stands and what is wanted, with nothing to open; read back: no request changed, and no activity thread has a new line.

#### chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent · A note is offered after the summary, drafted with nobody on it, and the person sends it themselves
**When** the summary is written, **the system shall** offer An email to send it with as a pill the person may press or ignore; **and if** it is pressed, the note it writes **shall** have no recipient and none of our playbook in it, **shall not** be sent, and **shall** be left for the person to send from their own mail.
- Status: decided.
- Example chat-thread.summarise-every-open-request.x.the-note-is-offered-and-not-sent: Given the summary of the nine requests has been written. When she presses An email to send it with. Then a note is drafted carrying the summary; it has no recipient on it; nothing of our playbook is in it; nothing is sent; read back: the drafted note sits beside the conversation, and no mail has left the app.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- A summary of every open request (kind.chat-flow.flow-42-a-summary-of-every-open-request): the A summary of every open request kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-42-a-summary-of-every-open-request](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the flow is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-say-where-a-request-stands-the-request-is-gone](../part-1-chat/chat-thread/say-where-a-request-stands.md). Open question: A request named in a chat message is deleted, or the person may no longer read it, by the time the reading runs. A delete of a request is for good (dec.2026-10-28.delete-is-a-hard-delete). What does the thread say?
- **empty-input**: [q.chat-thread-summarise-every-open-request-nothing-is-open](../part-1-chat/chat-thread/summarise-every-open-request.md). Open question: Nothing is open: everything the person had is signed or cancelled. What does the summary say?
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **outside**: [chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent](../part-1-chat/chat-thread/summarise-every-open-request.md) · A note is offered after the summary, drafted with nobody on it, and the person sends it themselves (decided).
- **outside-must-not-hold**: [q.chat-thread-from-a-request-what-a-page-may-hold](../part-1-chat/chat-thread/say-where-a-request-stands.md). Answered question: As a document, As a dashboard and An email to send it with each turn one of these readings into something that leaves the chat and can be forwarded. Your principle 15 wants every claim cited; a citation to an internal mailbox, a channel name or a file path is also a thing somebody outside may read. What may a page made from one of these readings hold?
- **outside-value**: [chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent](../part-1-chat/chat-thread/summarise-every-open-request.md) · A note is offered after the summary, drafted with nobody on it, and the person sends it themselves (decided).
- **read-cap**: [q.chat-thread-summarise-every-open-request-how-many-requests](../part-1-chat/chat-thread/summarise-every-open-request.md). Open question: The summary reads every open request. In Slack a list of a person's requests already stops at ten and says how many there are (legal-request.answer-update-ask.r.the-list-is-sorted-and-capped). A legal admin with four hundred open requests would get a page nobody reads. Does this summary stop at a number?
- **same-time**: [chat-thread.summarise-every-open-request.r.writes-nothing-to-any-request](../part-1-chat/chat-thread/summarise-every-open-request.md) · The summary writes nothing to any request (decided).
- **server-check**: [q.chat-thread-from-a-request-the-server-checks-who-may-read](../part-1-chat/chat-thread/say-where-a-request-stands.md). Open question: The four reading flows of your section W read requests, documents, channels and mail as the signed-in person. The check that a person may read a request has to be made where the read happens, not in the browser: a chat message is a call anybody can make, with any request number in it. Where is it checked?
- **time**: [q.chat-thread-summarise-every-open-request-which-four-states](../part-1-chat/chat-thread/summarise-every-open-request.md). Open question: You say the summary shows four states. The request store holds eight statuses (Draft, New, Drafting, Negotiation, Waiting, Out for signature, Signed, Cancelled), and the summary groups by what somebody senior would act on. Which four, and how do the eight fall into them?
- **who-may**: [q.chat-thread-summarise-every-open-request-whose-requests](../part-1-chat/chat-thread/summarise-every-open-request.md). Open question: Your flow 42 row says it reads every open request, and the prompt in it says "all my open requests". For a lawyer those are the ones assigned to them; for a legal admin or a head of legal, the whole of legal's work is theirs to see, and a summary for somebody senior is most useful over all of it. Whose open requests does it read?
- **who-receives**: [chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent](../part-1-chat/chat-thread/summarise-every-open-request.md) · A note is offered after the summary, drafted with nobody on it, and the person sends it themselves (decided).

## 8. Where the screen says something else

- the follow-on pill of chat-turn.offer-follow-on-actions; its control id is cf-front's to add on screens/part-1-chat.md shows: An email to send it with. What really happens: the pill drafts a covering note carrying the summary, with no recipient on it and none of our playbook in it, and sends nothing; the words still read as though pressing it would send the summary, which is why the row does not match, and dec.2026-12-02.the-summary-note-is-drafted-and-never-sent settled that nothing is sent (rule [chat-thread.summarise-every-open-request.r.a-note-is-offered-and-nothing-is-sent](../part-1-chat/chat-thread/summarise-every-open-request.md)).

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-thread-from-a-request-the-server-checks-who-may-read](../part-1-chat/chat-thread/say-where-a-request-stands.md) (one-way door, open): The four reading flows of your section W read requests, documents, channels and mail as the signed-in person. The check that a person may read a request has to be made where the read happens, not in the browser: a chat message is a call anybody can make, with any request number in it. Where is it checked? If no answer: wait.
- [q.chat-thread-from-a-request-what-a-page-may-hold](../part-1-chat/chat-thread/say-where-a-request-stands.md) (one-way door, answered): As a document, As a dashboard and An email to send it with each turn one of these readings into something that leaves the chat and can be forwarded. Your principle 15 wants every claim cited; a citation to an internal mailbox, a channel name or a file path is also a thing somebody outside may read. What may a page made from one of these readings hold? If no answer: wait.
- [q.chat-thread-summarise-every-open-request-does-the-note-send](../part-1-chat/chat-thread/summarise-every-open-request.md) (one-way door, answered): Your section W describes the summary as ending in "an offered note that sends it". Your section 6 says never send a note and never put a recipient on one, and your section 3 says the covering note has no recipient and none of our playbook in it. Those cannot both hold. Does the pill on this summary send? If no answer: wait.
- [q.chat-thread-say-where-a-request-stands-the-request-is-gone](../part-1-chat/chat-thread/say-where-a-request-stands.md) (two-way door, open): A request named in a chat message is deleted, or the person may no longer read it, by the time the reading runs. A delete of a request is for good (dec.2026-10-28.delete-is-a-hard-delete). What does the thread say? If no answer: it says that request is gone, or is no longer theirs to read, shows nothing of it, and offers nothing.
- [q.chat-thread-summarise-every-open-request-how-many-requests](../part-1-chat/chat-thread/summarise-every-open-request.md) (two-way door, open): The summary reads every open request. In Slack a list of a person's requests already stops at ten and says how many there are (legal-request.answer-update-ask.r.the-list-is-sorted-and-capped). A legal admin with four hundred open requests would get a page nobody reads. Does this summary stop at a number? If no answer: it reads every open request it is meant to read, however many, and the page groups them so the length is the reader's to skim.
- [q.chat-thread-summarise-every-open-request-nothing-is-open](../part-1-chat/chat-thread/summarise-every-open-request.md) (two-way door, open): Nothing is open: everything the person had is signed or cancelled. What does the summary say? If no answer: it says nothing is open, names the period it covered, and still names what it did not read.
- [q.chat-thread-summarise-every-open-request-which-four-states](../part-1-chat/chat-thread/summarise-every-open-request.md) (two-way door, open): You say the summary shows four states. The request store holds eight statuses (Draft, New, Drafting, Negotiation, Waiting, Out for signature, Signed, Cancelled), and the summary groups by what somebody senior would act on. Which four, and how do the eight fall into them? If no answer: four groupings of the eight by what a senior reader would do about them: waiting on us, waiting on somebody else, out for signature, and nothing needed yet, with the open statuses mapped onto them and Signed and Cancelled left out as not open.
- [q.chat-thread-summarise-every-open-request-whose-requests](../part-1-chat/chat-thread/summarise-every-open-request.md) (two-way door, open): Your flow 42 row says it reads every open request, and the prompt in it says "all my open requests". For a lawyer those are the ones assigned to them; for a legal admin or a head of legal, the whole of legal's work is theirs to see, and a summary for somebody senior is most useful over all of it. Whose open requests does it read? If no answer: the person's own: the ones assigned to them, plus any they submitted, and the page says whose they are.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
