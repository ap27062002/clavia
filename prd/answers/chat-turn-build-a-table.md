---
id: book.answer-chat-turn-build-a-table
kind: generated
title: What happens when someone does this: Build the issues table a chat job asks for, as the platform's own table beside the chat
status: generated
---

# What happens when: Build the issues table a chat job asks for, as the platform's own table beside the chat

Action `chat-turn.build-a-table`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/build-a-table.md](../part-1-chat/chat-turn/build-a-table.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the an issues table, one row per issue kind on What the panel beside the chat can be; the action Build a deal review pack from a redline: issues table, deck, memo and email; the action Send a message in a conversation, and get the turn it runs; the action Pull the issues out of a document into a table.
- **Its own rules:** 6 (5 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Clavia builds an issues table inside a chat reply, when a job asks for one. The deal review pack
asks for it, and so does the issues list job (chat-thread.pull-an-issues-list). The table is the platform's own artifact, shown beside
the chat by the platform's own viewer (dec.2026-11-19.chat-outputs-are-platform-artifacts).

What the whole pack does stays on chat-thread.build-a-deal-review-pack, and what the whole issues list
does stays on chat-thread.pull-an-issues-list. What a table holds and what a follow-up in the chat does
to it are here, because both jobs build the same table. Every claim in the table names
its clause, as canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on says for every output.

(from [part-1-chat/chat-turn/build-a-table.md](../part-1-chat/chat-turn/build-a-table.md))

## 2. Rules it follows

#### chat-turn.build-a-table.r.a-table-holds-one-row-per-issue · An issues table holds one row for each issue of the review
**When** an issues table is built, for a pack or for an issues list, **the system shall** give it one row for each issue of the review, with the columns of chat-turn.build-a-table.r.an-issues-table-has-its-columns.
- Status: decided.
- Example chat-turn.build-a-table.x.a-pack-gets-its-table: Given a redline with nine changes, of which the lawyer has accepted six and rejected one. When she asks for the deal review pack. Then the agent's tool list holds the table tool, switched on, so the pack's table is built; the agent builds an issues table with nine rows, one for each change; each row gives the clause, the issue, its severity, the playbook position, the proposed wording and its status; six rows say accepted, one says rejected and two say still open; its columns are the ones an issues table opens with, the same as an issues list's; read back: opening the table's card later shows the same nine rows and the same statuses.

#### chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer · A table opens beside the chat in the platform's viewer, and a follow-up makes a new version
**When** an issues table is ready, **the system shall** open it in the platform's own table viewer next to the chat: by itself when the issues list job built it, and from its card when the pack did; **when** a follow-up in the chat adds a column or a filter, it **shall** build a new version of the table, and Download gives the platform's own file.
- Status: unknown; open: q.chat-turn-build-a-table-the-platform-table-is-enough, q.canvas-what-a-reload-keeps, q.chat-turn-where-an-output-is-kept, q.chat-turn-which-chat-shows-the-outputs.
- Example chat-turn.build-a-table.x.a-follow-up-adds-a-column: Given the pack's issues table, open beside the chat. When the lawyer writes "add an owner column and show only high risk". Then Clavia builds a new version of the table, with an owner column and only the high-risk rows; the table beside the chat shows the new version, and the earlier one is kept as an older version; she cannot add the column inside the table itself, because the platform's table is view only; read back: Download gives the new version as the platform's own file.

#### chat-turn.build-a-table.r.an-issues-table-has-its-columns · An issues table opens with the clause, the issue, how serious it is, the playbook's position, the wording proposed and where it stands
**When** an issues table is built, **the system shall** give it columns for the clause, the issue, how serious it is, the playbook's position, the wording proposed and where it stands.
- Status: decided; open: q.chat-thread-pull-an-issues-list-what-a-row-says-for-a-chat-change, q.chat-turn-build-a-table-the-seventh-column.
- Example chat-turn.build-a-table.x.a-pack-gets-its-table: Given a redline with nine changes, of which the lawyer has accepted six and rejected one. When she asks for the deal review pack. Then the agent's tool list holds the table tool, switched on, so the pack's table is built; the agent builds an issues table with nine rows, one for each change; each row gives the clause, the issue, its severity, the playbook position, the proposed wording and its status; six rows say accepted, one says rejected and two say still open; its columns are the ones an issues table opens with, the same as an issues list's; read back: opening the table's card later shows the same nine rows and the same statuses.
- Example chat-thread.pull-an-issues-list.x.a-documents-issues-open-as-a-table: Given an NDA with no review yet, and a playbook to check it against. When the lawyer asks "Pull the issues from this NDA into an issues list.". Then the NDA is reviewed against the playbook, and the review makes nine tracked changes; the agent is handed those nine tracked changes; the issues open as an issues table, one row for each issue, and each row can be followed to the tracked change it came from; the table's columns are the clause, the issue, its severity, the playbook position, the proposed wording and its status; a redline card sits beside the table and opens the review; read back: opening the redline card from the reply shows the same nine changes the table's rows name.

#### chat-turn.build-a-table.r.a-follow-up-adds-columns · A follow-up in the chat adds columns, such as an owner and a due date
**When** a person asks in the chat for more columns, such as an owner and a due date, **the system shall** give the table those columns beside the ones it has.
- Status: decided; open: q.chat-thread-pull-an-issues-list-where-owners-and-dates-come-from, q.chat-thread-pull-an-issues-list-sort-and-drop-columns, q.chat-turn-build-a-table-the-platform-table-is-enough.
- Example chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported: Given a reviewed NDA whose issues have been pulled into a list. When the lawyer asks for owner and due date columns, then to see only the high risks, then to export it. Then the table takes the two new columns beside the ones it opened with; narrowing to the high risks shows only the high-risk rows, with the two new columns still there; the export carries what the table shows; read back: the exported file holds the owner and due date columns and only the high-risk rows.

#### chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks · A follow-up in the chat narrows the table to the high risks
**When** a person asks in the chat to see only the high risks, **the system shall** show only the high-risk rows.
- Status: decided; open: q.chat-thread-pull-an-issues-list-sort-and-drop-columns, q.chat-turn-build-a-table-the-platform-table-is-enough, q.chat-turn-build-a-table-the-high-risk-filter-keeps-the-rest.
- Example chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported: Given a reviewed NDA whose issues have been pulled into a list. When the lawyer asks for owner and due date columns, then to see only the high risks, then to export it. Then the table takes the two new columns beside the ones it opened with; narrowing to the high risks shows only the high-risk rows, with the two new columns still there; the export carries what the table shows; read back: the exported file holds the owner and due date columns and only the high-risk rows.

#### chat-turn.build-a-table.r.an-issues-table-can-be-exported · An issues table can be exported, and the file holds what the table shows
**When** a person exports an issues table, **the system shall** give them a file that holds what the table shows at that moment, as canvas.r.what-the-panel-shows-is-what-leaves says for every surface.
- Status: decided; open: q.chat-thread-pull-an-issues-list-what-each-export-holds, q.chat-turn-build-a-table-the-platform-table-is-enough.
- Example chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported: Given a reviewed NDA whose issues have been pulled into a list. When the lawyer asks for owner and due date columns, then to see only the high risks, then to export it. Then the table takes the two new columns beside the ones it opened with; narrowing to the high risks shows only the high-risk rows, with the two new columns still there; the export carries what the table shows; read back: the exported file holds the owner and due date columns and only the high-risk rows.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- an issues table, one row per issue (kind.panel-surface.table): the an issues table, one row per issue kind on What the panel beside the chat can be. Home: [kind.panel-surface.table](../part-1-chat/kinds-panel-surface.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a table is never copied; a follow-up builds a new version of it instead (chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer).
- **deleted-link**: n/a, it builds from the review state the pack hands it at that moment (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state), or from the review the issues list hands it (chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review), and reads nothing later. A review changed or gone afterwards leaves the table as it was built (chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves).
- **empty-input**: [q.chat-thread-build-a-deal-review-pack-nothing-to-build-from](../part-1-chat/chat-thread/build-a-deal-review-pack.md). Open question: In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens?
- **outside**: n/a, the table stays in the app. A download is the person's own act in the platform's viewer, and this action sends nothing.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer. What it keeps of time is the moment it was built (canvas.r.a-derived-thing-says-when-it-was-built).
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state](../part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md) · The agent is handed the review state, so all four are built from it (decided).
- [chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review](../part-1-chat/chat-thread/pull-an-issues-list.md) · The document is reviewed against a playbook, and the agent is handed that review's tracked changes to build the list from (unknown; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses).
- [chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves](../part-1-chat/chat-thread/build-a-deal-review-pack.md) · A pack is a snapshot: the redline may move afterwards and none of the four changes or warns (decided).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [canvas.r.a-derived-thing-says-when-it-was-built](../part-1-chat/canvas/00-about.md) · Anything built out of a review says when it was built (decided).

## 10. Open questions on the way

- [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md) (one-way door, open): In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md) (one-way door, open): The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages. If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-build-a-deal-review-pack-nothing-to-build-from](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, open): In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens? If no answer: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does.
- [q.chat-thread-pull-an-issues-list-sort-and-drop-columns](../part-1-chat/chat-thread/pull-an-issues-list.md) (two-way door, open): In the shared Chat prototype the table can also be sorted by severity, have the playbook or wording column taken off, or be cut to the essential columns. A column that is already there, or already gone, is left as it is. While filtered, the title says "showing high risk only". The reply says what changed and that "every export uses the new layout". Are sort and taking columns off offered? If no answer: yes, as the shared Chat prototype does.
- [q.chat-thread-pull-an-issues-list-what-a-row-says-for-a-chat-change](../part-1-chat/chat-thread/pull-an-issues-list.md) (two-way door, open): In the shared Chat prototype a change asked for in the chat shows a dash for severity and "Requested in chat" as its playbook position. A change that only deletes shows "(delete)" as its wording. Status shows as a coloured tag. Is that what those rows say? If no answer: as the shared Chat prototype does.
- [q.chat-thread-pull-an-issues-list-what-each-export-holds](../part-1-chat/chat-thread/pull-an-issues-list.md) (two-way door, open): In the shared Chat prototype the table exports as CSV, Excel (a sheet named Issues, with filters and a fixed header row), PDF (landscape, with severity in colour), Word (landscape) or Markdown (with its title). The format asked for in the chat is marked in the menu. Each says it was saved. Is that what each export holds? If no answer: as the shared Chat prototype does.
- [q.chat-thread-pull-an-issues-list-where-owners-and-dates-come-from](../part-1-chat/chat-thread/pull-an-issues-list.md) (two-way door, open): In the shared Chat prototype asking for owner and due date columns fills them in by itself: one owner for every high-risk row and another for the rest, and a due date two days away for high risk and five for the rest. Where do the owners and dates come from? If no answer: the columns are added empty, for the person to fill in.
- [q.chat-thread-which-playbook-a-summary-memo-or-list-uses](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A summary ends with where the contract differs from the playbook, and a memo, an issues list and "Align the whole NDA with our playbook" in an edit all check against one. In the shared Chat prototype they use its one playbook without asking. The PM said on 2026-11-18 that Clavia never picks a playbook by itself and asks in the chat when the person has not named one. Her words are general, but the book carries them on the redline job only (chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about), and no card saved them for the other jobs. These jobs cannot be built without knowing which playbook they read, which is why this is main. What do they do? If no answer: they ask which playbook in the chat when none was named, as the redline job does.
- [q.chat-turn-build-a-table-the-high-risk-filter-keeps-the-rest](../part-1-chat/chat-turn/build-a-table.md) (two-way door, open): R-8.2 says a follow-up filters the issues list to the high risks only. In the shared Chat prototype the other rows are kept, and asking to see every issue again brings them back, with any columns added since. Is that what the filter does? If no answer: the other rows are kept and come back when asked, as the shared Chat prototype does.
- [q.chat-turn-build-a-table-the-platform-table-is-enough](../part-1-chat/chat-turn/build-a-table.md) (two-way door, open): The PRD's table can take more columns and a filter from chat follow-ups (R-8.2), and exports to CSV, Excel, PDF, Word and Markdown. The platform's own table is view only. It has no way to add a column, sort or filter in the table, and its one export is a download of its own file. Is it enough for v1 that each follow-up in the chat builds a new version of the table, and that Download gives the platform's own file? If no answer: yes: each follow-up builds a new version, and Download gives the platform's own file.
- [q.chat-turn-build-a-table-the-seventh-column](../part-1-chat/chat-turn/build-a-table.md) (two-way door, open): The PRD says the issues list opens with 7 columns (R-8.2), and its Table surface names six: clause, issue, severity, playbook position, proposed wording and status. In the shared Chat prototype the first column is a number for each row. What is the seventh column? If no answer: a number for each row, first, as the shared Chat prototype does.
- [q.chat-turn-which-chat-shows-the-outputs](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md) (two-way door, open): The platform's outputs can be shown two ways. Clavia keeps its own chat and shows each output beside it with the platform's one-output viewer, which the app has wrapped and no screen uses yet (fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"). Or Clavia's chat becomes the platform's own chat, which has its canvas beside it. Which do we build? If no answer: keep Clavia's own chat, and show each output beside it with the platform's one-output viewer.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
