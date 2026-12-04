---
id: dec.2026-12-04.a-claim-with-no-clause-is-made-with-no-chip
kind: decision
title: A claim Clavia cannot tie to a clause is still made, with no chip on it
status: agreed
---

# A claim Clavia cannot tie to a clause is still made, with no chip on it

## 1. Question
Where a claim cannot be tied to any clause, three things could happen to it: it stands with nothing attached, it is withheld, or it is marked as resting on nothing found. Which?

## 2. Choice

```decision
id: dec.2026-12-04.a-claim-with-no-clause-is-made-with-no-chip
question: Where a claim cannot be tied to any clause, three things could happen to it: it stands with nothing attached, it is withheld, or it is marked as resting on nothing found. Which?
options: [the claim is made with no chip, which is what the chat does today and what the shared Chat prototype does | the claim is not made, and the reply says the point was not found in the document | the claim is made with a mark saying no clause found]
chosen: the claim is made with no chip, which is what the chat does today and what the shared Chat prototype does
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "the claim is made with no chip, which is what the chat does today and what the shared Chat prototype does" (answering q.canvas-citation-a-claim-with-no-clause). A two-way door, and she took its own default.
door: two-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.canvas-citation-a-claim-with-no-clause]
changes: [canvas.open-the-clause-a-chip-cites.r.every-claim-names-the-clause-it-rests-on, canvas.conflict.a-claim-can-lose-its-chip, canvas.open-the-clause-a-chip-cites.k.empty-input]
may_change_if: lawyers are found to be acting on claims that rest on nothing, because nothing on screen tells them apart from a claim that rests on a clause
```

## 3. Why
**She took the default, and the default leaves her own PRD line unmet.** The PRD's first traceability
principle is that every claim in chat, memo, table, deck or email cites a clause. A claim with nothing
attached does not. So canvas.conflict.a-claim-can-lose-its-chip is not closed by this answer; it is
decided against the PRD, and the conflict row now says so rather than disappearing.

**This is a two-way door, so it was never blocking anybody**, and it is written down because a reader of
the chip rules should know the gap is chosen rather than missed. The cheaper reading won on a question
where the cost falls on the reader rather than the builder.

**What it costs, plainly.** On screen a claim with no chip is indistinguishable from a claim whose chip
the lawyer simply has not pressed. The one claim that most needs checking is the one that looks cleanest,
and there is no mark, count or tooltip that tells the two apart. A lawyer who learns to trust chips will
trust the unchipped claim exactly as much.

**It can be revisited cheaply, which is why it is two-way.** A mark saying no clause found is an addition
to the same drawing code, not a different shape, so if the gap is seen in use it can be closed without
reopening anything else.
