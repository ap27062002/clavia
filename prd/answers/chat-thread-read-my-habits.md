---
id: book.answer-chat-thread-read-my-habits
kind: generated
title: What happens when someone does this: Read the person's own habits out of the notes they have sent
status: generated
---

# What happens when: Read the person's own habits out of the notes they have sent

Action `chat-thread.read-my-habits`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/read-my-habits.md](../part-1-chat/chat-thread/read-my-habits.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** "the switch on a habit line" on screen.chat-habits.turn-off (ours: not built yet. On the habit line itself, in the thread, beside how often that habit holds. Her PRD names the behaviour and not the control, so nothing here is measured from the artifact); the Redraft a note in my tone kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Before a note is drafted in the person's own tone, Clavia reads the last five notes that person
sent, for habits rather than for content, and states what it found in the conversation. Each habit
comes with how often it holds and where it was seen, and the person can turn any of them off.

Nothing about this is built. The tone itself is never a claim Clavia makes on its own: the PM's own
sentence is that tone is observable or it is flattery, which is why every habit on this page owes
both a frequency and a place it was seen.

**This page is the one that touches somebody's own words.** The notes it reads are a person's sent
mail, which part-4-requests holds as its email rows and does not write here. Reading them is read
only: this action writes no field, no history row and no stored copy anywhere. Where a habit it has
read, or a habit the person turned off, would be kept once the conversation ends is not written
anywhere in her PRD, and that gap is the one-way question at the foot of this page.

(from [part-1-chat/chat-thread/read-my-habits.md](../part-1-chat/chat-thread/read-my-habits.md))

## 2. Rules it follows

#### chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent · Habits come from the last five notes that person sent, read for habits and not for content
**When** a note is asked for in the person's own tone, **the system shall** read the five most recent notes that person themselves sent, for habits rather than for content, with no search and no filter over them, and shall offer no habit it did not read there.
- Status: decided; open: q.chat-thread-read-my-habits-which-five-notes, q.chat-thread-read-my-habits-nothing-sent-to-read.
- Example chat-thread.read-my-habits.x.five-sent-notes-are-read-for-habits: Given a lawyer L1 who has sent eleven notes, and a colleague L2 who has sent forty; a request R1 that L1 asks for a note on, in her own tone. When L1 presses Send. Then the five most recent notes L1 sent are read, and the other six are not; not one of L2's forty notes is read, however close to R1 they sit; what is read is their habits and not what they said: no sentence of a sent note is carried into the draft; read back: the sentence in the thread names five notes, all of them L1's own.

#### chat-thread.read-my-habits.r.each-habit-says-how-often-it-holds-and-where-it-was-seen · Each habit says how often it holds and where it was seen
**When** habits are shown to the person, **the system shall** give each one how often it holds and where it was seen, and shall show no habit it cannot place.
- Status: decided.
- Example chat-thread.read-my-habits.x.a-habit-carries-its-frequency-and-its-place: Given five notes L1 sent, three of which number the points she is making. When her habits are shown before the note is drafted. Then the habit of numbering the points is shown with how often it holds and the notes it was seen in; a habit that appeared in no note read is not shown at all; a habit whose only note is gone by the time the habits are shown cannot be placed, so it is not shown; read back: every habit line in the thread carries both a frequency and a place.

#### chat-thread.read-my-habits.r.the-habits-are-said-and-never-asked · The habits are stated in the thread with where they came from, and never asked
**When** the habits have been read, **the system shall** state them in the thread with where each one came from, before any question is asked, and shall never ask the person to confirm them.
- Status: decided.
- Example chat-thread.read-my-habits.x.the-habits-are-said-and-no-card-opens: Given a request R1, and five notes L1 sent. When L1 asks for the note on R1 in her own tone. Then the habits are stated in the thread, each with where it came from; no question card opens to confirm them, and none opens later in the run to ask them again; read back: the habits stay in the conversation as the record of what the tone was read from.

#### chat-thread.read-my-habits.r.a-habit-can-be-turned-off · Any habit can be turned off, and the note is drafted without it
**When** the person turns a habit off, **the system shall** draft the note in hand without that habit, and shall keep the remaining habits as they were read.
- Status: decided.
- Example chat-thread.read-my-habits.x.a-habit-is-turned-off-and-the-draft-drops-it: Given the habits of the example above, stated in the thread, one of them being to offer a call. When L1 turns the offer-of-a-call habit off before the note is drafted. Then the drafted note offers no call; the other habits are drafted as they were read, and none of them is re-read; read back: reopening the note's card shows a draft with no offer of a call in it.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this read in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Redraft a note in my tone (kind.chat-flow.flow-43-redraft-a-note-in-my-tone): the Redraft a note in my tone kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-43-redraft-a-note-in-my-tone](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, the read makes no record, so there is nothing to copy; a conversation is never copied either.
- **deleted-link**: [chat-thread.read-my-habits.r.each-habit-says-how-often-it-holds-and-where-it-was-seen](../part-1-chat/chat-thread/read-my-habits.md) · Each habit says how often it holds and where it was seen (decided).
- **empty-input**: [q.chat-thread-read-my-habits-nothing-sent-to-read](../part-1-chat/chat-thread/read-my-habits.md). Open question: A person who has sent no notes yet, or fewer than five, gives the read nothing or almost nothing to go on. Her PRD does not say what happens, and the one thing it rules out is inventing a tone, because tone is observable or it is flattery. What is drafted for a person with nothing sent?
- **outside**: n/a, the read sends nothing and changes nothing outside the app; it reads mail the firm already holds and states what it found in the conversation.
- **read-cap**: [chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent](../part-1-chat/chat-thread/read-my-habits.md) · Habits come from the last five notes that person sent, read for habits and not for content (decided; open: q.chat-thread-read-my-habits-which-five-notes, q.chat-thread-read-my-habits-nothing-sent-to-read).
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **scope**: [chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent](../part-1-chat/chat-thread/read-my-habits.md) · Habits come from the last five notes that person sent, read for habits and not for content (decided; open: q.chat-thread-read-my-habits-which-five-notes, q.chat-thread-read-my-habits-nothing-sent-to-read).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-thread.read-my-habits.r.habits-come-from-the-last-five-notes-the-person-sent](../part-1-chat/chat-thread/read-my-habits.md) · Habits come from the last five notes that person sent, read for habits and not for content (decided; open: q.chat-thread-read-my-habits-which-five-notes, q.chat-thread-read-my-habits-nothing-sent-to-read).
- **where-a-remembered-value-is-kept**: [q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it](../part-1-chat/chat-thread/read-my-habits.md). Open question: Her answer of 2026-12-02 keeps a habit and a correction past the conversation and sends the person to screen.settings.general-instructions to see and clear them. That screen has one box on it today, the person's own standing instructions, ai-agent-user-setting.f.instructions, which the book records as kept exactly as typed and which nothing in Legal Brain's chat reads yet (ai-agent-user-setting.r.the-chat-reads-the-profile). Her answer does not say whether a remembered habit is written into that box or kept as its own thing shown on the same screen beside it. Which is it?
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-a-remembered-habit-into-the-instructions-box-or-beside-it](../part-1-chat/chat-thread/read-my-habits.md) (one-way door, open): Her answer of 2026-12-02 keeps a habit and a correction past the conversation and sends the person to screen.settings.general-instructions to see and clear them. That screen has one box on it today, the person's own standing instructions, ai-agent-user-setting.f.instructions, which the book records as kept exactly as typed and which nothing in Legal Brain's chat reads yet (ai-agent-user-setting.r.the-chat-reads-the-profile). Her answer does not say whether a remembered habit is written into that box or kept as its own thing shown on the same screen beside it. Which is it? If no answer: wait.
- [q.chat-thread-where-a-remembered-habit-or-correction-is-kept](../part-1-chat/chat-thread/read-my-habits.md) (one-way door, answered): A habit read from somebody's last five sent notes, a habit they turned off, and a correction they made in passing are all things about a person, read from that person's own words. Her PRD says a correction is remembered and that the memory is updated for next time, and it says nothing at all about where any of it is kept, for how long, or whether the person can see it and clear it. The nearest thing she has written is her open decision 7, What the thread keeps, about a file dropped in from a laptop, which she answers only with: a privacy door; needs the PM. Nothing in the book settles it either: the conversation's own keep rule says a conversation lasts as long as the open tab, and the PM's answer that a conversation survives a reload left the store to the developers and said nothing about anything read about a person. So: where is a remembered habit or correction kept, for how long, and can the person see it and clear it? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-thread-read-my-habits-nothing-sent-to-read](../part-1-chat/chat-thread/read-my-habits.md) (two-way door, open): A person who has sent no notes yet, or fewer than five, gives the read nothing or almost nothing to go on. Her PRD does not say what happens, and the one thing it rules out is inventing a tone, because tone is observable or it is flattery. What is drafted for a person with nothing sent? If no answer: it says it has no sent notes to read and drafts in a plain house tone, naming that in the thread, so nothing is passed off as the person's own voice.
- [q.chat-thread-read-my-habits-which-five-notes](../part-1-chat/chat-thread/read-my-habits.md) (two-way door, open): Her principle says the last five notes the person sent. Her flow 43 says the last five notes sent on matters like this. Those are two reads: one takes the five most recent notes whatever they were about, the other takes the five most recent on a matter of this kind, which may mean reading past far more than five. Which five are read, and what decides that a matter is like this one? If no answer: the five most recent notes the person sent to a counterparty, whatever the matter, because that is the larger and plainer sample.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
