---
id: dec.2026-11-11.every-version-editable-depth
kind: decision
title: Every version of a document is editable is written at full depth
status: agreed
---

# Every version of a document is editable is written at full depth

## 1. Question
The book asked how deep to write every version of a document is editable (feat.every-version-editable): small, medium or full. It changes stored data, approvals, signing and delete.

## 2. Choice

```decision
id: dec.2026-11-11.every-version-editable-depth
question: How deep should every version of a document is editable be written?
options: [full for every action it changes (recommended); medium: the happy path, who may, signing and approvals, with the rest answered as the questions close; small, the happy path only]
chosen: full for every action it changes
reason: pm:answers.md "full for every action it changes"
door: two-way
decided_by: Sujal Aggarwal
date: 2026-11-11
answers: [q.every-version-editable-depth]
changes: [feat.every-version-editable]
may_change_if: the PM wants the feature written at a smaller depth
```

## 3. Why
Sujal Aggarwal, who owns the feature's depth (write-prd: the person picks depth), chose full in chat on 2026-11-11, the recommended option and its default. The feature page carries `depth: full`, so its questions at both levels, main and edge, are open for the PM, and every action it changes is written with every case.
