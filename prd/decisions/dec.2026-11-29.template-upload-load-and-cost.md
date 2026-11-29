---
id: dec.2026-11-29.template-upload-load-and-cost
kind: decision
title: Upload templates: 5 uploads at once, 50 files a day, a file under 30 cents
status: agreed
---

# Upload templates: 5 uploads at once, 50 files a day, a file under 30 cents

## 1. Question
An engineer needs these numbers before picking a design. The book asked: How many uploads run at once, how many files a day, and what may one file cost? Each file is read, maybe converted or read with text recognition, typed, grouped, marked for blanks, and checked against market samples and the law for Things to look at. The request gives no number.

## 2. Choice

```decision
id: dec.2026-11-29.template-upload-load-and-cost
question: How many uploads run at once, how many files a day, and what may one file cost?
options: [5 uploads at once, 50 files a day, a file under 30 cents; 20 uploads at once, 500 files a day, a file under 1 dollar]
chosen: 5 uploads at once, 50 files a day, a file under 30 cents
reason: Vinay Khatri on a card, 2026-11-29, pm:answers.md "5 uploads at once, 50 files a day, a file under 30 cents"
door: two-way
decided_by: Vinay Khatri
date: 2026-11-29
answers: [q.feat-template-upload-load-and-cost]
changes: [feat.template-upload, target.template-upload-load, cost.template-upload-file]
may_change_if: the first month's use is far from these numbers
```

## 3. Why
Vinay Khatri answered q.feat-template-upload-load-and-cost on a card on 2026-11-29, taking the recommended option. The numbers are target.template-upload-load and
cost.template-upload-file on goals-duties-cost.md, and feat.template-upload names them under its Targets.
