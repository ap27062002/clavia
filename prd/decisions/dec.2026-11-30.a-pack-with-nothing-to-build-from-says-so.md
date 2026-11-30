---
id: dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so
kind: decision
title: A pack asked for with nothing to build from draws no card and names the job to run first
status: agreed
---

# A pack asked for with nothing to build from draws no card and names the job to run first

## 1. Question
In the shared Chat prototype, asking for a pack, a deck, a table or a memo when the conversation has
no review — or a review with no changes — builds nothing. Each says so in its own words and names what
to run first, and the pack's words are "There's nothing to build a pack from yet. Run a review or
comparison first." The book built a pack from a redline and said nothing about the case where there is
no review to build from, so q.chat-thread-build-a-deal-review-pack-nothing-to-build-from asked whether
that is what happens, or whether the review runs first and the pack is built after it.

## 2. Choice

```decision
id: dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so
slice: slice.chat-thread-build-a-deal-review-pack
question: When a deal review pack is asked for and the conversation has no review, or a review with no changes, does the reply say there is nothing to build from and name the job to run first, or does it run the review first and then build the pack?
options: [it says there is nothing to build from and names the job to run first, as the shared Chat prototype does; it runs the review first, then builds what was asked]
chosen: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1186: the recommended option, which the shared Chat prototype already shows. A pack is built from a review state as it stands, so with no review there is nothing to read and nothing to build; running the review first would start a job the person did not ask for, on a file they did not name, and the pack's four things would then be built from a state nobody has looked at. No card is drawn and the reply says "There's nothing to build a pack from yet. Run a review or comparison first.", so the person is told which job to run rather than left with an empty reply
door: two-way
decided_by: engineering (Harshal Kotti, 2026-11-30)
date: 2026-11-30
answers: [q.chat-thread-build-a-deal-review-pack-nothing-to-build-from]
changes: [chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline, chat-turn.build-a-table.k.empty-input, chat-turn.draft-an-email.k.empty-input, chat-turn.write-a-document.k.empty-input, chat-turn.switch-on-the-email-tool.k.empty-input, chat-turn.instruct-the-document-tool.k.empty-input, chat-turn.hand-the-review-state-to-the-agent.k.empty-input]
may_change_if: the PM wants the review run first and the pack built after it, which starts work the person did not ask for
```

## 3. Why
The pack's own rule builds its four things "from the redline as it stands"
(chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline), so with no
redline there is nothing for the four to read and nothing any of them could hold: a card over an empty
table, deck, memo or email would name an issue set that was never found, which is the miss
chat-turn.switch-on-the-table-tool.r.a-table-never-makes-up-a-row exists to stop. Saying so and naming
the job to run first is the same shape every other chat job uses for empty input
(chat-turn.draw-a-reply.r.a-reply-with-no-result-says-what-it-needs), and the shared Chat prototype, the
screens source this question quotes (prd-work/research/2026-11-19-chat-artifact-citations.md), already
shows it.

It is two-way: nothing is stored, deleted or sent out, no right of any person moves, and whether the
reply names the job or the review runs first is a wording-and-flow choice a later code change can swap
with no loss of data — the review state the pack would read is a state the person can make at any time.
Engineering decided it on 2026-11-30, so no PM answer is needed.

The rows it settles are the question that asked it, the pack rule that listed it, and the six empty-input
case rows of the pack's jobs (build-a-table, draft-an-email, write-a-document, switch-on-the-email-tool,
instruct-the-document-tool, and hand-the-review-state-to-the-agent) that deferred this exact case to it;
each of them now points at an answered question whose block holds this answer. The pack job itself stays
`ours: no-code-yet`: this is what the reply must say when it is built, not a change to anything built
today.

Atlas LB-1186, decided by engineering on 2026-11-30 (Harshal Kotti), no PM question left open.
