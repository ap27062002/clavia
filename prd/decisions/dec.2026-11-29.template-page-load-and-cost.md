---
id: dec.2026-11-29.template-page-load-and-cost
kind: decision
title: Read and change one template: 50 people at once, 2000 opens a day, an open under 0.1 cent
status: agreed
---

# Read and change one template: 50 people at once, 2000 opens a day, an open under 0.1 cent

## 1. Question
An engineer needs these numbers before picking a design. The book asked: How many people have a template page open at once, how many times a day is one opened, and what may one open cost? The page reads the wording, the fields, the details, the activity lines and the version list, and saves typing a moment after it stops. The request gives no number.

## 2. Choice

```decision
id: dec.2026-11-29.template-page-load-and-cost
question: How many people have a template page open at once, how many times a day is one opened, and what may one open cost?
options: [50 people at once, 2000 opens a day, an open under 0.1 cent; 300 people at once, 20000 opens a day, an open under 0.5 cent]
chosen: 50 people at once, 2000 opens a day, an open under 0.1 cent
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "50 people at once, 2000 opens a day, an open under 0.1 cent"
door: two-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.feat-template-page-load-and-cost]
changes: [feat.template-page, target.template-page-load, cost.template-page-open]
may_change_if: the first month's use is far from these numbers
```

## 3. Why
Vinay Khatri answered q.feat-template-page-load-and-cost on a card on 2026-11-29, taking the recommended option. The numbers are target.template-page-load and
cost.template-page-open on goals-duties-cost.md, and feat.template-page names them under its Targets.
