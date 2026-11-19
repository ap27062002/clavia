---
id: chg.2026-11-19.deal-review-pack-outputs
kind: change
title: The deal review pack's four outputs each get their own action, as the platform's own artifacts
status: done
---

# The deal review pack's four outputs each get their own action, as the platform's own artifacts

## 1. Why
The deal review pack was one page that held the rules of all four of its outputs, so the gap scan would
make one big ticket. A lead needs small tickets with clear checks. This note is a pilot, for the pack
only. Each of the four outputs becomes its own action on chat-turn, because a reply makes it, and it
writes no field of a turn. The foundations each output stands on are rules with their own cases:
the agent has the tool, the deck has a template, the table makes up no row, the agent is handed the
review state, and the email is a draft the person sends.

Saumya Pandey (engineering lead) chose on 2026-11-19, in chat, that the four outputs are the platform's
own artifacts (dec.2026-11-19.chat-outputs-are-platform-artifacts). That decides how we build, not what
the app does. Where the platform falls short of the PRD, the PM is asked, one question each. The facts
about the platform are engineering research, in `prd-work/research/2026-11-19-platform-artifact-outputs.md`;
the platform's code is not in this repo, so none of it is quoted.

Two rules moved from the pack page to their output page, with `rename_ids.py`. Their text, status,
decision, sources and questions are unchanged; each gained an example of its own page. The pack page
keeps what is about the pack as a whole.

The table, deck and document pages also name chat-thread.ask in `started_by`, because a follow-up in
the chat builds a new version of the output.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-turn.build-a-table | added | part-1-chat/chat-turn/build-a-table.md | the issues table, with its rules, examples, cases and question |
| chat-turn.build-a-deck | added | part-1-chat/chat-turn/build-a-deck.md | the deck, with its rules, examples, cases and two questions |
| chat-turn.write-a-document | added | part-1-chat/chat-turn/write-a-document.md | the memo or document, with its rules, examples, cases and two questions |
| chat-turn.draft-an-email | added | part-1-chat/chat-turn/draft-an-email.md | the email draft, with its rules, examples and cases |
| chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order | changed | part-1-chat/chat-turn/build-a-deck.md | moved from part-1-chat/chat-thread/build-a-deal-review-pack.md, where it was chat-thread.build-a-deal-review-pack.r.the-packs-deck-is-five-slides-in-a-fixed-order; it gains the example chat-turn.build-a-deck.x.a-pack-gets-its-deck |
| chat-turn.draft-an-email.r.the-packs-email-says-the-high-risk-points-plainly | changed | part-1-chat/chat-turn/draft-an-email.md | moved from part-1-chat/chat-thread/build-a-deal-review-pack.md, where it was chat-thread.build-a-deal-review-pack.r.the-packs-email-says-the-high-risk-points-plainly, with its paragraph on the reminder; it gains the example chat-turn.draft-an-email.x.a-pack-gets-its-email |
| chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state | added | part-1-chat/chat-thread/build-a-deal-review-pack.md | the agent is handed the review state, because no platform tool reads it; with its example |
| chat-thread.build-a-deal-review-pack | changed | part-1-chat/chat-thread/build-a-deal-review-pack.md | its first part names the four output actions; it keeps only what is about the pack as a whole |
| feat.chat-flows.scope.output-table, output-deck, output-document, output-email | added | part-1-chat/feature-chat-flows.md | one `in` scope row per output, the home feature of its action |
| feat.chat-flows.work.build-the-table, build-the-deck, write-the-document, draft-the-email | added | part-1-chat/feature-chat-flows.md | the four outputs as work with no screen, done by actor.clavia |
| chat-turn | changed | part-1-chat/chat-turn/00-about.md | it now has four actions, one per output; its actions table and conflicts table say so |
| chat-turn.conflict.the-agent-has-one-of-the-four-output-tools | added | part-1-chat/chat-turn/00-about.md | today's agent has only the document tool; named and not asked |
| chat-turn.conflict.the-table-tool-makes-up-rows | added | part-1-chat/chat-turn/00-about.md | the platform's table tool makes up rows, against the traceability line |
| dec.2026-11-19.chat-outputs-are-platform-artifacts | added | decisions/dec.2026-11-19.chat-outputs-are-platform-artifacts.md | the four outputs are the platform's own artifacts; two-way, by engineering |
| actor.clavia | changed | part-0-front/actors.md | it names the four output actions |
| q.chat-thread-a-job-email-is-really-sent | changed | part-1-chat/chat-thread/00-about.md | it also blocks the email's draft rule and case rows, and says the platform's draft sends only through a connected mailbox |
| q.chat-thread-who-may-run-a-job, q.chat-thread-a-job-checks-who-may-on-the-server, q.chat-thread-what-a-job-sends-out-must-not-hold | changed | part-1-chat/chat-thread/00-about.md | each also blocks the case rows of the four outputs that name it |
| q.chat-thread-build-a-deal-review-pack-nothing-to-build-from, q.chat-thread-build-a-deal-review-pack-always-five-slides | changed | part-1-chat/chat-thread/build-a-deal-review-pack.md | each also blocks the empty-input rows of the outputs that name it |
| chat-thread.conflict.the-deck-drops-a-slide | changed | part-1-chat/chat-thread/00-about.md | it names the five-slide rule by its new id |
| q.chat-turn-where-an-output-is-kept | added | part-1-chat/chat-turn/write-a-document.md | one-way, main: who may open an output's platform record, how long it is kept, and what erases it (from review round 1) |
| q.chat-turn-which-chat-shows-the-outputs | added | part-1-chat/chat-turn/write-a-document.md | two-way, for the developers: keep Clavia's chat with the one-output viewer, or use the platform's whole chat (from review round 1) |
| kind.panel-surface.table, kind.panel-surface.deck, kind.panel-surface.email | changed | part-1-chat/kinds-panel-surface.md | each names the action that makes it |
| canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces | changed | part-1-chat/canvas/00-about.md | its prose names the four output actions; the rule is unchanged |
| chat-turn.c.card-opens-beside-the-chat | changed | part-1-chat/chat-turn/00-about.md | a note says it is today's code, and the outputs are a target |
| q.canvas-what-a-reload-keeps, q.canvas-what-an-email-a-job-drafts-holds | changed | part-1-chat/kinds-panel-surface.md, part-1-chat/canvas/00-about.md | each also blocks the outputs' "opens beside the chat" rules |
| book.journeys | changed | journeys.md | four new journeys, the-pack-builds-its-table, the-pack-builds-its-deck, the-pack-writes-its-memo and the-pack-drafts-its-email: one short story per output, so each start pair runs back to back |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.deal-review-pack-outputs
why: each of the deal review pack's four outputs becomes its own action, so each can be its own small ticket
decisions: [dec.2026-11-19.chat-outputs-are-platform-artifacts]
added: [chat-turn.build-a-table, chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table, chat-turn.build-a-table.r.a-table-holds-one-row-per-issue, chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row, chat-turn.build-a-table.r.a-table-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.build-a-table.x.a-pack-gets-its-table, chat-turn.switch-on-the-table-tool.x.a-short-review-gets-a-short-table, chat-turn.build-a-table.x.a-follow-up-adds-a-column, chat-turn.build-a-table.k.same-time, chat-turn.build-a-table.k.copy, chat-turn.build-a-table.k.outside, chat-turn.build-a-table.k.who-may, chat-turn.build-a-table.k.time, chat-turn.build-a-table.k.empty-input, chat-turn.build-a-table.k.deleted-link, chat-turn.build-a-table.k.server-check, q.chat-turn-build-a-table-the-platform-table-is-enough, chat-turn.build-a-deck, chat-turn.switch-on-the-deck-tool.r.the-agent-may-build-a-deck, chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template, chat-turn.build-a-deck.r.a-deck-opens-beside-the-chat-in-the-platforms-viewer, chat-turn.build-a-deck.x.a-pack-gets-its-deck, chat-turn.build-a-deck.x.a-follow-up-changes-the-deck, chat-turn.build-a-deck.k.same-time, chat-turn.build-a-deck.k.copy, chat-turn.build-a-deck.k.outside, chat-turn.build-a-deck.k.who-may, chat-turn.build-a-deck.k.time, chat-turn.build-a-deck.k.empty-input, chat-turn.build-a-deck.k.deleted-link, chat-turn.build-a-deck.k.server-check, q.chat-turn-build-a-deck-which-template, q.chat-turn-build-a-deck-the-platform-deck-is-enough, chat-turn.write-a-document, chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document, chat-turn.write-a-document.r.the-packs-memo-sums-up-where-the-review-stands, chat-turn.write-a-document.r.a-document-opens-in-the-platforms-editor, chat-turn.write-a-document.x.a-pack-gets-its-memo, chat-turn.write-a-document.x.the-memo-is-edited-and-exported, chat-turn.write-a-document.k.same-time, chat-turn.write-a-document.k.copy, chat-turn.write-a-document.k.outside, chat-turn.write-a-document.k.who-may, chat-turn.write-a-document.k.time, chat-turn.write-a-document.k.empty-input, chat-turn.write-a-document.k.deleted-link, chat-turn.write-a-document.k.server-check, q.chat-turn-write-a-document-opens-in-the-editor, q.chat-turn-a-changed-deck-or-document-is-a-new-file, chat-turn.draft-an-email, chat-turn.switch-on-the-email-tool.r.the-agent-may-draft-an-email, chat-turn.draft-an-email.r.an-email-is-a-draft-the-person-sends, chat-turn.draft-an-email.x.a-pack-gets-its-email, chat-turn.draft-an-email.x.the-person-sends-the-email, chat-turn.draft-an-email.k.same-time, chat-turn.draft-an-email.k.copy, chat-turn.draft-an-email.k.outside, chat-turn.draft-an-email.k.who-may, chat-turn.draft-an-email.k.time, chat-turn.draft-an-email.k.empty-input, chat-turn.draft-an-email.k.deleted-link, chat-turn.draft-an-email.k.server-check, chat-turn.draft-an-email.k.outside-value, chat-turn.draft-an-email.k.outside-must-not-hold, chat-turn.hand-the-review-state-to-the-agent.r.the-agent-is-handed-the-review-state, chat-turn.hand-the-review-state-to-the-agent.x.the-agent-is-handed-the-review-state, feat.chat-flows.scope.output-table, feat.chat-flows.scope.output-deck, feat.chat-flows.scope.output-document, feat.chat-flows.scope.output-email, feat.chat-flows.work.build-the-table, feat.chat-flows.work.build-the-deck, feat.chat-flows.work.write-the-document, feat.chat-flows.work.draft-the-email, chat-turn.conflict.the-agent-has-one-of-the-four-output-tools, chat-turn.conflict.the-table-tool-makes-up-rows, dec.2026-11-19.chat-outputs-are-platform-artifacts, q.chat-turn-where-an-output-is-kept, q.chat-turn-which-chat-shows-the-outputs]
changed: [kind.panel-surface.table, kind.panel-surface.deck, kind.panel-surface.email, canvas.open-an-output-from-its-card.r.the-panel-is-one-of-six-surfaces, chat-turn.c.card-opens-beside-the-chat, q.canvas-what-a-reload-keeps, q.canvas-what-an-email-a-job-drafts-holds, chat-turn.build-a-deck.r.the-packs-deck-is-five-slides-in-a-fixed-order, chat-turn.draft-an-email.r.the-packs-email-says-the-high-risk-points-plainly, chat-thread.build-a-deal-review-pack, chat-turn, actor.clavia, q.chat-thread-a-job-email-is-really-sent, q.chat-thread-who-may-run-a-job, q.chat-thread-a-job-checks-who-may-on-the-server, q.chat-thread-what-a-job-sends-out-must-not-hold, q.chat-thread-build-a-deal-review-pack-nothing-to-build-from, q.chat-thread-build-a-deal-review-pack-always-five-slides, chat-thread.conflict.the-deck-drops-a-slide]
removed: []
```
