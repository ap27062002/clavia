---
id: dec.2026-12-03.accept-all-and-reject-all-take-the-persons-own-edits-too
kind: decision
title: Accept all and Reject all decide Clavia's changes and the person's own tracked edits together
status: agreed
---

# Accept all and Reject all decide Clavia's changes and the person's own tracked edits together

## 1. Question
Does a whole-review action reach only what Clavia suggested, or the lawyer's typing as well? The two
editors in the product already answer that differently, and one of the two answers can destroy work
nobody can get back.

## 2. Choice

```decision
id: dec.2026-12-03.accept-all-and-reject-all-take-the-persons-own-edits-too
question: In the shared Chat prototype Accept all and Reject all decide Clavia's open changes and also keep or drop the person's own tracked edits, so Reject all deletes what the person typed. On the request page's editor they act on Clavia's changes only. What do Accept all and Reject all touch?
options: [Clavia's open changes only; the person's own tracked edits are kept or dropped from their own menu items, as on the request page | Clavia's open changes and the person's own tracked edits, with a message counting what was decided, as the shared Chat prototype does]
chosen: Clavia's open changes and the person's own tracked edits, with a message counting what was decided, as the shared Chat prototype does
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "Clavia's open changes and the person's own tracked edits, with a message counting what was decided, as the shared Chat prototype does" (answering q.canvas-accept-all-also-takes-the-persons-own-edits).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.canvas-accept-all-also-takes-the-persons-own-edits]
changes: [canvas.settle-every-change.r.the-review-can-be-taken-whole-or-undone-whole, canvas.settle-every-change.k.empty-input]
may_change_if: a lawyer loses typed work to Reject all and the firm asks for Clavia's changes only, as on the request page
```

## 3. Why
**She chose the prototype's way against the recommendation, in one word: "both".** The card she chose it
on said plainly that Reject all then deletes what the person typed. The choice is recorded as made, with
the cost on the rule, because a reader who finds this behaviour in the product should find it written
down and not discover it.

**What it means in the product.** Beside the chat, both items settle the whole review at once and reach
the lawyer's typing as well as Clavia's suggestions, reporting a count of what they decided or saying
there was nothing open. So the item offered as a way to keep the counterparty's wording also discards
whatever the lawyer wrote by hand.

**Two things a reviewer should push on, and neither is resolved here by inference.**

First, the same menu now treats the person's work two ways: Reject all takes their edits, and
dec.2026-12-03.reset-review-keeps-the-persons-own-edits leaves them alone. She was shown that
inconsistency on the Reset review card and chose it. It is filed as a finding rather than reconciled,
because reconciling it would mean overriding one of her two answers.

Second, the two editors in the product now part company. The request page keeps hand marks under their
own items and never lets a whole-review action near them; beside the chat it does. One destructive
action, two behaviours, decided by which screen the lawyer happens to be on.

**What the pages owe because of this.** An action that can delete typed work needs a confirmation that
says so before it runs, and the count in its message is not that confirmation. The rule says the
confirmation names what will be dropped.
