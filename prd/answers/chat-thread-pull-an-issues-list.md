---
id: book.answer-chat-thread-pull-an-issues-list
kind: generated
title: What happens when someone does this: Pull the issues out of a document into a table
status: generated
---

# What happens when: Pull the issues out of a document into a table

Action `chat-thread.pull-an-issues-list`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/pull-an-issues-list.md](../part-1-chat/chat-thread/pull-an-issues-list.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`).
- **Started from:** the pull the issues out of a document into a table — the table, with a redline card beside it kind on The jobs Chat does, and the surface each one ends in; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer sends a document and asks for its issues as a list. Clavia opens them as a table, and the reply carries a redline card beside it (canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline, which this job shares with the memo and so stays on the turn page). This is the job kind.chat-job.issues-list.

The table is its own action of the reply, chat-turn.build-a-table, the platform's own table
(dec.2026-11-19.chat-outputs-are-platform-artifacts). Four rules
of that page come from this job's PRD line: its columns (chat-turn.build-a-table.r.an-issues-table-has-its-columns), more
columns (chat-turn.build-a-table.r.a-follow-up-adds-columns), the high risks alone
(chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks) and export
(chat-turn.build-a-table.r.an-issues-table-can-be-exported). Emailing the list is a rule of the email,
chat-turn.draft-an-email.r.an-issues-list-can-be-emailed. This page keeps only what is about the job
as a whole: the list opens as a table with its redline card, and what the agent is handed to build it.

Every claim in the table names its clause (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on), and what the table exports is what it shows (canvas.r.what-the-panel-shows-is-what-leaves). Both are pointed at, not repeated here.

(from [part-1-chat/chat-thread/pull-an-issues-list.md](../part-1-chat/chat-thread/pull-an-issues-list.md))

## 2. Rules it follows

#### chat-thread.pull-an-issues-list.r.a-documents-issues-open-as-a-table-with-its-redline · A document's issues open as an issues table, with a redline card beside it
**When** a person sends a document and asks for its issues as a list, **the system shall** open them as an issues table (chat-turn.build-a-table), and **shall** put a redline card beside it (canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline).
- Status: decided; open: q.chat-thread-pull-an-issues-list-the-reply-counts.
- Example chat-thread.pull-an-issues-list.x.a-documents-issues-open-as-a-table: Given an NDA with no review yet, and a playbook to check it against. When the lawyer asks "Pull the issues from this NDA into an issues list.". Then the NDA is reviewed against the playbook, and the review makes nine tracked changes; the agent is handed those nine tracked changes; the issues open as an issues table, one row for each issue, and each row can be followed to the tracked change it came from; the table's columns are the clause, the issue, its severity, the playbook position, the proposed wording and its status; a redline card sits beside the table and opens the review; read back: opening the redline card from the reply shows the same nine changes the table's rows name.

#### chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review · The document is reviewed against a playbook, and the agent is handed that review's tracked changes to build the list from
**When** an issues list is pulled from a document, **the system shall** review the document against a playbook, and **shall** hand the Clavia agent the tracked changes of that review to build the list from, so every issue can be traced to its tracked change.
- Status: unknown; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses.
- Example chat-thread.pull-an-issues-list.x.a-documents-issues-open-as-a-table: Given an NDA with no review yet, and a playbook to check it against. When the lawyer asks "Pull the issues from this NDA into an issues list.". Then the NDA is reviewed against the playbook, and the review makes nine tracked changes; the agent is handed those nine tracked changes; the issues open as an issues table, one row for each issue, and each row can be followed to the tracked change it came from; the table's columns are the clause, the issue, its severity, the playbook position, the proposed wording and its status; a redline card sits beside the table and opens the review; read back: opening the redline card from the reply shows the same nine changes the table's rows name.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows): **While** a reply in an open conversation of the chat store is still running, **when** somebody sends a message from the box docked under it, **then the system shall** refuse to take it, leave what they typed in the box, and say that Clavia is still answering.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- pull the issues out of a document into a table — the table, with a redline card beside it (kind.chat-job.issues-list): the pull the issues out of a document into a table — the table, with a redline card beside it kind on The jobs Chat does, and the surface each one ends in. Home: [kind.chat-job.issues-list](../part-1-chat/kinds-chat-job.md).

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
- **time**: n/a, nothing in the job turns on a date or a timer.
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-a-job-email-is-really-sent](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Three jobs end in an email: the deal review pack's to the other side's contact, a summary sent to a named person (R-7.4), and an issues list emailed on (R-8.2). The PRD keeps "Sending email" out of v1 and says the email surface's Send "opens the mail app", and also says "v1 needs real send, post and tag, or clear labels". The platform's own email draft, which the pack's email is (chat-turn.draft-an-email), never sends by itself: its Send goes out only through a mailbox connected to the agent, and it cannot open the person's own mail app. So the first option needs Copy, or a draft of our own. For v1, who sends, and to whom? If no answer: wait.
- [q.chat-thread-what-a-job-sends-out-must-not-hold](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Some jobs can hand words to people outside the app: the deal review pack's email to the other side, a summary or an issues list emailed on, the calendar's deadline email to contract owners, and the inbox's reply posted where an ask came from. What must such an output never hold, and what shape must it keep? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-pull-an-issues-list-sort-and-drop-columns](../part-1-chat/chat-thread/pull-an-issues-list.md) (two-way door, open): In the shared Chat prototype the table can also be sorted by severity, have the playbook or wording column taken off, or be cut to the essential columns. A column that is already there, or already gone, is left as it is. While filtered, the title says "showing high risk only". The reply says what changed and that "every export uses the new layout". Are sort and taking columns off offered? If no answer: yes, as the shared Chat prototype does.
- [q.chat-thread-pull-an-issues-list-the-reply-counts](../part-1-chat/chat-thread/pull-an-issues-list.md) (two-way door, open): In the shared Chat prototype the issues list's reply says how many issues there are and how many are high risk, or "It matches the playbook.", and says it can be reformatted, downloaded or emailed. The table's title line names the playbook and its version it was checked against. Is that the reply? If no answer: as the shared Chat prototype does.
- [q.chat-thread-pull-an-issues-list-what-a-row-says-for-a-chat-change](../part-1-chat/chat-thread/pull-an-issues-list.md) (two-way door, open): In the shared Chat prototype a change asked for in the chat shows a dash for severity and "Requested in chat" as its playbook position. A change that only deletes shows "(delete)" as its wording. Status shows as a coloured tag. Is that what those rows say? If no answer: as the shared Chat prototype does.
- [q.chat-thread-pull-an-issues-list-what-each-export-holds](../part-1-chat/chat-thread/pull-an-issues-list.md) (two-way door, open): In the shared Chat prototype the table exports as CSV, Excel (a sheet named Issues, with filters and a fixed header row), PDF (landscape, with severity in colour), Word (landscape) or Markdown (with its title). The format asked for in the chat is marked in the menu. Each says it was saved. Is that what each export holds? If no answer: as the shared Chat prototype does.
- [q.chat-thread-pull-an-issues-list-where-owners-and-dates-come-from](../part-1-chat/chat-thread/pull-an-issues-list.md) (two-way door, open): In the shared Chat prototype asking for owner and due date columns fills them in by itself: one owner for every high-risk row and another for the rest, and a due date two days away for high risk and five for the rest. Where do the owners and dates come from? If no answer: the columns are added empty, for the person to fill in.
- [q.chat-thread-which-playbook-a-summary-memo-or-list-uses](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A summary ends with where the contract differs from the playbook, and a memo, an issues list and "Align the whole NDA with our playbook" in an edit all check against one. In the shared Chat prototype they use its one playbook without asking. The PM said on 2026-11-18 that Clavia never picks a playbook by itself and asks in the chat when the person has not named one. Her words are general, but the book carries them on the redline job only (chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about), and no card saved them for the other jobs. These jobs cannot be built without knowing which playbook they read, which is why this is main. What do they do? If no answer: they ask which playbook in the chat when none was named, as the redline job does.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
