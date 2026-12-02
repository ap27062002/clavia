---
id: chg.2026-11-30.lb-1186-pack-with-nothing-to-build-from-says-so
kind: change
title: A pack asked for with nothing to build from says so and names the job to run first
status: open
---

# A pack asked for with nothing to build from says so and names the job to run first

## 1. Why
Atlas LB-1186: a deal review pack is built from the review state as it stands, and the book said
nothing about the case where the conversation holds no review — or a review with no changes — so
q.chat-thread-build-a-deal-review-pack-nothing-to-build-from was left open and six of the pack's own
empty-input case rows pointed at it. Engineering decided it on 2026-11-30 (Harshal Kotti): no card is
drawn, and the reply says "There's nothing to build a pack from yet. Run a review or comparison
first." Carried by dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so. The pack job itself stays
`ours: no-code-yet`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.chat-thread-build-a-deal-review-pack-nothing-to-build-from | changed | part-1-chat/chat-thread/build-a-deal-review-pack.md | answered by engineering on 2026-11-30: no card, and the reply names the job to run first |
| chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline | changed | part-1-chat/chat-thread/build-a-deal-review-pack.md | its questions list drops the answered one, so the rule no longer waits on it |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1186-pack-with-nothing-to-build-from-says-so
why: the pack's empty-input case was left to an open question; engineering answered it on 2026-11-30, so the book now says what the reply does and names the job to run first
decisions: [dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so]
added: []
changed: [chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline, q.chat-thread-build-a-deal-review-pack-nothing-to-build-from]
removed: []
```

### part-1-chat/chat-thread/build-a-deal-review-pack.md, 2. Rules

#### chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline · A deal review pack is four things built from the redline as it stands, each in its own surface
**When** a deal review pack is asked for, **the system shall** build four things from the redline as it stands — an issues table, a deck, a summary memo and an email to the other side's contact — and **shall** open the memo in the document editor while the other three wait on their own cards, each opening in the surface it belongs to.

Its rule block now reads `questions: [q.chat-thread-build-a-deal-review-pack-from-a-comparison]`, because
the nothing-to-build-from case is answered (dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so).

### part-1-chat/chat-thread/build-a-deal-review-pack.md, 8. Open questions

The question `q.chat-thread-build-a-deal-review-pack-nothing-to-build-from` is answered:

```question
id: q.chat-thread-build-a-deal-review-pack-nothing-to-build-from
blocks: [chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline, chat-turn.write-a-document.k.empty-input, chat-turn.draft-an-email.k.empty-input, chat-turn.build-a-table.k.empty-input]
ask: In the shared Chat prototype asking for a pack, a deck, a table or a memo when the conversation has no review, or a review with no changes, builds nothing. Each says so in its own words and names what to run first: "There's nothing to build a pack from yet. Run a review or comparison first.", "There's nothing to present yet.", "There's nothing to put in a table yet." and "There's nothing to build from yet." Is that what happens?
options: [it says there is nothing to build from and names the job to run first, as the shared Chat prototype does | it runs the review first, then builds what was asked]
recommended: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does
default_if_no_answer: it says there is nothing to build from and names the job to run first, as the shared Chat prototype does
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option, decided by engineering (Harshal Kotti) on 2026-11-30: no card is drawn, and the reply says "There's nothing to build a pack from yet. Run a review or comparison first." (pm:engineering-2026-11-30-lb-1186.md "There's nothing to build a pack from yet. Run a review or comparison first."). Carried by dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so
```
