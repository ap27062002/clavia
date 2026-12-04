---
id: dec.2026-12-03.a-summary-memo-or-list-is-set-against-the-latest-published-playbook
kind: decision
title: A summary, memo or issues list is set against the playbook's latest published version, named in the output
status: agreed
---

# A summary, memo or issues list is set against the playbook's latest published version, named in the output

## 1. Question
A summary, a memo or an issues list is set against a playbook. The PRD says "the current playbook" (R-7.1). Is it the playbook's latest published version, or the version a redline in the same conversation was built on?

## 2. Choice

```decision
id: dec.2026-12-03.a-summary-memo-or-list-is-set-against-the-latest-published-playbook
question: A summary, a memo or an issues list is set against a playbook. The PRD says "the current playbook" (R-7.1). Is it the playbook's latest published version, or the version a redline in the same conversation was built on?
options: [the latest published version, named in the output | the version the conversation's redline was built on, when there is one; else the latest published version]
chosen: the latest published version, named in the output
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "the latest published version, named in the output" (answering q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.chat-turn-hand-the-playbook-which-version-for-a-summary-memo-or-list]
changes: [chat-turn.hand-the-playbook-to-the-agent.r.a-summary-memo-or-list-is-handed-its-playbook]
may_change_if: lawyers are surprised by a summary that disagrees with the redline above it in the same conversation
```

## 3. Why
**"The current playbook" had two honest readings**, and the book review left it open as finding r3.02
rather than guessing. Both readings are defensible, so this is a choice and not a correction.

**What was chosen, and the cost she was shown.** Always the latest published version, and the output says
which version it used. The cost is accepted openly: a summary can disagree with a redline three messages
above it in the same conversation, when the playbook was republished in between. Two outputs in one
conversation may rest on two playbook versions.

**Why that beats matching the conversation.** Matching the conversation's redline keeps one conversation
coherent and lets it run on a stale playbook indefinitely — a lawyer could work all week against
positions the firm has abandoned, and two lawyers asking the same question of the same contract would get
different answers. Clavia's job is to say what the firm's position is now.

**The naming is the half that makes it safe.** Because the version is named in the output, a lawyer who
sees two outputs disagree can tell why in one glance instead of doubting both. A rule that chose the
latest version without naming it would have been the worse of the two readings.
