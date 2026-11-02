---
id: dec.fixture.widget-in-use-live
kind: decision
title: Fixture decision for widget in-use, decided after the gap row was written
status: agreed
---

# Fixture decision for widget in-use (planted: the live wording differs from gaps.json)

## 1. Question
The open question on `slice.widget-delete`.

## 2. Choice

```decision
id: dec.fixture.widget-in-use-live
question: q.widget-delete-in-use
options: [Block the delete and name every holder of the widget., Allow the delete anyway]
chosen: Block the delete and name every holder of the widget.
reason: fixture -- this wording is deliberately not a byte-for-byte match of the gap row's
  target_says, to prove pm_question_for reads this file and not the gap row once a decision
  exists
door: one-way
decided_by: jordan@example.com
date: 2026-10-19
answers: [q.widget-delete-in-use]
```
