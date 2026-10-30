---
id: dec.2026-10-27.pm-is-the-reference
kind: decision
title: The PM team confirms what Legal Brain must do
status: agreed
---

# The PM team confirms what Legal Brain must do

## 1. Question
Legal Brain copies no other product. It has a clickable prototype (`prototype/`), but no real backend yet. Who says a rule in this book is true?

## 2. Choice

```decision
id: dec.2026-10-27.pm-is-the-reference
question: Who confirms the rules of this book when no code settles them?
options: [the agent that wrote the page; the prototype, for whatever it shows; the PM team, through answer rows, with the prototype showing screens only]
chosen: the PM team, through answer rows, with the prototype showing screens only
reason: an agent's guess is not a fact, and the prototype runs on sample data with no real backend; the PM team owns what the app must do
door: two-way
decided_by: Saumya Pandey
date: 2026-10-27
answers: []
changes: []
reference: [pm]
may_change_if: the app starts to copy a product with public docs
```

## 3. Why
A rule the PM team confirmed is `decided`, names this decision, and quotes the PM's answer row with `pm:`.

**Who the PM team is, when two of them answer the same question differently.** On 2026-10-30 Apoorva Ankit ranked herself below the senior lead, Abhishek Singh, for any question they both answer, and he ruled on fifteen of them that day. [dec.2026-10-30.the-senior-lead-is-the-final-word](dec.2026-10-30.the-senior-lead-is-the-final-word.md) holds that ranking and the record of which recorded answers his ruling left standing. **Every rule under this decision reaches that record from here, which is why not one of them repeats it:** a reader following a rule's own `decision:` key arrives on this page, and this paragraph is the next step. His answer rows carry the same `pm:` alias as hers.

The prototype (`proto:`) may name screens, controls, what starts an action, and screen text. What it does is a question for the PM, with the prototype's way as the recommended option. Check K67 blocks a decided rule that quotes only the prototype.

**Why `changes` is empty and stays empty.** This is the floor decision — `reference: [pm]` — and seventy-five rules across the book name it, including every `decided` rule written on the `legal_*` layer. `R16` and `D2` skip a `reference:` decision for exactly this reason. A `changes` list naming the rules of one part, or the rules written most recently, would read as though the decision reached those and not the rest, which is the opposite of what a floor decision is for. `K57` is satisfied without it: a rule under this decision names it in its own `decision:` key, which is the first of the two things `K57` accepts. So a reader looking for what this decision reaches reads the `decision:` key of every rule, not a list here. Recorded on 2026-10-30, because a re-point pass was asked to add the new layer's row ids here and it would have been the wrong thing to do.
