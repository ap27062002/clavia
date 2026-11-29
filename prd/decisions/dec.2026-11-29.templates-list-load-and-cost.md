---
id: dec.2026-11-29.templates-list-load-and-cost
kind: decision
title: Find a template: 50 people at once, 1000 list loads a day, a load under 0.1 cent
status: agreed
---

# Find a template: 50 people at once, 1000 list loads a day, a load under 0.1 cent

## 1. Question
An engineer needs these numbers before picking a design. The book asked: How many people use the Templates list at once, how many times a day is it loaded, and what may one load cost? Everyone signed in sees Templates, the list counts each filter's values and the status view on the server for what the person may see, and it loads as the Intake list does. The request gives no number.

## 2. Choice

```decision
id: dec.2026-11-29.templates-list-load-and-cost
question: How many people use the Templates list at once, how many times a day is it loaded, and what may one load cost?
options: [50 people at once, 1000 list loads a day, a load under 0.1 cent; 300 people at once, 10000 list loads a day, a load under 0.5 cent]
chosen: 50 people at once, 1000 list loads a day, a load under 0.1 cent
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "50 people at once, 1000 list loads a day, a load under 0.1 cent"
door: two-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.feat-templates-list-load-and-cost]
changes: [feat.templates-list, target.templates-list-load, cost.templates-list-load]
may_change_if: the first month's use is far from these numbers
```

## 3. Why
Vinay Khatri answered q.feat-templates-list-load-and-cost on a card on 2026-11-29, taking the recommended option. The numbers are target.templates-list-load and
cost.templates-list-load on goals-duties-cost.md, and feat.templates-list names them under its Targets.
