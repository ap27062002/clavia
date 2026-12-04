---
id: chat-thread.write-a-memo-on-a-document
kind: action
thing: chat-thread
verb: domain
title: Write a memo on a document, in the house format
feature: feat.chat-flows.scope.job-memo-from-a-document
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
old_ids: [canvas.r.a-memo-follows-the-format-it-was-given -> chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given, canvas.x.a-memo-takes-the-house-format -> chat-turn.write-a-document.x.a-memo-takes-the-house-format]
---

# Write a memo on a document, in the house format

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-write-a-memo-on-a-document.md](../../answers/chat-thread-write-a-memo-on-a-document.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer sends a document, and a memo format file when there is one, and asks for a memo. Clavia writes the memo as a document beside the chat, and the reply carries a redline card beside it (canvas.open-an-output-from-its-card.r.a-memo-or-an-issues-list-carries-its-redline, which this job shares with the issues list and so stays on the turn page). This is the job kind.chat-job.memo-from-a-document.

Clavia writes the memo as the platform's own document, which is chat-turn.write-a-document
(dec.2026-11-19.chat-outputs-are-platform-artifacts). What the memo holds is a rule of that page,
because it is about the document itself: chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given.
The one rule left here is about the memo job itself: the files the agent gets.

A memo was never reviewed, so its change column says nothing about matching a playbook (canvas.switch-show-or-track-changes.r.a-document-that-was-never-reviewed-says-nothing-about-changes), and every claim names its clause (canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on). Both are on their own action pages.

## 2. Rules

#### chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file · The agent is handed the document, its redline and, when one is attached, the format file
**When** a memo is asked for, **the system shall** hand the Clavia agent the document sent with the message, its redline, and, when one is attached, the memo format file, so the memo is written on that document, each issue in it can be traced to its tracked change, and it is laid out from that file.

```rule
id: chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known, q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later]
examples: [chat-thread.write-a-memo-on-a-document.x.the-agent-is-handed-the-document-and-its-format-file]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-8.1 A memo follows an attached format file's headings and banner where one is given; otherwise a default memo layout."
  - pm:request-2026-11-18-chat-prd.md "R-8.3 Both show a redline card so every issue can be traced to its tracked change."
  - pm:answers.md "they ask which playbook in the chat when none was named, as the redline job does"
```

**Nothing gives the agent these files yet.** The format file is input the agent is
given, as the pack's review state is. Handing over the redline is built once, by
chat-turn.hand-the-review-state-to-the-agent.r.an-issues-list-or-a-memo-is-handed-its-review; the playbook by
chat-turn.hand-the-playbook-to-the-agent.
This page has no code yet. How a file is known to be the format, and not the document, is
q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known. Which playbook the redline was set
against is q.chat-thread-which-playbook-a-summary-memo-or-list-uses, and what happens with no redline in the
conversation is q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later.

## 3. Examples

```example
id: chat-thread.write-a-memo-on-a-document.x.the-agent-is-handed-the-document-and-its-format-file
rules: [chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file]
case: outside
states: []
given:
  - a redline of an NDA in the conversation, with nine tracked changes
  - the lawyer attaches the firm's memo format file, and asks for a memo on the NDA in that format
when: she presses Send
then:
  - the agent is handed the NDA, its nine tracked changes, and the format file
  - each issue in the memo names the tracked change it comes from
  - the memo is about the NDA, and none of it is about the format file's own words
  - read back: the memo's card opens a memo on the NDA, laid out with the format file's headings
proof: none
```

## 4. Ripple
None: the job sets no link row of this book. What it makes is shown in a panel, and no stored thing
of this book holds its id.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.write-a-memo-on-a-document~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this job in the same conversation: a typed Send is refused and keeps their words. A reply running in another conversation is untouched | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.write-a-memo-on-a-document.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.write-a-memo-on-a-document.k.copy | copy | n/a: a run of the job is not a record, and a conversation is never copied |
| chat-thread.write-a-memo-on-a-document.k.outside | outside | n/a: the job sends nothing out of the app; the memo leaves only by the editor's Export (canvas.r.what-the-panel-shows-is-what-leaves) |
| chat-thread.write-a-memo-on-a-document.k.who-may | who-may | q.chat-thread-who-may-run-a-job |
| chat-thread.write-a-memo-on-a-document.k.time | time | n/a: nothing in the job turns on a date or a timer |
| chat-thread.write-a-memo-on-a-document.k.empty-input | empty-input | chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given |
| chat-thread.write-a-memo-on-a-document.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs, which answered q.chat-thread-a-job-input-is-gone: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.write-a-memo-on-a-document.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |

## 7. Screen text that must match
None: the words a person sees before Send are the pill's prompt, which kinds-chat-job.md lists, and
the words of the reply are the rules above.

## 8. Open questions

```question
id: q.chat-thread-write-a-memo-on-a-document-the-default-layout
blocks: [chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given]
ask: With no format file, the shared Chat prototype writes a memo titled "Review summary:" and the short name, with To, From, Date and Re, then Bottom line, Key risks, What we proposed, Decisions needed and Next steps. Its issues table has Clause, Issue, Risk and the playbook position, one row per change, or three high-risk rows when it is made shorter. The pack's memo is the same. Is that the default layout?
options: [as the shared Chat prototype does | a plain memo of the issues, one per paragraph, with no fixed sections]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-write-a-memo-on-a-document-how-a-format-file-is-known
blocks: [chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given, chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file]
ask: The platform's document tool builds a document from sections, tables and charts, on one global template, so what a memo takes from a format file reaches it through the sections the agent writes. In the shared Chat prototype a file is taken as a memo format when its name holds format, style, layout or house style. The memo takes the first five headings of another format file, and shows the issues as a table when a heading speaks of issues or risk. How is a format file known, and what is taken from it?
options: [as the shared Chat prototype does | the person marks a file as the format when they attach it, and every heading and the banner are taken]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-write-a-memo-on-a-document-a-format-file-sent-later
blocks: [chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given, chat-thread.write-a-memo-on-a-document.r.the-agent-is-handed-the-document-and-its-format-file]
ask: In the shared Chat prototype a format file sent on its own reshapes the newest memo to its headings and says which. With no memo but a review in the conversation, it writes one. With no review it says "There's no review in this conversation to write a memo from yet. Attach the contract with your format file and ask for a memo." Is that what happens?
options: [as the shared Chat prototype does | a format file sent on its own is kept for the next memo only]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-write-a-memo-on-a-document-reshaping-it-in-the-chat
blocks: [chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given]
ask: In the shared Chat prototype a memo can be reshaped in the chat: shorter (the summary, the top three issues and next steps), the full memo back, issues as a table or as bullets, the house format or the plain layout, or addressed to someone else (the general counsel, the chief executive, the board). The reply says what was changed. Which reshapes are offered?
options: [those, as the shared Chat prototype does | shorter and longer only]
recommended: those, as the shared Chat prototype does
default_if_no_answer: those, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.chat-thread-write-a-memo-on-a-document-the-reply-and-follow-ups
blocks: [chat-turn.write-a-document.r.a-memo-follows-the-format-it-was-given]
ask: In the shared Chat prototype the memo's reply says it is laid out like the format file, names how many issues and how many are high risk, and offers "Make it shorter", bullets (or "Use our memo format" when none was given), email it to a named person, and download it as PDF. Is that the reply?
options: [as the shared Chat prototype does | the reply names the memo only, with the four follow-ups]
recommended: as the shared Chat prototype does
default_if_no_answer: as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```
