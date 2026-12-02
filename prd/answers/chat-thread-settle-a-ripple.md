---
id: book.answer-chat-thread-settle-a-ripple
kind: generated
title: What happens when someone does this: Settle what a change moves, and the doubts a clause raises, before drafting
status: generated
---

# What happens when: Settle what a change moves, and the doubts a clause raises, before drafting

Action `chat-thread.settle-a-ripple`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/settle-a-ripple.md](../part-1-chat/chat-thread/settle-a-ripple.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Once the reading is agreed (chat-thread.settle-a-clause-reading), two kinds of consequence are
left, and both are settled before a word is drafted. A doubt is a clause that stops the reading
being enough on its own: two clauses govern one thing, the definitions narrow a term the rungs turn
on, a clause defers to a document we do not have. A ripple is a clause that moves because another
clause moved: clause 10 written subject to clause 9, when 9 is being changed. Each gets its own
card, and nothing is applied until it is answered.

These are steps 7 and 8 of the one redline journey, split out of
chat-thread.redline-against-a-playbook because the consequences only exist once it is settled what
is changing, and because the journey cannot hold them inside one ticket (R39).

Nothing here is built, and chat-thread.redline-against-a-playbook says why. No rule on this page
is `today`. Her sample clause numbers are never rules. The question card itself is
chat-turn.ask-one-question's.

(from [part-1-chat/chat-thread/settle-a-ripple.md](../part-1-chat/chat-thread/settle-a-ripple.md))

## 2. Rules it follows

#### chat-thread.settle-a-ripple.r.a-change-is-not-finished-until-what-it-touches-is-named · A change is not finished until what it moves with it is named and asked about
**When** a change Clavia means to draft would move another clause with it, because that clause is written subject to the one being changed, **the system shall** name that other clause and ask about it before anything is drafted.
- Status: decided.
- Example chat-thread.settle-a-ripple.x.indemnification-moves-with-the-change: Given a document whose indemnity clause is written subject to the liability clause; the reading is agreed, and the liability clause is one Clavia means to change. When the drafting reaches that change. Then one card says the indemnity clause moves with this change, and why it does; it offers two ways out: conform the indemnity clause to the change, or leave it and flag it; neither clause is drafted while the card is open; read back: the answer is applied, so the redline either carries a conformed indemnity clause or carries it untouched with a flag in the issues list, and never both.

#### chat-thread.settle-a-ripple.r.one-card-per-ripple-with-two-ways-out · Each ripple is one card, offering to conform the clause or to leave it and flag it
**When** a ripple is raised, **the system shall** put it on a card of its own, saying which clause moves and why, and **shall** offer two ways out: conform that clause to the change, or leave it and flag it.
- Status: decided.
- Example chat-thread.settle-a-ripple.x.indemnification-moves-with-the-change: Given a document whose indemnity clause is written subject to the liability clause; the reading is agreed, and the liability clause is one Clavia means to change. When the drafting reaches that change. Then one card says the indemnity clause moves with this change, and why it does; it offers two ways out: conform the indemnity clause to the change, or leave it and flag it; neither clause is drafted while the card is open; read back: the answer is applied, so the redline either carries a conformed indemnity clause or carries it untouched with a flag in the issues list, and never both.

#### chat-thread.settle-a-ripple.r.nothing-is-applied-until-the-card-is-answered · Nothing is drafted or applied until the ripple or doubt card is answered
**While** a ripple or a doubt card is open, **the system shall** draft and apply nothing for the clauses it is about, and **shall** apply the answer once it is given.
- Status: decided.
- Example chat-thread.settle-a-ripple.x.indemnification-moves-with-the-change: Given a document whose indemnity clause is written subject to the liability clause; the reading is agreed, and the liability clause is one Clavia means to change. When the drafting reaches that change. Then one card says the indemnity clause moves with this change, and why it does; it offers two ways out: conform the indemnity clause to the change, or leave it and flag it; neither clause is drafted while the card is open; read back: the answer is applied, so the redline either carries a conformed indemnity clause or carries it untouched with a flag in the issues list, and never both.
- Example chat-thread.settle-a-ripple.x.two-clauses-govern-fees: Given a document whose fees clause and whose most favoured customer clause both govern what we are charged; a playbook with one position on fees and payment. When the consequences are worked out. Then one card asks which of the two governs, with each clause as an option in its own words, and an option to read them together; nothing is drafted into either clause while the card is open; read back: the change lands in the clause she picked, or in both where she read them together, and the issues list says which governs.

#### chat-thread.settle-a-ripple.r.two-clauses-over-one-position-is-one-card · Where two clauses govern one position, one card asks which governs, or to read them together
**If** two clauses of the document both govern one position, **then the system shall** ask on a card of its own which of them governs, with one option per clause in the clause's own words, and an option to read them together.
- Status: decided.
- Example chat-thread.settle-a-ripple.x.two-clauses-govern-fees: Given a document whose fees clause and whose most favoured customer clause both govern what we are charged; a playbook with one position on fees and payment. When the consequences are worked out. Then one card asks which of the two governs, with each clause as an option in its own words, and an option to read them together; nothing is drafted into either clause while the card is open; read back: the change lands in the clause she picked, or in both where she read them together, and the issues list says which governs.
- Example chat-thread.settle-a-ripple.x.one-clause-governs-and-nothing-is-asked: Given a document whose fees clause is the only clause that governs what we are charged, whose definitions leave every term the rungs turn on alone, and no clause of which defers to another document. When the consequences are worked out. Then no doubt card is asked at all: the drafting carries straight on; the change is drafted into the fees clause; read back: the conversation holds no doubt receipt for this run, and the redline reads as the reading said it would.

#### chat-thread.settle-a-ripple.r.a-definition-or-a-deferral-is-its-own-card · A definition that narrows a term, or a clause that defers to a document we do not have, is its own card
**If** the document's definitions narrow a term the playbook's rungs turn on, **then the system shall** ask on a card of its own whether to read the definitions first or carry on without them; and **if** a clause defers to a document we do not have, **then the system shall** ask whether to wait for that document or carry on without it.
- Status: decided.
- Example chat-thread.settle-a-ripple.x.the-definitions-narrow-a-term: Given a document whose definitions narrow confidential information to what is marked confidential, which the playbook's confidentiality rungs turn on; the same document's liability clause defers a cap to a statement of work nobody has attached. When the consequences are worked out. Then one card asks whether to read the definitions first or carry on without them; a second card asks whether to wait for the statement of work or carry on without it; neither card shows a pager, because how many such cards there will be is not known when the first is asked; read back: each answer shows as its own receipt in the conversation, and the redline says which it was built on.
- Example chat-thread.settle-a-ripple.x.one-clause-governs-and-nothing-is-asked: Given a document whose fees clause is the only clause that governs what we are charged, whose definitions leave every term the rungs turn on alone, and no clause of which defers to another document. When the consequences are worked out. Then no doubt card is asked at all: the drafting carries straight on; the change is drafted into the fees clause; read back: the conversation holds no doubt receipt for this run, and the redline reads as the reading said it would.

#### chat-thread.settle-a-ripple.r.a-consequence-card-carries-no-pager · A doubt or ripple card carries no pager, because how many there are depends on the answers
**While** doubts and ripples are being asked, **the system shall** show no n of m pager on their cards, because how many of them there are is not known in advance.
- Status: decided.
- Example chat-thread.settle-a-ripple.x.the-definitions-narrow-a-term: Given a document whose definitions narrow confidential information to what is marked confidential, which the playbook's confidentiality rungs turn on; the same document's liability clause defers a cap to a statement of work nobody has attached. When the consequences are worked out. Then one card asks whether to read the definitions first or carry on without them; a second card asks whether to wait for the statement of work or carry on without it; neither card shows a pager, because how many such cards there will be is not known when the first is asked; read back: each answer shows as its own receipt in the conversation, and the redline says which it was built on.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused, their words stay in the box, and the line says Clavia is still answering (dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why). A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a doubt or a ripple is settled inside one run of a job and is not a record, and a conversation is never copied.
- **deleted-link**: [chat-thread.settle-a-ripple.r.a-definition-or-a-deferral-is-its-own-card](../part-1-chat/chat-thread/settle-a-ripple.md) · A definition that narrows a term, or a clause that defers to a document we do not have, is its own card (decided).
- **empty-input**: n/a, it takes no input of its own; it works on the reading already agreed, and a document with nothing in doubt and nothing moving is chat-thread.settle-a-ripple.x.one-clause-governs-and-nothing-is-asked.
- **outside**: n/a, it sends nothing out of the app; it asks and is answered inside the conversation.
- **read-cap**: [q.chat-thread-settle-a-ripple-how-many-ripples](../part-1-chat/chat-thread/settle-a-ripple.md). Open question: Doubts and ripples are asked one card at a time with no pager, so a person cannot see how many are coming. A long document could raise a dozen. Does the run stop at some number, and what happens to the rest?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing in a doubt or a ripple turns on a date or a timer.
- **who-may**: [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md). Open question: Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-redline-who-may-redline-what](../part-1-chat/chat-thread/redline-against-a-playbook.md) (two-way door, open): Her open decision 6: who may redline what — any document, or only those the person can already open? It matters most for the Repository, where a lawyer can see rows they may not open. If no answer: only those they can already open, which is her own recommendation: a document the person may not open is named as one we cannot read for them rather than redlined.
- [q.chat-thread-settle-a-ripple-how-many-ripples](../part-1-chat/chat-thread/settle-a-ripple.md) (two-way door, open): Doubts and ripples are asked one card at a time with no pager, so a person cannot see how many are coming. A long document could raise a dozen. Does the run stop at some number, and what happens to the rest? If no answer: every doubt and every ripple is asked, with no cap, as her PRD has it; the thread shows them one at a time until they are done.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
