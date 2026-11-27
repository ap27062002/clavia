---
id: book.answer-chat-thread-build-a-deal-review-pack
kind: generated
title: What happens when someone does this: Build a deal review pack from a redline: issues table, deck, memo and email
status: generated
---

# What happens when: Build a deal review pack from a redline: issues table, deck, memo and email

Action `chat-thread.build-a-deal-review-pack`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/build-a-deal-review-pack.md](../part-1-chat/chat-thread/build-a-deal-review-pack.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the redline, then build the issues table, the deck, the memo and the email from it — the memo in the document editor, the other three in their own surfaces kind on The jobs Chat does, and the surface each one ends in; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer asks for the deal review pack, from its starter pill or as a follow-up to a redline. Clavia builds four things from the redline as it stands, opens the memo in the document editor, and puts the table, the deck and the email on their own cards. This is the job kind.chat-job.deal-review-pack.

Each of the four is its own action of the reply, with its own rules: chat-turn.build-a-table,
chat-turn.build-a-deck, chat-turn.write-a-document and chat-turn.draft-an-email. Each is the platform's
own artifact (dec.2026-11-19.chat-outputs-are-platform-artifacts). This page keeps only what is about
the pack as a whole: four from one review state, one Send, four cards, and a snapshot.

What every surface does is on the canvas page and the panel's action pages: anything built out of a review says when it was built (canvas.r.a-derived-thing-says-when-it-was-built), what leaves the panel is what it shows (canvas.r.what-the-panel-shows-is-what-leaves), and every claim names its clause (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on).

(from [part-1-chat/chat-thread/build-a-deal-review-pack.md](../part-1-chat/chat-thread/build-a-deal-review-pack.md))

## 2. Rules it follows

#### chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline · A deal review pack is four things built from the redline as it stands, each in its own surface
**When** a deal review pack is asked for, **the system shall** build four things from the redline as it stands — an issues table, a deck, a summary memo and an email to the other side's contact — and **shall** open the memo in the document editor while the other three wait on their own cards, each opening in the surface it belongs to.
- Status: decided; open: q.chat-thread-build-a-deal-review-pack-nothing-to-build-from, q.chat-thread-build-a-deal-review-pack-from-a-comparison.
- Example chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened: Given a redline with nine changes, of which the lawyer has accepted six and rejected one. When she asks for the deal review pack. Then four things are built from the review as it stands: an issues table, a deck, a summary memo and an email to the other side's contact; the memo opens in the editor; the table, the deck and the email wait on their own cards and open in their own surfaces; the deck reads title, where we stand, high risk, medium and low, next steps; the deck's counts and the table's statuses both say six accepted and one rejected, because both were built from the same state; the email gives the high-risk points in plain words, says the rest are in the margin, and reminds her to attach the redline from Export; read back: opening each card afterwards shows the same four, with the same counts.

#### chat-thread.build-a-deal-review-pack.r.a-packs-four-things-are-built-from-one-review-state · All four read the same review state, so they agree with each other
**When** a pack is built, **the system shall** build all four of its things from the same review state at that moment — the same accepted, rejected and still-open changes — so the table's statuses, the deck's counts, the memo's account and the email's points cannot disagree with one another.
- Status: decided.
- Example chat-thread.build-a-deal-review-pack.x.a-pack-is-built-and-opened: Given a redline with nine changes, of which the lawyer has accepted six and rejected one. When she asks for the deal review pack. Then four things are built from the review as it stands: an issues table, a deck, a summary memo and an email to the other side's contact; the memo opens in the editor; the table, the deck and the email wait on their own cards and open in their own surfaces; the deck reads title, where we stand, high risk, medium and low, next steps; the deck's counts and the table's statuses both say six accepted and one rejected, because both were built from the same state; the email gives the high-risk points in plain words, says the rest are in the margin, and reminds her to attach the redline from Export; read back: opening each card afterwards shows the same four, with the same counts.

#### chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves · A pack is a snapshot: the redline may move afterwards and none of the four changes or warns
**While** a pack exists, **the system shall** leave its table, deck, memo and email exactly as they were built, **shall not** rebuild them when the redline changes afterwards, and **shall not** mark them as out of date, so what a person sent yesterday reads tomorrow as it read when they sent it.
- Status: decided.
- Example chat-thread.build-a-deal-review-pack.x.the-redline-moves-under-a-built-pack: Given the pack above, built when six changes were accepted and one rejected. When the lawyer goes back to the redline and accepts two more, then reopens the deck and the table. Then the deck still says six accepted and one rejected, and so does the table; neither says it is out of date, and nothing offers to rebuild them; the redline now stands at eight accepted, and nothing in the pack knows that; read back: the deck downloads as it was built, and a person reading it cannot tell from it that the redline has moved.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows): **While** a reply in an open conversation of the chat store is still running, **when** somebody sends a message from the box docked under it, **then the system shall** refuse to take it, leave what they typed in the box, and say that Clavia is still answering.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- redline, then build the issues table, the deck, the memo and the email from it — the memo in the document editor, the other three in their own surfaces (kind.chat-job.deal-review-pack): the redline, then build the issues table, the deck, the memo and the email from it — the memo in the document editor, the other three in their own surfaces kind on The jobs Chat does, and the surface each one ends in. Home: [kind.chat-job.deal-review-pack](../part-1-chat/kinds-chat-job.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a run of the job is not a record, and a conversation is never copied.
- **deleted-link**: [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md). Open question: A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do?
- **empty-input**: [canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made](../part-1-chat/canvas/open-an-output-from-its-card.md). Given a person asks Clavia in a chat to summarise a contract it has not been given. When the turn comes back. Then no artifact card is drawn: there is no doc, so there is nothing to name; the turn says what it needs instead, and the person gives it; read back: the conversation holds the turn and no card, and nothing in the thread points at a thing that does not exist.
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **outside**: [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md). Open question: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom?
- **outside-must-not-hold**: [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md). Open question: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
- **outside-value**: [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md). Open question: Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing in the job turns on a date or a timer. What it keeps of time is the moment it was built (canvas.r.a-derived-thing-says-when-it-was-built).
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [canvas.r.a-derived-thing-says-when-it-was-built](../part-1-chat/canvas/00-about.md) · Anything built out of a review says when it was built (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom? If no answer: wait.
- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-build-a-deal-review-pack-always-five-slides](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, open): chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order says five slides, ending with next steps. In the shared Chat prototype the medium and low slide is left out when there is no high risk or nothing else, so a deck can have four. Which holds? If no answer: the PRD: always five slides, and an empty slide says there is nothing at that risk.
- [q.chat-thread-build-a-deal-review-pack-from-a-comparison](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, open): The book builds a pack from a redline. In the shared Chat prototype a pack, a deck or an issues table can also be built from a comparison, and then the deck counts "Edits by" the other side, "Break the playbook" and "Clauses touched", and the email thanks them for their markup. May a pack be built from a comparison? If no answer: yes, from a redline or a comparison, each with its own counts, as the shared Chat prototype does.
- [q.chat-thread-build-a-deal-review-pack-nothing-to-build-from](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, open): In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens? If no answer: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does.
- [q.chat-thread-build-a-deal-review-pack-what-each-slide-holds](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, open): In the shared Chat prototype the high-risk slide holds up to five items and the medium and low slide up to six. The last slide, "Decisions for this meeting", says what is still open, which fallbacks are ready, whether the redline is tagged to its request, and to send it back as Word. Every slide but the title has a foot with the firm's name, "Confidential" and "i / n". What a deck with no high risk shows is q.chat-thread-build-a-deal-review-pack-always-five-slides. Is that what each slide holds? If no answer: as the shared Chat prototype does.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
