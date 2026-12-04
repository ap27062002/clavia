---
id: chat-thread.pull-an-issues-list
kind: action
thing: chat-thread
verb: domain
title: Pull the issues out of a document into a table
feature: feat.chat-flows.scope.job-issues-list
who_may: [actor.lawyer]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [canvas.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent -> chat-turn.build-a-table.r.an-issues-table-has-its-columns, canvas.x.an-issues-list-is-widened-and-narrowed -> chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported]
---

# Pull the issues out of a document into a table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-pull-an-issues-list.md](../../answers/chat-thread-pull-an-issues-list.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### chat-thread.pull-an-issues-list.r.a-documents-issues-open-as-a-table-with-its-redline · A document's issues open as an issues table, with a redline card beside it
**When** a person sends a document and asks for its issues as a list, **the system shall** open them as an issues table (chat-turn.build-a-table), and **shall** put a redline card beside it (canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline).

```rule
id: chat-thread.pull-an-issues-list.r.a-documents-issues-open-as-a-table-with-its-redline
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-pull-an-issues-list-the-reply-counts]
examples: [chat-thread.pull-an-issues-list.x.a-documents-issues-open-as-a-table]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-8.2 The issues list opens as a table with 7 columns"
  - pm:request-2026-11-18-chat-prd.md "R-8.3 Both show a redline card so every issue can be traced to its tracked change."
```

#### chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review · The document is reviewed against a playbook, and the agent is handed that review's tracked changes to build the list from
**When** an issues list is pulled from a document, **the system shall** review the document against a playbook, and **shall** hand the Clavia agent the tracked changes of that review to build the list from, so every issue can be traced to its tracked change.

```rule
id: chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-04.a-summary-memo-or-list-asks-which-playbook
questions: []
examples: [chat-thread.pull-an-issues-list.x.a-documents-issues-open-as-a-table]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-8.3 Both show a redline card so every issue can be traced to its tracked change."
  - pm:answers.md "they ask which playbook in the chat when none was named, as the redline job does"
```

**This is the input the agent is given, and it waits on the playbook.** The PRD starts this job from a
plain document, and says every issue traces to a tracked change, so the job must review the document
first. Which playbook it reviews against is the open main question
q.chat-thread-which-playbook-a-summary-memo-or-list-uses. The playbook is handed over by chat-turn.hand-the-playbook-to-the-agent. The hand-over of the review itself is built once, by
chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review. Nothing hands the review to the agent today:
the platform's table tool builds from the rows it is given and reads no state of the app, and this page
has no code yet.

## 3. Examples

```example
id: chat-thread.pull-an-issues-list.x.a-documents-issues-open-as-a-table
rules: [chat-thread.pull-an-issues-list.r.a-documents-issues-open-as-a-table-with-its-redline, chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review, chat-turn.build-a-table.r.an-issues-table-has-its-columns]
case: outside
states: []
given:
  - an NDA with no review yet, and a playbook to check it against
when: the lawyer asks "Pull the issues from this NDA into an issues list."
then:
  - the NDA is reviewed against the playbook, and the review makes nine tracked changes
  - the agent is handed those nine tracked changes
  - the issues open as an issues table, one row for each issue, and each row can be followed to the tracked change it came from
  - the table's columns are the clause, the issue, its severity, the playbook position, the proposed wording and its status
  - a redline card sits beside the table and opens the review
  - read back: opening the redline card from the reply shows the same nine changes the table's rows name
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.pull-an-issues-list~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.pull-an-issues-list.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.pull-an-issues-list.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.pull-an-issues-list.k.outside | outside | q.chat-thread-a-job-email-is-really-sent |
| chat-thread.pull-an-issues-list.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.pull-an-issues-list.k.time | time | n/a: nothing in the job turns on a date or a timer |
| chat-thread.pull-an-issues-list.k.empty-input | empty-input | canvas.open-an-output-from-its-card.x.no-card-for-a-doc-that-was-never-made |
| chat-thread.pull-an-issues-list.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.pull-an-issues-list.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.pull-an-issues-list.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.pull-an-issues-list.k.outside-value | outside-value | q.chat-thread-a-job-email-is-really-sent |
| chat-thread.pull-an-issues-list.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |

## 7. Screen text that must match
None: the words a person sees before Send are the pill's prompt, which kinds-chat-job.md lists, and
the words of the reply are the rules above.

## 8. Open questions

```question
id: q.chat-thread-pull-an-issues-list-the-reply-counts
blocks: [chat-thread.pull-an-issues-list.r.a-documents-issues-open-as-a-table-with-its-redline]
ask: In the shared Chat prototype the issues list's reply says how many issues there are and how many are high risk, or "It matches the playbook.", and says it can be reformatted, downloaded or emailed. The table's title line names the playbook and its version it was checked against. Is that the reply?
options: [as the shared Chat prototype does | the reply names the list only]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-pull-an-issues-list-what-a-row-says-for-a-chat-change
blocks: [chat-turn.build-a-table.r.an-issues-table-has-its-columns]
ask: In the shared Chat prototype a change asked for in the chat shows a dash for severity and "Requested in chat" as its playbook position. A change that only deletes shows "(delete)" as its wording. Status shows as a coloured tag. Is that what those rows say?
options: [as the shared Chat prototype does | chat changes are left out of the issues list]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-pull-an-issues-list-where-owners-and-dates-come-from
blocks: [chat-turn.build-a-table.r.a-follow-up-adds-columns]
ask: In the shared Chat prototype asking for owner and due date columns fills them in by itself: one owner for every high-risk row and another for the rest, and a due date two days away for high risk and five for the rest. Where do the owners and dates come from?
options: [the columns are added empty, for the person to fill in | Clavia fills them by risk, as the shared Chat prototype does: one person for every high-risk row and another for the rest, which the PM would name]
recommended: the columns are added empty, for the person to fill in
default_if_no_answer: the columns are added empty, for the person to fill in
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-pull-an-issues-list-sort-and-drop-columns
blocks: [chat-turn.build-a-table.r.a-follow-up-adds-columns, chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks]
ask: In the shared Chat prototype the table can also be sorted by severity, have the playbook or wording column taken off, or be cut to the essential columns. A column that is already there, or already gone, is left as it is. While filtered, the title says "showing high risk only". The reply says what changed and that "every export uses the new layout". Are sort and taking columns off offered?
options: [yes, as the shared Chat prototype does | only adding columns and the high-risk filter, as the PRD names]
recommended: yes, as the shared Chat prototype does
default_if_no_answer: yes, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-pull-an-issues-list-what-each-export-holds
blocks: [chat-turn.build-a-table.r.an-issues-table-can-be-exported]
ask: In the shared Chat prototype the table exports as CSV, Excel (a sheet named Issues, with filters and a fixed header row), PDF (landscape, with severity in colour), Word (landscape) or Markdown (with its title). The format asked for in the chat is marked in the menu. Each says it was saved. Is that what each export holds?
options: [as the shared Chat prototype does | every format holds the plain table only]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
