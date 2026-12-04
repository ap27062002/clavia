---
id: chat-turn.write-a-document
kind: action
thing: chat-turn
verb: domain
title: Write the memo or document a chat job asks for, as the platform's own document beside the chat
feature: feat.chat-flows.scope.output-document
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.build-a-deal-review-pack, chat-thread.ask, chat-thread.summarise-a-contract, chat-thread.write-a-memo-on-a-document]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-thread.summarise-a-contract.r.a-contract-summary-has-one-shape -> chat-turn.write-a-document.r.a-contract-summary-has-one-shape, chat-thread.summarise-a-contract.x.a-contract-is-summarised -> chat-turn.write-a-document.x.a-contract-is-summarised, chat-thread.write-a-memo-on-a-document.r.a-memo-follows-the-format-it-was-given -> chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given, chat-thread.write-a-memo-on-a-document.x.a-memo-takes-the-house-format -> chat-turn.write-a-document.x.a-memo-takes-the-house-format]
---

# Write the memo or document a chat job asks for, as the platform's own document beside the chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-write-a-document.md](../../answers/chat-turn-write-a-document.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia writes a document inside a chat reply, when a job asks for one. Three jobs ask for one: the deal
review pack for its summary memo, the summary job for a contract summary (chat-thread.summarise-a-contract),
and the memo job for a memo on a document (chat-thread.write-a-memo-on-a-document). The document is the
platform's own artifact, shown beside the chat (dec.2026-11-19.chat-outputs-are-platform-artifacts).

The rules here say what each document holds. Each job's own page keeps the rest of that job:
what the agent is handed, the cards under the reply, and the answers in the chat. What the whole pack
does stays on chat-thread.build-a-deal-review-pack. Every claim in the document names
its clause, as canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on says for every output.

## 2. Rules

#### chat-turn.write-a-document.r.the-packs-memo-sums-up-where-the-review-stands · The pack's memo is a summary of where the review stands
**When** a pack is built, **the system shall** write its memo as a summary of where the review stands: what was found, what has been accepted and rejected, and what is still open.

```rule
id: chat-turn.write-a-document.r.the-packs-memo-sums-up-where-the-review-stands
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.write-a-document.x.a-pack-gets-its-memo]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact."
  - pm:request-2026-11-18-chat-prd.md "R-2.5 Artifacts reflect accept/reject state at build time."
```

#### chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor · A document opens beside the chat in the platform's own editor, where the person edits it
**When** a document is written, **the system shall** open it in the platform's own document editor on the right of the chat, where the person edits it, sees its versions and exports it as Word, PDF or Markdown.

```rule
id: chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload
questions: [q.chat-turn-write-a-document-opens-in-the-editor, q.chat-turn-a-changed-deck-or-document-is-a-new-file, q.chat-turn-which-chat-shows-the-outputs]
examples: [chat-turn.write-a-document.x.the-memo-is-edited-and-exported]
proofs: []
sources:
  - pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it"
  - pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it"
  - pm:request-2026-11-18-chat-prd.md "R-2.2 The memo opens in the editor; the other three open in their own surfaces from their cards."
```

#### chat-turn.write-a-document.r.a-contract-summary-has-one-shape · A contract summary has one shape, ending with where the contract differs from the playbook
**When** a contract is summarised, **the system shall** write it to one shape: a header saying which agreement it is, who the parties are, what state it is in and who prepared it; then an overview, the key terms, the dates, the obligations; and last, the points where it differs from the playbook as it stands today.

```rule
id: chat-turn.write-a-document.r.a-contract-summary-has-one-shape
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-summarise-a-contract-what-each-section-holds, q.chat-thread-summarise-a-contract-a-shorter-summary]
examples: [chat-turn.write-a-document.x.a-contract-is-summarised]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-7.1 Produce a summary document: header block (agreement, parties, status, prepared by), overview, key terms, dates, obligations, points that differ from the current playbook."
  - pm:answers.md "they ask which playbook in the chat when none was named, as the redline job does"
```

**The last section is the one that earns the job.** A summary that only restates the contract is a
shorter contract; what makes it worth reading is the part that says where this one departs from
what we would sign today. That is also why a summary is not a review: it names the differences and
proposes nothing, which is canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes.

#### chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it · Add to summary puts the answer into the summary
**When** a person takes Add to summary on an answer about a contract, **the system shall** put that answer into the summary.

```rule
id: chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-summarise-a-contract-adding-an-answer, q.chat-turn-a-changed-deck-or-document-is-a-new-file]
examples: [chat-turn.write-a-document.x.an-answer-is-added-to-the-summary, chat-thread.summarise-a-contract.x.a-summary-is-questioned-and-added-to]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-7.3 Answer questions from the clauses with a short quote and clause chip, and offer"
```

**The platform's document tool cannot edit the file it made**: a change makes a new file, which is
q.chat-turn-a-changed-deck-or-document-is-a-new-file. Where in the summary the answer goes, and whether
the question goes with it, is q.chat-thread-summarise-a-contract-adding-an-answer. The answer itself is a rule of the job,
chat-thread.summarise-a-contract.r.a-question-about-a-contract-is-answered-from-its-clauses.

#### chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given · A memo follows the format file it was given, and falls back to the house layout when it was given none
**When** a memo is written, **the system shall** follow the headings and the banner of the format file attached to the ask, and **shall** use the default memo layout when no format was given, so a memo that has to look like the firm's memos does.

```rule
id: chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-write-a-memo-on-a-document-the-default-layout, q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known, q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later, q.chat-thread-write-a-memo-on-a-document-reshaping-it-in-the-chat, q.chat-thread-write-a-memo-on-a-document-the-reply-and-follow-ups]
examples: [chat-turn.write-a-document.x.a-memo-takes-the-house-format]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-8.1 A memo follows an attached format file's headings and banner where one is given; otherwise a default memo layout."
  - pm:answers.md "they ask which playbook in the chat when none was named, as the redline job does"
```

**The platform's document tool builds a document from sections, tables and charts, on one global
template.** What a memo takes from a format file, and how, is
q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known.

## 3. Examples

```example
id: chat-turn.write-a-document.x.a-pack-gets-its-memo
rules: [chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document, chat-turn.write-a-document.r.the-packs-memo-sums-up-where-the-review-stands]
case: outside
states: []
given:
  - a redline with nine changes, of which the lawyer has accepted six and rejected one
when: she asks for the deal review pack
then:
  - the agent's tool list holds the document tool, switched on, so the pack's memo is written
  - the agent writes a summary memo of the review
  - the memo says nine issues were found, six were accepted, one was rejected and two are still open
  - each point in it names its clause
  - read back: opening the memo's card later shows the same memo, with the same counts
proof: none
```

```example
id: chat-turn.write-a-document.x.the-memo-is-edited-and-exported
rules: [chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor]
case: outside
states: []
given:
  - the pack's memo, open beside the chat in the platform's editor
when: the lawyer changes a sentence in it, then exports it as Word
then:
  - her change is saved as a new version of the memo, and the earlier one is kept as an older version
  - the Word file holds her changed sentence
  - read back: opening the memo again shows her change
proof: none
```

```example
id: chat-turn.write-a-document.x.a-contract-is-summarised
rules: [chat-turn.write-a-document.r.a-contract-summary-has-one-shape, chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document]
case: outside
states: []
given:
  - an executed NDA from the Repository, and a playbook whose confidentiality position is three years
  - the NDA was signed with a five-year term
when: it is summarised
then:
  - the agent's tool list holds the document tool, switched on, with instructions for a summary
  - the summary opens with which agreement it is, the parties, that it is executed, and who prepared it
  - then the overview, the key terms, the dates and the obligations
  - and last, the points where it differs from today's playbook, the five-year term among them
  - read back: the difference section names the term, and nothing anywhere in the summary proposes changing it
proof: none
```

```example
id: chat-turn.write-a-document.x.an-answer-is-added-to-the-summary
rules: [chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it]
case: outside
states: []
given:
  - a summary of an NDA, and in the chat the answer to "what notice must they give?", which quotes the notice clause with a chip
when: the lawyer presses Add to summary on that answer
then:
  - the summary gains the answer on notice
  - read back: opening the summary's card shows the answer on notice in it
proof: none
```

```example
id: chat-turn.write-a-document.x.a-memo-takes-the-house-format
rules: [chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given, chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document]
case: outside
states: []
given:
  - a lawyer asks for a memo on an NDA and attaches the firm's memo format, which has its own headings and a banner
when: the memo is written
then:
  - the agent's tool list holds the document tool, switched on, with instructions for a memo
  - it carries the firm's banner and its headings, in the firm's order
  - asking for the same memo without the format file gives the default layout instead
  - read back: the memo exports with the format's headings intact, so it reads as the firm's memo and not as the product's
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The document is a platform record. The card that opens it is the
reply's own (chat-turn.f.artifact); where a reply keeps four cards, with an id behind each, is q.chat-turn-where-an-output-is-kept.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. The jobs that start this have that row
(chat-thread.build-a-deal-review-pack~chat-turn.s.running, chat-thread.summarise-a-contract~chat-turn.s.running
and chat-thread.write-a-memo-on-a-document~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.write-a-document.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.write-a-document.k.copy | copy | n/a: a document is never copied; a change makes a new version of it instead (chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor) |
| chat-turn.write-a-document.k.outside | outside | n/a: the document stays in the app. An export is the person's own act in the platform's editor, and this action sends nothing |
| chat-turn.write-a-document.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.write-a-document.k.time | time | n/a: nothing turns on a date or a timer. What it keeps of time is the moment it was built (canvas.r.a-derived-thing-says-when-it-was-built) |
| chat-turn.write-a-document.k.empty-input | empty-input | n/a: each job that starts it answers its own empty input. The pack's is q.chat-thread-build-a-deal-review-pack-nothing-to-build-from, a summary's is chat-thread.summarise-a-contract.k.empty-input, and a memo's is chat-thread.write-a-memo-on-a-document.k.empty-input |
| chat-turn.write-a-document.k.deleted-link | deleted-link | n/a: it writes from the review state the pack hands it at that moment (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state), and reads nothing later but the document it wrote, which Add to summary writes into (chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it). A review changed or gone afterwards leaves the memo as it was written (chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves). A summary and a memo are written from what their job hands the agent at that moment (chat-thread.summarise-a-contract.r.the-agent-is-handed-the-contract, chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file); an input gone before Send is the job's own row, q.chat-thread-a-job-input-is-gone |
| chat-turn.write-a-document.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the document's words are what the rules above say it holds. The editor's own controls are the
platform's.

## 8. Open questions

```question
id: q.chat-turn-write-a-document-opens-in-the-editor
blocks: [chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor]
ask: The PRD says the memo opens in the editor (R-2.2). The platform can show a document in two ways. As a file, it is view only, with a download. In the platform's own document editor, the person can edit it, see its versions and changes, and export it as Word, PDF or Markdown. No link was found yet between the file the platform's document tool makes and that editor, so opening the memo in the editor may need work of its own. Does the memo open in the platform's editor?
options: [yes: the memo opens in the platform's own document editor | no: the memo opens as a view-only file, with a download | no: Legal Brain builds its own editor for the memo]
recommended: yes: the memo opens in the platform's own document editor
default_if_no_answer: yes: the memo opens in the platform's own document editor
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-turn-a-changed-deck-or-document-is-a-new-file
blocks: [chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, chat-turn.write-a-document.r.an-answer-added-to-a-summary-goes-into-it]
ask: When the person asks in the chat to change a deck or a document after it is built, the platform's edit is broken today: the deck tool never gets its own file back, and the document tool drops what it is asked to change. So a change makes a new file, shown beside the chat as the next version of the output. Is that enough for v1, or must a change edit the same file?
options: [yes: each change makes a new file, kept as the next version | no: a change edits the same file in place]
recommended: yes: each change makes a new file, kept as the next version
default_if_no_answer: yes: each change makes a new file, kept as the next version
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

**Two questions all four outputs share are asked here once.** Each output page's "opens beside the chat"
rule names them.

```question
id: q.chat-turn-where-an-output-is-kept
blocks: [chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.show-tracked-changes-on-a-document.r.a-mark-up-opens-in-the-document-editor, chat-turn.show-tracked-changes-on-a-document.r.the-review-state-is-kept, chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat, chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat]
ask: The platform keeps each output as a record of its own, with a new version each time one is shown beside the chat. These outputs hold a contract's review: its issues, its positions and what was accepted. A reply holds one card today, and a pack makes four, so each reply must also keep the four cards and the record behind each. Who may open an output's record, how long is it kept, and does deleting the conversation erase it? A marked-up document holds more: the contract the person sent in the chat, with every change on it (chat-turn.show-tracked-changes-on-a-document), so the same answer must say where that document is kept. What a reload keeps of the person's own work in a panel is q.canvas-what-a-reload-keeps. The same holds for the renewal calendar and the actionables inbox, whatever they are built as, and the inbox keeps the words of other people's messages.
options: [only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it | outputs are kept by the platform's own rules, apart from the conversation]
recommended: only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it": Apoorva Ankit, 2026-12-03, the recommended option. Carried by dec.2026-12-03.an-output-lives-and-dies-with-its-conversation
```

