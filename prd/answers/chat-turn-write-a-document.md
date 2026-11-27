---
id: book.answer-chat-turn-write-a-document
kind: generated
title: What happens when someone does this: Write the memo or document a chat job asks for, as the platform's own document beside the chat
status: generated
---

# What happens when: Write the memo or document a chat job asks for, as the platform's own document beside the chat

Action `chat-turn.write-a-document`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-turn/write-a-document.md](../part-1-chat/chat-turn/write-a-document.md).

## In short

- **Who may:** Clavia (`actor.clavia`).
- **Started from:** the a Word-like page the person reads and edits kind on What the panel beside the chat can be; the action Build a deal review pack from a redline: issues table, deck, memo and email; the action Send a message in a conversation, and get the turn it runs; the action Summarise a contract in a Word document; the action Write a memo on a document, in the house format.
- **Its own rules:** 5 (4 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Clavia writes a document inside a chat reply, when a job asks for one. Three jobs ask for one: the deal
review pack for its summary memo, the summary job for a contract summary (chat-thread.summarise-a-contract),
and the memo job for a memo on a document (chat-thread.write-a-memo-on-a-document). The document is the
platform's own artifact, shown beside the chat (dec.2026-11-19.chat-outputs-are-platform-artifacts).

The rules here say what each document holds. Each job's own page keeps the rest of that job:
what the agent is handed, the cards under the reply, and the answers in the chat. What the whole pack
does stays on chat-thread.build-a-deal-review-pack. Every claim in the document names
its clause, as canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on says for every output.

(from [part-1-chat/chat-turn/write-a-document.md](../part-1-chat/chat-turn/write-a-document.md))

## 2. Rules it follows

#### chat-turn.write-a-document.r.the-packs-memo-sums-up-where-the-review-stands · The pack's memo is a summary of where the review stands
**When** a pack is built, **the system shall** write its memo as a summary of where the review stands: what was found, what has been accepted and rejected, and what is still open.
- Status: decided.
- Example chat-turn.write-a-document.x.a-pack-gets-its-memo: Given a redline with nine changes, of which the lawyer has accepted six and rejected one. When she asks for the deal review pack. Then the agent's tool list holds the document tool, switched on, so the pack's memo is written; the agent writes a summary memo of the review; the memo says nine issues were found, six were accepted, one was rejected and two are still open; each point in it names its clause; read back: opening the memo's card later shows the same memo, with the same counts.

#### chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor · A document opens beside the chat in the platform's own editor, where the person edits it
**When** a document is written, **the system shall** open it in the platform's own document editor on the right of the chat, where the person edits it, sees its versions and exports it as Word, PDF or Markdown.
- Status: unknown; open: q.chat-turn-write-a-document-opens-in-the-editor, q.chat-turn-a-changed-deck-or-document-is-a-new-file, q.canvas-what-a-reload-keeps, q.chat-turn-where-an-output-is-kept, q.chat-turn-which-chat-shows-the-outputs.
- Example chat-turn.write-a-document.x.the-memo-is-edited-and-exported: Given the pack's memo, open beside the chat in the platform's editor. When the lawyer changes a sentence in it, then exports it as Word. Then her change is saved as a new version of the memo, and the earlier one is kept as an older version; the Word file holds her changed sentence; read back: opening the memo again shows her change.

#### chat-turn.write-a-document.r.a-contract-summary-has-one-shape · A contract summary has one shape, ending with where the contract differs from the playbook
**When** a contract is summarised, **the system shall** write it to one shape: a header saying which agreement it is, who the parties are, what state it is in and who prepared it; then an overview, the key terms, the dates, the obligations; and last, the points where it differs from the playbook as it stands today.
- Status: decided; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-thread-summarise-a-contract-what-each-section-holds, q.chat-thread-summarise-a-contract-a-shorter-summary.
- Example chat-turn.write-a-document.x.a-contract-is-summarised: Given an executed NDA from the Repository, and a playbook whose confidentiality position is three years; the NDA was signed with a five-year term. When it is summarised. Then the agent's tool list holds the document tool, switched on, with instructions for a summary; the summary opens with which agreement it is, the parties, that it is executed, and who prepared it; then the overview, the key terms, the dates and the obligations; and last, the points where it differs from today's playbook, the five-year term among them; read back: the difference section names the term, and nothing anywhere in the summary proposes changing it.

#### chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it · Add to summary puts the answer into the summary
**When** a person takes Add to summary on an answer about a contract, **the system shall** put that answer into the summary.
- Status: decided; open: q.chat-thread-summarise-a-contract-adding-an-answer, q.chat-turn-a-changed-deck-or-document-is-a-new-file.
- Example chat-turn.write-a-document.x.an-answer-is-added-to-the-summary: Given a summary of an NDA, and in the chat the answer to "what notice must they give?", which quotes the notice clause with a chip. When the lawyer presses Add to summary on that answer. Then the summary gains the answer on notice; read back: opening the summary's card shows the answer on notice in it.
- Example chat-thread.summarise-a-contract.x.a-summary-is-questioned-and-added-to: Given a contract has been summarised, and the summary is open. When the lawyer asks what notice the other side has to give, and then asks for the answer to go into the summary. Then the reply carries two cards, the summary and the contract it was made from; the answer quotes the few words of the notice clause it rests on, with a chip that opens that clause; the offer to add it to the summary is taken, and the summary gains it; a follow-up offers to send the summary to somebody by name; read back: the summary now holds the notice answer, and the clause chip still opens the clause it came from.

#### chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given · A memo follows the format file it was given, and falls back to the house layout when it was given none
**When** a memo is written, **the system shall** follow the headings and the banner of the format file attached to the ask, and **shall** use the default memo layout when no format was given, so a memo that has to look like the firm's memos does.
- Status: decided; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-thread-write-a-memo-on-a-document-the-default-layout, q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known, q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later, q.chat-thread-write-a-memo-on-a-document-reshaping-it-in-the-chat, q.chat-thread-write-a-memo-on-a-document-the-reply-and-follow-ups.
- Example chat-turn.write-a-document.x.a-memo-takes-the-house-format: Given a lawyer asks for a memo on an NDA and attaches the firm's memo format, which has its own headings and a banner. When the memo is written. Then the agent's tool list holds the document tool, switched on, with instructions for a memo; it carries the firm's banner and its headings, in the firm's order; asking for the same memo without the format file gives the default layout instead; read back: the memo exports with the format's headings intact, so it reads as the firm's memo and not as the product's.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- a Word-like page the person reads and edits (kind.panel-surface.document-editor): the a Word-like page the person reads and edits kind on What the panel beside the chat can be. Home: [kind.panel-surface.document-editor](../part-1-chat/kinds-panel-surface.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a document is never copied; a change makes a new version of it instead (chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor).
- **deleted-link**: n/a, it writes from the review state the pack hands it at that moment (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state), and reads nothing later but the document it wrote, which Add to summary writes into (chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it). A review changed or gone afterwards leaves the memo as it was written (chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves). A summary and a memo are written from what their job hands the agent at that moment (chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract, chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file); an input gone before Send is the job's own row, q.chat-thread-a-job-input-is-gone.
- **empty-input**: n/a, each job that starts it answers its own empty input. The pack's is q.chat-thread-build-a-deal-review-pack-nothing-to-build-from, a summary's is chat-thread.summarise-a-contract.k.empty-input, and a memo's is chat-thread.write-a-memo-on-a-document.k.empty-input.
- **outside**: n/a, the document stays in the app. An export is the person's own act in the platform's editor, and this action sends nothing.
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, nothing turns on a date or a timer. What it keeps of time is the moment it was built (canvas.r.a-derived-thing-says-when-it-was-built).
- **who-may**: [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md). Open question: The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state](../part-1-chat/chat-turn/hand-the-review-state-to-the-agent.md) · The agent is handed the review state, so all four are built from it (decided).
- [chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves](../part-1-chat/chat-thread/build-a-deal-review-pack.md) · A pack is a snapshot: the redline may move afterwards and none of the four changes or warns (decided).
- [chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract](../part-1-chat/chat-thread/summarise-a-contract.md) · The agent is handed the contract and the playbook, so the summary and its answers come from them (decided; open: q.chat-thread-which-playbook-a-summary-memo-or-list-uses).
- [chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) · The agent is handed the document, its redline and, when one is attached, the format file (decided; open: q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known, q.chat-thread-which-playbook-a-summary-memo-or-list-uses, q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later).
- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat of the store refuses a typed message while the reply runs, and says so (unknown; open: q.chat-ask-no-screen-reaches-the-chat-store-flows).
- [canvas.r.a-derived-thing-says-when-it-was-built](../part-1-chat/canvas/00-about.md) · Anything built out of a review says when it was built (decided).

## 10. Open questions on the way

- [q.canvas-what-a-reload-keeps](../part-1-chat/kinds-panel-surface.md) (one-way door, open): In the shared Chat prototype a reload keeps nothing: accepted and rejected changes, applied proposals, added table columns and done ticks on the inbox all live only in the page, and are gone. What is kept is the shape of stored data, so it waits for you. The six surfaces cannot be built without knowing what they save, which is why this is main. What does a reload keep? If no answer: wait.
- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) (one-way door, open): The PRD's user is "an in-house lawyer or legal ops lead", and the composer that starts every job is open to a requester as well as a lawyer (chat-thread.ask). Who may run the chat jobs — the redline, the pack, an edit, a summary, a memo, an issues list and a comparison? If no answer: wait.
- [q.chat-turn-where-an-output-is-kept](../part-1-chat/chat-turn/write-a-document.md) (one-way door, open): The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages. If no answer: wait.
- [q.chat-ask-no-screen-reaches-the-chat-store-flows](../part-1-chat/chat-thread/ask.md) (two-way door, open): These 12 rules say what a conversation of the chat store does, and what its playbook turn does to a closed canvas: its written planner, its intake flow, its playbook-turn branch, the time it says a time, and how its box and its suggestions behave while a reply runs. No screen reaches them this phase. chat-thread.start is removed, so nothing makes a conversation of the store from a message. chat-thread.seed is started only from Templates and Projects, which are hidden. Nothing hands out an `rq-ses-` handle since LB-99. A `pb-ses-` address draws the agent's chat, not the store's. The agent's chats from New Chat run on other code, and this page does not say whether they refuse a second message while a reply runs. So no proof row can test them. Should they stay in the book's target? If no answer: take them out of the book's target: mark them removed, keep them as the record of what the code does, and no proof row tests them.
- [q.chat-thread-a-job-input-is-gone](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A chip in the composer names something the job will read — a playbook, a Repository contract, a message in another system — and that thing is deleted, or the person may no longer open it, between the chip being added and Send being pressed. What does the job do? If no answer: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- [q.chat-thread-build-a-deal-review-pack-nothing-to-build-from](../part-1-chat/chat-thread/build-a-deal-review-pack.md) (two-way door, open): In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens? If no answer: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does.
- [q.chat-thread-summarise-a-contract-a-shorter-summary](../part-1-chat/chat-thread/summarise-a-contract.md) (two-way door, open): In the shared Chat prototype asking for a shorter summary shows six main terms, the dates and the top three points, and no obligations. Asking for the full one brings it all back. Is a shorter summary offered? If no answer: yes, as the shared Chat prototype does.
- [q.chat-thread-summarise-a-contract-adding-an-answer](../part-1-chat/chat-thread/summarise-a-contract.md) (two-way door, open): In the shared Chat prototype Add to summary puts the question and answer under "Questions answered", once only, opens the summary at that section and says so. Saying "add that to the summary" does the same. With no question asked yet it says "Ask me something about the contract first, then I can add the answer to the summary." Is that how an answer is added? If no answer: as the shared Chat prototype does.
- [q.chat-thread-summarise-a-contract-what-each-section-holds](../part-1-chat/chat-thread/summarise-a-contract.md) (two-way door, open): In the shared Chat prototype the summary's key terms are a table of Term, What it says and Clause, one row for each clause found. Key dates give when it started, ends, and when confidentiality and any non-solicit end. Points to note give up to five differences, high risk first, or "Nothing differs from our current playbook." Obligations and Questions answered show only when they have something. Is that what each section holds? If no answer: as the shared Chat prototype does.
- [q.chat-thread-which-playbook-a-summary-memo-or-list-uses](../part-1-chat/chat-thread/00-about.md) (two-way door, open): A summary ends with where the contract differs from the playbook, and a memo, an issues list and "Align the whole NDA with our playbook" in an edit all check against one. In the shared Chat prototype they use its one playbook without asking. The PM said on 2026-11-18 that Clavia never picks a playbook by itself and asks in the chat when the person has not named one. Her words are general, but the book carries them on the redline job only (chat-thread.redline-against-a-playbook.r.a-file-with-no-playbook-is-asked-about), and no card saved them for the other jobs. These jobs cannot be built without knowing which playbook they read, which is why this is main. What do they do? If no answer: they ask which playbook in the chat when none was named, as the redline job does.
- [q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) (two-way door, open): In the shared Chat prototype a format file sent on its own reshapes the newest memo to its headings and says which. With no memo but a review in the conversation, it writes one. With no review it says "There's no review in this conversation to write a memo from yet. Attach the contract with your format file and ask for a memo." Is that what happens? If no answer: as the shared Chat prototype does.
- [q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) (two-way door, open): The platform's document tool builds a document from sections, tables and charts, on one global template, so what a memo takes from a format file reaches it through the sections the agent writes. In the shared Chat prototype a file is taken as a memo format when its name holds format, style, layout or house style. The memo takes the first five headings of another format file, and shows the issues as a table when a heading speaks of issues or risk. How is a format file known, and what is taken from it? If no answer: as the shared Chat prototype does.
- [q.chat-thread-write-a-memo-on-a-document-reshaping-it-in-the-chat](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) (two-way door, open): In the shared Chat prototype a memo can be reshaped in the chat: shorter (the summary, the top three issues and next steps), the full memo back, issues as a table or as bullets, the house format or the plain layout, or addressed to someone else (the general counsel, the chief executive, the board). The reply says what was changed. Which reshapes are offered? If no answer: those, as the shared Chat prototype does.
- [q.chat-thread-write-a-memo-on-a-document-the-default-layout](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) (two-way door, open): With no format file, the shared Chat prototype writes a memo titled "Review summary:" and the short name, with To, From, Date and Re, then Bottom line, Key risks, What we proposed, Decisions needed and Next steps. Its issues table has Clause, Issue, Risk and the playbook position, one row per change, or three high-risk rows when it is made shorter. The pack's memo is the same. Is that the default layout? If no answer: as the shared Chat prototype does.
- [q.chat-thread-write-a-memo-on-a-document-the-reply-and-follow-ups](../part-1-chat/chat-thread/write-a-memo-on-a-document.md) (two-way door, open): In the shared Chat prototype the memo's reply says it is laid out like the format file, names how many issues and how many are high risk, and offers "Make it shorter", bullets (or "Use our memo format" when none was given), email it to a named person, and download it as PDF. Is that the reply? If no answer: as the shared Chat prototype does.
- [q.chat-turn-a-changed-deck-or-document-is-a-new-file](../part-1-chat/chat-turn/write-a-document.md) (two-way door, open): When the person asks in the chat to change a deck or a document after it is built, the platform's edit is broken today: the deck tool never gets its own file back, and the document tool drops what it is asked to change. So a change makes a new file, shown beside the chat as the next version of the output. Is that enough for v1, or must a change edit the same file? If no answer: yes: each change makes a new file, kept as the next version.
- [q.chat-turn-which-chat-shows-the-outputs](../part-1-chat/chat-turn/show-an-output-beside-the-chat.md) (two-way door, open): The platform's outputs can be shown two ways. Clavia keeps its own chat and shows each output beside it with the platform's one-output viewer, which the app has wrapped and no screen uses yet (fe:components/artifacts.tsx "export function Artifacts({ artifactId, title, onClose, className }"). Or Clavia's chat becomes the platform's own chat, which has its canvas beside it. Which do we build? If no answer: keep Clavia's own chat, and show each output beside it with the platform's one-output viewer.
- [q.chat-turn-write-a-document-opens-in-the-editor](../part-1-chat/chat-turn/write-a-document.md) (two-way door, open): The PRD says the memo opens in the editor (R-2.2). The platform can show a document in two ways. As a file, it is view only, with a download. In the platform's own document editor, the person can edit it, see its versions and changes, and export it as Word, PDF or Markdown. No link was found yet between the file the platform's document tool makes and that editor, so opening the memo in the editor may need work of its own. Does the memo open in the platform's editor? If no answer: yes: the memo opens in the platform's own document editor.

See also: [the chat-turn page](../part-1-chat/chat-turn/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
