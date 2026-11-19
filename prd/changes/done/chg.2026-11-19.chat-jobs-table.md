---
id: chg.2026-11-19.chat-jobs-table
kind: change
title: The issues list job's one rule is split: the job keeps the list and its input, the table and the email get the rest
status: done
---

# The issues list job's one rule is split: the job keeps the list and its input, the table and the email get the rest

## 1. Why
The issues list job (chat-thread.pull-an-issues-list, PRD R-8.2 and R-8.3) had one rule that held five
things: the columns, follow-ups that add columns, the high-risk filter, email and export. It would make
one big ticket. This note copies the deal review pack's pattern (chg.2026-11-19.deal-review-pack-outputs).
The job page keeps only what is about the job as a whole. The table is made by chat-turn.build-a-table,
which the pack already uses, and the email by chat-turn.draft-an-email. No new output action is written.

The old rule moved to the table page under its old id first, and `rename_ids.py --map` gave it the id
chat-turn.build-a-table.r.an-issues-table-has-its-columns, because most rows that named it are about the
columns. Its sentence was cut to the columns alone. The other four parts are new rules, each with the
words of R-8.2 that hold it. Its example moved with it and now tests the three follow-up rules. The
script also wrote the new id into two done change notes, as it did for the pack.

The platform's table is view only. q.chat-turn-build-a-table-the-platform-table-is-enough already asks
the PM about that, so it now also blocks the follow-up and export rules. No new platform question was
needed. The PRD counts seven columns and names six, so one small question asks what the seventh is.
A second small question asks whether the high-risk filter keeps the other rows, which only the old
example said. The review of this note is `prd-work/review/round-1-chat-jobs-table.md`. The
open main question q.chat-thread-which-playbook-a-summary-memo-or-list-uses stays, and now blocks the rule
on what the agent is handed. No quote is taken from the platform repos.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-turn.build-a-table.r.an-issues-table-has-its-columns | changed | part-1-chat/chat-turn/build-a-table.md | moved from part-1-chat/chat-thread/pull-an-issues-list.md, where it was chat-thread.pull-an-issues-list.r.an-issues-list-is-a-table-that-can-be-widened-narrowed-and-sent; its sentence keeps the six columns only, its quote is cut to "R-8.2 The issues list opens as a table with 7 columns", status and decision unchanged; its examples are x.a-pack-gets-its-table and the job's new example |
| chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported | changed | part-1-chat/chat-turn/build-a-table.md | moved from part-1-chat/chat-thread/pull-an-issues-list.md, where it was chat-thread.pull-an-issues-list.x.an-issues-list-is-widened-and-narrowed; its given and when are unchanged; "hides the rest without losing them" and the read back that cleared the filter moved to q.chat-turn-build-a-table-the-high-risk-filter-keeps-the-rest, and the read back is now the exported file, so it holds under either answer to the open questions; it now tests the three rules below |
| chat-turn.build-a-table.r.a-follow-up-adds-columns | added | part-1-chat/chat-turn/build-a-table.md | from the old rule's "let the person add columns such as an owner and a date"; R-8.2 "follow-ups add columns (owner, due)" |
| chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks | added | part-1-chat/chat-turn/build-a-table.md | from the old rule's "narrow it to the high risks alone", and the old example's "hides the rest without losing them"; R-8.2 "filter (high risk only)" |
| chat-turn.build-a-table.r.an-issues-table-can-be-exported | added | part-1-chat/chat-turn/build-a-table.md | from the old rule's "send or export it"; R-8.2 "email or export it"; the formats wait on two questions |
| q.chat-turn-build-a-table-the-high-risk-filter-keeps-the-rest | added | part-1-chat/chat-turn/build-a-table.md | whether the high-risk filter keeps the other rows and brings them back, which the old example said and R-8.2 does not; two-way, edge (review round 1 r1.04) |
| q.chat-turn-build-a-table-the-seventh-column | added | part-1-chat/chat-turn/build-a-table.md | the PRD says 7 columns and names six; two-way, edge |
| chat-turn.build-a-table.r.a-table-holds-one-row-per-issue | changed | part-1-chat/chat-turn/build-a-table.md | it now says "for a pack or for an issues list", and points at the columns rule by its new id |
| chat-turn.build-a-table | changed | part-1-chat/chat-turn/build-a-table.md | `started_by` adds chat-thread.pull-an-issues-list; section 1, section 5 and the deleted-link case name the issues list too |
| q.chat-turn-build-a-table-the-platform-table-is-enough | changed | part-1-chat/chat-turn/build-a-table.md | it also blocks the three new table rules |
| chat-turn.draft-an-email.r.an-issues-list-can-be-emailed | added | part-1-chat/chat-turn/draft-an-email.md | from the old rule's "send ... it"; R-8.2 "email or export it"; with its example |
| chat-turn.draft-an-email | changed | part-1-chat/chat-turn/draft-an-email.md | `started_by` adds chat-thread.ask, because a follow-up asks for the email (review round 1 r1.23); section 1, section 5 and the deleted-link case name the issues list |
| q.canvas-what-an-email-a-job-drafts-holds | changed | part-1-chat/canvas/00-about.md | it also blocks the issues list's email rule |
| chat-thread.pull-an-issues-list.r.a-documents-issues-open-as-a-table-with-its-redline | added | part-1-chat/chat-thread/pull-an-issues-list.md | from the old rule's "open them as a table", with the redline card of R-8.3 (canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline, reused) |
| chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review | added | part-1-chat/chat-thread/pull-an-issues-list.md | the input the agent is given: the document is reviewed against a playbook, and the agent is handed that review's tracked changes, so every issue traces to one (R-8.3); `unknown`, waiting on the main question q.chat-thread-which-playbook-a-summary-memo-or-list-uses (review round 1 r1.01, r1.02) |
| chat-thread.pull-an-issues-list.x.a-documents-issues-open-as-a-table | added | part-1-chat/chat-thread/pull-an-issues-list.md | the example of the two job rules and of the columns rule |
| chat-thread.pull-an-issues-list | changed | part-1-chat/chat-thread/pull-an-issues-list.md | section 1 names the table and email rules; the five prototype questions now block the rule each is about |
| q.chat-thread-which-playbook-a-summary-memo-or-list-uses | changed | part-1-chat/chat-thread/00-about.md | it blocks chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review in place of the old rule |
| book.journeys | changed | journeys.md | one new journey, the-issues-list-builds-its-table, so each new start pair runs back to back |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.chat-jobs-table
why: the issues list job's one rule is split, so the job, its table and its email can each be a small ticket
decisions: [dec.2026-11-19.chat-outputs-are-platform-artifacts]
added: [q.chat-turn-build-a-table-the-high-risk-filter-keeps-the-rest, chat-turn.build-a-table.r.a-follow-up-adds-columns, chat-turn.build-a-table.r.a-follow-up-shows-only-the-high-risks, chat-turn.build-a-table.r.an-issues-table-can-be-exported, q.chat-turn-build-a-table-the-seventh-column, chat-turn.draft-an-email.r.an-issues-list-can-be-emailed, chat-turn.draft-an-email.x.an-issues-list-is-emailed, chat-thread.pull-an-issues-list.r.a-documents-issues-open-as-a-table-with-its-redline, chat-thread.pull-an-issues-list.r.the-agent-is-handed-the-documents-review, chat-thread.pull-an-issues-list.x.a-documents-issues-open-as-a-table]
changed: [chat-turn.build-a-table.r.an-issues-table-has-its-columns, chat-turn.build-a-table.x.an-issues-table-is-widened-narrowed-and-exported, chat-turn.build-a-table.r.a-table-holds-one-row-per-issue, chat-turn.build-a-table, q.chat-turn-build-a-table-the-platform-table-is-enough, chat-turn.draft-an-email, q.canvas-what-an-email-a-job-drafts-holds, chat-thread.pull-an-issues-list, q.chat-thread-which-playbook-a-summary-memo-or-list-uses]
removed: []
```
