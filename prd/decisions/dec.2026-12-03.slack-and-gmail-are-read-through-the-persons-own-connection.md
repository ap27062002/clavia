---
id: dec.2026-12-03.slack-and-gmail-are-read-through-the-persons-own-connection
kind: decision
title: Slack and Gmail are read through the person's own connection; DocuSign through the organization's, named envelopes only
status: agreed
---

# Slack and Gmail are read through the person's own connection; DocuSign through the organization's, named envelopes only

## 1. Question
The actionables job may show only what the person could read in each place. DocuSign is the organization's connection, and Intake part 2 reads Slack across every channel the business talks in. Whose connection reads each place, and how is a shared one kept to what this person may read?

## 2. Choice

```decision
id: dec.2026-12-03.slack-and-gmail-are-read-through-the-persons-own-connection
question: The actionables job may show only what the person could read in each place. DocuSign is the organization's connection, and Intake part 2 reads Slack across every channel the business talks in. Whose connection reads each place, and how is a shared one kept to what this person may read?
options: [Slack and Gmail are read through the person's own connection, so only what they may read is read; DocuSign through the organization's, keeping only envelopes the person is named on | every place is read through the organization's connection, and the app keeps only what names the person]
chosen: Slack and Gmail are read through the person's own connection, so only what they may read is read; DocuSign through the organization's, keeping only envelopes the person is named on
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "Slack and Gmail are read through the person's own connection, so only what they may read is read; DocuSign through the organization's, keeping only envelopes the person is named on" (answering q.chat-thread-gather-my-actionables-whose-connection-reads).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.chat-thread-gather-my-actionables-whose-connection-reads]
changes: [chat-thread.gather-my-actionables.r.each-place-is-read-through-a-connection, chat-thread.conflict.the-agent-reads-none-of-the-outside-places]
may_change_if: per-person Slack and Gmail connections prove too much for lawyers to set up, and the firm accepts an organization read with a filter
```

## 3. Why
**This is a privacy decision, and it was treated as one**: the question's own words say so, and its level
is main because the answer decides what the app is allowed to read at all, not merely what it shows.

**The two readings differ in where the limit sits.** Under the chosen one the limit is the connection:
Slack and Gmail are read through the person's own, so what they may not read is never read. Under the
other the limit is a filter: the app reads through the organization's connection and keeps only what
names the person — which means it has already read every channel the business talks in before deciding
what to drop.

**Why the filter was the dangerous one.** Intake part 2 already reads Slack across every channel, so the
organization's connection is wide. A filter is one bug, or one prompt that asks for more, away from
showing a lawyer asks from channels they cannot open. A connection that never had the access cannot leak
it.

**DocuSign is the exception, and it is bounded.** DocuSign is the organization's connection and there is
no per-person equivalent, so the limit there is a filter after all: only envelopes the person is named on
are kept. That is the one place in this rule where the app, not the connection, is the guard — and the
rule says so, so it can be tested rather than assumed.

**It agrees with her own ruling of 2026-12-02** that a connector is a user-level connection the user makes
themselves, and with Harshal Kotti's per-person Settings rulings of 2026-11-16. The cost is real: every
lawyer must connect Slack and Gmail before the job works for them, so the feature arrives empty.
