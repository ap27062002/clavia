---
id: book.answer-chat-turn-switch-on-the-table-tool
kind: generated
title: What happens when someone does this: Switch on the agent's table tool, and tell it never to make up a row
status: generated
---

# What happens when: Switch on the agent's table tool, and tell it never to make up a row

Action `chat-turn.switch-on-the-table-tool`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/switch-on-the-table-tool.md](../part-1-chat/chat-turn/switch-on-the-table-tool.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Build the issues table a chat job asks for, as the platform's own table beside the chat.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Nobody in the app does this: it is part of
building and saving the Clavia agent. It switches on Create Excel / CSV, the platform's table tool, and adds
to the agent's instructions what an issues table holds. It also stops the tool's own habit of making up
rows. Every table that chat-turn.build-a-table builds uses it, so that action starts it. Whether a
calendar's sheet is built as a table too is q.chat-turn-build-a-calendar-who-makes-the-sheet.

What the table holds, column by column, stays on chat-turn.build-a-table.

(from [part-1-chat/chat-turn/switch-on-the-table-tool.md](../part-1-chat/chat-turn/switch-on-the-table-tool.md))

## 2. Rules it follows

#### chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table · The agent has the table tool switched on, so it can build a table
**The system shall** switch on Create Excel, the platform's table tool, for the Clavia agent, with instructions for an issues table, so a job that asks for a table can build it.
- Status: decided.
- Example chat-turn.build-a-table.x.a-pack-gets-its-table: Given a redline with nine changes, of which the lawyer has accepted six and rejected one. When she asks for the deal review pack. Then the agent's tool list holds the table tool, switched on, so the pack's table is built; the agent builds an issues table with nine rows, one for each change; each row gives the clause, the issue, its severity, the playbook position, the proposed wording and its status; six rows say accepted, one says rejected and two say still open; its columns are the ones an issues table opens with, the same as an issues list's; read back: opening the table's card later shows the same nine rows and the same statuses.
- Example chat-turn.switch-on-the-table-tool.x.the-table-tool-is-on: Given the Clavia agent is saved with Create Excel / CSV switched on. When a lawyer asks for the deal review pack on a redline with nine changes. Then the agent calls the table tool once, and the reply has a table card; read back: the agent's saved setup lists the table tool among its tools, and the run's trace shows the call.

#### chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row · A table holds only rows the review gives it, and never a made-up one
**The system shall** build a table only from the issues the review holds, and **shall not** add a made-up or sample row, even when there are fewer issues than the tool asks for.
- Status: decided.
- Example chat-turn.switch-on-the-table-tool.x.a-short-review-gets-a-short-table: Given a redline with only two changes. When she asks for the deal review pack. Then the issues table has two rows, and no more; no row is a sample or a made-up issue; every row names the clause it came from; read back: downloading the table gives a file with the same two rows.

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
- **empty-input**: [chat-turn.switch-on-the-table-tool.x.a-short-review-gets-a-short-table](../part-1-chat/chat-turn/switch-on-the-table-tool.md). Given a redline with only two changes. When she asks for the deal review pack. Then the issues table has two rows, and no more; no row is a sample or a made-up issue; every row names the clause it came from; read back: downloading the table gives a file with the same two rows.
- **outside**: [chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table](../part-1-chat/chat-turn/switch-on-the-table-tool.md) · The agent has the table tool switched on, so it can build a table (decided).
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

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
