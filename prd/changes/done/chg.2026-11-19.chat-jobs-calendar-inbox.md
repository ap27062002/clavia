---
id: chg.2026-11-19.chat-jobs-calendar-inbox
kind: change
title: The renewal calendar and the actionables inbox each get their own output action
status: done
---

# The renewal calendar and the actionables inbox each get their own output action

## 1. Why
The renewal calendar job (R-9) and the actionables job (R-10) each held the rules of their panel on the job
page, so the gap scan would make one big ticket for each. This note copies the pattern of
chg.2026-11-19.deal-review-pack-outputs. Each panel becomes its own action on chat-turn, done by
actor.clavia and started by its job.

No existing output fits. chat-turn.build-a-table, chat-turn.build-a-deck, chat-turn.write-a-document and
chat-turn.draft-an-email are not a calendar or an inbox, and no platform artifact type is either. So the
PM is asked one main question for both: q.chat-turn-calendar-and-inbox-are-built-as. The facts behind it
are the engineering lead's brief, saved in `prd-work/research/2026-11-19-calendar-and-inbox-artifact-types.md`.
None of the platform's code is quoted.

Rules about the panel moved to the output page with `rename_ids.py`. Their text, status, decision, sources
and questions are unchanged. Two lists changed: the tiles rule gained an example of its new page, and the
sheet rule has an example of its own. The job pages keep
what is about the job: which contracts or asks are read, and what the reply says. The questions stay on
the job pages, and the script repointed their `blocks`.

The calendar reuses chat-turn.draft-an-email for the deadline emails, so that page names it in
`started_by`. Its Excel and CSV would reuse chat-turn.build-a-table, but that waits on the main question,
so the table page does not name it yet. The inbox's Post reply keeps its one-way question, and what may
leave the inbox keeps its privacy question.

The actionables job gains one foundation rule: each outside place is read through a connection to it. What
shows when one is not connected is a new edge question. Intake part 2 listens to some of the same places;
the job page names that overlap and points at feat.intake-channels, and does not write its rule twice.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-turn.build-a-calendar | added | part-1-chat/chat-turn/build-a-calendar.md | the renewal calendar beside the chat, with its rules, examples, cases and the main question |
| chat-turn.build-an-actionables-inbox | added | part-1-chat/chat-turn/build-an-actionables-inbox.md | the actionables inbox beside the chat, with its rules, examples and cases |
| chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date | changed | part-1-chat/chat-turn/build-a-calendar.md | moved from chat-thread/build-a-renewal-calendar.md, where it was chat-thread.build-a-renewal-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date; it gains the example chat-turn.build-a-calendar.x.the-tiles-and-the-grid |
| chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar | changed | part-1-chat/chat-turn/build-a-calendar.md | moved from chat-thread/build-a-renewal-calendar.md, where it was chat-thread.build-a-renewal-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar |
| chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners | changed | part-1-chat/chat-turn/build-a-calendar.md | moved from chat-thread/build-a-renewal-calendar.md, with its paragraph on the email to owners |
| chat-turn.build-a-calendar.x.the-calendar-is-narrowed-from-the-chat | changed | part-1-chat/chat-turn/build-a-calendar.md | moved from chat-thread/build-a-renewal-calendar.md, unchanged |
| chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from | changed | part-1-chat/chat-turn/build-an-actionables-inbox.md | moved from chat-thread/gather-my-actionables.md |
| chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask | changed | part-1-chat/chat-turn/build-an-actionables-inbox.md | moved from chat-thread/gather-my-actionables.md, with its paragraph on posting |
| chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from | changed | part-1-chat/chat-turn/build-an-actionables-inbox.md | moved from chat-thread/gather-my-actionables.md, with its paragraph; still unknown on q.chat-thread-gather-my-actionables-post-reply-as-the-person |
| chat-turn.build-an-actionables-inbox.x.an-ask-is-answered-from-the-inbox, chat-turn.build-an-actionables-inbox.x.a-reply-is-posted-once | changed | part-1-chat/chat-turn/build-an-actionables-inbox.md | moved from chat-thread/gather-my-actionables.md, because every rule they test moved |
| chat-thread.build-a-renewal-calendar, chat-thread.gather-my-actionables | changed | part-1-chat/chat-thread/ | each names its output action and keeps only what is about the job |
| chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection | added | part-1-chat/chat-thread/gather-my-actionables.md | the foundation for the reads, with its example and the Intake overlap note |
| q.chat-turn-calendar-and-inbox-are-built-as | added | part-1-chat/chat-turn/build-a-calendar.md | two-way, main: a page of Legal Brain's own, a Build_App HTML artifact, or a sheet |
| q.chat-thread-gather-my-actionables-a-place-not-connected | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge: what shows when an outside place has no connection |
| q.chat-thread-gather-my-actionables-nothing-waiting | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge: the inbox's empty input |
| q.chat-thread-gather-my-actionables-an-ask-that-became-a-request | added | part-1-chat/chat-thread/gather-my-actionables.md | two-way, edge: a Slack ask and the Intake request made from it, one ask or two |
| chat-turn.conflict.the-agent-has-no-way-to-open-a-calendar-or-an-inbox | added | part-1-chat/chat-turn/00-about.md | today's agent has no tool for either; named and not asked |
| chat-thread.conflict.the-agent-reads-none-of-the-outside-places | added | part-1-chat/chat-thread/00-about.md | today's agent reads no Slack, Gmail or DocuSign; named and not asked |
| chat-turn | changed | part-1-chat/chat-turn/00-about.md | two rows at the end of its actions table, one line in its first part |
| feat.chat-flows.scope.output-calendar, feat.chat-flows.scope.output-inbox | added | part-1-chat/feature-chat-flows.md | the home feature of each new action |
| kind.panel-surface.calendar, kind.panel-surface.actionables-inbox | changed | part-1-chat/kinds-panel-surface.md | each names the action that lays it out |
| chat-turn.draft-an-email | changed | part-1-chat/chat-turn/draft-an-email.md | its `started_by` names chat-turn.build-a-calendar |
| q.canvas-what-a-reload-keeps, q.chat-thread-a-job-input-is-gone, q.chat-thread-a-job-checks-who-may-on-the-server, q.chat-thread-what-a-job-sends-out-must-not-hold, q.chat-thread-a-job-email-is-really-sent, q.chat-thread-build-a-renewal-calendar-email-to-owners, q.chat-thread-build-a-renewal-calendar-no-dates, q.chat-thread-gather-my-actionables-the-ask-is-gone, q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app, q.chat-thread-gather-my-actionables-post-reply-as-the-person | changed | several | each also blocks the new rows that name it |
| q.chat-thread-gather-my-actionables-whose-connection-reads | added | part-1-chat/chat-thread/gather-my-actionables.md | one-way, main, privacy: whose connection reads each place (review round 1, r1.03) |
| q.chat-turn-build-a-calendar-who-makes-the-sheet, q.chat-turn-build-a-calendar-a-contract-is-gone | added | part-1-chat/chat-turn/build-a-calendar.md | two-way, edge: who makes the sheet (for the developers), and a contract gone after the calendar is built (review round 1, r1.05 and r1.07) |
| q.chat-turn-where-an-output-is-kept, q.chat-turn-which-chat-shows-the-outputs | changed | part-1-chat/chat-turn/write-a-document.md | each also blocks the two new opens-beside-the-chat rules; the first says the inbox keeps other people's words (review round 1, r1.02) |
| book.journeys | changed | journeys.md | two new journeys, the-calendar-opens-and-is-narrowed and the-inbox-opens-and-an-ask-is-answered |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.chat-jobs-calendar-inbox
why: the renewal calendar and the actionables inbox each become their own output action, so each can be its own small ticket
decisions: []
added: [chat-turn.build-a-calendar, chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat, chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause, chat-turn.build-a-calendar.r.a-calendar-sheet-is-built-as-a-table, chat-turn.build-a-calendar.r.the-deadline-emails-are-drafted-by-the-email-action, chat-turn.build-a-calendar.x.the-job-opens-its-calendar, chat-turn.build-a-calendar.x.the-tiles-and-the-grid, chat-turn.build-a-calendar.x.the-deadlines-are-drafted-for-the-owners, chat-turn.build-a-calendar.k.same-time, chat-turn.build-a-calendar.k.copy, chat-turn.build-a-calendar.k.outside, chat-turn.build-a-calendar.k.who-may, chat-turn.build-a-calendar.k.time, chat-turn.build-a-calendar.k.empty-input, chat-turn.build-a-calendar.k.deleted-link, chat-turn.build-a-calendar.k.server-check, chat-turn.build-a-calendar.k.outside-value, chat-turn.build-a-calendar.k.outside-must-not-hold, q.chat-turn-calendar-and-inbox-are-built-as, chat-turn.build-an-actionables-inbox, chat-turn.build-an-actionables-inbox.r.the-agent-can-open-an-inbox-beside-the-chat, chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from, chat-turn.build-an-actionables-inbox.x.the-job-opens-its-inbox, chat-turn.build-an-actionables-inbox.k.same-time, chat-turn.build-an-actionables-inbox.k.copy, chat-turn.build-an-actionables-inbox.k.outside, chat-turn.build-an-actionables-inbox.k.who-may, chat-turn.build-an-actionables-inbox.k.time, chat-turn.build-an-actionables-inbox.k.empty-input, chat-turn.build-an-actionables-inbox.k.deleted-link, chat-turn.build-an-actionables-inbox.k.server-check, chat-turn.build-an-actionables-inbox.k.outside-value, chat-turn.build-an-actionables-inbox.k.outside-must-not-hold, chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection, chat-thread.gather-my-actionables.x.a-place-is-not-connected, q.chat-thread-gather-my-actionables-a-place-not-connected, q.chat-thread-gather-my-actionables-nothing-waiting, q.chat-thread-gather-my-actionables-an-ask-that-became-a-request, q.chat-thread-gather-my-actionables-whose-connection-reads, q.chat-turn-build-a-calendar-who-makes-the-sheet, q.chat-turn-build-a-calendar-a-contract-is-gone, chat-turn.build-a-calendar.x.the-sheet-holds-the-dates-shown, chat-turn.conflict.the-agent-has-no-way-to-open-a-calendar-or-an-inbox, chat-thread.conflict.the-agent-reads-none-of-the-outside-places, feat.chat-flows.scope.output-calendar, feat.chat-flows.scope.output-inbox]
changed: [chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date, chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar, chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners, chat-turn.build-a-calendar.x.the-calendar-is-narrowed-from-the-chat, chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from, chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask, chat-turn.build-an-actionables-inbox.r.post-reply-posts-once-in-the-thread-it-came-from, chat-turn.build-an-actionables-inbox.x.an-ask-is-answered-from-the-inbox, chat-turn.build-an-actionables-inbox.x.a-reply-is-posted-once, chat-thread.build-a-renewal-calendar, chat-thread.gather-my-actionables, chat-turn, chat-turn.draft-an-email, kind.panel-surface.calendar, kind.panel-surface.actionables-inbox, q.canvas-what-a-reload-keeps, q.chat-thread-a-job-input-is-gone, q.chat-thread-a-job-checks-who-may-on-the-server, q.chat-thread-what-a-job-sends-out-must-not-hold, q.chat-thread-a-job-email-is-really-sent, q.chat-thread-build-a-renewal-calendar-email-to-owners, q.chat-thread-build-a-renewal-calendar-no-dates, q.chat-thread-gather-my-actionables-the-ask-is-gone, q.chat-thread-gather-my-actionables-the-inbox-leaves-the-app, q.chat-thread-gather-my-actionables-post-reply-as-the-person, q.chat-thread-build-a-renewal-calendar-drafting-a-notice, q.chat-turn-where-an-output-is-kept, q.chat-turn-which-chat-shows-the-outputs, chat-thread.gather-my-actionables.r.an-inbox-reply-counts-merges-and-names-where-to-start]
removed: []
```
