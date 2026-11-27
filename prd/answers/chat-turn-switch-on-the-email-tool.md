---
id: book.answer-chat-turn-switch-on-the-email-tool
kind: generated
title: What happens when someone does this: Switch on the agent's email tool, and tell it what each job's email says
status: generated
---

# What happens when: Switch on the agent's email tool, and tell it what each job's email says

Action `chat-turn.switch-on-the-email-tool`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/switch-on-the-email-tool.md](../part-1-chat/chat-turn/switch-on-the-email-tool.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the action Draft the email a chat job asks for, as the platform's own email draft beside the chat.
- **Its own rules:** 1 (1 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A developer does this once, on the Clavia agent's saved setup, and no
person in the app sees it. It switches on Compose Email, the platform's email tool, and adds to
the agent's instructions what a pack's email must say and what a summary's email carries. Every draft
that chat-turn.draft-an-email makes uses it, so that action starts it.

The draft is only a draft. Clavia never sends it (chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends).
The platform's draft sends only through a connected mailbox. Connecting a mailbox is not written here: see
Intake part 2's connect-* actions (connect-outlook-mailbox and connect-gmail-mailbox, on branch
`book/intake-channels-actions`), linked after both branches merge. Whether a job's email is really sent is
q.chat-thread-a-job-email-is-really-sent.

(from [part-1-chat/chat-turn/switch-on-the-email-tool.md](../part-1-chat/chat-turn/switch-on-the-email-tool.md))

## 2. Rules it follows

#### chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email · The agent has the email tool switched on, so it can draft an email
**The system shall** enable Compose Email, the platform's email tool, for the Clavia agent, with what a pack's email must say and what a summary's email carries, so each can be drafted.
- Status: decided.
- Example chat-turn.draft-an-email.x.a-pack-gets-its-email: Given a redline with nine changes, two of them high risk. When she asks for the deal review pack. Then the agent's tool list holds the email tool, switched on, so the pack's email is drafted; the agent drafts an email to the other side's contact; the body gives the two high-risk points in plain words, and says the rest are explained in the margin; it reminds her to attach the redline from Export; read back: opening the email's card later shows the same draft.
- Example chat-turn.draft-an-email.x.a-summary-is-emailed: Given a summary of an NDA, written in this conversation. When the lawyer asks for it to be emailed to Priya Shah in Sales. Then the agent's tool list holds the email tool, switched on, so the email is drafted; a draft is made, addressed to Priya Shah, and it carries the summary; nothing is sent by the agent; read back: the draft is addressed to Priya Shah.
- Example chat-turn.switch-on-the-email-tool.x.the-email-tool-is-on: Given the Clavia agent is saved with Compose Email switched on. When a lawyer asks for the deal review pack on a redline with nine changes. Then the agent calls the email tool once, and the reply has an email card; nothing is sent: the draft waits beside the chat; read back: the agent's saved setup lists Compose Email among its tools, and the run's trace shows one call and no send.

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
- **outside**: [chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email](../part-1-chat/chat-turn/switch-on-the-email-tool.md) · The agent has the email tool switched on, so it can draft an email (decided).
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
