---
id: book.answer-chat-turn-hand-the-review-state-to-the-agent
kind: generated
title: What happens when someone does this: Hand the agent the redline's review state, so every output agrees with it
status: generated
---

# What happens when: Hand the agent the redline's review state, so every output agrees with it

Action `chat-turn.hand-the-review-state-to-the-agent`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md](../part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Build a deal review pack from a redline: issues table, deck, memo and email; the action Pull the issues out of a document into a table; the action Write a memo on a document, in the house format.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). When a job builds outputs from a redline, Clavia is given the review
state as it stands: each change, and whether it is accepted, rejected or still open. None of the platform's
output tools reads the app's own state, so this hand-over is its own piece of work. The deal review pack
starts it, so its table, deck, memo and email agree. The issues list and memo jobs start it too, with the review of their document (chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review says what
that review is).

Where the state is kept is chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept. That the pack does not
change when the redline moves later is
chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves.

(from [part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md](../part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md))

## 2. Rules it follows

#### chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state · The agent is handed the review state, so all four are built from it
**When** a pack is built, **the system shall** hand the Clavia agent the redline's review state as it stands — each change, and whether it is accepted, rejected or still open — so the four outputs are built from that state and not from what the agent remembers of the conversation.
- Status: decided.
- Example chat-turn.hand-the-review-state-to-the-agent.x.the-agent-is-handed-the-review-state: Given a redline with nine changes; in the chat the lawyer first said she would reject change 4, then accepted it in the panel. When she asks for the deal review pack. Then the agent is handed the nine changes with their state as the panel holds it: change 4 is accepted; the table, the deck, the memo and the email all count change 4 as accepted, not rejected; read back: the deck's where-we-stand slide and the table's status column both say change 4 is accepted.

#### chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review · An issues list and a memo on a document are handed their review, in the same way as a pack
**When** an issues list is pulled from a document, or a memo is written on one, **the system shall** hand the Clavia agent the tracked changes of that document's review, each with its state, in the same way a pack is handed its redline's state, so every issue in the list or the memo traces to one change.
- Status: unknown; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-turn-hand-the-review-state-a-memo-with-no-review.
- Example chat-turn.hand-the-review-state-to-the-agent.x.an-issues-list-is-handed-its-review: Given an NDA with no review yet, and the playbook it is checked against. When Ana asks "Pull the issues from this NDA into an issues list.". Then the job reviews the NDA and finds five issues, each a tracked change; the agent is handed those five changes, each with its state; read back: the table has five rows, and each row's redline card opens its own tracked change.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is stored, so nothing is copied.
- **deleted-link**: [chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves](../part-1-chat/chat-thread/build-a-deal-review-pack.md) · A pack is a snapshot: the redline may move afterwards and none of the four changes or warns (decided).
- **empty-input**: [q.chat-thread-build-a-deal-review-pack-nothing-to-build-from](../part-1-chat/chat-thread/build-a-deal-review-pack.md). Open question: In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens?
- **outside**: n/a, the state goes to the app's own agent and to nothing outside the app.
- **read-cap**: n/a, it hands every change of one review, and no part of the state is left out.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, it hands the state at the moment the job runs; nothing turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves](../part-1-chat/chat-thread/build-a-deal-review-pack.md) · A pack is a snapshot: the redline may move afterwards and none of the four changes or warns (decided).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-turn-hand-the-review-state-a-memo-with-no-review](../part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md) (one-way door, open): A memo on a document carries a redline card (R-8.3), but the memo job may be sent a document with no review yet. The issues list reviews the document first; the memo has no such rule. Does the memo job review the document against a playbook first, as the issues list does, or does it only use a redline already in the conversation? (Left open by the book review, finding r3.03.) If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-build-a-deal-review-pack-nothing-to-build-from](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, open): In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens? If no answer: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does.
- [q.chat-thread-which-playbook-a-summary-memo-or-list-uses](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A summary ends with where the contract differs from the playbook, and a memo, an issues list and "Align the whole NDA with our playbook" in an edit all check against one. In the shared Chat prototype they use its one playbook without asking. The PM said on 2026-11-18 that Clavia never picks a playbook by itself and asks in the chat when the person has not named one. Her words are general, but the book carries them on the redline job only (chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about), and no card saved them for the other jobs. These jobs cannot be built without knowing which playbook they read, which is why this is main. What do they do? If no answer: they ask which playbook in the chat when none was named, as the redline job does.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
