---
id: dec.2026-11-29.template-extract-load-and-cost
kind: decision
title: Extract from signed contracts: 3 runs at once, 10 contracts a run, 20 runs a day, a run under 2 dollars
status: agreed
---

# Extract from signed contracts: 3 runs at once, 10 contracts a run, 20 runs a day, a run under 2 dollars

## 1. Question
An engineer needs these numbers before picking a design. The book asked: How many extracts run at once, how many signed contracts go into one, how many a day, and what may one run cost? Each contract is read, maybe with text recognition, checked for signatures and paper, grouped and compared clause by clause, then researched against market samples and the law. The request gives no number.

## 2. Choice

```decision
id: dec.2026-11-29.template-extract-load-and-cost
question: How many extracts run at once, how many signed contracts go into one, how many a day, and what may one run cost?
options: [3 runs at once, 10 contracts a run, 20 runs a day, a run under 2 dollars; 10 runs at once, 50 contracts a run, 100 runs a day, a run under 10 dollars]
chosen: 3 runs at once, 10 contracts a run, 20 runs a day, a run under 2 dollars
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "3 runs at once, 10 contracts a run, 20 runs a day, a run under 2 dollars"
door: two-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.feat-template-extract-load-and-cost]
changes: [feat.template-extract, target.template-extract-load, cost.template-extract-run]
may_change_if: the first month's use is far from these numbers
```

## 3. Why
Vinay Khatri answered q.feat-template-extract-load-and-cost on a card on 2026-11-29, taking the recommended option. The numbers are target.template-extract-load and
cost.template-extract-run on goals-duties-cost.md, and feat.template-extract names them under its Targets.
