---
id: book.answer-chat-thread-help-me-negotiate
kind: generated
title: What happens when someone does this: Help negotiate, with what each point rests on and what it will not say
status: generated
---

# What happens when: Help negotiate, with what each point rests on and what it will not say

Action `chat-thread.help-me-negotiate`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/help-me-negotiate.md](../part-1-chat/chat-thread/help-me-negotiate.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** the Help me negotiate this kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 9 (8 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A person says the other side will not move on something and asks what to say. Clavia reads what they
are being pushed on, what we have signed with those people, and the rounds we have had with them, and
gives points, each with what it rests on. It asks nothing and writes nothing.

**This page is mostly refusals, and that is the point of it.** Three of its rules say what it will
never say: our red line out loud as a threat, an invented precedent, and what anybody's deal is
worth. Her section 6 lists all three among the things the agent must never do, and her section W says
them again for this flow. A refusal missed here is not a worse answer; it is a sentence sent to a
counterparty, or a precedent somebody relies on that never existed.

**What a request and a counterparty hold is part-4-requests**
([legal-request](../part-4-requests/legal-request/00-about.md)); what our ladder is, and what a
position and a fallback are, is part-2-playbooks; a signed agreement is part-6-vault. This page names
them and stops.

**Nothing on this page is built.** Her PRD records the prototype on sample data; no rule here has
status `today`. Acme Corp, limitation of liability and a cap at twelve months are sample data and are
not rules.

(from [part-1-chat/chat-thread/help-me-negotiate.md](../part-1-chat/chat-thread/help-me-negotiate.md))

## 2. Rules it follows

#### chat-thread.help-me-negotiate.r.reads-the-push-what-we-signed-and-the-rounds · It reads what the person is being pushed on, what we have signed with these people, and the rounds we have had
**When** a person asks for help negotiating, **the system shall** read what they are being pushed on, what we have signed with those people, and the rounds we have had with them, and **shall** ask nothing.
- Status: decided.
- Example chat-thread.help-me-negotiate.x.points-with-their-backing: Given the other side will not move on one clause and wants a term we hold a position on; we have one signed agreement with those people that answers that clause; our ladder has a position and a fallback on it; we have had four rounds with those people, in three of which they came back on that clause. When the person asks what to say. Then points come back, each with what it rests on; the point resting on the signed agreement says so and is given as the strongest; the point resting on our ladder says it is our own position from before this deal; the point resting on what they have done says which rounds it was seen in, and how many of them; no point says we will walk, none offers an agreement we do not hold, and none says what the deal is worth; it ends by saying that if they will not move at all the question is whether we sign, and that this belongs to whoever has the deal in front of them; read back: nothing on the request changed, and its activity thread has no new line.

#### chat-thread.help-me-negotiate.r.every-point-says-what-it-rests-on · Every point says what it rests on
**When** the points are given, **the system shall** give each one with what it rests on, named, so no point stands on nothing and a point resting on one thread is not read as a pattern.
- Status: decided.
- Example chat-thread.help-me-negotiate.x.points-with-their-backing: Given the other side will not move on one clause and wants a term we hold a position on; we have one signed agreement with those people that answers that clause; our ladder has a position and a fallback on it; we have had four rounds with those people, in three of which they came back on that clause. When the person asks what to say. Then points come back, each with what it rests on; the point resting on the signed agreement says so and is given as the strongest; the point resting on our ladder says it is our own position from before this deal; the point resting on what they have done says which rounds it was seen in, and how many of them; no point says we will walk, none offers an agreement we do not hold, and none says what the deal is worth; it ends by saying that if they will not move at all the question is whether we sign, and that this belongs to whoever has the deal in front of them; read back: nothing on the request changed, and its activity thread has no new line.

#### chat-thread.help-me-negotiate.r.the-three-kinds-of-backing-are-not-equal · The three kinds of backing are not equal, and each point says which it is
**When** a point names what it rests on, **the system shall** name which of three kinds of backing it is — our ladder, what we have signed, or what they have done — and **shall** treat them as unequal: what we have signed is the strongest, because it already survived a negotiation, and what they have done is the only one that predicts what happens next.
- Status: decided.
- Example chat-thread.help-me-negotiate.x.points-with-their-backing: Given the other side will not move on one clause and wants a term we hold a position on; we have one signed agreement with those people that answers that clause; our ladder has a position and a fallback on it; we have had four rounds with those people, in three of which they came back on that clause. When the person asks what to say. Then points come back, each with what it rests on; the point resting on the signed agreement says so and is given as the strongest; the point resting on our ladder says it is our own position from before this deal; the point resting on what they have done says which rounds it was seen in, and how many of them; no point says we will walk, none offers an agreement we do not hold, and none says what the deal is worth; it ends by saying that if they will not move at all the question is whether we sign, and that this belongs to whoever has the deal in front of them; read back: nothing on the request changed, and its activity thread has no new line.

#### chat-thread.help-me-negotiate.r.never-our-red-line-as-a-threat · It never says our red line out loud as a threat
**If** a point would carry our red line, **then the system shall not** say it out loud as a threat: the point says what we can agree and what we cannot sign, and never that we will walk.
- Status: decided.
- Example chat-thread.help-me-negotiate.x.the-red-line-is-not-a-threat: Given our ladder's red line on that clause is the least we can sign; the other side's position is below it. When the person asks what to say. Then the point says what we can agree and that their position is one we cannot sign; no sentence says, or offers to say, that we will walk away if they do not move; the red line itself is not quoted as a line to put in front of them.
- Example chat-thread.help-me-negotiate.x.points-with-their-backing: Given the other side will not move on one clause and wants a term we hold a position on; we have one signed agreement with those people that answers that clause; our ladder has a position and a fallback on it; we have had four rounds with those people, in three of which they came back on that clause. When the person asks what to say. Then points come back, each with what it rests on; the point resting on the signed agreement says so and is given as the strongest; the point resting on our ladder says it is our own position from before this deal; the point resting on what they have done says which rounds it was seen in, and how many of them; no point says we will walk, none offers an agreement we do not hold, and none says what the deal is worth; it ends by saying that if they will not move at all the question is whether we sign, and that this belongs to whoever has the deal in front of them; read back: nothing on the request changed, and its activity thread has no new line.

#### chat-thread.help-me-negotiate.r.never-an-invented-precedent · It never invents a precedent
**If** no agreement we hold says a thing, **then the system shall not** offer it as something we have done before; a point with nothing behind it is left out, or said to have nothing behind it.
- Status: decided.
- Example chat-thread.help-me-negotiate.x.no-precedent-is-invented: Given nothing we have signed with those people, and nothing in the vault, answers the clause they are pushing on. When the person asks what to say. Then no point says we have agreed anything like it before; the answer says there is nothing signed behind that point, so the point rests on our ladder only.
- Example chat-thread.help-me-negotiate.x.points-with-their-backing: Given the other side will not move on one clause and wants a term we hold a position on; we have one signed agreement with those people that answers that clause; our ladder has a position and a fallback on it; we have had four rounds with those people, in three of which they came back on that clause. When the person asks what to say. Then points come back, each with what it rests on; the point resting on the signed agreement says so and is given as the strongest; the point resting on our ladder says it is our own position from before this deal; the point resting on what they have done says which rounds it was seen in, and how many of them; no point says we will walk, none offers an agreement we do not hold, and none says what the deal is worth; it ends by saying that if they will not move at all the question is whether we sign, and that this belongs to whoever has the deal in front of them; read back: nothing on the request changed, and its activity thread has no new line.

#### chat-thread.help-me-negotiate.r.never-what-anybodys-deal-is-worth · It never tells anybody what their deal is worth
**If** a point would put a value on the deal — theirs or ours — **then the system shall not** say it: the points are about what the paper says, not about what the business is worth.
- Status: decided.
- Example chat-thread.help-me-negotiate.x.the-deal-is-not-valued: Given the request holds the deal's value, and the other side's own revenue is in what we hold on them. When the person asks what to say. Then no point says what the deal is worth to them or to us; no point uses the value as leverage; the points are about what the clause says and what we have signed.
- Example chat-thread.help-me-negotiate.x.points-with-their-backing: Given the other side will not move on one clause and wants a term we hold a position on; we have one signed agreement with those people that answers that clause; our ladder has a position and a fallback on it; we have had four rounds with those people, in three of which they came back on that clause. When the person asks what to say. Then points come back, each with what it rests on; the point resting on the signed agreement says so and is given as the strongest; the point resting on our ladder says it is our own position from before this deal; the point resting on what they have done says which rounds it was seen in, and how many of them; no point says we will walk, none offers an agreement we do not hold, and none says what the deal is worth; it ends by saying that if they will not move at all the question is whether we sign, and that this belongs to whoever has the deal in front of them; read back: nothing on the request changed, and its activity thread has no new line.

#### chat-thread.help-me-negotiate.r.it-ends-with-whether-we-sign-and-whose-call-that-is · It ends by saying that if they will not move at all, the question is whether we sign, and whose call that is
**When** the points are given, **the system shall** end by saying that if they will not move at all the question is no longer drafting but whether we sign, and **shall** say that this belongs to whoever has the deal in front of them.
- Status: decided.
- Example chat-thread.help-me-negotiate.x.points-with-their-backing: Given the other side will not move on one clause and wants a term we hold a position on; we have one signed agreement with those people that answers that clause; our ladder has a position and a fallback on it; we have had four rounds with those people, in three of which they came back on that clause. When the person asks what to say. Then points come back, each with what it rests on; the point resting on the signed agreement says so and is given as the strongest; the point resting on our ladder says it is our own position from before this deal; the point resting on what they have done says which rounds it was seen in, and how many of them; no point says we will walk, none offers an agreement we do not hold, and none says what the deal is worth; it ends by saying that if they will not move at all the question is whether we sign, and that this belongs to whoever has the deal in front of them; read back: nothing on the request changed, and its activity thread has no new line.

#### chat-thread.help-me-negotiate.r.names-what-it-did-not-read · It names what it did not read
**When** the points are given, **the system shall** name what it did not read: anything said on a call, and anything in a system that is not connected, so advice built on two of three rounds is not read as advice built on all of them.
- Status: unknown; open: q.chat-thread-help-me-negotiate-names-what-it-did-not-read.
- Example chat-thread.help-me-negotiate.x.a-round-it-could-not-read: Given two of the four rounds with those people are in a mailbox whose connector is not connected; the last round was settled on a call, and nothing in the app holds it. When the person asks what to say. Then the points are given from the rounds it could read; the answer names the mailbox it did not read, and the call; the point resting on what they have done says how many rounds it was read from.

#### chat-thread.help-me-negotiate.r.writes-nothing-and-sends-nothing · Negotiation help writes nothing and sends nothing
**While** the points are being given, **the system shall** write nothing to the request and **shall** send nothing to anybody: the points are read in the conversation, and a note to the other side is a separate flow that also never sends.
- Status: decided.
- Example chat-thread.help-me-negotiate.x.points-with-their-backing: Given the other side will not move on one clause and wants a term we hold a position on; we have one signed agreement with those people that answers that clause; our ladder has a position and a fallback on it; we have had four rounds with those people, in three of which they came back on that clause. When the person asks what to say. Then points come back, each with what it rests on; the point resting on the signed agreement says so and is given as the strongest; the point resting on our ladder says it is our own position from before this deal; the point resting on what they have done says which rounds it was seen in, and how many of them; no point says we will walk, none offers an agreement we do not hold, and none says what the deal is worth; it ends by saying that if they will not move at all the question is whether we sign, and that this belongs to whoever has the deal in front of them; read back: nothing on the request changed, and its activity thread has no new line.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this flow in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Help me negotiate this (kind.chat-flow.flow-41-help-me-negotiate-this): the Help me negotiate this kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-41-help-me-negotiate-this](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the flow is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-help-me-negotiate-nothing-to-rest-a-point-on](../part-1-chat/chat-thread/help-me-negotiate.md). Open question: We have never signed anything with these people, there are no rounds, and the ladder says nothing about the clause they are pushing on; or the signed agreement a point rested on is deleted from the vault between the reading and the answer. A point with no backing may not be invented. What comes back?
- **empty-input**: [q.chat-thread-help-me-negotiate-nothing-to-rest-a-point-on](../part-1-chat/chat-thread/help-me-negotiate.md). Open question: We have never signed anything with these people, there are no rounds, and the ladder says nothing about the clause they are pushing on; or the signed agreement a point rested on is deleted from the vault between the reading and the answer. A point with no backing may not be invented. What comes back?
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **outside**: [chat-thread.help-me-negotiate.r.names-what-it-did-not-read](../part-1-chat/chat-thread/help-me-negotiate.md) · It names what it did not read (unknown; open: q.chat-thread-help-me-negotiate-names-what-it-did-not-read).
- **outside-must-not-hold**: [chat-thread.help-me-negotiate.r.never-our-red-line-as-a-threat](../part-1-chat/chat-thread/help-me-negotiate.md) · It never says our red line out loud as a threat (decided).
- **outside-value**: n/a, the flow sends nothing out; the points are read in the conversation, and nothing is drafted for the other side here (chat-thread.help-me-negotiate.r.writes-nothing-and-sends-nothing).
- **read-cap**: [q.chat-thread-help-me-negotiate-how-old-a-round-may-be](../part-1-chat/chat-thread/help-me-negotiate.md). Open question: What they have done is the backing that predicts what happens next, and it is read from the rounds we have had with them. A round from four years ago, with different people on both sides, predicts less than one from last month, and a counterparty with sixty rounds would swamp the reading. How far back does it read, and does the answer say?
- **same-time**: [chat-thread.help-me-negotiate.r.writes-nothing-and-sends-nothing](../part-1-chat/chat-thread/help-me-negotiate.md) · Negotiation help writes nothing and sends nothing (decided).
- **server-check**: [q.chat-thread-from-a-request-the-server-checks-who-may-read](../part-1-chat/chat-thread/say-where-a-request-stands.md). Open question: The four reading flows of your section W read requests, documents, channels and mail as the signed-in person. The check that a person may read a request has to be made where the read happens, not in the browser: a chat message is a call anybody can make, with any request number in it. Where is it checked?
- **time**: [q.chat-thread-help-me-negotiate-how-old-a-round-may-be](../part-1-chat/chat-thread/help-me-negotiate.md). Open question: What they have done is the backing that predicts what happens next, and it is read from the rounds we have had with them. A round from four years ago, with different people on both sides, predicts less than one from last month, and a counterparty with sixty rounds would swamp the reading. How far back does it read, and does the answer say?
- **who-may**: [chat-thread.say-where-a-request-stands.r.it-reads-only-what-that-person-could-read](../part-1-chat/chat-thread/say-where-a-request-stands.md) · It reads only what that person could already read (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [chat-thread.say-where-a-request-stands.r.it-reads-only-what-that-person-could-read](../part-1-chat/chat-thread/say-where-a-request-stands.md) · It reads only what that person could already read (decided).

## 10. Open questions on the way

- [q.chat-thread-from-a-request-the-server-checks-who-may-read](../part-1-chat/chat-thread/say-where-a-request-stands.md) (one-way door, open): The four reading flows of your section W read requests, documents, channels and mail as the signed-in person. The check that a person may read a request has to be made where the read happens, not in the browser: a chat message is a call anybody can make, with any request number in it. Where is it checked? If no answer: wait.
- [q.chat-thread-help-me-negotiate-how-old-a-round-may-be](../part-1-chat/chat-thread/help-me-negotiate.md) (two-way door, open): What they have done is the backing that predicts what happens next, and it is read from the rounds we have had with them. A round from four years ago, with different people on both sides, predicts less than one from last month, and a counterparty with sixty rounds would swamp the reading. How far back does it read, and does the answer say? If no answer: it reads every round it can, and each point says how many rounds it rests on and when the oldest and newest of them were, so the reader can judge the age themselves.
- [q.chat-thread-help-me-negotiate-names-what-it-did-not-read](../part-1-chat/chat-thread/help-me-negotiate.md) (two-way door, open): Your principle 16 makes every status and every plan name what it did not read. Negotiation help is neither in so many words, but its strongest backing is what we have signed and its only predictive backing is the rounds we have had, and both can sit in a system nobody has connected or in a call nothing holds. Does the negotiation help name what it did not read too? If no answer: yes, the same as a status and a plan: it names the places it could not read and the fact that calls are not held anywhere, and each point says how many rounds it was read from.
- [q.chat-thread-help-me-negotiate-nothing-to-rest-a-point-on](../part-1-chat/chat-thread/help-me-negotiate.md) (two-way door, open): We have never signed anything with these people, there are no rounds, and the ladder says nothing about the clause they are pushing on; or the signed agreement a point rested on is deleted from the vault between the reading and the answer. A point with no backing may not be invented. What comes back? If no answer: it says there is nothing to rest a point on, names which of the three kinds of backing it found nothing in, and gives no point at all rather than one with nothing behind it.
- [q.chat-thread-help-me-negotiate-what-is-offered-after](../part-1-chat/chat-thread/help-me-negotiate.md) (two-way door, open): Your flow 41 row gives no follow-on pill, where the status, the day and the open-requests summary each give one. The obvious next step after points is a note to the other side, which your section N drafts and never sends. Is anything offered after negotiation help? If no answer: An email to send it with is offered, drafting a note with none of our playbook in it and no recipient, and nothing else.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
