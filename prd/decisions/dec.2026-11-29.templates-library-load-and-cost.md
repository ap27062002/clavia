---
id: dec.2026-11-29.templates-library-load-and-cost
kind: decision
title: Publish and keep the library: 5 people at once, 50 calls a day, a call under 0.1 cent
status: agreed
---

# Publish and keep the library: 5 people at once, 50 calls a day, a call under 0.1 cent

## 1. Question
An engineer needs these numbers before picking a design. The book asked: How many people publish, archive, restore, delete or clone templates at once, how many times a day, and what may one such call cost? Each writes the template row, and Publish also writes a version and checks every published name. The request gives no number.

## 2. Choice

```decision
id: dec.2026-11-29.templates-library-load-and-cost
question: How many people publish, archive, restore, delete or clone templates at once, how many times a day, and what may one such call cost?
options: [5 people at once, 50 calls a day, a call under 0.1 cent; 20 people at once, 500 calls a day, a call under 0.5 cent]
chosen: 5 people at once, 50 calls a day, a call under 0.1 cent
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "5 people at once, 50 calls a day, a call under 0.1 cent"
door: two-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.feat-templates-library-load-and-cost]
changes: [feat.templates-library, target.templates-library-load, cost.templates-library-call]
may_change_if: the first month's use is far from these numbers
```

## 3. Why
Vinay Khatri answered q.feat-templates-library-load-and-cost on a card on 2026-11-29, taking the recommended option. The numbers are target.templates-library-load and
cost.templates-library-call on goals-duties-cost.md, and feat.templates-library names them under its Targets.
