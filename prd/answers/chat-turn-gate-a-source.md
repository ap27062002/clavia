---
id: book.answer-chat-turn-gate-a-source
kind: generated
title: What happens when someone does this: Gate a source the agent cannot reach, and confirm the place before the document
status: generated
---

# What happens when: Gate a source the agent cannot reach, and confirm the place before the document

Action `chat-turn.gate-a-source`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/gate-a-source.md](../part-1-chat/chat-turn/gate-a-source.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 14 (1 conflict, 12 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Before every read of a connected source, Clavia checks whether it can really reach that provider.
Where it cannot, it says so and stops there, having read nothing: one press connects the provider
and the flow resumes where it stopped. Where it is connected but this one file is not shared with
that account, or the connection has expired, it says that instead and there is nothing to press.
One gate per provider per request, however many links the request holds, and once a provider is
connected the gate is never shown for it again.

Where the source is a place rather than a file — a channel, a direct message or an email thread —
two things are confirmed in order: the place first, then the document in it.

**Nothing of this is built**, and the provider names, channel names and file names in her PRD are
sample data. What a gate blocks and what resumes after it is the flow's own, on the flow's page.
Two of her prototype defects land here, and both are written below as the target the prototype
misses: the gate connects instantly with no sign-in window, and it words itself differently for a
document in an email than for values in an email.

(from [part-1-chat/chat-turn/gate-a-source.md](../part-1-chat/chat-turn/gate-a-source.md))

## 2. Rules it follows

#### chat-turn.gate-a-source.r.the-live-connection-is-checked-before-every-read · Before every read, the live connection for that provider is checked
**When** a read of a connected source is about to run, **the system shall** check the live connection for that provider, and **shall** raise the gate only where that check says it is not connected.
- Status: decided.
- Example chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate: Given a provider connected earlier, in another conversation, whose connection has not expired, and a file shared with that account. When a link on that provider is pasted into a new conversation. Then the check says connected and the file is read straight away; no message of any kind is shown, not even a receipt; this is the call that goes ahead where the three refusals above would stop it.
- Example chat-turn.gate-a-source.x.the-gate-stops-and-resumes: Given a link to a document on a provider nobody in this workspace has connected. When the flow reaches the read. Then the check of the live connection says not connected, and a message in the thread says so; the message names the provider, says it will pick the work up where it stopped, and says it has read nothing and assumed nothing; pressing its one button connects the provider and the flow resumes at the read it stopped on; the message becomes a one-line receipt saying the provider is connected; no gate for that provider is raised again.

#### chat-turn.gate-a-source.r.the-gate-says-it-has-read-nothing-and-assumed-nothing · The gate says what it cannot open, and that it has read nothing and assumed nothing
**When** the gate is raised, **the system shall** name the provider it cannot reach, say that it will pick the work up where it stopped, and say that it has read nothing and assumed nothing.
- Status: decided.
- Example chat-turn.gate-a-source.x.the-gate-stops-and-resumes: Given a link to a document on a provider nobody in this workspace has connected. When the flow reaches the read. Then the check of the live connection says not connected, and a message in the thread says so; the message names the provider, says it will pick the work up where it stopped, and says it has read nothing and assumed nothing; pressing its one button connects the provider and the flow resumes at the read it stopped on; the message becomes a one-line receipt saying the provider is connected; no gate for that provider is raised again.

#### chat-turn.gate-a-source.r.one-press-connects-and-the-flow-resumes-where-it-stopped · One press connects the provider and the flow resumes at the step that stopped
**When** the person presses the gate's one button, **the system shall** connect that provider, turn the button into the connected state, and resume the flow at the step it stopped on rather than from the beginning.
- Status: decided; open: q.chat-asks-gate-connect-opens-a-sign-in.
- Example chat-turn.gate-a-source.x.the-gate-stops-and-resumes: Given a link to a document on a provider nobody in this workspace has connected. When the flow reaches the read. Then the check of the live connection says not connected, and a message in the thread says so; the message names the provider, says it will pick the work up where it stopped, and says it has read nothing and assumed nothing; pressing its one button connects the provider and the flow resumes at the read it stopped on; the message becomes a one-line receipt saying the provider is connected; no gate for that provider is raised again.

#### chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in · Connecting takes the person through the provider's own sign-in
**When** the person presses the gate's button, **the system shall** take them through the provider's own sign-in and connect only on what comes back from it.
- Status: unknown; open: q.chat-asks-gate-connect-opens-a-sign-in.
- Example chat-turn.gate-a-source.x.connecting-goes-through-the-providers-sign-in: Given a gate open for a provider that is not connected. When the person presses its button. Then the provider's own sign-in opens; the provider is connected only on what comes back from it; a sign-in the person abandons leaves the provider not connected and the gate still open.

#### chat-turn.gate-a-source.r.a-connection-holds-for-the-whole-workspace-and-every-later-chat · Once a person has connected, no second gate is raised for that provider in any later chat of theirs
**While** a provider is connected for a person, **the system shall** read a second link on that provider straight away, in this conversation of theirs and in every later one, with no message of any kind.
- Status: decided.
- Example chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate: Given a provider connected earlier, in another conversation, whose connection has not expired, and a file shared with that account. When a link on that provider is pasted into a new conversation. Then the check says connected and the file is read straight away; no message of any kind is shown, not even a receipt; this is the call that goes ahead where the three refusals above would stop it.
- Example chat-turn.gate-a-source.x.each-person-connects-their-own-account: Given Grace and Roger each ask for something that reads a file on the same drive, in conversations of their own. When Grace answers her gate and connects. Then the account Grace signed in with is the one her reads of that drive go through, then and later; no second gate is raised for Grace for that provider, in that conversation or in any later one of hers; Roger still gets his own gate, because Grace's connection is not his; what Roger's reads can reach is what his own account can reach, not what Grace's can.

#### chat-turn.gate-a-source.r.a-connection-made-from-a-gate-is-the-persons-own · Each person connects their own account from a gate, and every later read goes through their own
**When** a gate is answered, **the system shall** connect that person's own account and no one else's, and **shall** make every later read of that provider for that person go through the account they connected.
- Status: decided.
- Example chat-turn.gate-a-source.x.each-person-connects-their-own-account: Given Grace and Roger each ask for something that reads a file on the same drive, in conversations of their own. When Grace answers her gate and connects. Then the account Grace signed in with is the one her reads of that drive go through, then and later; no second gate is raised for Grace for that provider, in that conversation or in any later one of hers; Roger still gets his own gate, because Grace's connection is not his; what Roger's reads can reach is what his own account can reach, not what Grace's can.

#### chat-turn.gate-a-source.r.connected-but-this-file-is-not-shared · Connected but this one file is not shared: a different message, with nothing to press
**If** the provider is connected and this one file is not shared with that account, **then the system shall** say so, say what would fix it, and offer no connect button.
- Status: decided.
- Example chat-turn.gate-a-source.x.a-file-that-is-not-shared-says-so: Given a provider that is connected, and one file on it that is not shared with that account. When the flow reaches the read. Then the message says it is connected to that provider and that this file is not shared with that account; it says what would fix it: the owner shares it, or the person uploads a copy; there is nothing to press, because connecting again would change nothing.
- Example chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate: Given a provider connected earlier, in another conversation, whose connection has not expired, and a file shared with that account. When a link on that provider is pasted into a new conversation. Then the check says connected and the file is read straight away; no message of any kind is shown, not even a receipt; this is the call that goes ahead where the three refusals above would stop it.

#### chat-turn.gate-a-source.r.an-expired-connection-says-reconnect-once · An expired connection says reconnect, once, and names the provider
**If** the connection for that provider has expired, **then the system shall** say so once, naming the provider, and ask for it to be connected again.
- Status: decided.
- Example chat-turn.gate-a-source.x.an-expired-connection-asks-once: Given a provider connected long ago whose connection has expired, and two links on it in one request. When the flow reaches the first read. Then one message says the connection to that provider has expired and asks for it again, naming the provider; it is said once, not once per link.
- Example chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate: Given a provider connected earlier, in another conversation, whose connection has not expired, and a file shared with that account. When a link on that provider is pasted into a new conversation. Then the check says connected and the file is read straight away; no message of any kind is shown, not even a receipt; this is the call that goes ahead where the three refusals above would stop it.

#### chat-turn.gate-a-source.r.one-gate-per-provider-per-request · One gate per provider per request, never one per link
**When** one request or batch holds several links on one provider, **the system shall** raise one gate for that provider rather than one per link, and **shall** resume with all of those links once it is answered.
- Status: decided.
- Example chat-turn.gate-a-source.x.several-links-raise-one-gate: Given one batch holding four links on one unconnected provider and one link on a second unconnected provider. When the flow reaches the reads. Then two gates are raised, one per provider, not five; answering the first resumes with all four of its links.

#### chat-turn.gate-a-source.r.the-answered-gate-is-a-receipt-and-is-never-shown-again · The answered gate becomes a one-line receipt and is never raised again for that provider
**When** a gate is answered, **the system shall** leave it in the conversation as a one-line receipt saying the provider is connected, and **shall** raise no further gate for that provider.
- Status: decided.
- Example chat-turn.gate-a-source.x.the-gate-stops-and-resumes: Given a link to a document on a provider nobody in this workspace has connected. When the flow reaches the read. Then the check of the live connection says not connected, and a message in the thread says so; the message names the provider, says it will pick the work up where it stopped, and says it has read nothing and assumed nothing; pressing its one button connects the provider and the flow resumes at the read it stopped on; the message becomes a one-line receipt saying the provider is connected; no gate for that provider is raised again.
- Example chat-turn.gate-a-source.x.a-link-on-a-connected-provider-opens-with-no-gate: Given a provider connected earlier, in another conversation, whose connection has not expired, and a file shared with that account. When a link on that provider is pasted into a new conversation. Then the check says connected and the file is read straight away; no message of any kind is shown, not even a receipt; this is the call that goes ahead where the three refusals above would stop it.

#### chat-turn.gate-a-source.r.a-place-is-confirmed-before-the-document-in-it · A channel, a direct message or an email thread is confirmed first, then the document in it
**When** the source is a channel, a direct message or an email thread, **the system shall** confirm the place first and the document in it second, as two questions in that order.
- Status: decided.
- Example chat-turn.gate-a-source.x.the-place-then-the-document: Given a channel tagged in the message, holding several documents. When the flow reaches the read. Then the first question confirms the place; only once that is answered does the second question ask which document in it; neither is guessed from the other.
- Example chat-turn.gate-a-source.x.a-direct-message-reads-only-what-was-pointed-at: Given a direct message with another lawyer, holding a document the person pointed at and several they did not. When the flow reaches the read. Then it says first that only the document pointed at will be read; the place is confirmed, then which document; nothing else in that conversation is read.

#### chat-turn.gate-a-source.r.a-direct-message-is-read-only-where-it-was-pointed · In a direct message only the document pointed at is read, and that is said first
**While** the source is a direct message, **the system shall** read only the document that was pointed at, and **shall** say that before it reads anything.
- Status: decided.
- Example chat-turn.gate-a-source.x.a-direct-message-reads-only-what-was-pointed-at: Given a direct message with another lawyer, holding a document the person pointed at and several they did not. When the flow reaches the read. Then it says first that only the document pointed at will be read; the place is confirmed, then which document; nothing else in that conversation is read.

#### chat-turn.gate-a-source.r.the-gate-is-worded-the-same-whatever-is-behind-it · The gate says the same thing for a document in an email as for values in an email
**The system shall** word the gate the same way whatever the source holds, so a document in an email and values in an email are refused in the same words.
- Status: decided.
- Example chat-turn.gate-a-source.x.one-wording-for-a-document-and-for-values: Given one email thread holding a document, and another holding values in its body, both on a provider that is not connected. When the gate is raised for each. Then both gates say the same thing in the same words; neither wording turns on what the email happens to hold.

#### chat-turn.gate-a-source.r.the-gate-is-a-message-and-not-a-question-card · The gate is a message in the thread, not a question card
**The system shall** show the gate as a message in the thread with one button, and **shall not** show it as a question card.
- Status: conflict; open: q.chat-asks-gate-is-a-message-or-a-card.
- Example chat-turn.gate-a-source.x.the-gate-stops-and-resumes: Given a link to a document on a provider nobody in this workspace has connected. When the flow reaches the read. Then the check of the live connection says not connected, and a message in the thread says so; the message names the provider, says it will pick the work up where it stopped, and says it has read nothing and assumed nothing; pressing its one button connects the provider and the flow resumes at the read it stopped on; the message becomes a one-line receipt saying the provider is connected; no gate for that provider is raised again.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a gate is never copied; each request raises its own, one per provider.
- **deleted-link**: [chat-turn.gate-a-source.r.connected-but-this-file-is-not-shared](../part-1-chat/chat-turn/gate-a-source.md) · Connected but this one file is not shared: a different message, with nothing to press (decided).
- **empty-input**: n/a, the gate takes no input; its one button is pressed or it is not, and a gate nobody answers leaves the flow stopped with nothing read (chat-turn.gate-a-source.r.the-gate-says-it-has-read-nothing-and-assumed-nothing).
- **outside**: [chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in](../part-1-chat/chat-turn/gate-a-source.md) · Connecting takes the person through the provider's own sign-in (unknown; open: q.chat-asks-gate-connect-opens-a-sign-in).
- **outside-must-not-hold**: [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md). Open question: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
- **outside-value**: [q.chat-asks-gate-where-a-connection-is-stored](../part-1-chat/chat-turn/gate-a-source.md). Open question: Which record holds the connection a gate makes, for each provider these flows read (a drive, Slack, Teams and the mail)? The book already puts the Outlook connection in settings (dec.2026-11-01.outlook-connection-lives-in-settings). Her PRD says a connection holds for the whole workspace and names no store.
- **same-time**: [chat-turn.gate-a-source.r.one-gate-per-provider-per-request](../part-1-chat/chat-turn/gate-a-source.md) · One gate per provider per request, never one per link (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.gate-a-source.r.an-expired-connection-says-reconnect-once](../part-1-chat/chat-turn/gate-a-source.md) · An expired connection says reconnect, once, and names the provider (decided).
- **who-may**: [chat-turn.gate-a-source.r.a-connection-made-from-a-gate-is-the-persons-own](../part-1-chat/chat-turn/gate-a-source.md) · Each person connects their own account from a gate, and every later read goes through their own (decided).
- **who-receives**: n/a, the gate sends nothing to anybody; it asks for a connection and reads with it.

## 8. Where the screen says something else

- screen.connector-gate.connect shows: Connect, which becomes Connected. What really happens: it connects the provider for the whole workspace and every later chat, not only for this link, and the prototype does it with no sign-in window at all (rule [chat-turn.gate-a-source.r.connecting-takes-the-person-through-the-providers-own-sign-in](../part-1-chat/chat-turn/gate-a-source.md)).
- screen.connector-gate.message shows: it says the account is connected but this file is not shared with it. What really happens: nothing can be pressed here: the fix is the owner sharing the file or the person uploading a copy, and both are outside this screen (rule [chat-turn.gate-a-source.r.connected-but-this-file-is-not-shared](../part-1-chat/chat-turn/gate-a-source.md)).
- screen.connector-gate.message shows: the same words whatever the source holds. What really happens: the prototype says one thing for a document in an email and another for values in an email, and her PRD says it should say the same thing in both (rule [chat-turn.gate-a-source.r.the-gate-is-worded-the-same-whatever-is-behind-it](../part-1-chat/chat-turn/gate-a-source.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-asks-gate-who-may-connect-a-provider](../part-1-chat/chat-turn/gate-a-source.md) (one-way door, answered): A connection made from a gate holds for the whole workspace and every later chat. Who may make one: anybody who hits the gate, or only an administrator? And whose account is it read with afterwards? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-asks-gate-connect-opens-a-sign-in](../part-1-chat/chat-turn/gate-a-source.md) (two-way door, open): Her prototype defects say the gate's Connect succeeds instantly with no sign-in window. A real connection cannot. What happens when the person presses it, and does the flow resume on its own afterwards? If no answer: the provider's own sign-in opens, and the flow resumes by itself once it comes back.
- [q.chat-asks-gate-is-a-message-or-a-card](../part-1-chat/chat-turn/gate-a-source.md) (two-way door, open): Her section 2 and her component catalogue both say the connector gate is a message in the thread and not a question card, by design. Her prototype defects list says the gate being a thread message rather than a question card is a defect. Which is it? If no answer: a message in the thread with one button, as her section 2 and her catalogue have it.
- [q.chat-asks-gate-where-a-connection-is-stored](../part-1-chat/chat-turn/gate-a-source.md) (two-way door, open): Which record holds the connection a gate makes, for each provider these flows read (a drive, Slack, Teams and the mail)? The book already puts the Outlook connection in settings (dec.2026-11-01.outlook-connection-lives-in-settings). Her PRD says a connection holds for the whole workspace and names no store. If no answer: one connection record per provider per workspace, in settings, as the Outlook connection already is.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
