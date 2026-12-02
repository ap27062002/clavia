---
id: book.answer-chat-thread-read-how-they-negotiate
kind: generated
title: What happens when someone does this: Read how the other firm negotiates, and shape the letter with it
status: generated
---

# What happens when: Read how the other firm negotiates, and shape the letter with it

Action `chat-thread.read-how-they-negotiate`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/read-how-they-negotiate.md](../part-1-chat/chat-thread/read-how-they-negotiate.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the A note written for how that firm negotiates kind on Every chat journey that can happen, one row each; the A firm we have one round with kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Before a note goes to a counterparty, Clavia reads what we hold of how that firm has behaved with us
— what they come back on, how they answer, what moves them — and uses it to decide what the letter
asks for and in what order. None of it is said in the letter.

Nothing about this is built. This read is about the other firm and not about the person using Clavia:
the person's own habits are [read-my-habits.md](../part-1-chat/chat-thread/read-my-habits.md), and the two are different in kind
and never mixed. The note itself is drafted by [write-a-note.md](../part-1-chat/chat-thread/write-a-note.md).

The rounds and documents it reads sit in part-4-requests and part-6-vault, which this page names and
stops at: nothing here reads a counterparty record into a fact of its own, and nothing here writes
one.

(from [part-1-chat/chat-thread/read-how-they-negotiate.md](../part-1-chat/chat-thread/read-how-they-negotiate.md))

## 2. Rules it follows

#### chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it · How they negotiate shapes the letter and is never said in it
**When** a note is drafted for how the other firm negotiates, **the system shall** use what we hold of how the counterparty named in the message has behaved with us — read from the rounds on their requests in part-4-requests and their documents in part-6-vault — to choose which asks the letter makes, in what order, and what is offered as a trade, and **shall** say none of it in the letter.
- Status: decided; open: q.chat-thread-read-how-they-negotiate-how-many-rounds, q.chat-thread-read-how-they-negotiate-nothing-held-about-them.
- Example chat-thread.read-how-they-negotiate.x.the-trait-orders-the-asks-and-is-not-named: Given a counterparty C1 we have had four rounds with, who came back on liability in each of them; a request R1 with three points outstanding, one of them liability. When the lawyer asks for the note on R1 in her own tone and the way C1 usually negotiates. Then the letter leads on liability, because that is the point it will take the longest to move; the letter nowhere says that C1 comes back on liability every round; the letter nowhere says that we read anything about how C1 behaves; read back: reading the drafted note end to end finds the order the trait produced and no sentence naming the trait.
- Example chat-thread.read-how-they-negotiate.x.asked-to-say-it-the-letter-still-does-not: Given the drafted note of the example above. When the lawyer asks for the note to say that they always push on liability. Then the letter is not redrafted to say it, and the reply says why; what the trait did to the order of the asks is unchanged, so the work the reading did is still there; read back: reopening the note's card shows a draft that still names no trait.

#### chat-thread.read-how-they-negotiate.r.every-trait-names-where-it-was-seen · Every trait names where it was seen, read at the moment of the run
**When** traits of the other firm are shown to the person, **the system shall** give each one the record it was seen in, read at the moment of the run, and **shall** show no trait it cannot place.
- Status: decided.
- Example chat-thread.read-how-they-negotiate.x.a-trait-carries-the-round-it-was-seen-in: Given a counterparty C1 with four rounds, three of which came back on liability. When the traits are shown to the lawyer before the note is drafted. Then the trait about liability names the three rounds it was seen in; a trait that cannot be placed in any round or document is not shown at all; a round deleted before the run is not among the places named, and a trait that stood on that round alone is not shown; read back: every trait line in the thread names a record a person can open.

#### chat-thread.read-how-they-negotiate.r.one-round-is-named-as-one-round · One thread is an anecdote and is named as one
**Where** we hold a single round with a firm, **the system shall** say it has one round rather than a pattern, and **shall** present no pattern drawn from one thread.
- Status: decided.
- Example chat-thread.read-how-they-negotiate.x.a-firm-with-one-round-is-told-it-has-one-round: Given a counterparty C2 we have had exactly one round with, in which they pushed on liability. When the lawyer asks for a note to C2 in her own tone. Then the thread says we have one round with C2, and that one round is not a pattern; nothing is presented as what C2 usually does; read back: the sentence naming it as a single round stays in the conversation beside the draft.
- Example chat-thread.read-how-they-negotiate.x.four-rounds-make-a-pattern: Given the counterparty C1 of the first example, with four rounds, three of them on liability. When the lawyer asks for a note to C1 in her own tone. Then the trait is presented as a pattern, with the three rounds named, because it stands on more than one thread; the letter is shaped by it, and still says none of it; read back: the thread shows a trait with three places named, where C2's showed one round and no pattern.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this read in the same conversation: a typed Send is refused and keeps their words, and the box shows that Clavia is still answering, as dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why settled. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- A note written for how that firm negotiates (kind.chat-flow.flow-46-a-note-written-for-how-that-firm-negotiates): the A note written for how that firm negotiates kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-46-a-note-written-for-how-that-firm-negotiates](../part-1-chat/kinds-chat-flow.md).
- A firm we have one round with (kind.chat-flow.flow-47-a-firm-we-have-one-round-with): the A firm we have one round with kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-47-a-firm-we-have-one-round-with](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, the read makes no record, so there is nothing to copy; a conversation is never copied either.
- **deleted-link**: [chat-thread.read-how-they-negotiate.r.every-trait-names-where-it-was-seen](../part-1-chat/chat-thread/read-how-they-negotiate.md) · Every trait names where it was seen, read at the moment of the run (decided).
- **empty-input**: [q.chat-thread-read-how-they-negotiate-nothing-held-about-them](../part-1-chat/chat-thread/read-how-they-negotiate.md). Open question: Her PRD covers a firm with one round and a firm with several. It does not say what happens for a firm we hold nothing on at all, which is every new counterparty. The one thing it rules out is inventing a reading, because a trait that cannot be placed is not shown. What is drafted for a counterparty we hold nothing on?
- **outside**: n/a, the read sends nothing and changes nothing outside the app. What it shapes is a draft nobody has sent, and chat-thread.write-a-note.r.it-drafts-and-never-sends is why.
- **outside-must-not-hold**: [chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it](../part-1-chat/chat-thread/read-how-they-negotiate.md) · How they negotiate shapes the letter and is never said in it (decided; open: q.chat-thread-read-how-they-negotiate-how-many-rounds, q.chat-thread-read-how-they-negotiate-nothing-held-about-them).
- **read-cap**: [q.chat-thread-read-how-they-negotiate-how-many-rounds](../part-1-chat/chat-thread/read-how-they-negotiate.md). Open question: Her PRD says the read uses what we hold of how the other side behaves, and that a single round is named as a single round, but it never says how far back the read goes. A firm we have had thirty rounds with is a different read from a firm we have had two with, and a cap that stops part way would make a pattern out of whatever happens to be recent. How many rounds are read?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **scope**: [chat-thread.read-how-they-negotiate.r.it-shapes-the-letter-and-is-never-said-in-it](../part-1-chat/chat-thread/read-how-they-negotiate.md) · How they negotiate shapes the letter and is never said in it (decided; open: q.chat-thread-read-how-they-negotiate-how-many-rounds, q.chat-thread-read-how-they-negotiate-nothing-held-about-them).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: [chat-thread.read-how-they-negotiate.r.every-trait-names-where-it-was-seen](../part-1-chat/chat-thread/read-how-they-negotiate.md) · Every trait names where it was seen, read at the moment of the run (decided).
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Answered question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [chat-thread.write-a-note.r.it-drafts-and-never-sends](../part-1-chat/chat-thread/write-a-note.md) · It drafts the note and never sends it, and the note carries no recipient (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, answered): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-thread-read-how-they-negotiate-how-many-rounds](../part-1-chat/chat-thread/read-how-they-negotiate.md) (two-way door, open): Her PRD says the read uses what we hold of how the other side behaves, and that a single round is named as a single round, but it never says how far back the read goes. A firm we have had thirty rounds with is a different read from a firm we have had two with, and a cap that stops part way would make a pattern out of whatever happens to be recent. How many rounds are read? If no answer: every round we hold with that counterparty, with the thread saying how many were read.
- [q.chat-thread-read-how-they-negotiate-nothing-held-about-them](../part-1-chat/chat-thread/read-how-they-negotiate.md) (two-way door, open): Her PRD covers a firm with one round and a firm with several. It does not say what happens for a firm we hold nothing on at all, which is every new counterparty. The one thing it rules out is inventing a reading, because a trait that cannot be placed is not shown. What is drafted for a counterparty we hold nothing on? If no answer: it says we hold nothing on how they negotiate and drafts from the person's habits alone, naming that in the thread.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
