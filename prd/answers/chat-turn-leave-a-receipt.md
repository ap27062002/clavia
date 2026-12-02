---
id: book.answer-chat-turn-leave-a-receipt
kind: generated
title: What happens when someone does this: Keep an answered card in the conversation as a one-line receipt
status: generated
---

# What happens when: Keep an answered card in the conversation as a one-line receipt

Action `chat-turn.leave-a-receipt`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/leave-a-receipt.md](../part-1-chat/chat-turn/leave-a-receipt.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Send a message in a conversation, and get the turn it runs.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

When a card is answered it stops being a card: it becomes one line — a tick, the question, then the
answer — and stays in the conversation as the record of what was decided. The question card, the
list card and the connector gate all end this way, so a person reading the thread afterwards can
see every decision that the work rests on without opening anything.

**Nothing of this is built**, and the wordings in her PRD are sample data. Nothing is written,
saved or sent by a receipt: it is the record of a press, not a record kept anywhere outside the
conversation. How long the conversation itself holds it is
chat-turn.keep.with-its-conversation on [00-about.md](../part-1-chat/chat-turn/00-about.md).

(from [part-1-chat/chat-turn/leave-a-receipt.md](../part-1-chat/chat-turn/leave-a-receipt.md))

## 2. Rules it follows

#### chat-turn.leave-a-receipt.r.an-answered-card-becomes-one-line · An answered card becomes one line: a tick, the question, the answer
**When** a card is answered, **the system shall** replace it with one line holding a tick, the question and the answer, with the answer in bold.
- Status: decided.
- Example chat-turn.leave-a-receipt.x.a-question-becomes-its-receipt: Given a question card asking which position to draft to, with three options. When the person answers it. Then the card is replaced by one line: a tick, the question, and the answer in bold; the line stays in the conversation as the run goes on; it holds no secret, because the answer was an option and not a typed value.

#### chat-turn.leave-a-receipt.r.the-receipt-stays-as-the-record-of-what-was-decided · The receipt stays in the conversation as the record of what was decided
**The system shall** leave every receipt in the conversation for as long as the conversation lasts, as the record of what was decided.
- Status: decided.
- Example chat-turn.leave-a-receipt.x.a-question-becomes-its-receipt: Given a question card asking which position to draft to, with three options. When the person answers it. Then the card is replaced by one line: a tick, the question, and the answer in bold; the line stays in the conversation as the run goes on; it holds no secret, because the answer was an option and not a typed value.
- Example chat-turn.leave-a-receipt.x.the-receipts-of-a-run-stack-up: Given a setup run of three questions, answered one after another. When the third is answered. Then three lines stand in the conversation, in the order they were answered; each holds its own question and its own answer; a person scrolling back later reads what the draft rests on without opening anything.

#### chat-turn.leave-a-receipt.r.several-answers-from-one-set-stack-as-lines · Several answers from one run stack as lines, in the order they were answered
**When** a run asks more than one question, **the system shall** stack their receipts as lines, in the order the questions were answered.
- Status: decided.
- Example chat-turn.leave-a-receipt.x.the-receipts-of-a-run-stack-up: Given a setup run of three questions, answered one after another. When the third is answered. Then three lines stand in the conversation, in the order they were answered; each holds its own question and its own answer; a person scrolling back later reads what the draft rests on without opening anything.

#### chat-turn.leave-a-receipt.r.the-three-surfaces-that-end-in-a-receipt · The question card, the list card and the gate all end in the same receipt
**The system shall** end a question card, a list card and an answered connector gate in this same one-line receipt, and **shall** use no other shape for any of them.
- Status: decided.
- Example chat-turn.leave-a-receipt.x.the-list-card-and-the-gate-end-the-same-way: Given a list card pairing a sheet of values to a template, and a connector gate for the drive the sheet sits on. When the gate is connected and the card is applied. Then the gate becomes a one-line receipt saying the provider is connected; the card becomes a one-line receipt holding its own title and the count of what was applied; both are the same shape as an answered question's line.

#### chat-turn.leave-a-receipt.r.a-list-cards-receipt-names-the-card-and-counts-what-was-applied · A list card's receipt names the card and counts what was applied
**When** a list card is applied, **the system shall** write its receipt as the card's own title and the count of what was applied.
- Status: decided.
- Example chat-turn.leave-a-receipt.x.the-list-card-and-the-gate-end-the-same-way: Given a list card pairing a sheet of values to a template, and a connector gate for the drive the sheet sits on. When the gate is connected and the card is applied. Then the gate becomes a one-line receipt saying the provider is connected; the card becomes a one-line receipt holding its own title and the count of what was applied; both are the same shape as an answered question's line.

#### chat-turn.leave-a-receipt.r.a-receipt-never-carries-a-secret · A receipt says what was achieved and never what was typed, on every surface and for every secret
**If** the answer a person typed was a secret of any kind, **then the system shall** say in the receipt only what was achieved with it and **shall not** put the value in it, on every surface a card is shown on.
- Status: decided.
- Example chat-turn.leave-a-receipt.x.an-unlocked-file-reads-unlocked-not-the-password: Given a locked file whose password the person typed into the unlock card's masked field. When the file opens. Then the receipt says that file is unlocked; the password is nowhere in the line, the thread or the work log.
- Example chat-turn.leave-a-receipt.x.a-question-becomes-its-receipt: Given a question card asking which position to draft to, with three options. When the person answers it. Then the card is replaced by one line: a tick, the question, and the answer in bold; the line stays in the conversation as the run goes on; it holds no secret, because the answer was an option and not a typed value.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a receipt is never copied as a record; the clipboard copy of a reply is screen.bot-turn.copy and makes nothing.
- **deleted-link**: [q.chat-asks-receipt-when-what-it-named-is-gone](../part-1-chat/chat-turn/leave-a-receipt.md). Open question: A receipt names a document, a playbook or a request. That thing is deleted, or stops being one the reader may open, while the conversation is still on screen. What does the receipt line show then?
- **empty-input**: n/a, a receipt takes no input of its own; it is written from the answer the card was given, and a card cannot be answered with nothing (chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero).
- **outside**: n/a, a receipt is a line in the conversation and goes nowhere outside the app.
- **outside-must-not-hold**: [chat-turn.leave-a-receipt.r.a-receipt-never-carries-a-secret](../part-1-chat/chat-turn/leave-a-receipt.md) · A receipt says what was achieved and never what was typed, on every surface and for every secret (decided).
- **outside-value**: n/a, nothing goes out of the app from a receipt.
- **same-time**: [chat-turn.ask-one-question.r.never-two-cards-open-at-once](../part-1-chat/chat-turn/ask-one-question.md) · Never two questions open at the same time (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-turn.leave-a-receipt.r.the-receipt-stays-as-the-record-of-what-was-decided](../part-1-chat/chat-turn/leave-a-receipt.md) · The receipt stays in the conversation as the record of what was decided (decided).
- **who-may**: [q.chat-asks-who-may-answer-a-card](../part-1-chat/chat-turn/ask-one-question.md). Open question: Who may answer a question card or a list card? Every one of her flows is one person's conversation, and she says nothing about a second reader. A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so a card may be in front of somebody who is not the person who asked.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-turn.ask-a-list.r.the-counting-button-counts-and-is-off-at-zero](../part-1-chat/chat-turn/ask-a-list.md) · The one button counts what is ticked, and is off at zero (decided).
- [chat-turn.ask-one-question.r.never-two-cards-open-at-once](../part-1-chat/chat-turn/ask-one-question.md) · Never two questions open at the same time (decided).

## 10. Open questions on the way

- [q.chat-asks-receipt-never-carries-a-secret](../part-1-chat/chat-turn/leave-a-receipt.md) (one-way door, answered): The unlock card of flow 59 is the one place a person types a secret, and her PRD says the receipt reads unlocked and never the value. Flow 59 is specified and not built, and her open decision 2 reverses her earlier never-ask rule. Does this rule hold for every surface the unlock card reaches, and for any other secret a card may one day ask for? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-asks-receipt-when-what-it-named-is-gone](../part-1-chat/chat-turn/leave-a-receipt.md) (two-way door, open): A receipt names a document, a playbook or a request. That thing is deleted, or stops being one the reader may open, while the conversation is still on screen. What does the receipt line show then? If no answer: the line stands as written, because it is the record of what was decided at the time, and the name in it is not a link into the thing.
- [q.chat-asks-who-may-answer-a-card](../part-1-chat/chat-turn/ask-one-question.md) (two-way door, open): Who may answer a question card or a list card? Every one of her flows is one person's conversation, and she says nothing about a second reader. A chat can be shared (dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), so a card may be in front of somebody who is not the person who asked. If no answer: only the person whose conversation it is: anyone else sees the card and the receipt and cannot answer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
