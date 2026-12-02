---
id: book.answer-chat-thread-write-a-note
kind: generated
title: What happens when someone does this: Draft a note to the counterparty in the person's own tone
status: generated
---

# What happens when: Draft a note to the counterparty in the person's own tone

Action `chat-thread.write-a-note`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/write-a-note.md](../part-1-chat/chat-thread/write-a-note.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the Redraft a note in my tone kind on Every chat journey that can happen, one row each; the A note when the request is not named kind on Every chat journey that can happen, one row each; the A note written for how that firm negotiates kind on Every chat journey that can happen, one row each; the A firm we have one round with kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer asks for a note to the other side, in their own tone and their usual structure, and Clavia
drafts it beside the conversation. It settles which request the note is about, shows the sequence it
will write in, and hands back a draft with nobody on it.

Nothing about this is built. The PM's PRD of 2026-12-02 records a prototype running on made-up
data, and says of itself that it is not the product book, so no rule here is `today` and the page
carries `ours: no-code-yet`.

Three other pages carry the rest of her section N, and none of it is repeated here: the habits that
give the note its tone are [read-my-habits.md](../part-1-chat/chat-thread/read-my-habits.md), a correction said in passing is
[take-a-correction.md](../part-1-chat/chat-thread/take-a-correction.md), and what we hold of how the other firm negotiates is
[read-how-they-negotiate.md](../part-1-chat/chat-thread/read-how-they-negotiate.md). The request the note is about lives in
part-4-requests and is read, never written, from here.

(from [part-1-chat/chat-thread/write-a-note.md](../part-1-chat/chat-thread/write-a-note.md))

## 2. Rules it follows

#### chat-thread.write-a-note.r.it-drafts-and-never-sends · It drafts the note and never sends it, and the note carries no recipient
**While** a note to the other side is being written, **the system shall** draft it and nothing more: it shall put no recipient on the note, shall not send it, and shall say nothing in it about where our fallback sits.
- Status: decided.
- Example chat-thread.write-a-note.x.a-note-comes-back-with-nobody-on-it: Given a request R1 with the other side's markup on it, and a lawyer who asks for a note to the counterparty about it. When she presses Send. Then a note is drafted beside the conversation; the note has no To, no Cc and no address anywhere on it; nothing in the note says what our fallback wording is, or that we have one; nothing leaves the app, and no system is told a note exists; read back: reopening the note from its card shows the same draft, still with no recipient on it.
- Example chat-thread.write-a-note.x.asked-to-send-it-it-hands-the-draft-back: Given the drafted note of the example above, beside the conversation. When the lawyer types "send it to them" and presses Send. Then nothing is sent, and no recipient is put on the note; the reply says the note is hers to send, and the draft stays where it is; read back: reopening the note's card shows the draft unchanged, and no sent copy exists anywhere.

#### chat-thread.write-a-note.r.none-of-our-playbook-goes-to-the-other-side · None of our playbook goes into a note that the other side reads
**While** the note is one the other side reads, **the system shall** put none of our playbook in it — no position, no fallback wording, no rung of the ladder — and shall say nothing in it about what we have observed of how that firm negotiates.
- Status: decided.
- Example chat-thread.write-a-note.x.the-draft-holds-no-position-and-no-trait: Given a ladder whose starting position on liability is twelve months of fees and whose fallback is twenty-four; we hold that this firm has come back on liability in every round we have had with them. When the lawyer asks for a note to the counterparty about the liability clause. Then the note asks for the twelve-month cap; the note nowhere says that twenty-four months is a fallback, or that a fallback exists; the note nowhere says that they always come back on liability; read back: reading the drafted note end to end finds no rung of the ladder and no observation about them.
- Example chat-thread.write-a-note.x.an-internal-map-may-say-our-positions: Given the same ladder and the same rounds as the example above. When the lawyer asks instead for the negotiation map as an email to our own deal team. Then that output is not this action: it is the internal one of make-something-else-from-this.md, and it may say our positions; the note this page drafts is unaffected, and still carries none of them; read back: the two outputs sit side by side in the conversation, and only the internal one names a fallback.

#### chat-thread.write-a-note.r.which-request-the-note-is-about · Which request the note is about is settled from the message, five ways
**When** a note is asked for, **the system shall** settle which request it is about before drafting: a request the message names is used and the person is told it was named; a counterparty with one open request uses that request and says so; a counterparty with several asks among theirs; a counterparty with none is written from the file, saying there is no request behind it; and with neither named it asks which request the note is about, offering up to four requests, each with its counterparty and its type.
- Status: decided; open: q.chat-thread-write-a-note-more-than-four-requests-to-choose-from.
- Example chat-thread.write-a-note.x.the-message-names-the-request: Given a request R1, open, with the other side's markup on it. When the lawyer asks for the note on R1 by naming R1 in the message. Then no question is asked; the thread says the person named R1, so a wrong reading can be caught before the draft; read back: the note's card names R1 as what it was written about.
- Example chat-thread.write-a-note.x.one-open-request-is-used-and-said: Given a counterparty C1 with exactly one open request, R1. When the lawyer asks for a note to C1 and names no request. Then no question is asked; the thread says R1 was used, and why it was the one; read back: the note's card names R1.
- Example chat-thread.write-a-note.x.several-open-requests-are-asked-among: Given a counterparty C1 with three open requests, R1, R2 and R3. When the lawyer asks for a note to C1 and names no request. Then one question card asks which of the three open with C1 the note is about; the three are its options, and no fourth request from another counterparty is offered; nothing is drafted until she answers; read back: the answered card stays in the conversation as the one-line record of which she picked.
- Example chat-thread.write-a-note.x.a-counterparty-with-none-is-written-from-the-file: Given a counterparty C1 with no open request at all, and documents on file. When the lawyer asks for a note to C1. Then no question is asked; the note is written from the file; the thread says there is no request behind it; read back: the note's card names no request, and the sentence saying so stays in the conversation.
- Example chat-thread.write-a-note.x.neither-is-named-so-it-asks: Given four open requests across three counterparties. When the lawyer asks for a note to the counterparty following her usual structure, naming neither a request nor a counterparty. Then one question card asks which request the note is about; up to four requests are offered, each showing its counterparty and its type; nothing is drafted until she answers; read back: the answered card stays as the record of which request the note was written about.

#### chat-thread.write-a-note.r.the-structure-is-shown-before-a-word-is-drafted · The sequence is shown before a word is drafted, because where a concession sits is a negotiating choice
**When** a note is asked for, **the system shall** show the person the sequence it will write in before it drafts a word of it — one line of thanks; what is attached and how much moved; the substantive points worst first; what we can live with, placed after the asks so that it reads as a trade; and the offer of a call — and shall draft in that order unless the person changes it.
- Status: decided.
- Example chat-thread.write-a-note.x.the-sequence-is-shown-first: Given a request R1 whose markup moved on two points and left two asks outstanding. When the lawyer asks for the note on R1. Then before any of the note is drafted, the thread shows the sequence: thanks, what is attached and how much moved, the two points worst first, what we can live with, then the offer of a call; what we can live with is shown after the asks and not before them; the note is then drafted in that order; read back: the drafted note's paragraphs stand in the order the sequence showed.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this note in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Redraft a note in my tone (kind.chat-flow.flow-43-redraft-a-note-in-my-tone): the Redraft a note in my tone kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-43-redraft-a-note-in-my-tone](../part-1-chat/kinds-chat-flow.md).
- A note when the request is not named (kind.chat-flow.flow-44-a-note-when-the-request-is-not-named): the A note when the request is not named kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-44-a-note-when-the-request-is-not-named](../part-1-chat/kinds-chat-flow.md).
- A note written for how that firm negotiates (kind.chat-flow.flow-46-a-note-written-for-how-that-firm-negotiates): the A note written for how that firm negotiates kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-46-a-note-written-for-how-that-firm-negotiates](../part-1-chat/kinds-chat-flow.md).
- A firm we have one round with (kind.chat-flow.flow-47-a-firm-we-have-one-round-with): the A firm we have one round with kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-47-a-firm-we-have-one-round-with](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, the note is drafted from the request as it was read, and the reply says what it read, so a request changed meanwhile is caught by the person reading that sentence rather than by the screen; the draft holds no unsaved edit of this book's own records.
- **copy**: n/a, a drafted note is not a record of this book and nothing copies one; a conversation is never copied either.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: a request that is gone, or is not theirs to open, is named in the reply and nothing runs until the person picks another.
- **empty-input**: [chat-thread.write-a-note.r.which-request-the-note-is-about](../part-1-chat/chat-thread/write-a-note.md) · Which request the note is about is settled from the message, five ways (decided; open: q.chat-thread-write-a-note-more-than-four-requests-to-choose-from).
- **outside**: n/a, nothing leaves the app. The note is drafted in the conversation and only the person sends it, from their own mail, which is why chat-thread.write-a-note.r.it-drafts-and-never-sends is a refusal and not a send rule.
- **outside-must-not-hold**: [chat-thread.write-a-note.r.none-of-our-playbook-goes-to-the-other-side](../part-1-chat/chat-thread/write-a-note.md) · None of our playbook goes into a note that the other side reads (decided).
- **read-cap**: [q.chat-thread-write-a-note-more-than-four-requests-to-choose-from](../part-1-chat/chat-thread/write-a-note.md). Open question: Her card offers up to four requests when neither a request nor a counterparty is named, each with its counterparty and its type. She does not say what a person with more than four open requests is shown, and the four are a ceiling she wrote down rather than a count of what exists. What happens past four?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-thread.write-a-note.r.the-structure-is-shown-before-a-word-is-drafted](../part-1-chat/chat-thread/write-a-note.md) · The sequence is shown before a word is drafted, because where a concession sits is a negotiating choice (decided).
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, answered): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-write-a-note-more-than-four-requests-to-choose-from](../part-1-chat/chat-thread/write-a-note.md) (two-way door, open): Her card offers up to four requests when neither a request nor a counterparty is named, each with its counterparty and its type. She does not say what a person with more than four open requests is shown, and the four are a ceiling she wrote down rather than a count of what exists. What happens past four? If no answer: the four whose requests were touched most recently, with a way to search the rest from the same card.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
