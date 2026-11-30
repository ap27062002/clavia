---
id: chg.2026-11-30.lb-1186-pack-with-nothing-to-build-from-says-so
kind: change
title: A pack asked for with nothing to build from says so and names the job to run first
slice: slice.chat-thread-build-a-deal-review-pack
status: open
---

# A pack asked for with nothing to build from says so and names the job to run first

## 1. Why
Atlas LB-1186, decided by engineering (Harshal Kotti) on 2026-11-30, no PM answer needed. The pack is
built from the review state as it stands, and the book said nothing about a pack asked for when the
conversation holds no review, so q.chat-thread-build-a-deal-review-pack-nothing-to-build-from stayed
open and six empty-input case rows of the pack's own jobs deferred this exact case to it (t.02, t.03).
This is a book miss, not a code error: the pack is `ours: no-code-yet`, and no code builds it
(t.01). The book now says what the reply does, and the question is answered.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.chat-thread-build-a-deal-review-pack-nothing-to-build-from | changed | part-1-chat/chat-thread/build-a-deal-review-pack.md | answered by engineering on 2026-11-30: no card is drawn, and the reply says "There's nothing to build a pack from yet. Run a review or comparison first."; why: t.02, t.03, missing-action:chat-thread.build-a-deal-review-pack |
| chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline | changed | part-1-chat/chat-thread/build-a-deal-review-pack.md | its questions list drops the answered question; its sentence is unchanged; why: t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1186-pack-with-nothing-to-build-from-says-so
why: the pack asked for with no review was left to an open question; engineering answered it on 2026-11-30, so the book says what the reply does and names the job to run first
decisions: [dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so]
added: []
changed: [chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline, q.chat-thread-build-a-deal-review-pack-nothing-to-build-from]
removed: []
```

### part-1-chat/chat-thread/build-a-deal-review-pack.md, 2. Rules

#### chat-thread.build-a-deal-review-pack.r.a-deal-review-pack-is-four-things-from-one-redline · A deal review pack is four things built from the redline as it stands, each in its own surface
**When** a deal review pack is asked for, **the system shall** build four things from the redline as it stands — an issues table, a deck, a summary memo and an email to the other side's contact — and **shall** open the memo in the document editor while the other three wait on their own cards, each opening in the surface it belongs to.

Its rule block now reads `questions: [q.chat-thread-build-a-deal-review-pack-from-a-comparison]`: the
nothing-to-build-from case is answered by dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so,
and the from-a-comparison question stays open.

### part-1-chat/chat-thread/build-a-deal-review-pack.md, 8. Open questions

| id | page | what |
|---|---|---|
| q.chat-thread-build-a-deal-review-pack-nothing-to-build-from | part-1-chat/chat-thread/build-a-deal-review-pack.md | the question's own block is answered: no card, and the reply says "There's nothing to build a pack from yet. Run a review or comparison first." (pm:engineering-2026-11-30-lb-1186.md "There's nothing to build a pack from yet. Run a review or comparison first."), carried by dec.2026-11-30.a-pack-with-nothing-to-build-from-says-so |
