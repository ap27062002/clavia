---
id: book.answer-chat-thread-take-a-correction
kind: generated
title: What happens when someone does this: Take a correction the person made in passing, say it back, and keep it
status: generated
---

# What happens when: Take a correction the person made in passing, say it back, and keep it

Action `chat-thread.take-a-correction`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/take-a-correction.md](../part-1-chat/chat-thread/take-a-correction.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the Correcting the agent’s memory of you kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer asks for a note and corrects one of her habits in the same breath — no call this time.
Clavia takes the correction without asking about it, drafts the note without that habit, and says
back in the thread which habit it left out and that she said so.

Nothing about this is built. The habits a correction corrects are read on
[read-my-habits.md](../part-1-chat/chat-thread/read-my-habits.md), and the note itself is drafted by
[write-a-note.md](../part-1-chat/chat-thread/write-a-note.md); neither is repeated here.

**What is remembered, and where it is cleared.** Apoorva Ankit settled it on 2026-12-02
(dec.2026-12-02.a-remembered-habit-is-kept-and-cleared-on-a-screen-that-exists): a correction is
kept past the conversation it was made in, and the person sees it and clears it on a screen the
product already has, screen.settings.general-instructions. What that screen shows and how it saves
is part-9's and is not repeated here. The one thing still undecided is whether a remembered
correction goes into the person's own typed instructions on that screen or sits beside them as a
thing of its own; that is asked on [read-my-habits.md](../part-1-chat/chat-thread/read-my-habits.md), because it decides a
remembered habit at the same time.

(from [part-1-chat/chat-thread/take-a-correction.md](../part-1-chat/chat-thread/take-a-correction.md))

## 2. Rules it follows

#### chat-thread.take-a-correction.r.a-correction-is-taken-and-said-back · A correction made in passing is taken without a question, and said back
**When** the person's message carries a correction to one of her habits in passing, **the system shall** take it, draft the note in hand without that habit, and say back in the thread which habit it left out and that she said so, without opening a question card to confirm it.
- Status: decided.
- Example chat-thread.take-a-correction.x.no-call-this-time-is-said-back: Given a request R1, and habits already read for L1, one of them being to offer a call where there is more than one point. When L1 asks for the note on R1 in her own tone and adds, in the same message, no call this time. Then no question card opens to confirm the correction; the note is drafted with no offer of a call in it; the thread says which habit was left out, and that she said so; read back: reopening the note's card shows a draft with no offer of a call, and the sentence saying why stays in the conversation.

#### chat-thread.take-a-correction.r.a-correction-holds-for-the-notes-after-this-one · A correction is kept past the conversation, and the person clears it on the screen that already holds it
**Where** a correction has been taken, **the system shall** leave that habit out of the notes the person asks for after this one, **shall** keep it past the conversation it was made in rather than only for the one in hand, and **shall** show it to the person on screen.settings.general-instructions, where clearing it is what takes it away.
- Status: decided.
- Example chat-thread.take-a-correction.x.the-next-note-still-leaves-the-call-out: Given the correction of the example above, taken in this conversation. When L1 asks for a second note on another request, later, naming no correction this time. Then the second note offers no call either, because the correction holds past the note it was made in; the habit shown for the offer of a call reads as turned off, and the thread says who turned it off; it still holds after she reloads the page, closes the conversation and signs in again, because the correction is kept past the conversation it was made in; read back: the second note's card opens a draft with no offer of a call in it.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot send a correction in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled, so a correction is never taken half way through a draft. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Correcting the agent’s memory of you (kind.chat-flow.flow-45-correcting-the-agent-s-memory-of-you): the Correcting the agent’s memory of you kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-45-correcting-the-agent-s-memory-of-you](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, the correction is read out of the message the person just sent, so nothing of this action is on screen waiting to be overtaken by another write.
- **copy**: n/a, a correction is not a record of this book, so nothing copies one; a conversation is never copied either.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: a request that is gone, or is not theirs to open, is named in the reply and nothing runs until the person picks another.
- **empty-input**: [chat-thread.take-a-correction.r.a-correction-is-taken-and-said-back](../part-1-chat/chat-thread/take-a-correction.md) · A correction made in passing is taken without a question, and said back (decided).
- **outside**: n/a, nothing leaves the app. The correction changes the draft in the conversation and no system outside is told anything.
- **outside-must-not-hold**: [chat-thread.write-a-note.r.none-of-our-playbook-goes-to-the-other-side](../part-1-chat/chat-thread/write-a-note.md) · None of our playbook goes into a note that the other side reads (decided).
- **read-cap**: n/a, the read is the one request the note is about, so no read of this action reaches a row limit; the five sent notes a correction corrects are capped by chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-thread.take-a-correction.r.a-correction-holds-for-the-notes-after-this-one](../part-1-chat/chat-thread/take-a-correction.md) · A correction is kept past the conversation, and the person clears it on the screen that already holds it (decided).
- **where-a-remembered-value-is-kept**: [q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it](../part-1-chat/chat-thread/read-my-habits.md). Open question: Her answer of 2026-12-02 keeps a habit and a correction past the conversation and sends the person to screen.settings.general-instructions to see and clear them. That screen has one box on it today, the person's own standing instructions, ai-agent-user-setting.f.instructions, which the book records as kept exactly as typed and which nothing in Legal Brain's chat reads yet (ai-agent-user-setting.r.the-chat-reads-the-profile). Her answer does not say whether a remembered habit is written into that box or kept as its own thing shown on the same screen beside it. Which is it?
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [chat-thread.write-a-note.r.none-of-our-playbook-goes-to-the-other-side](../part-1-chat/chat-thread/write-a-note.md) · None of our playbook goes into a note that the other side reads (decided).
- [chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent](../part-1-chat/chat-thread/read-my-habits.md) · Habits come from the last five notes that person sent, read for habits and not for content (decided; open: q.chat-thread-read-my-habits-which-five-notes, q.chat-thread-read-my-habits-nothing-sent-to-read).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it](../part-1-chat/chat-thread/read-my-habits.md) (one-way door, open): Her answer of 2026-12-02 keeps a habit and a correction past the conversation and sends the person to screen.settings.general-instructions to see and clear them. That screen has one box on it today, the person's own standing instructions, ai-agent-user-setting.f.instructions, which the book records as kept exactly as typed and which nothing in Legal Brain's chat reads yet (ai-agent-user-setting.r.the-chat-reads-the-profile). Her answer does not say whether a remembered habit is written into that box or kept as its own thing shown on the same screen beside it. Which is it? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, answered): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-read-my-habits-nothing-sent-to-read](../part-1-chat/chat-thread/read-my-habits.md) (two-way door, open): A person who has sent no notes yet, or fewer than five, gives the read nothing or almost nothing to go on. Her PRD does not say what happens, and the one thing it rules out is inventing a tone, because tone is observable or it is flattery. What is drafted for a person with nothing sent? If no answer: it says it has no sent notes to read and drafts in a plain house tone, naming that in the thread, so nothing is passed off as the person's own voice.
- [q.chat-thread-read-my-habits-which-five-notes](../part-1-chat/chat-thread/read-my-habits.md) (two-way door, open): Her principle says the last five notes the person sent. Her flow 43 says the last five notes sent on matters like this. Those are two reads: one takes the five most recent notes whatever they were about, the other takes the five most recent on a matter of this kind, which may mean reading past far more than five. Which five are read, and what decides that a matter is like this one? If no answer: the five most recent notes the person sent to a counterparty, whatever the matter, because that is the larger and plainer sample.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
