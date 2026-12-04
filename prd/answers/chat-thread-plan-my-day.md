---
id: book.answer-chat-thread-plan-my-day
kind: generated
title: What happens when someone does this: Lay out the day by what goes wrong if nobody touches it
status: generated
---

# What happens when: Lay out the day by what goes wrong if nobody touches it

Action `chat-thread.plan-my-day`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/plan-my-day.md](../part-1-chat/chat-thread/plan-my-day.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** the What I should be doing today kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A person asks what they should be doing today. Clavia reads their open requests, the channels and
chats for anything being asked of them, and what they sent that nobody answered, and lays the day out
in the order of what goes wrong if nobody touches it today. It asks nothing, writes nothing, and ends
by naming what it did not read.

**It is the one flow of this group that reads outside the app.** Open requests are this app's; the
channels, the chats and the mail the person sent are not. So the connector rules of Apoorva Ankit's
section 2 hold on every read it makes, and they are written once, as
chat-turn.gate-a-source: the live check before every read, one gate per provider per request,
connected but not shared, expired, and the Connected receipt shown once. This page names that page
and stops.

**What a request is, and which of them are open, is part-4-requests**
([legal-request](../part-4-requests/legal-request/00-about.md)). Its statuses are written there
and not written again here.

**Nothing on this page is built.** Her PRD records the prototype on sample data; no rule here has
status `today`.

(from [part-1-chat/chat-thread/plan-my-day.md](../part-1-chat/chat-thread/plan-my-day.md))

## 2. Rules it follows

#### chat-thread.plan-my-day.r.reads-three-things · It reads the person's open requests, what is being asked of them, and what they sent that nobody answered
**When** a person asks what they should be doing today, **the system shall** read their open requests, the channels and chats for anything being asked of them, and what they sent that nobody answered, and **shall** ask nothing.
- Status: decided.
- Example chat-thread.plan-my-day.x.the-day-is-laid-out: Given a lawyer has an open request due in three days whose counterparty is waiting on a signature today; another open request is due tomorrow and is waiting on somebody else; she is mentioned in a channel she is in, asking for an answer before a call this afternoon; a message she sent four days ago has had no reply. When she asks what she should be doing today. Then all four are in the day; the signature and the channel question are above the request due tomorrow, because that one is waiting on somebody else; each thing near the top says what goes wrong if nobody touches it; the message nobody answered is in the day as her own ask going cold; the pill As a dashboard sits under the answer, and no page is made; read back: nothing changed in either request, in the channel or in the mail; their activity and threads have no new line.

#### chat-thread.plan-my-day.r.ordered-by-what-goes-wrong-today · The day is ordered by what goes wrong if nobody touches it today, and never by date
**When** the day is laid out, **the system shall** order it by what goes wrong if nobody touches each thing today, and **shall not** order it by date; and **shall** say, for each thing near the top, what goes wrong.
- Status: decided; open: q.chat-thread-plan-my-day-what-goes-wrong-is-worked-out-from.
- Example chat-thread.plan-my-day.x.the-day-is-laid-out: Given a lawyer has an open request due in three days whose counterparty is waiting on a signature today; another open request is due tomorrow and is waiting on somebody else; she is mentioned in a channel she is in, asking for an answer before a call this afternoon; a message she sent four days ago has had no reply. When she asks what she should be doing today. Then all four are in the day; the signature and the channel question are above the request due tomorrow, because that one is waiting on somebody else; each thing near the top says what goes wrong if nobody touches it; the message nobody answered is in the day as her own ask going cold; the pill As a dashboard sits under the answer, and no page is made; read back: nothing changed in either request, in the channel or in the mail; their activity and threads have no new line.

#### chat-thread.plan-my-day.r.names-what-it-did-not-read · The day ends by naming what it did not read
**When** the day is laid out, **the system shall** end it by naming what it did not read: anything said on a call, and any place it could not reach, so a day that looks complete is not read as one.
- Status: decided.
- Example chat-thread.plan-my-day.x.a-place-is-not-connected: Given the chat tool is connected and the mailbox is not; the person is mentioned twice in the chat tool and once in a mail they cannot see. When she asks what she should be doing today. Then one gate is raised for the mailbox provider, not one per message; the day holds the two mentions from the chat tool; the day ends by naming the mailbox as a place it did not read, and anything said on a call; read back: nothing was read from the mailbox, and nothing in it was marked as seen.

#### chat-thread.plan-my-day.r.a-place-it-cannot-reach-is-gated-and-then-named · A place it cannot reach is gated once per provider, and then named among what it did not read
**Where** the day would read a place behind a connector, **the system shall** gate that provider as chat-turn.gate-a-source says, **shall** lay the day out from the places it could read, and **shall** name each place it could not read among what it did not read.
- Status: decided.
- Example chat-thread.plan-my-day.x.a-place-is-not-connected: Given the chat tool is connected and the mailbox is not; the person is mentioned twice in the chat tool and once in a mail they cannot see. When she asks what she should be doing today. Then one gate is raised for the mailbox provider, not one per message; the day holds the two mentions from the chat tool; the day ends by naming the mailbox as a place it did not read, and anything said on a call; read back: nothing was read from the mailbox, and nothing in it was marked as seen.

#### chat-thread.plan-my-day.r.which-places-it-may-read · Which channels and chats it reads is the ones the person is an admin of, as well as their own
**When** the channels and chats are read, **the system shall** read them wherever the person is an admin as well as wherever they are a member, and **shall** read in each only what that person could already have read there.
- Status: decided.
- Example chat-thread.plan-my-day.x.it-reads-as-the-person: Given a lawyer is a member of one channel and an admin of a second, and is in neither a third; she is mentioned in all three. When she asks what she should be doing today. Then the mention in the channel she is in is in the day; the mention in the channel she administers is in the day; the mention in the channel she is in neither of is not, and nothing says it exists; read back: every line of the day can be traced to something she could have opened herself.

#### chat-thread.plan-my-day.r.writes-nothing · Laying out the day writes nothing anywhere
**While** the day is being laid out, **the system shall** write nothing: no request changed, nothing tagged, nothing filed, nothing sent and nothing posted back into a channel or a chat it read.
- Status: decided.
- Example chat-thread.plan-my-day.x.the-day-is-laid-out: Given a lawyer has an open request due in three days whose counterparty is waiting on a signature today; another open request is due tomorrow and is waiting on somebody else; she is mentioned in a channel she is in, asking for an answer before a call this afternoon; a message she sent four days ago has had no reply. When she asks what she should be doing today. Then all four are in the day; the signature and the channel question are above the request due tomorrow, because that one is waiting on somebody else; each thing near the top says what goes wrong if nobody touches it; the message nobody answered is in the day as her own ask going cold; the pill As a dashboard sits under the answer, and no page is made; read back: nothing changed in either request, in the channel or in the mail; their activity and threads have no new line.

#### chat-thread.plan-my-day.r.as-a-dashboard-is-offered-and-never-done · As a dashboard is offered after the day, and is pressed
**When** the day is laid out, **the system shall** offer As a dashboard as a pill the person may press or ignore, and **shall** lay the day out as a dashboard page when that pill is pressed, and not before.
- Status: decided.
- Example chat-thread.plan-my-day.x.the-day-is-laid-out: Given a lawyer has an open request due in three days whose counterparty is waiting on a signature today; another open request is due tomorrow and is waiting on somebody else; she is mentioned in a channel she is in, asking for an answer before a call this afternoon; a message she sent four days ago has had no reply. When she asks what she should be doing today. Then all four are in the day; the signature and the channel question are above the request due tomorrow, because that one is waiting on somebody else; each thing near the top says what goes wrong if nobody touches it; the message nobody answered is in the day as her own ask going cold; the pill As a dashboard sits under the answer, and no page is made; read back: nothing changed in either request, in the channel or in the mail; their activity and threads have no new line.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- What I should be doing today (kind.chat-flow.flow-40-what-i-should-be-doing-today): the What I should be doing today kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-40-what-i-should-be-doing-today](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the flow is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-plan-my-day-a-thing-in-the-day-is-gone](../part-1-chat/chat-thread/plan-my-day.md). Open question: A request in the day is deleted, or a message it names is deleted, or the person loses their access to the channel it came from, between the day being laid out and the person acting on it. A delete of a request is for good. What does the day row do?
- **empty-input**: [q.chat-thread-plan-my-day-nothing-needs-doing](../part-1-chat/chat-thread/plan-my-day.md). Open question: Nothing is open, nothing is being asked of the person, and everything they sent has been answered. What does the day say?
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **outside**: [chat-thread.plan-my-day.r.a-place-it-cannot-reach-is-gated-and-then-named](../part-1-chat/chat-thread/plan-my-day.md) · A place it cannot reach is gated once per provider, and then named among what it did not read (decided).
- **outside-must-not-hold**: [chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only](../part-1-chat/chat-thread/say-where-a-request-stands.md) · A page made from one of these readings carries state and short source names only (decided).
- **outside-value**: n/a, the flow sends no value out; it reads the outside places and writes nothing back into them (chat-thread.plan-my-day.r.writes-nothing).
- **read-cap**: [q.chat-thread-plan-my-day-how-much-it-reads](../part-1-chat/chat-thread/plan-my-day.md). Open question: The day reads open requests, every channel and chat the person may be asked in, and what they sent that nobody answered. A person with forty open requests and a hundred channels is ordinary. Does the reading stop at some number, and does the day say so?
- **same-time**: [chat-thread.plan-my-day.r.writes-nothing](../part-1-chat/chat-thread/plan-my-day.md) · Laying out the day writes nothing anywhere (decided).
- **server-check**: [q.chat-thread-from-a-request-the-server-checks-who-may-read](../part-1-chat/chat-thread/say-where-a-request-stands.md). Open question: The four reading flows of your section W read requests, documents, channels and mail as the signed-in person. The check that a person may read a request has to be made where the read happens, not in the browser: a chat message is a call anybody can make, with any request number in it. Where is it checked?
- **time**: [q.chat-thread-plan-my-day-whose-today](../part-1-chat/chat-thread/plan-my-day.md). Open question: Today decides what is in the day and what order it is in. A lawyer in one place, a counterparty in another and a workspace setting can disagree about when today ends. Whose day is it?
- **who-may**: [chat-thread.plan-my-day.r.which-places-it-may-read](../part-1-chat/chat-thread/plan-my-day.md) · Which channels and chats it reads is the ones the person is an admin of, as well as their own (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [chat-thread.say-where-a-request-stands.r.a-page-that-leaves-the-chat-carries-short-names-only](../part-1-chat/chat-thread/say-where-a-request-stands.md) · A page made from one of these readings carries state and short source names only (decided).

## 10. Open questions on the way

- [q.chat-thread-from-a-request-the-server-checks-who-may-read](../part-1-chat/chat-thread/say-where-a-request-stands.md) (one-way door, open): The four reading flows of your section W read requests, documents, channels and mail as the signed-in person. The check that a person may read a request has to be made where the read happens, not in the browser: a chat message is a call anybody can make, with any request number in it. Where is it checked? If no answer: wait.
- [q.chat-thread-plan-my-day-wherever-the-user-is-an-admin](../part-1-chat/chat-thread/plan-my-day.md) (one-way door, answered): Your section W says the day reads the channels and chats for anything being asked of the person, "wherever the user is an admin". That reads two ways: the places they administer are searched as well as the ones they are in, or being an admin is what lets the app search at all. The second would put a mention from a channel the person is not in into their day, which the book's actionables rule does not allow over the same places. Which did you mean? If no answer: wait.
- [q.chat-thread-plan-my-day-a-thing-in-the-day-is-gone](../part-1-chat/chat-thread/plan-my-day.md) (two-way door, open): A request in the day is deleted, or a message it names is deleted, or the person loses their access to the channel it came from, between the day being laid out and the person acting on it. A delete of a request is for good. What does the day row do? If no answer: the row says its request or its message is gone, or is no longer theirs to read, shows nothing of its words, and offers nothing.
- [q.chat-thread-plan-my-day-how-much-it-reads](../part-1-chat/chat-thread/plan-my-day.md) (two-way door, open): The day reads open requests, every channel and chat the person may be asked in, and what they sent that nobody answered. A person with forty open requests and a hundred channels is ordinary. Does the reading stop at some number, and does the day say so? If no answer: it reads every open request, and the channels and chats back to a stated window of days, and the day says the window it read.
- [q.chat-thread-plan-my-day-nothing-needs-doing](../part-1-chat/chat-thread/plan-my-day.md) (two-way door, open): Nothing is open, nothing is being asked of the person, and everything they sent has been answered. What does the day say? If no answer: it says nothing needs touching today, and still names what it did not read, so an empty day is not read as an unread one.
- [q.chat-thread-plan-my-day-what-goes-wrong-is-worked-out-from](../part-1-chat/chat-thread/plan-my-day.md) (two-way door, open): The day is ordered by what goes wrong if nobody touches it today, not by date. Two runs on the same day must put the same thing first, so the order has to be worked out from something the app holds. What is it worked out from? If no answer: a named set of facts the app holds, in a fixed order of weight: a deadline that passes today, somebody else blocked on us, a signature or notice window closing, an overdue reply, then the due date as the tie-breaker, and the day says which of them put each thing where it is.
- [q.chat-thread-plan-my-day-whose-today](../part-1-chat/chat-thread/plan-my-day.md) (two-way door, open): Today decides what is in the day and what order it is in. A lawyer in one place, a counterparty in another and a workspace setting can disagree about when today ends. Whose day is it? If no answer: the signed-in person's own zone, and the day says the date it was laid out for.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
