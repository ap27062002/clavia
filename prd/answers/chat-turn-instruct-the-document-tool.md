---
id: book.answer-chat-turn-instruct-the-document-tool
kind: generated
title: What happens when someone does this: Tell the agent's document tool what each job's document holds
status: generated
---

# What happens when: Tell the agent's document tool what each job's document holds

Action `chat-turn.instruct-the-document-tool`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/instruct-the-document-tool.md](../part-1-chat/chat-turn/instruct-the-document-tool.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Write the memo or document a chat job asks for, as the platform's own document beside the chat.
- **Its own rules:** 1 (1 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Like the other tool setups, this is part of the
Clavia agent's saved setup, and no person in the app does it. Doc Studio, the platform's document tool, is on already. What is left
is its instructions: what the pack's memo holds, what a contract summary holds, and how a memo on a
document follows its format file. Every document that chat-turn.write-a-document writes uses it, so that
action starts it.

What each document holds stays on chat-turn.write-a-document.

(from [part-1-chat/chat-turn/instruct-the-document-tool.md](../part-1-chat/chat-turn/instruct-the-document-tool.md))

## 2. Rules it follows

#### chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document · The agent has the document tool switched on, so it can write a document
**The system shall** keep Doc Studio, the platform's document tool, on for the Clavia agent, with instructions for the pack's memo, a contract summary and a memo on a document, so each can be written in the reply.
- Status: decided.
- Example chat-turn.write-a-document.x.a-pack-gets-its-memo: Given a redline with nine changes, of which the lawyer has accepted six and rejected one. When she asks for the deal review pack. Then the agent's tool list holds the document tool, switched on, so the pack's memo is written; the agent writes a summary memo of the review; the memo says nine issues were found, six were accepted, one was rejected and two are still open; each point in it names its clause; read back: opening the memo's card later shows the same memo, with the same counts.
- Example chat-turn.write-a-document.x.a-contract-is-summarised: Given an executed NDA from the Repository, and a playbook whose confidentiality position is three years; the NDA was signed with a five-year term. When it is summarised. Then the agent's tool list holds the document tool, switched on, with instructions for a summary; the summary opens with which agreement it is, the parties, that it is executed, and who prepared it; then the overview, the key terms, the dates and the obligations; and last, the points where it differs from today's playbook, the five-year term among them; read back: the difference section names the term, and nothing anywhere in the summary proposes changing it.
- Example chat-turn.write-a-document.x.a-memo-takes-the-house-format: Given a lawyer asks for a memo on an NDA and attaches the firm's memo format, which has its own headings and a banner. When the memo is written. Then the agent's tool list holds the document tool, switched on, with instructions for a memo; it carries the firm's banner and its headings, in the firm's order; asking for the same memo without the format file gives the default layout instead; read back: the memo exports with the format's headings intact, so it reads as the firm's memo and not as the product's.
- Example chat-turn.instruct-the-document-tool.x.the-document-tool-knows-the-jobs: Given the Clavia agent is saved with Doc Studio on, and with instructions for the pack's memo, a contract summary and a memo on a document. When a lawyer asks for a summary of an NDA. Then the agent calls the document tool once, and the reply has a document card; the summary has the header block, overview, key terms, dates, obligations and the points that differ from the playbook; read back: the agent's saved instructions name all three documents, and the run's trace shows the call.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing of this app is stored, so nothing is copied.
- **deleted-link**: n/a, it reads no record of this app; it is setup of the agent.
- **empty-input**: [q.chat-thread-build-a-deal-review-pack-nothing-to-build-from](../part-1-chat/chat-thread/build-a-deal-review-pack.md). Open question: In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens?
- **outside**: [chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document](../part-1-chat/chat-turn/instruct-the-document-tool.md) · The agent has the document tool switched on, so it can write a document (decided).
- **outside-must-not-hold**: [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md). Open question: Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep?
- **outside-value**: n/a, the agent's setup names the platform's own tool, and no value of an outside system is sent.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **time**: n/a, nothing turns on a date or a timer.
- **who-may**: n/a, started only through the agent's saved setup, by the output action that uses it, never by a person in the app.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-build-a-deal-review-pack-nothing-to-build-from](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, open): In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens? If no answer: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
