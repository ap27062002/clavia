---
id: chat-turn.build-a-table
kind: action
thing: chat-turn
verb: domain
title: Build the issues table a chat job asks for, as the platform's own table beside the chat
feature: feat.chat-flows.scope.output-table
who_may: [actor.clavia]
started_from: []
started_by: [chat-thread.build-a-deal-review-pack, chat-thread.ask, chat-thread.pull-an-issues-list]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-thread.pull-an-issues-list.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent -> chat-turn.build-a-table.r.an-issues-table-has-its-columns, chat-thread.pull-an-issues-list.x.an-issues-list-is-widened-and-narrowed -> chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported]
---

# Build the issues table a chat job asks for, as the platform's own table beside the chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-build-a-table.md](../../answers/chat-turn-build-a-table.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Clavia builds an issues table inside a chat reply, when a job asks for one. The deal review pack
asks for it, and so does the issues list job (chat-thread.pull-an-issues-list). The table is the platform's own artifact, shown beside
the chat by the platform's own viewer (dec.2026-11-19.chat-outputs-are-platform-artifacts).

What the whole pack does stays on chat-thread.build-a-deal-review-pack, and what the whole issues list
does stays on chat-thread.pull-an-issues-list. What a table holds and what a follow-up in the chat does
to it are here, because both jobs build the same table. Every claim in the table names
its clause, as canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on says for every output.

## 2. Rules

#### chat-turn.build-a-table.r.a-table-holds-one-row-per-issue · An issues table holds one row for each issue of the review
**When** an issues table is built, for a pack or for an issues list, **the system shall** give it one row for each issue of the review, with the columns of chat-turn.build-a-table.r.an-issues-table-has-its-columns.

```rule
id: chat-turn.build-a-table.r.a-table-holds-one-row-per-issue
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.build-a-table.x.a-pack-gets-its-table]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact."
  - pm:request-2026-11-18-chat-prd.md "Status columns and deck counts must read from the same review state."
```

#### chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer · A table opens beside the chat in the platform's viewer, and a follow-up makes a new version
**When** an issues table is ready, **the system shall** open it in the platform's own table viewer next to the chat: by itself when the issues list job built it, and from its card when the pack did; **when** a follow-up in the chat adds a column or a filter, it **shall** build a new version of the table, and Download gives the platform's own file.

```rule
id: chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-03.a-panel-keeps-every-decision-through-a-reload
questions: [q.chat-turn-build-a-table-the-platform-table-is-enough, q.chat-turn-which-chat-shows-the-outputs]
examples: [chat-turn.build-a-table.x.a-follow-up-adds-a-column]
proofs: []
sources:
  - pm:answers.md "every decision the person made is saved: accept and reject state, applied proposals, a table's columns and filter, done ticks, so a reload shows the work as they left it"
  - pm:answers.md "only people who may open the conversation may open its outputs; an output is kept as long as its conversation, and deleting the conversation erases every output and every version of it"
  - pm:request-2026-11-18-chat-prd.md "R-8.2 The issues list opens as a table with 7 columns; follow-ups add columns (owner, due), filter (high risk only), email or export it."
```

#### chat-turn.build-a-table.r.an-issues-table-has-its-columns · An issues table opens with the clause, the issue, how serious it is, the playbook's position, the wording proposed and where it stands
**When** an issues table is built, **the system shall** give it columns for the clause, the issue, how serious it is, the playbook's position, the wording proposed and where it stands.

```rule
id: chat-turn.build-a-table.r.an-issues-table-has-its-columns
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-pull-an-issues-list-what-a-row-says-for-a-chat-change, q.chat-turn-build-a-table-the-seventh-column]
examples: [chat-turn.build-a-table.x.a-pack-gets-its-table, chat-thread.pull-an-issues-list.x.a-documents-issues-open-as-a-table]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-8.2 The issues list opens as a table with 7 columns"
```

**The PRD counts seven columns, and names six.** The six are the ones its Table surface lists. What the
seventh is waits on q.chat-turn-build-a-table-the-seventh-column.

#### chat-turn.build-a-table.r.a-follow-up-adds-columns · A follow-up in the chat adds columns, such as an owner and a due date
**When** a person asks in the chat for more columns, such as an owner and a due date, **the system shall** give the table those columns beside the ones it has.

```rule
id: chat-turn.build-a-table.r.a-follow-up-adds-columns
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
feature: feat.chat-flows.scope.job-issues-list
questions: [q.chat-thread-pull-an-issues-list-where-owners-and-dates-come-from, q.chat-thread-pull-an-issues-list-sort-and-drop-columns, q.chat-turn-build-a-table-the-platform-table-is-enough]
examples: [chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "follow-ups add columns (owner, due)"
```

#### chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks · A follow-up in the chat narrows the table to the high risks
**When** a person asks in the chat to see only the high risks, **the system shall** show only the high-risk rows.

```rule
id: chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
feature: feat.chat-flows.scope.job-issues-list
questions: [q.chat-thread-pull-an-issues-list-sort-and-drop-columns, q.chat-turn-build-a-table-the-platform-table-is-enough, q.chat-turn-build-a-table-the-high-risk-filter-keeps-the-rest]
examples: [chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "filter (high risk only)"
```

#### chat-turn.build-a-table.r.an-issues-table-can-be-exported · An issues table can be exported, and the file holds what the table shows
**When** a person exports an issues table, **the system shall** give them a file that holds what the table shows at that moment, as canvas.r.what-the-panel-shows-is-what-leaves says for every surface.

```rule
id: chat-turn.build-a-table.r.an-issues-table-can-be-exported
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
feature: feat.chat-flows.scope.job-issues-list
questions: [q.chat-thread-pull-an-issues-list-what-each-export-holds, q.chat-turn-build-a-table-the-platform-table-is-enough]
examples: [chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "email or export it"
```

**What lasts of a follow-up is the viewer's rule.** These three rules say what a follow-up does to the
table. What a reload keeps, and where each version is kept, is
chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, which waits on
q.canvas-what-a-reload-keeps and q.chat-turn-where-an-output-is-kept.

**Which formats are offered waits on the PM.** The PRD's Table surface lists five, and the platform's
table gives one download of its own file: q.chat-turn-build-a-table-the-platform-table-is-enough.

## 3. Examples

```example
id: chat-turn.build-a-table.x.a-pack-gets-its-table
rules: [chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table, chat-turn.build-a-table.r.a-table-holds-one-row-per-issue, chat-turn.build-a-table.r.an-issues-table-has-its-columns]
case: outside
states: []
given:
  - a redline with nine changes, of which the lawyer has accepted six and rejected one
when: she asks for the deal review pack
then:
  - the agent's tool list holds the table tool, switched on, so the pack's table is built
  - the agent builds an issues table with nine rows, one for each change
  - each row gives the clause, the issue, its severity, the playbook position, the proposed wording and its status
  - six rows say accepted, one says rejected and two say still open
  - its columns are the ones an issues table opens with, the same as an issues list's
  - read back: opening the table's card later shows the same nine rows and the same statuses
proof: none
```

```example
id: chat-turn.build-a-table.x.a-follow-up-adds-a-column
rules: [chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer]
case: outside
states: []
given:
  - the pack's issues table, open beside the chat
when: the lawyer writes "add an owner column and show only high risk"
then:
  - Clavia builds a new version of the table, with an owner column and only the high-risk rows
  - the table beside the chat shows the new version, and the earlier one is kept as an older version
  - she cannot add the column inside the table itself, because the platform's table is view only
  - read back: Download gives the new version as the platform's own file
proof: none
```

```example
id: chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported
rules: [chat-turn.build-a-table.r.a-follow-up-adds-columns, chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks, chat-turn.build-a-table.r.an-issues-table-can-be-exported]
case: outside
states: []
given:
  - a reviewed NDA whose issues have been pulled into a list
when: the lawyer asks for owner and due date columns, then to see only the high risks, then to export it
then:
  - the table takes the two new columns beside the ones it opened with
  - narrowing to the high risks shows only the high-risk rows, with the two new columns still there
  - the export carries what the table shows
  - read back: the exported file holds the owner and due date columns and only the high-risk rows
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The table is a platform record. The card that opens it is the
reply's own (chat-turn.f.artifact), which holds at most one card today; how a reply keeps four cards and
the ids behind them is q.chat-turn-where-an-output-is-kept.

## 5. People part way through
None: a turn's actions are its conversation's, and the reach row that brings chat-turn.s.running to them
is chat-thread.reach.running-turn. The pack that starts this has that row
(chat-thread.build-a-deal-review-pack~chat-turn.s.running), and so does the issues list
(chat-thread.pull-an-issues-list~chat-turn.s.running).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.build-a-table.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.build-a-table.k.copy | copy | n/a: a table is never copied; a follow-up builds a new version of it instead (chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer) |
| chat-turn.build-a-table.k.outside | outside | n/a: the table stays in the app. A download is the person's own act in the platform's viewer, and this action sends nothing |
| chat-turn.build-a-table.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-turn.build-a-table.k.time | time | n/a: nothing turns on a date or a timer. What it keeps of time is the moment it was built (canvas.r.a-derived-thing-says-when-it-was-built) |
| chat-turn.build-a-table.k.empty-input | empty-input | q.chat-thread-build-a-deal-review-pack-nothing-to-build-from |
| chat-turn.build-a-table.k.deleted-link | deleted-link | n/a: it builds from the review state the pack hands it at that moment (chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state), or from the review the issues list hands it (chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review), and reads nothing later. A review changed or gone afterwards leaves the table as it was built (chat-thread.build-a-deal-review-pack.r.a-pack-stays-as-it-was-built-and-says-nothing-when-the-redline-moves) |
| chat-turn.build-a-table.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the table's words are its rows, which the rules above say. The viewer's own controls are the
platform's.

## 8. Open questions

```question
id: q.chat-turn-build-a-table-the-platform-table-is-enough
blocks: [chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.build-a-table.r.a-follow-up-adds-columns, chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks, chat-turn.build-a-table.r.an-issues-table-can-be-exported]
ask: The PRD's table can take more columns and a filter from chat follow-ups (R-8.2), and exports to CSV, Excel, PDF, Word and Markdown. The platform's own table is view only. It has no way to add a column, sort or filter in the table, and its one export is a download of its own file. Is it enough for v1 that each follow-up in the chat builds a new version of the table, and that Download gives the platform's own file?
options: [yes: each follow-up builds a new version, and Download gives the platform's own file | no: Legal Brain builds its own table, with columns, a filter and the five exports]
recommended: yes: each follow-up builds a new version, and Download gives the platform's own file
default_if_no_answer: yes: each follow-up builds a new version, and Download gives the platform's own file
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-turn-build-a-table-the-seventh-column
blocks: [chat-turn.build-a-table.r.an-issues-table-has-its-columns]
ask: The PRD says the issues list opens with 7 columns (R-8.2), and its Table surface names six: clause, issue, severity, playbook position, proposed wording and status. In the shared Chat prototype the first column is a number for each row. What is the seventh column?
options: [a number for each row, first, as the shared Chat prototype does | there are six columns, the ones the Table surface names]
recommended: a number for each row, first, as the shared Chat prototype does
default_if_no_answer: a number for each row, first, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-turn-build-a-table-the-high-risk-filter-keeps-the-rest
blocks: [chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks]
ask: R-8.2 says a follow-up filters the issues list to the high risks only. In the shared Chat prototype the other rows are kept, and asking to see every issue again brings them back, with any columns added since. Is that what the filter does?
options: [the other rows are kept and come back when asked, as the shared Chat prototype does | the narrowed table stands alone, and the full list comes back only by pulling the issues again]
recommended: the other rows are kept and come back when asked, as the shared Chat prototype does
default_if_no_answer: the other rows are kept and come back when asked, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
