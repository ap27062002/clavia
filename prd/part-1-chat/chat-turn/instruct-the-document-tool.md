---
id: chat-turn.instruct-the-document-tool
kind: action
thing: chat-turn
verb: domain
title: Tell the agent's document tool what each job's document holds
feature: feat.chat-flows.scope.foundation-document-tool
who_may: [actor.clavia]
started_from: []
started_by: [chat-turn.write-a-document]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-turn.write-a-document.r.the-agent-may-write-a-document -> chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document]
---

# Tell the agent's document tool what each job's document holds

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-instruct-the-document-tool.md](../../answers/chat-turn-instruct-the-document-tool.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Like the other tool setups, this is part of the
Clavia agent's saved setup, and no person in the app does it. Doc Studio, the platform's document tool, is on already. What is left
is its instructions: what the pack's memo holds, what a contract summary holds, and how a memo on a
document follows its format file. Every document that chat-turn.write-a-document writes uses it, so that
action starts it.

What each document holds stays on chat-turn.write-a-document.

## 2. Rules

#### chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document · The agent has the document tool switched on, so it can write a document
**The system shall** keep Doc Studio, the platform's document tool, on for the Clavia agent, with instructions for the pack's memo, a contract summary and a memo on a document, so each can be written in the reply.

```rule
id: chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-19.chat-outputs-are-platform-artifacts
questions: []
examples: [chat-turn.write-a-document.x.a-pack-gets-its-memo, chat-turn.write-a-document.x.a-contract-is-summarised, chat-turn.write-a-document.x.a-memo-takes-the-house-format, chat-turn.instruct-the-document-tool.x.the-document-tool-knows-the-jobs]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact."
  - pm:request-2026-11-18-chat-prd.md "R-7.1 Produce a summary document: header block (agreement, parties, status, prepared by), overview, key terms, dates, obligations, points that differ from the current playbook."
  - pm:request-2026-11-18-chat-prd.md "R-8.1 A memo follows an attached format file's headings and banner where one is given; otherwise a default memo layout."
```

**This is the one of the four the agent has today.** chat-turn.conflict.the-agent-has-one-of-the-four-output-tools
says what the code has. What is left is the tool's instructions for each of the three documents.

## 3. Examples

```example
id: chat-turn.instruct-the-document-tool.x.the-document-tool-knows-the-jobs
rules: [chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document]
case: outside
states: []
given:
  - the Clavia agent is saved with Doc Studio on, and with instructions for the pack's memo, a contract summary and a memo on a document
when: a lawyer asks for a summary of an NDA
then:
  - the agent calls the document tool once, and the reply has a document card
  - the summary has the header block, overview, key terms, dates, obligations and the points that differ from the playbook
  - read back: the agent's saved instructions name all three documents, and the run's trace shows the call
proof: none
```

## 4. Ripple
None: this action changes no link. It changes the agent's own setup on the platform, which is no thing of this book.

## 5. People part way through
None: nobody is part way through anything when the agent's setup is saved. A reply already running keeps the setup it started with.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.instruct-the-document-tool.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-turn.instruct-the-document-tool.k.copy | copy | n/a: nothing of this app is stored, so nothing is copied |
| chat-turn.instruct-the-document-tool.k.outside | outside | chat-turn.instruct-the-document-tool.r.the-agent-may-write-a-document |
| chat-turn.instruct-the-document-tool.k.who-may | who-may | n/a: started only through the agent's saved setup, by the output action that uses it, never by a person in the app |
| chat-turn.instruct-the-document-tool.k.time | time | n/a: nothing turns on a date or a timer |
| chat-turn.instruct-the-document-tool.k.empty-input | empty-input | q.chat-thread-build-a-deal-review-pack-nothing-to-build-from |
| chat-turn.instruct-the-document-tool.k.deleted-link | deleted-link | n/a: it reads no record of this app; it is setup of the agent |
| chat-turn.instruct-the-document-tool.k.outside-value | outside-value | n/a: the agent's setup names the platform's own tool, and no value of an outside system is sent |
| chat-turn.instruct-the-document-tool.k.outside-must-not-hold | outside-must-not-hold | n/a: settled by dec.2026-12-04.a-job-sends-out-the-words-it-drafted, which answered q.chat-thread-what-a-job-sends-out-must-not-hold: what this job hands to people outside the app is the words it drafted, as they stand, with no strip step before it goes |

## 7. Screen text that must match
None: this setup draws nothing in the app.

## 8. Open questions
None: the open questions about documents are chat-turn.write-a-document's.
