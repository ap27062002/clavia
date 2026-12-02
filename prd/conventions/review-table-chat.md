---
id: conv.review-table-chat
kind: conventions
title: What every review-table chat flow shares, on Home and beside a table
status: draft
old_ids: []
---

# What every review-table chat flow shares, on Home and beside a table

## 1. What it covers
Every Clavia reply about review tables shares these rules: on Home, the Create page and the Start in chat page (legal-review-chat.home-small-talk,
legal-review-chat.ask-for-documents, legal-review-chat.answer-on-home, legal-review-chat.answer-a-non-legal-person,
legal-review-chat.send-from-the-create-page, legal-review-chat.send-from-the-question-page, and the four table starts on
legal-review-table), and in a table's chat
(every other legal-review-chat page, and the chat flows that write a table thing: legal-review-view.change-from-chat,
legal-review-row.add-from-chat, legal-review-row.assign-from-chat, legal-review-answer.change-from-chat,
legal-review-column.add-from-chat, legal-review-column.change-from-chat, legal-review-column.offer-from-a-question,
legal-review-instruction.save, .change, .remove, legal-review-reading.rerun-from-chat). They are who Clavia works for
and with which role (B1.1, B5.4, B5.5), Thoughts (B1.2), where answers come from (B1.3), plain and brief (B1.4), one
thing at a time (B1.5), verifying is a person's act (B1.6), the question card (B4), the order a message is tested
in (B6), the other chat jobs (B2.9) and what Clavia never does (B13).

Every rule here is taken from Part B of the Review tables request that Hitansh Chandra wrote for the PM team on 30 Nov 2026
(pm:request-2026-11-30-review-tables.md "Part B describes what Clavia, the agent, does: how it starts a table, which columns it adds, how it reads and answers, what it does with each kind of message beside a table, and what it never does."),
so every rule is `decided` under the decision it names. How Clavia reads one answer into a cell is the other
conventions page, conv.review-reading. The closed lists are kinds pages: the Home messages (kind.review-home-message),
the messages beside a table (kind.review-table-message), the cards (kind.review-table-card), the Thoughts steps
(kind.review-thoughts-step), the columns a topic needs (kind.review-column-topic) and confirm first or Undo after
(kind.review-chat-change). This page holds no screen text rows: the exact words it owns are examples, and each flow
page that shows them repeats them as a `.t.` row naming the rule here. Nothing here is built.

## 2. Rules

#### conv.review-table-chat.r.clavia-builds-and-changes-a-table-through-its-chat · Clavia builds and changes a table through its chat
**The system shall** let Clavia build and change a review table only through the table's chat: it adds columns, reads documents, answers questions from the answers, and works through edits with the person, each through the flow page that owns that change; verifying stays a person's act (conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes).

```rule
id: conv.review-table-chat.r.clavia-builds-and-changes-a-table-through-its-chat
ears: ubiquitous
uses: [legal-review-table.f.chat, legal-review-chat.f.open-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.board-4-from-one-request]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia builds and changes a table through its chat: it adds columns, reads documents, answers questions from the answers, and works through edits with the person (Part B). Verifying is always a person's act; Clavia never verifies (B13)."
```

#### conv.review-table-chat.r.the-chats-own-parts-are-part-1s · The chat's own parts are part-1's, used as they are
**The system shall** use part-1's chat parts as they are for every review-table chat: the ask box (screen.composer), Thoughts (chat-turn.f.steps), the question card (chat-turn.r.question-card-one-question-at-a-time and the rules after it), Copy and Edit under messages, and History in the navigation; nothing new is drawn for them.

```rule
id: conv.review-table-chat.r.the-chats-own-parts-are-part-1s
ears: ubiquitous
uses: [chat-turn.f.steps, chat-thread.f.messages]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.board-4-from-one-request]
sources:
  - pm:request-2026-11-30-review-tables.md "The chat's own parts (the ask box, Thoughts, the question card, Copy and Edit under messages, History in the navigation) are Part 1's and are used as they are."
```

#### conv.review-table-chat.r.legal-people-only-non-legal-person · Review-table work is for Legal people only
**The system shall** keep every review-table path of Part B for Legal people (Legal Admin, Legal Senior, Legal Junior): for anyone else no table is offered, built or opened, on Home, in a chat or from a link, and their messages go to legal-review-chat.answer-a-non-legal-person.

```rule
id: conv.review-table-chat.r.legal-people-only-non-legal-person
ears: ubiquitous
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.helen-and-grace-ask-the-same, conv.review-table-chat.x.board-4-from-one-request]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Legal people only.** For a Non-legal person Clavia never offers, builds or opens a review table (B2.4)."
  - pm:request-2026-11-30-review-tables.md "- Review tables are for the **Legal team only**. Non-legal people never see them (3.4)."
```

#### conv.review-table-chat.r.never-for-a-non-legal-person · A request over several documents is offered a table only for a Legal person
**When** a request goes over several documents, **the system shall** offer a review table (the card of kind.review-table-card.put-these-documents-in-a-review-table) only when the asker is a Legal person; for a Non-legal person Clavia gives its analysis, or a plain table, in the chat itself, with no card.

```rule
id: conv.review-table-chat.r.never-for-a-non-legal-person
ears: event
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.helen-and-grace-ask-the-same]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia never offers or builds a review table for a Non-legal person (B2.4)."
  - pm:request-2026-11-30-review-tables.md "- N7 Legal person, request over several documents → Clavia suggests putting them in a review table. Non-legal → never offered a review table; Clavia gives its analysis, or a plain table, in the chat itself."
```

#### conv.review-table-chat.r.beside-table-clavia-acts-asker-role · Beside a table, Clavia acts with the asker's role, and the server checks
**While** a message is sent in a review table's chat, **the system shall** have Clavia act with the asker's role on the table open beside the chat (Owner, Edit, Legal Admin, Review; View has no chat), and the server checks every action Clavia takes for the asker against the table's conditions (legal-review-table.c.may-change-columns, .c.may-change-documents, .c.may-assign, .c.may-review-the-row and the rest), so a call made without the screen is refused the same way.

```rule
id: conv.review-table-chat.r.beside-table-clavia-acts-asker-role
ears: state
uses: [legal-review-table.c.may-use-the-chat, legal-review-table.c.may-change-columns, legal-review-table.c.may-change-documents, legal-review-table.c.may-assign, legal-review-table.c.may-review-the-row]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.not-allowed-by-role, conv.review-table-chat.x.matt-adds-a-column]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Beside a table, Clavia acts with the asker's role** (A3.3), and the server checks every action it takes:"
```

#### conv.review-table-chat.r.owner-edit-legal-admin-everything · Owner, Edit and Legal Admin may have Clavia do everything beside a table
**While** the asker is the table's owner, has Edit on it, or is a Legal Admin, **the system shall** let Clavia do for them every job of kind.review-table-message, within what Clavia never does (conv.review-table-chat.r.share-change-roles-export-save-template).

```rule
id: conv.review-table-chat.r.owner-edit-legal-admin-everything
ears: state
uses: [legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin, legal-review-table.c.may-change-columns]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.matt-adds-a-column]
sources:
  - pm:request-2026-11-30-review-tables.md "  - Owner, Edit, Legal Admin: everything in B6."
```

#### conv.review-table-chat.r.review-answer-work-own-rows-only · A Review person gets answer work on their own rows, and questions about the whole table
**While** the asker has Review on the table, **the system shall** let Clavia do for them only answer work on the rows assigned to them (a bulk edit, a re-run of one answer, review questions) and answer their questions about the whole table (conv.review-table-chat.r.can-ask-whole-table-clavia-may).

```rule
id: conv.review-table-chat.r.review-answer-work-own-rows-only
ears: state
uses: [legal-review-table.c.may-review-the-row, legal-review-row.f.assignee, legal-review-row.c.is-assigned-to-them]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.review-beyond-own-rows, conv.review-table-chat.x.lena-asks-about-the-whole-table]
sources:
  - pm:request-2026-11-30-review-tables.md "  - Review: answer work on **their own rows** only (bulk edit, re-run one answer, review questions), and questions about the whole table (B5.4)."
```

#### conv.review-table-chat.r.view-no-chat · View has no chat, so Clavia takes no message from View
**If** a message about a table comes from a person with View on it, **then the system shall** refuse it on the server: View has no ask box beside the table (legal-review-chat.r.view-opens-table-without-chat-cant), and Clavia acts on nothing for them.

```rule
id: conv.review-table-chat.r.view-no-chat
ears: unwanted
uses: [legal-review-table.c.may-use-the-chat]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.sam-has-view, conv.review-table-chat.x.lena-asks-about-the-whole-table]
sources:
  - pm:request-2026-11-30-review-tables.md "  - View: has no chat (B5.2)."
```

#### conv.review-table-chat.r.someone-asks-something-role-doesnt-allow · A request the role does not allow says who can
**If** someone asks for something their role does not allow, **then the system shall** do nothing of it and have Clavia say who can, in the words of conv.review-table-chat.x.not-allowed-by-role, with the job named (add columns, add documents, change its columns, change its instructions) and the owner's name; a Review person asking beyond their rows gets conv.review-table-chat.x.review-beyond-own-rows instead.

```rule
id: conv.review-table-chat.r.someone-asks-something-role-doesnt-allow
ears: unwanted
uses: [legal-review-table.c.may-change-columns, legal-review-table.c.may-change-documents, legal-review-table.f.owner]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.not-allowed-by-role, conv.review-table-chat.x.matt-adds-a-column]
sources:
  - pm:request-2026-11-30-review-tables.md "- When someone asks for something their role doesn't allow, Clavia says who can: "
  - pm:request-2026-11-30-review-tables.md "Only people who can edit this table can <add columns / add documents / change its columns / change its instructions>. <Owner> or someone with Edit can."
```

#### conv.review-table-chat.r.every-clavia-turn-shows-thoughts-part · Every Clavia turn shows Thoughts
**When** Clavia answers a review-table message, **the system shall** show Thoughts on the turn (part-1's chat-turn.f.steps), at least the step Read your request: <text>; while it works the steps arrive one at a time in the present tense (Searching the Repository…, Reading the table…, Reading the documents…, Adding columns…, Adding rows…, Setting up a review table…, Editing the table…), and when it is done they fold, in the past tense, with counts (kind.review-thoughts-step).

```rule
id: conv.review-table-chat.r.every-clavia-turn-shows-thoughts-part
ears: event
uses: [chat-turn.f.steps]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.board-4-from-one-request]
sources:
  - pm:request-2026-11-30-review-tables.md "- Every Clavia turn shows **Thoughts** (Part 1), at least "
  - pm:request-2026-11-30-review-tables.md "Read your request: <text>"
  - pm:request-2026-11-30-review-tables.md "Reading the documents…"
```

#### conv.review-table-chat.r.thoughts-only-state-what-happened · Each Thoughts step uses its fixed wording, filled with what was done
**The system shall** write each Thoughts step in the wording of its kind.review-thoughts-step row, filled with the values of the work just done (what was searched, the documents read, the columns added, the rows and counts), and add no step of its own wording.

```rule
id: conv.review-table-chat.r.thoughts-only-state-what-happened
ears: ubiquitous
uses: [chat-turn.f.steps]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.board-4-from-one-request]
sources:
  - pm:request-2026-11-30-review-tables.md "Searched the Repository: <what>"
  - pm:request-2026-11-30-review-tables.md "Set up a review table: one row per document"
```

#### conv.review-table-chat.r.thoughts-only-ever-state-actually-happened · Thoughts only ever state what actually happened
**If** a Thoughts step would name a column that is not in the table, or a count that is not the real count, **then the system shall** not write it: a column named in Thoughts is in the table, and a count in Thoughts is the real count.

```rule
id: conv.review-table-chat.r.thoughts-only-ever-state-actually-happened
ears: unwanted
uses: [chat-turn.f.steps, legal-review-column.f.table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.board-4-from-one-request, conv.review-table-chat.x.one-column-fails-to-add]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Thoughts only ever state what actually happened.** A column named in Thoughts is in the table; a count in Thoughts is the real count. (Fixes the prototype, whose Thoughts claimed columns that weren't added.)"
```

#### conv.review-table-chat.r.every-answer-cell-chat-comes-table · Every answer comes from the table's documents and cites its clause
**The system shall** take every answer, in a cell or in the chat, from the table's documents and cite its clause (page, clause, exact quote); nothing is answered from memory, from other chats, or from general knowledge about contracts.

```rule
id: conv.review-table-chat.r.every-answer-cell-chat-comes-table
ears: ubiquitous
uses: [legal-review-answer.f.citations, legal-review-row.f.file]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.what-law-governs-kestrel]
sources:
  - pm:request-2026-11-30-review-tables.md "- Every answer, in a cell or in the chat, comes from the table's documents and **cites its clause** (page, clause, exact quote). Nothing is answered from memory, from other chats, or from general knowledge about contracts."
```

#### conv.review-table-chat.r.chat-answer-taken-cell-cites-cell · In the chat, a cell is cited as a chip and a clause as a clause link
**When** a chat answer is taken from a cell, **the system shall** cite the cell as a chip <document> · <value> that selects and shows the cell, its document part written as legal-review-chat.answer-from-the-table.r.cited-cell-chip-counterparty-value-document says (the counterparty, with the document type when the counterparty has several); **when** it is read from a document with no cell, **the system shall** cite the clause (Clause 12.2), which opens the document there for whoever may open it (legal-review-table.c.may-open-the-document).

```rule
id: conv.review-table-chat.r.chat-answer-taken-cell-cites-cell
ears: event
uses: [legal-review-answer.f.citations, legal-review-table.c.may-open-the-document]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.what-law-governs-kestrel]
sources:
  - pm:request-2026-11-30-review-tables.md "- In the chat, an answer taken from a cell cites the **cell** (a chip "
  - pm:request-2026-11-30-review-tables.md " that selects and shows the cell); an answer read from a document without a cell cites the **clause** ("
```

B1.3 names the chip's first part <document>, and B7.1, which sets out how an answer from the table is written, names it
<counterparty> with the document type when a counterparty has several: one name for one document. This rule takes
B7.1's words for it, so the two give one chip.

#### conv.review-table-chat.r.clavia-reads-only-table-documents-repository · Clavia reads only the table's documents, and the Repository when asked
**The system shall** have Clavia read only the table's documents, and the Repository when it is asked to find documents there (legal-review-row.add-from-chat), and never reach outside the company's own documents.

```rule
id: conv.review-table-chat.r.clavia-reads-only-table-documents-repository
ears: ubiquitous
uses: [legal-review-row.f.file, legal-review-row.f.repository-document]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-29.the-model-sees-only-what-the-person-may-open
questions: []
examples: [conv.review-table-chat.x.what-law-governs-kestrel]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia reads only the table's documents, and the Repository when asked to find documents there (B6.3). It never reaches outside the company's own documents."
```

#### conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open · The model is given only what the asker may open
**When** Clavia sends a review-table message to its model, **the system shall** give it only the asker's words, the table open beside the chat and, of its rows, only the answers and documents the asker may open (a Review person's counts may use every answer, but quotes and citations only their rows), plus Repository documents the asker may open when a search was asked for; never another table of the chat the asker is not on, never an internal address or a test value.

```rule
id: conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open
ears: event
uses: [legal-review-table.c.may-see, legal-review-table.c.may-open-the-document, legal-review-chat.f.open-table, legal-review-row.f.assignee]
cases: [outside, outside-value, outside-must-not-hold]
states: []
level: main
status: decided
decision: dec.2026-11-29.the-model-sees-only-what-the-person-may-open
questions: []
examples: [conv.review-table-chat.x.lena-asks-about-the-whole-table]
sources:
  - pm:request-2026-11-30-review-tables.md "It never reaches outside the company's own documents."
  - pm:request-2026-11-30-review-tables.md "Someone in the chat who isn't on one of its tables sees it as "
```

The Review person's limit is conv.review-table-chat.r.a-review-person-cites-only-their-rows; the model is still given
their table's counts, since the request lets Clavia "use every answer to reply (counts, summaries)".

#### conv.review-table-chat.r.line-action-done-sorted-notice-deadline · An action done is one line, and a card only when a choice is needed
**When** Clavia has done an action beside a table, **the system shall** say it in one line (Sorted by Notice deadline, soonest first.), with Undo where it changes the view, and show a card only when a choice is needed (kind.review-table-card).

```rule
id: conv.review-table-chat.r.line-action-done-sorted-notice-deadline
ears: event
uses: [legal-review-view.f.sort]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.matt-adds-a-column]
sources:
  - pm:request-2026-11-30-review-tables.md "- One line for an action done ("
  - pm:request-2026-11-30-review-tables.md "), with Undo where it changes the view. A **card** only when a choice is needed (B4)."
```

#### conv.review-table-chat.r.never-person-own-words-back-suggestion · Never the person's words back, never a confidence percentage
**The system shall** never offer the person's own words back as a suggestion, and never show a percentage for confidence, anywhere in a review-table chat.

```rule
id: conv.review-table-chat.r.never-person-own-words-back-suggestion
ears: ubiquitous
uses: [chat-turn.f.suggest]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.matt-adds-a-column]
sources:
  - pm:request-2026-11-30-review-tables.md "- Never the person's own words back as a suggestion. Never a percentage for confidence."
```

#### conv.review-table-chat.r.chat-forgiving-typos-home-table-chats · The chat forgives typos, and them means the last set listed
**When** a person sends a message on Home or in a table's chat, **the system shall** read it with its typos forgiven, and read "them", "those" or "the other N" as the last set of documents or answers Clavia listed in this chat.

```rule
id: conv.review-table-chat.r.chat-forgiving-typos-home-table-chats
ears: event
uses: [chat-thread.f.messages]
cases: [bad input]
states: []
remembers: the last set Clavia listed, read from the chat's own messages (chat-thread.f.messages), until Clavia lists another set in this chat
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.them-after-a-reload]
sources:
  - pm:request-2026-11-30-review-tables.md "- The chat is forgiving of typos (home and table chats alike), and "
  - pm:request-2026-11-30-review-tables.md " mean the last set Clavia listed in this chat."
```

#### conv.review-table-chat.r.one-message-is-answered-at-a-time · One message is answered at a time; a message sent meanwhile waits in the box
**While** Clavia is still answering a message in a review-table chat, **the system shall** refuse a newly typed message and keep its words in the ask box with the reason, as every chat's box does (chat-thread.ask.r.one-typed-message-at-a-time), for whoever presses Send in that chat, so the person sends it again once the answer lands.

```rule
id: conv.review-table-chat.r.one-message-is-answered-at-a-time
ears: state
uses: [chat-thread.f.messages]
cases: [same-time, input-while-busy]
states: []
level: edge
status: decided
decision: dec.2026-11-30.a-review-table-chat-waits-as-every-chat
questions: []
examples: [conv.review-table-chat.x.matt-types-while-clavia-works, conv.review-table-chat.x.nina-sends-in-the-shared-chat]
sources:
  - pm:request-2026-11-30-review-tables.md "- One message is answered at a time; a message sent while Clavia is working waits its turn."
  - pm:request-2026-11-30-review-tables.md "Same as every chat (Recommended)"
```

dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why stands; "waits its turn" is read as the words waiting in the box,
not as a queue: nothing is sent by itself when the answer ends. The part-1 rule refuses "somebody" while a reply in
the chat runs, so in a shared chat it refuses the other person's box too.

#### conv.review-table-chat.r.clavia-never-hangs-limit-100-columns · At 100 columns or 10,000 documents, Clavia says so and stops
**If** a chat request would take the table past 100 columns or 10,000 documents, **then the system shall** have Clavia say so and stop, doing nothing of it, and never hang on the limit.

```rule
id: conv.review-table-chat.r.clavia-never-hangs-limit-100-columns
ears: unwanted
uses: [legal-review-column.f.table, legal-review-row.f.table]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.the-100th-column, conv.review-table-chat.x.matt-adds-a-column]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia never hangs on a limit: at 100 columns or 10,000 documents it says so and stops (B14)."
  - pm:request-2026-11-30-review-tables.md "- #22 Limits (100 columns, 10,000 documents) said in chat too."
```

#### conv.review-table-chat.r.the-chat-says-the-limits-and-never-hangs · The chat says the limits in its own words
**The system shall** have the chat say the table's limits (A2.10) in its own words, not the screen's: at 100 columns, This table already has 100 columns, the most it can have. Remove one first, then ask again. (legal-review-column.add-from-chat), and over 10,000 documents found, the words of legal-review-table.search-for-documents.

```rule
id: conv.review-table-chat.r.the-chat-says-the-limits-and-never-hangs
ears: ubiquitous
uses: [legal-review-column.f.table, legal-review-row.f.table]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.the-100th-column]
sources:
  - pm:request-2026-11-30-review-tables.md "The chat says the same limits in its own words and never hangs on them (B6)."
  - pm:request-2026-11-30-review-tables.md "This table already has 100 columns, the most it can have. Remove one first, then ask again."
```

#### conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes · Verifying is a person's act; a confirmed bulk edit is the person's edit
**The system shall** have Clavia never verify, unverify, flag or remove a flag on its own; the one way the chat changes answers is a bulk edit the person confirms (legal-review-answer.change-from-chat), which is the person's edit, so those answers become verified by them and any flag on them is removed.

```rule
id: conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes
ears: ubiquitous
uses: [legal-review-answer.f.review-state, legal-review-answer.f.verified-by, legal-review-answer.f.flagged-by]
cases: []
states: [legal-review-answer.s.verified, legal-review-answer.s.flagged]
level: main
status: decided
decision: dec.2026-11-30.clavia-never-verifies
questions: []
examples: [conv.review-table-chat.x.verify-all-is-refused-bulk-edit-verifies]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia never verifies, unverifies, flags or removes a flag on its own (B13). The one way the chat changes answers is a **bulk edit the person confirms** (B6.4): that is the person's edit, so, as in A19.4, the answers become verified by them and any flag is removed."
```

#### conv.review-table-chat.r.every-choice-uses-the-existing-question-card · Every choice Clavia asks for uses part-1's question card
**When** Clavia needs a choice from the person in a review-table chat, **the system shall** ask with part-1's existing question card, as it is: it rises above the chat box, one question at a time (chat-turn.r.question-card-one-question-at-a-time), each option a numbered row 1–4 (chat-turn.r.question-card-option-rows), the recommended option marked Recommended and selected from the start, Something else unless the question is a fixed choice (chat-turn.r.question-card-something-else), Skip where it can be skipped (chat-turn.r.question-card-typed-skip-skips-only-skippable) and Next (chat-turn.r.question-card-footer); keys 1–4 pick and Enter moves on (chat-turn.r.question-card-keys); typing in the box answers it as Something else (chat-turn.r.question-card-typing-answers-the-current-question); on the last question the answers post as the person's message (chat-turn.r.question-card-answers-post-as-one-message). The questions are kind.review-table-card.

```rule
id: conv.review-table-chat.r.every-choice-uses-the-existing-question-card
ears: event
uses: [chat-thread.f.messages]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.helen-and-grace-ask-the-same]
sources:
  - pm:request-2026-11-30-review-tables.md "Every choice Clavia asks for uses the **existing question card** of Part 1 (as in Intake Submit with AI, Playbook Build with AI and Templates): it rises above the chat box, one question at a time, each option a row with its number (1–4), the recommended option marked **Recommended** and selected from the start, **Something else** (a free-text row) unless the question is a fixed choice, **Skip** where the question can be skipped, and **Next**. Keys 1–4 pick, Enter moves on. Typing in the chat box while a card is up answers it as Something else. On the last question the answers post as the person's message. Nothing new is drawn."
  - pm:request-2026-11-30-review-tables.md "- R4 When the request doesn't say exactly what to find (G1), the table opens with rows and no columns and Clavia asks with the EXISTING question card (Part 1 chat-turn.r.question-card-*, as in Intake Submit with AI, Playbook Build with AI, Templates B3): one question at a time, 1–3 suggested columns with one marked Recommended, Something else (type your own), Skip, Next; keys 1–4 and Enter. Picking adds that column and reads it. A pointer to + Add column / Add columns stays in the message. No new card."
```

#### conv.review-table-chat.r.clavia-answers-each-person-with-their-role · The same question can get different actions for two people
**When** two people on one table ask the same thing in its shared chat, **the system shall** answer each with that person's own role, so an Edit person and a Review person can get different actions, and a Review person's answers cite only their rows.

```rule
id: conv.review-table-chat.r.clavia-answers-each-person-with-their-role
ears: event
uses: [legal-review-table.f.people, legal-review-table.c.may-review-the-row, legal-review-table.c.may-change-columns]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.lena-asks-about-the-whole-table]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia answers each person **with that person's role** (B1.1): the same question from an Edit person and from a Review person can get different actions, and a Review person's answers cite only their rows (B5.4)."
  - pm:request-2026-11-30-review-tables.md "- R1 One shared chat per table for the owner, Edit, Legal Admins and Review. Each message shows who asked. Clavia acts with the asker's role (a Review person's request touches and cites only their rows). View doesn't see the chat. (Replaces P5's own-chat.)"
```

#### conv.review-table-chat.r.can-ask-whole-table-clavia-may · A Review person may ask about the whole table, and the counts use every answer
**While** the asker has Review on the table, **the system shall** let them ask about the whole table, and let Clavia use every answer of the table for its counts and summaries of what the documents say; its review counts (how many are verified, need review or are flagged) cover only their own rows, as the table's footer does for them (legal-review-answer.r.same-counts-used-chat-export-message).

```rule
id: conv.review-table-chat.r.can-ask-whole-table-clavia-may
ears: state
uses: [legal-review-table.c.may-review-the-row]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.lena-asks-about-the-whole-table]
sources:
  - pm:request-2026-11-30-review-tables.md "- Can ask about the whole table; Clavia may use every answer to reply (counts, summaries), but **cites and quotes only their own rows**, and opens nothing on other rows. Example: "
  - pm:request-2026-11-30-review-tables.md "for a Review person, the progress line and Clavia both count only their own rows"
```

Hitansh Chandra's answer of 30 Nov (Both own rows) is about review counts: the progress line's (now the table's footer) and B6.7's. A count of
what the documents say, such as 14 of the 59 renew before June, still uses every answer, as B5.4 says.

#### conv.review-table-chat.r.a-review-person-cites-only-their-rows · A Review person's answers cite and quote only their rows
**While** the asker has Review on the table, **the system shall** cite and quote only the rows assigned to them, as chips to those rows only, and open nothing on other rows, even when the count it gives covers the whole table (14 of the 59 renew before June; 3 of them are yours to review: <chips to their 3 rows>.).

```rule
id: conv.review-table-chat.r.a-review-person-cites-only-their-rows
ears: state
uses: [legal-review-row.f.assignee, legal-review-row.c.is-assigned-to-them]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.lena-asks-about-the-whole-table]
sources:
  - pm:request-2026-11-30-review-tables.md "14 of the 59 renew before June; 3 of them are yours to review: <chips to their 3 rows>."
  - pm:request-2026-11-30-review-tables.md "- P5 Review's chat acts only on their rows; may use the whole table's answers to reply but cites/quotes only their rows. (Own chat vs G9 shared chat → round 5 R1.)"
```

#### conv.review-table-chat.r.can-act-only-own-rows-bulk · A Review person's chat changes reach only their rows
**While** the asker has Review on the table, **the system shall** let Clavia act only on the rows assigned to them: a bulk edit of their answers (legal-review-answer.change-from-chat), a re-run of one of their answers (legal-review-reading.rerun-from-chat), and the questions what's left for me? and which of mine are flagged? (legal-review-chat.answer-review-questions).

```rule
id: conv.review-table-chat.r.can-act-only-own-rows-bulk
ears: state
uses: [legal-review-row.c.is-assigned-to-them, legal-review-table.c.may-review-the-row]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.review-beyond-own-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "- Can act only on their own rows: bulk edit their answers, re-run one of their answers, "
```

#### conv.review-table-chat.r.a-review-person-acts-only-on-their-rows · A Review person asking to change other rows is told who can
**If** a Review person asks Clavia to change answers on rows not assigned to them, **then the system shall** change none of those rows and say the words of conv.review-table-chat.x.review-beyond-own-rows with the owner's name; when the same request also names rows assigned to them, it changes those through the confirm card, which lists only their own rows, and says the words for the rest.

```rule
id: conv.review-table-chat.r.a-review-person-acts-only-on-their-rows
ears: unwanted
uses: [legal-review-row.c.is-assigned-to-them, legal-review-table.f.owner]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.review-beyond-own-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "You review the rows assigned to you, so I can change only those. <Owner> or someone with Edit can change the rest."
  - pm:request-2026-11-30-review-tables.md "- View has no chat; Review asking beyond their rows: B5.4."
  - pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)"
```

A request that names own rows and others changes the own ones and refuses the rest: the PM's answer for group 8
(Hitansh Chandra, 2026-11-30) to q.conv-review-table-chat-review-asks-for-mixed-rows, a person keeps only what their
role allows.

#### conv.review-table-chat.r.cant-add-columns-documents-instructions-rename · A Review person cannot add columns, documents or instructions, rename, share or assign
**If** a Review person asks Clavia to add columns, documents or instructions, rename, share or assign, **then the system shall** do none of it and answer with conv.review-table-chat.x.not-allowed-by-role; asked to share, or to save the table as a template, the words are legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not.

```rule
id: conv.review-table-chat.r.cant-add-columns-documents-instructions-rename
ears: unwanted
uses: [legal-review-table.c.may-change-columns, legal-review-table.c.may-change-documents, legal-review-table.c.may-assign, legal-review-table.c.may-share, legal-review-table.c.may-rename-duplicate-and-save]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.not-allowed-by-role, conv.review-table-chat.x.matt-adds-a-column]
sources:
  - pm:request-2026-11-30-review-tables.md "- Can't add columns, documents or instructions, rename, share or assign (B1.1)."
```

#### conv.review-table-chat.r.archived-owner-legal-admins-clavia-still · An archived table is answered from, never changed
**While** the table open beside the chat is Archived, **the system shall** let Clavia answer the owner's and Legal Admins' questions from it, and answer any change they ask for with conv.review-table-chat.x.archived-restore-it-to-change-it; everyone else sees This review table is archived. in place of the table and cannot ask about it.

```rule
id: conv.review-table-chat.r.archived-owner-legal-admins-clavia-still
ears: state
uses: [legal-review-table.c.is-read-only, legal-review-table.c.is-owner, legal-review-table.c.is-legal-admin]
cases: [who-may, locked]
states: [legal-review-table.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.archived-restore-it-to-change-it, conv.review-table-chat.x.matt-adds-a-column]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Archived:** for the owner and Legal Admins, Clavia still answers questions from it; any change gets "
  - pm:request-2026-11-30-review-tables.md "This table is archived. Restore it to change it."
```

The way out the words promise is Restore on the table's row in the list (legal-review-table.restore).

#### conv.review-table-chat.r.deleted-chat-stays-table-replaced-review · A deleted table leaves its chat, and Clavia says it was deleted
**While** a table the chat held is deleted, **the system shall** keep the chat, show This review table was deleted. in the table's place, and, when asked about it, have Clavia say <table> was deleted, so I can't answer from it. and answer nothing from it.

```rule
id: conv.review-table-chat.r.deleted-chat-stays-table-replaced-review
ears: state
uses: [legal-review-chat.f.tables, legal-review-chat.f.open-table]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.asked-about-a-deleted-table]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Deleted:** the chat stays, the table is replaced by "
  - pm:request-2026-11-30-review-tables.md ", and Clavia says so if asked about it."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

The request gives no reply for a table that was deleted; the words are ours, after the line the table's place shows
(legal-review-chat.open-a-table.t.deleted), under group 1's answer to
q.conv-review-table-chat-deleted-table-reply.

#### conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins · A message beside a table is tested in a fixed order, and the first fit wins
**When** a message is sent beside a table, **the system shall** test it against the thirteen rows of kind.review-table-message in their order and answer it by the first row that fits, after reading it with typos forgiven (conv.review-table-chat.r.chat-forgiving-typos-home-table-chats); a message on Home is tested against kind.review-home-message the same way. Which row takes a new search beside a table, which the thirteen rows do not name, is conv.review-table-chat.r.a-new-search-beside-a-table.

```rule
id: conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins
ears: event
uses: [chat-thread.f.messages, legal-review-chat.f.open-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.matt-adds-a-column, conv.review-table-chat.x.verify-all-is-refused-bulk-edit-verifies]
sources:
  - pm:request-2026-11-30-review-tables.md "Tested in this order (the first that fits wins). Each reply's exact words are below and in B14."
  - pm:request-2026-11-30-review-tables.md "Every message is typo-fixed first. Then, in this order:"
```

#### conv.review-table-chat.r.a-new-search-beside-a-table · A new search beside a table is a new review request
**When** a message beside a table clearly asks for documents by a search's words (a type, counterparties, a date window, a clause topic or "all our contracts", as on Home) rather than about the table's own documents, **the system shall** take it before row 12 as a new review request: search the Repository as on Home (legal-review-table.search-for-documents) and ask the card of legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new; a message clearly about the documents already in the table stays row 12; and when Clavia is unsure which of the two is meant, it asks on a question card which one is meant (a search for new documents, or a question about this table's documents) before doing either.

```rule
id: conv.review-table-chat.r.a-new-search-beside-a-table
ears: event
uses: [chat-thread.f.messages, legal-review-chat.f.open-table, kind.review-table-card.add-these-or-start-a-new-table]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.a-search-beside-the-zephyr-table]
sources:
  - pm:request-2026-11-30-review-tables.md "- A **new review request** (documents sent, or a new search) in a chat that has a table asks: "
  - pm:request-2026-11-30-review-tables.md "Tested in this order (the first that fits wins). Each reply's exact words are below and in B14."
  - pm:request-2026-11-30-review-tables.md "It always depends on Clavia, it should always clarify when confused"
```

Group 11's answer settles it to
q.conv-review-table-chat-where-a-new-search-sits: Clavia takes the reading that clearly fits and asks when it is unsure.
B5.3 says a new search in a chat that has a table asks Add these to <table>, or start a new table?, but B6's thirteen
rows name no search, and a question across documents is row 12. The question card's choices and words are ours.

#### conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs · The renewal calendar and the issues list stay their own chat jobs
**When** a person asks for the renewal calendar (kind.chat-job.renewal-calendar) or an issues list for one document (kind.chat-job.issues-list), **the system shall** run that chat job as it is, never turn it into a review table, and never let a review table replace it.

```rule
id: conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs
ears: event
uses: [chat-thread.f.messages]
cases: []
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [conv.review-table-chat.x.a-renewal-calendar-stays-a-calendar]
sources:
  - pm:request-2026-11-30-review-tables.md "- The Chat part's **renewal calendar** job stays a separate job, and the **issues list** stays for one document. Clavia never turns either into a review table, and a review table never replaces them."
  - pm:request-2026-11-30-review-tables.md "- G12 Renewal calendar stays a separate chat job; issues list stays for one document."
```

#### conv.review-table-chat.r.verify-unverify-flag-remove-flag-own · No words make Clavia verify, unverify or flag
**If** a message asks Clavia, in any words, to verify, unverify, flag or remove a flag, **then the system shall** change no review state and say where the control is (legal-review-chat.point-to-the-control).

```rule
id: conv.review-table-chat.r.verify-unverify-flag-remove-flag-own
ears: unwanted
uses: [legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.verified, legal-review-answer.s.flagged]
level: main
status: decided
decision: dec.2026-11-30.clavia-never-verifies
questions: []
examples: [conv.review-table-chat.x.verify-all-is-refused-bulk-edit-verifies]
sources:
  - pm:request-2026-11-30-review-tables.md "- Verify, unverify, flag or remove a flag on its own, by any words; it says where the control is (B6.8). (A bulk edit the person confirms verifies their edited answers and removes flags, because it is their edit: B1.6.)"
```

#### conv.review-table-chat.r.share-change-roles-export-save-template · Clavia never shares, changes roles, exports, saves as a template, archives, restores or deletes
**If** a message asks Clavia to share the table, change roles, export, save as a template, archive, restore or delete the table, **then the system shall** do none of it and say where the control is (legal-review-chat.point-to-the-control).

```rule
id: conv.review-table-chat.r.share-change-roles-export-save-template
ears: unwanted
uses: [legal-review-table.f.people, legal-review-table.f.status]
cases: []
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.verify-all-is-refused-bulk-edit-verifies]
sources:
  - pm:request-2026-11-30-review-tables.md "- Share, change roles, export, save as template, archive, restore or delete a table. It says where the control is."
```

#### conv.review-table-chat.r.act-beyond-asker-role-act-view · Clavia never acts beyond the asker's role, for View, or shows a table to View or a Non-legal person
**The system shall** have Clavia never act beyond the asker's role, never act for a View person, and never show a View person or a Non-legal person anything from a table, in a reply or quoted elsewhere.

```rule
id: conv.review-table-chat.r.act-beyond-asker-role-act-view
ears: ubiquitous
uses: [legal-review-table.c.may-use-the-chat, legal-review-table.c.may-see]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.sam-has-view, conv.review-table-chat.x.matt-adds-a-column]
sources:
  - pm:request-2026-11-30-review-tables.md "- Act beyond the asker's role; act for View; show View or a Non-legal person anything from a table."
```

#### conv.review-table-chat.r.replace-verified-hand-edited-answer-re · A re-run never replaces a verified or hand-edited answer without Accept
**The system shall** never replace a verified or hand-edited answer by a re-run without the person's Accept, unless they asked to re-read the verified ones too, and never accept or reject a re-run for them; the outcomes are legal-review-answer.reread's.

```rule
id: conv.review-table-chat.r.replace-verified-hand-edited-answer-re
ears: ubiquitous
uses: [legal-review-answer.f.waiting-reading, legal-review-answer.f.edited-by-hand, legal-review-reading.f.reread-verified]
cases: []
states: [legal-review-answer.s.verified]
level: main
status: decided
decision: dec.2026-11-30.clavia-never-verifies
questions: []
examples: [conv.review-table-chat.x.verify-all-is-refused-bulk-edit-verifies]
sources:
  - pm:request-2026-11-30-review-tables.md "- Replace a verified or hand-edited answer by a re-run without the person's Accept (unless they asked to re-read the verified ones too); accept or reject a re-run for them."
```

#### conv.review-table-chat.r.answer-memory-outside-table-documents-except · Clavia never answers from memory, from outside the table's documents, or without a citation
**The system shall** have Clavia never answer from memory, from outside the table's documents (except a Repository search it was asked for), or without a citation; when the documents do not say, it says so.

```rule
id: conv.review-table-chat.r.answer-memory-outside-table-documents-except
ears: ubiquitous
uses: [legal-review-answer.f.citations]
cases: []
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.what-law-governs-kestrel]
sources:
  - pm:request-2026-11-30-review-tables.md "- Answer from memory, from outside the table's documents (except a Repository search it was asked for), or without a citation."
```

#### conv.review-table-chat.r.make-value-clause-column-count-claim · Clavia never makes up a value, a clause, a column or a count
**The system shall** have Clavia never make up a value, a clause, a column or a count, and never claim in Thoughts work it did not do (conv.review-table-chat.r.thoughts-only-ever-state-actually-happened).

```rule
id: conv.review-table-chat.r.make-value-clause-column-count-claim
ears: ubiquitous
uses: [legal-review-answer.f.value, chat-turn.f.steps]
cases: []
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.one-column-fails-to-add]
sources:
  - pm:request-2026-11-30-review-tables.md "- Make up a value, a clause, a column or a count; claim in Thoughts work it didn't do."
```

#### conv.review-table-chat.r.turn-action-review-question-column · An action or a review question never becomes a column
**If** a message is an action (kind.review-table-message.action-clavia-doesnt-do) or a review question (kind.review-table-message.review-question), **then the system shall** never add a column for it, nor offer one.

```rule
id: conv.review-table-chat.r.turn-action-review-question-column
ears: unwanted
uses: [legal-review-column.f.table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.verify-all-is-refused-bulk-edit-verifies, conv.review-table-chat.x.matt-adds-a-column]
sources:
  - pm:request-2026-11-30-review-tables.md "- Turn an action or a review question into a column."
```

#### conv.review-table-chat.r.send-anything-anyone-drafts-person-send · Clavia never sends anything to anyone
**The system shall** have Clavia never send anything to anyone from a review-table chat; drafts are for the person to send (legal-review-chat.draft).

```rule
id: conv.review-table-chat.r.send-anything-anyone-drafts-person-send
ears: ubiquitous
uses: [chat-thread.f.messages]
cases: [outside]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.verify-all-is-refused-bulk-edit-verifies]
sources:
  - pm:request-2026-11-30-review-tables.md "- Send anything to anyone (drafts are for the person to send)."
```

#### conv.review-table-chat.r.show-confidence-percentage · Clavia never shows a confidence percentage
**The system shall** never show a confidence percentage in a review-table chat or a cell; low confidence is shown only as Needs review (conv.review-reading).

```rule
id: conv.review-table-chat.r.show-confidence-percentage
ears: ubiquitous
uses: [legal-review-answer.f.needs-review]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [conv.review-table-chat.x.one-column-fails-to-add]
sources:
  - pm:request-2026-11-30-review-tables.md "- Show a confidence percentage."
```

## 3. Examples

```example
id: conv.review-table-chat.x.a-search-beside-the-zephyr-table
rules: [conv.review-table-chat.r.a-new-search-beside-a-table]
case: n/a: a search asked beside a table
states: []
given:
  - Grace's chat holds the Zephyr contracts table, open beside it, with three Zephyr agreements and no DPA
when: Grace asks "which of our DPAs approve sub-processors in advance?"
then:
  - the words plainly ask for documents the table does not hold, so Clavia searches the Repository for DPAs and asks Add these to Zephyr contracts, or start a new table?
  - nothing is added to the Zephyr contracts table until Grace answers the card
proof: none
```

```example
id: conv.review-table-chat.x.board-4-from-one-request
rules: [conv.review-table-chat.r.clavia-builds-and-changes-a-table-through-its-chat, conv.review-table-chat.r.the-chats-own-parts-are-part-1s, conv.review-table-chat.r.legal-people-only-non-legal-person, conv.review-table-chat.r.every-clavia-turn-shows-thoughts-part, conv.review-table-chat.r.thoughts-only-state-what-happened, conv.review-table-chat.r.thoughts-only-ever-state-actually-happened]
case: happy path
states: []
given:
  - Grace Coleman, Legal Senior, is on Home with 59 signed supplier master agreements in the Repository
when: Grace sends "Review our supplier master agreements before renewal season: liability caps, renewal notice deadlines, termination rights and change of control." and picks Use these documents
then:
  - Thoughts shows Searching the Repository… then folds to Searched the Repository: supplier master agreements · 59 results, Read your request: <her words>, Set up a review table: one row per document, Added columns: Liability cap, Cap amount, Notice period, Notice deadline, Termination rights, Exit without cause, Change of control · 7 columns
  - the table holds exactly those seven columns and 59 rows; the card, Thoughts and ask box are part-1's
proof: none
```

```example
id: conv.review-table-chat.x.one-column-fails-to-add
rules: [conv.review-table-chat.r.thoughts-only-ever-state-actually-happened, conv.review-table-chat.r.make-value-clause-column-count-claim, conv.review-table-chat.r.show-confidence-percentage]
case: part-done
states: []
given:
  - Supplier renewals has 99 columns; Matt Rivera asks for liability caps and termination rights
when: the first column is added, and the second would be the 101st
then:
  - Thoughts says Added a column: Liability cap, never Added columns: Liability cap, Termination rights · 2 columns
  - no answer of the new column shows a percentage; a low-confidence one shows Needs review
proof: none
```

```example
id: conv.review-table-chat.x.helen-and-grace-ask-the-same
rules: [conv.review-table-chat.r.legal-people-only-non-legal-person, conv.review-table-chat.r.never-for-a-non-legal-person, conv.review-table-chat.r.every-choice-uses-the-existing-question-card]
case: who-may
states: []
given:
  - Helen Marsh, the CFO, is Non-legal; Grace Coleman is Legal Senior; both may open the same 5 supplier contracts
when: each sends "compare these 5 contracts in a table" with the 5 attached
then:
  - Helen gets the comparison in the chat itself, as a plain table in the message; no card, no review table
  - Grace's 5 documents are made into a review table at once, since she sent them herself (legal-review-table.start-from-sent-documents)
proof: none
```

```example
id: conv.review-table-chat.x.not-allowed-by-role
rules: [conv.review-table-chat.r.someone-asks-something-role-doesnt-allow, conv.review-table-chat.r.beside-table-clavia-acts-asker-role, conv.review-table-chat.r.cant-add-columns-documents-instructions-rename]
case: who-may
states: []
given:
  - Grace Coleman owns Supplier renewals; Lena Ortiz has Review on it
when: Lena asks "add a column for insurance", then "add the Kestrel contracts"
then:
  - Clavia replies Only people who can edit this table can add columns. Grace Coleman or someone with Edit can.
  - then Only people who can edit this table can add documents. Grace Coleman or someone with Edit can.
  - no column and no row is added; a call made in Lena's name without the screen is refused by the server the same way
proof: none
```

```example
id: conv.review-table-chat.x.matt-adds-a-column
rules: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role, conv.review-table-chat.r.owner-edit-legal-admin-everything, conv.review-table-chat.r.someone-asks-something-role-doesnt-allow, conv.review-table-chat.r.line-action-done-sorted-notice-deadline, conv.review-table-chat.r.never-person-own-words-back-suggestion, conv.review-table-chat.r.clavia-never-hangs-limit-100-columns, conv.review-table-chat.r.cant-add-columns-documents-instructions-rename, conv.review-table-chat.r.archived-owner-legal-admins-clavia-still, conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins, conv.review-table-chat.r.act-beyond-asker-role-act-view, conv.review-table-chat.r.turn-action-review-question-column]
case: happy path
states: [legal-review-table.s.active]
given:
  - Matt Rivera has Edit on Supplier renewals, Active, 27 documents and 12 columns
when: Matt sends "add an insurance column", then "sort by notice deadline"
then:
  - the first message fits row 6 (column changes), not row 12; Clavia replies Adding the Insurance column. then Added the Insurance column to the table. with Undo
  - the second fits row 2; Clavia replies Sorted by Notice deadline, soonest first. with Undo, in one line and no card
  - no suggestion under the reply repeats add an insurance column, and none shows a percentage
proof: none
```

```example
id: conv.review-table-chat.x.review-beyond-own-rows
rules: [conv.review-table-chat.r.a-review-person-acts-only-on-their-rows, conv.review-table-chat.r.can-act-only-own-rows-bulk, conv.review-table-chat.r.review-answer-work-own-rows-only]
case: who-may
states: []
given:
  - Lena Ortiz has Review on Supplier renewals; 12 rows are assigned to her, Kestrel Freight's not among them
when: Lena sends "set notice period to 90 days for Kestrel Freight", then "set notice period to 90 days for Ridge Utilities", one of her rows
then:
  - the first gets You review the rows assigned to you, so I can change only those. Grace Coleman or someone with Edit can change the rest.; nothing changes
  - the second goes on to the confirm card Change 1 answers in Notice period? (legal-review-answer.change-from-chat)
proof: none
```

```example
id: conv.review-table-chat.x.lena-asks-about-the-whole-table
rules: [conv.review-table-chat.r.can-ask-whole-table-clavia-may, conv.review-table-chat.r.a-review-person-cites-only-their-rows, conv.review-table-chat.r.clavia-answers-each-person-with-their-role, conv.review-table-chat.r.review-answer-work-own-rows-only, conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open, conv.review-table-chat.r.view-no-chat]
case: who-may
states: []
given:
  - Supplier renewals has 59 rows; 14 renew before June; 3 of those are assigned to Lena Ortiz (Review); Matt Rivera has Edit
when: Lena, then Matt, sends "which renew before June?"
then:
  - Lena gets 14 of the 59 renew before June; 3 of them are yours to review: and chips to her 3 rows only; no other row opens from her reply
  - Matt gets the 14 with chips to all of them, or the List them here, or filter the table? card
proof: none
```

```example
id: conv.review-table-chat.x.sam-has-view
rules: [conv.review-table-chat.r.view-no-chat, conv.review-table-chat.r.act-beyond-asker-role-act-view]
case: who-may
states: []
given:
  - Sam Patel has View on Supplier renewals
when: Sam opens the table, and a script sends a message in Sam's name to the table's chat
then:
  - the table opens full width with no ask box
  - the server refuses the message; Clavia acts on nothing and nothing of the chat is shown to Sam
proof: none
```

```example
id: conv.review-table-chat.x.archived-restore-it-to-change-it
rules: [conv.review-table-chat.r.archived-owner-legal-admins-clavia-still]
case: locked
states: [legal-review-table.s.archived]
given:
  - Grace Coleman archived Supplier renewals; Matt Rivera has Edit on it
when: Grace asks "how many renew in March?", then "remove the Cap amount column" (legal-review-column.change-from-chat); Matt opens the chat
then:
  - Grace's question is answered from the table; her removal gets This table is archived. Restore it to change it. and the column stays
  - Matt sees This review table is archived. in place of the table and cannot ask about it
proof: none
```

```example
id: conv.review-table-chat.x.asked-about-a-deleted-table
rules: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review]
case: deleted-link
states: []
given:
  - Grace's chat held DPA review, which she deleted
when: Grace reopens the chat from History and asks "which DPAs allow sub-processors?"
then:
  - the chat is there; DPA review's place reads This review table was deleted.
  - Clavia says DPA review was deleted, so I can't answer from it. and answers nothing from it
proof: none
```

```example
id: conv.review-table-chat.x.what-law-governs-kestrel
rules: [conv.review-table-chat.r.every-answer-cell-chat-comes-table, conv.review-table-chat.r.chat-answer-taken-cell-cites-cell, conv.review-table-chat.r.clavia-reads-only-table-documents-repository, conv.review-table-chat.r.answer-memory-outside-table-documents-except]
case: happy path
states: []
given:
  - Supplier renewals has a Liability cap column but no Governing law column; Kestrel Freight – Supplier Agreement is a row
when: Matt asks "what law governs the Kestrel agreement?", then "what's Brightline's cap?"
then:
  - the first is read from the Kestrel document and cites Clause 23.1, which opens it there; no column is added
  - the second cites the cell as a chip Brightline Hosting · Capped at the fees paid in the 12 months before the claim…
  - neither is answered from what such contracts usually say
proof: none
```

```example
id: conv.review-table-chat.x.them-after-a-reload
rules: [conv.review-table-chat.r.chat-forgiving-typos-home-table-chats]
case: bad input
states: []
given:
  - Clavia has just listed These 4: and four chips in Supplier renewals' chat
when: Matt reloads the page and sends "draft notces to them"
then:
  - notces is read as notices, and them as the 4 just listed, since the list is in the chat's messages
  - after Clavia lists another set, them means that set
proof: none
```

```example
id: conv.review-table-chat.x.matt-types-while-clavia-works
rules: [conv.review-table-chat.r.one-message-is-answered-at-a-time]
case: input-while-busy
states: []
given:
  - Clavia is still answering Matt's which renew before June?
when: Matt types sort by notice deadline and presses Enter
then:
  - the send is refused: the words stay in the ask box with the line "Clavia is still answering — send that once it lands." (chat-thread.ask.r.one-typed-message-at-a-time)
  - read back: when the answer lands, the words are still in the box and nothing was sent; Matt presses Send and they are answered
proof: none
```

```example
id: conv.review-table-chat.x.nina-sends-in-the-shared-chat
rules: [conv.review-table-chat.r.one-message-is-answered-at-a-time]
case: same-time
states: []
given:
  - Grace (the owner) and Nina (Review) both have the chat of "Supplier renewals" open; Clavia is still answering Grace's which renew before June?
when: Nina types how many of my rows need review? in her own box and presses Send
then:
  - Nina's send is refused: her words stay in her box with the line "Clavia is still answering — send that once it lands."
  - Grace's answer goes on and lands as it would have
  - read back: Nina reloads the chat; her message is not in it until she sends it again
proof: none
```

```example
id: conv.review-table-chat.x.the-100th-column
rules: [conv.review-table-chat.r.clavia-never-hangs-limit-100-columns, conv.review-table-chat.r.the-chat-says-the-limits-and-never-hangs]
case: too many
states: []
given:
  - Supplier renewals has 100 columns
when: Matt asks "add a column for audit rights"
then:
  - Clavia replies This table already has 100 columns, the most it can have. Remove one first, then ask again.
  - nothing else happens; no reading starts and the chat does not wait
proof: none
```

```example
id: conv.review-table-chat.x.verify-all-is-refused-bulk-edit-verifies
rules: [conv.review-table-chat.r.clavia-never-verifies-unverifies-flags-removes, conv.review-table-chat.r.verify-unverify-flag-remove-flag-own, conv.review-table-chat.r.share-change-roles-export-save-template, conv.review-table-chat.r.replace-verified-hand-edited-answer-re, conv.review-table-chat.r.turn-action-review-question-column, conv.review-table-chat.r.send-anything-anyone-drafts-person-send, conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins]
case: happy path
states: [legal-review-answer.s.not-yet-verified, legal-review-answer.s.flagged]
given:
  - Brightline Hosting's 6 answers in Supplier renewals are not yet verified; its Notice period, 60 days, is flagged
when: Matt sends "verify all the Brightline answers", "export the table to excel", then "set notice period to 90 days for Brightline" and presses Change 1 answers
then:
  - the first two change nothing and say where Verify and Export are; no column named Export table excel is added
  - after the third, Brightline's Notice period is 90 days, verified by Matt, and its flag is removed; the other 5 stay not yet verified
  - nothing is sent to anyone
proof: none
```

```example
id: conv.review-table-chat.x.a-renewal-calendar-stays-a-calendar
rules: [conv.review-table-chat.r.the-renewal-calendar-and-issues-list-stay-their-own-jobs]
case: happy path
states: []
given:
  - Grace is on Home
when: Grace asks for the renewal calendar for next quarter, then for the issues list of the Kestrel agreement
then:
  - the renewal calendar job runs as it does today, and the issues list is made for that one document
  - neither offers or makes a review table
proof: none
```

The exact words of the three B14 rows this page owns are its examples above: conv.review-table-chat.x.not-allowed-by-role
(Not allowed by role), conv.review-table-chat.x.review-beyond-own-rows (Review beyond own rows) and
conv.review-table-chat.x.archived-restore-it-to-change-it (Archived).

## 4. Open questions

```question
id: q.conv-review-table-chat-where-a-new-search-sits
blocks: [conv.review-table-chat.r.a-new-search-beside-a-table]
ask: B5.3 says a new search in a chat that has a table asks Add these to <table>, or start a new table?, but B6's order of thirteen rows has no search row, and a question is row 12 (answered from the table, or the offer card). Beside a table, when is a message a new search?
options: [when it asks for documents by a search's words (a type, counterparties, a date window, a clause topic, all our contracts) rather than about the table's documents: Clavia searches the Repository and asks the add-or-new card, before row 12 (recommended) | never: beside a table every question is row 12, and a new search starts only from Home or New Review Table | only when it names documents the table does not hold, as row 3 (adding documents by naming them), with the add-or-new card in place of row 3's confirm card]
recommended: when it asks for documents by a search's words (a type, counterparties, a date window, a clause topic, all our contracts) rather than about the table's documents: Clavia searches the Repository and asks the add-or-new card, before row 12
default_if_no_answer: when it asks for documents by a search's words (a type, counterparties, a date window, a clause topic, all our contracts) rather than about the table's documents: Clavia searches the Repository and asks the add-or-new card, before row 12
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "It always depends on Clavia, it should always clarify when confused": Hitansh Chandra, 2026-11-30, his answer for group 11 of the open-question groups, given for every question of the group (owner rule: Clavia takes the path that clearly fits the words, and asks on the question card when it is unsure); for this question it means words that clearly ask for documents by a search's words (a type, counterparties, a date window, a clause topic, all our contracts) start the search and the add-or-new card, before row 12; words that clearly ask about the table's own documents are row 12; when Clavia is unsure which is meant, it asks on the question card, carried into conv.review-table-chat.r.a-new-search-beside-a-table
```

```question
id: q.conv-review-table-chat-review-asks-for-mixed-rows
blocks: [conv.review-table-chat.r.a-review-person-acts-only-on-their-rows]
ask: A Review person asks Clavia to change answers on some rows that are theirs and some that are not. Does Clavia change their own rows and refuse the rest, or refuse the whole request?
options: [change their own rows (through the confirm card, which lists only those) and say the beyond-own-rows line for the rest (recommended) | refuse the whole request with the beyond-own-rows line]
recommended: change their own rows (through the confirm card, which lists only those) and say the beyond-own-rows line for the rest
default_if_no_answer: change their own rows (through the confirm card, which lists only those) and say the beyond-own-rows line for the rest
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 8 of the open-question groups, given for every question of the group (owner rule: a person keeps only what their role allows: losing Review or the table unassigns their rows; Undo puts back exactly what the act did; anyone who may run a thing may stop it; a Review person reads what everyone may read and changes only their own rows); for this question it means the recommended option: change their own rows (through the confirm card, which lists only those) and say the beyond-own-rows line for the rest, carried into conv.review-table-chat.r.a-review-person-acts-only-on-their-rows
```

```question
id: q.conv-review-table-chat-deleted-table-reply
blocks: [conv.review-table-chat.r.deleted-chat-stays-table-replaced-review]
ask: Asked about a table of the chat that was deleted, what exactly does Clavia say?
options: [<table> was deleted, so I can't answer from it. (recommended) | This review table was deleted. (the same line the table's place shows)]
recommended: <table> was deleted, so I can't answer from it.
default_if_no_answer: <table> was deleted, so I can't answer from it.
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: <table> was deleted, so I can't answer from it., carried into conv.review-table-chat.r.deleted-chat-stays-table-replaced-review
```
