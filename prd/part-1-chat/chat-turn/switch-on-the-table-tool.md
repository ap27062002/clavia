---
id: chat-turn.switch-on-the-table-tool
kind: action
thing: chat-turn
verb: domain
title: Switch on the agent's table tool, and tell it never to make up a row
feature: feat.chat-flows.scope.foundation-table-tool
who_may: [actor.clavia]
started_from: []
started_by: [chat-turn.build-a-table]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-turn.build-a-table.r.the-agent-may-build-a-table -> chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table, chat-turn.build-a-table.r.a-table-never-makes-up-a-row -> chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row, chat-turn.build-a-table.x.a-short-review-gets-a-short-table -> chat-turn.switch-on-the-table-tool.x.a-short-review-gets-a-short-table]
---

# Switch on the agent's table tool, and tell it never to make up a row

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-switch-on-the-table-tool.md](../../answers/chat-turn-switch-on-the-table-tool.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Nobody in the app does this: it is part of
building and saving the Clavia agent. It switches on Create Excel / CSV, the platform's table tool, and adds
to the agent's instructions what an issues table holds. It also stops the tool's own habit of making up
rows. Every table that chat-turn.build-a-table builds uses it, so that action starts it. Whether a
calendar's sheet is built as a table too is q.chat-turn-build-a-calendar-who-makes-the-sheet.

What the table holds, column by column, stays on chat-turn.build-a-table.

## 2. Rules

#### chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table · The agent has the table tool switched on, so it can build a table
**The system shall** switch on Create Excel, the platform's table tool, for the Clavia agent, with instructions for an issues table, so a job that asks for a table can build it.

```rule
id: chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-19.chat-outputs-are-platform-artifacts
questions: []
examples: [chat-turn.build-a-table.x.a-pack-gets-its-table, chat-turn.switch-on-the-table-tool.x.the-table-tool-is-on]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact."
```

**Today the agent does not have it.** What the agent's saved setup holds is in
chat-turn.conflict.the-agent-has-one-of-the-four-output-tools; the table tool is missing from it.


#### chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row · A table holds only rows the review gives it, and never a made-up one
**The system shall** build a table only from the issues the review holds, and **shall not** add a made-up or sample row, even when there are fewer issues than the tool asks for.

```rule
id: chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-turn.switch-on-the-table-tool.x.a-short-review-gets-a-short-table]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "1. Traceability: every claim in chat, memo, table, deck or email cites a clause"
```

**This rule is against the platform's tool as it stands.** The table tool's own instructions tell the
model to make up rows when it is given none. What a pack with no issue at all builds is
q.chat-thread-build-a-deal-review-pack-nothing-to-build-from. A made-up row cites no clause, so it breaks
canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on. chat-turn.conflict.the-table-tool-makes-up-rows
names it, and the build must stop it.

## 3. Examples

```example
id: chat-turn.switch-on-the-table-tool.x.a-short-review-gets-a-short-table
rules: [chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row]
case: empty-input
states: []
given:
  - a redline with only two changes
when: she asks for the deal review pack
then:
  - the issues table has two rows, and no more
  - no row is a sample or a made-up issue
  - every row names the clause it came from
  - read back: downloading the table gives a file with the same two rows
proof: none
```

```example
id: chat-turn.switch-on-the-table-tool.x.the-table-tool-is-on
rules: [chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table]
case: outside
states: []
given:
  - the Clavia agent is saved with Create Excel / CSV switched on
when: a lawyer asks for the deal review pack on a redline with nine changes
then:
  - the agent calls the table tool once, and the reply has a table card
  - read back: the agent's saved setup lists the table tool among its tools, and the run's trace shows the call
proof: none
```

## 4. Ripple
None: this action changes no link. It changes the agent's own setup on the platform, which is no thing of this book.

## 5. People part way through
None: nobody is part way through anything when the agent's setup is saved. A reply already running keeps the setup it started with.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.switch-on-the-table-tool.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.switch-on-the-table-tool.k.copy | copy | n/a: nothing of this app is stored, so nothing is copied |
| chat-turn.switch-on-the-table-tool.k.outside | outside | chat-turn.switch-on-the-table-tool.r.the-agent-may-build-a-table |
| chat-turn.switch-on-the-table-tool.k.who-may | who-may | n/a: started only through the agent's saved setup, by the output action that uses it, never by a person in the app |
| chat-turn.switch-on-the-table-tool.k.time | time | n/a: nothing turns on a date or a timer |
| chat-turn.switch-on-the-table-tool.k.empty-input | empty-input | chat-turn.switch-on-the-table-tool.x.a-short-review-gets-a-short-table |
| chat-turn.switch-on-the-table-tool.k.deleted-link | deleted-link | n/a: it reads no record of this app; it is setup of the agent |
| chat-turn.switch-on-the-table-tool.k.outside-value | outside-value | n/a: the agent's setup names the platform's own tool, and no value of an outside system is sent |
| chat-turn.switch-on-the-table-tool.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |

## 7. Screen text that must match
None: this setup draws nothing in the app.

## 8. Open questions
None: what a pack with no issue at all builds is q.chat-thread-build-a-deal-review-pack-nothing-to-build-from, on the pack's page.
