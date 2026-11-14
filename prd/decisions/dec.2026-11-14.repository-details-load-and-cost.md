---
id: dec.2026-11-14.repository-details-load-and-cost
kind: decision
title: Repository details page: 20 people at once, 1000 opens and 300 saves a day, under 0.1 cent an open or a save
status: agreed
---

# Repository details page: 20 people at once, 1000 opens and 300 saves a day, under 0.1 cent an open or a save

## 1. Question
An engineer needs these numbers before picking a design. The book asked: how many Legal users have
a details page open at once, how many field changes are saved a day, and what may one open or one
save cost? Opening the page reads one document, its custom fields and its file; a save writes one
field and Last updated, and calls no AI.

## 2. Choice

```decision
id: dec.2026-11-14.repository-details-load-and-cost
question: How many Legal users have a details page open at once, how many field changes are saved a day, and what may one open or one save cost?
options: [20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent; 100 people at once, 10000 page opens and 3000 saves a day, an open or a save under 0.5 cent]
chosen: 20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent
reason: pm:answers.md "20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent"
door: two-way
decided_by: Sujal Aggarwal
date: 2026-11-14
answers: [q.feat-repository-details-load-and-cost]
changes: [feat.repository-details, target.repository-details-load, cost.repository-details-open, cost.repository-details-save]
may_change_if: the first month's use is far from these numbers
```

## 3. Why
This carries the recommended option, with no call to an AI model: an open reads one document, its
custom fields and its file, and a save writes one field and Last updated. The numbers are
target.repository-details-load, cost.repository-details-open and cost.repository-details-save on
goals-duties-cost.md.
