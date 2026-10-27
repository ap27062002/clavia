---
id: dec.fixture.widget-privacy-agent
kind: decision
title: Fixture decision for widget history, picked by an automated step
status: agreed
---

# Fixture decision for widget history (planted: decided_by is "agent", not a named person)

## 1. Question
The open question on `slice.widget-privacy`.

## 2. Choice

```decision
id: dec.fixture.widget-privacy-agent
question: q.widget-privacy-masked
options: [mask the owner's email, keep the owner's email in history]
chosen: mask the owner's email
reason: fixture -- decided_by is deliberately "agent" under a blanket delegation, never
  reviewed by a named person
door: one-way
decided_by: agent
date: 2026-10-19
answers: [q.widget-privacy-masked]
```
