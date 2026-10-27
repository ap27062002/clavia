---
id: dec.test.widget-privacy-bad
kind: decision
title: Fixture decision for widget privacy, wrongly decided by an agent
status: agreed
---

# Fixture decision for widget privacy (planted fault)

## 1. Question
The open question `q.widget-privacy-masked` on slice `slice.widget-privacy`.

## 2. Choice

```decision
id: dec.test.widget-privacy-bad
question: q.widget-privacy-masked
chosen: mask the owner's email
reason: fixture -- this one is wrong on purpose
door: one-way
decided_by: agent
date: 2026-10-19
answers: [q.widget-privacy-masked]
```
