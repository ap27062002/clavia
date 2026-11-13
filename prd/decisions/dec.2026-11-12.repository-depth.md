---
id: dec.2026-11-12.repository-depth
kind: decision
title: All four Repository features are written at full depth
status: agreed
---

# All four Repository features are written at full depth

## 1. Question
Four Repository features are in: find a signed document, add signed documents, read and correct one document, and download and delete. Depth decides how much the book answers for each. Small is the happy path only. Medium adds the refusals and the links. Full answers every case for every action.

## 2. Choice

```decision
id: dec.2026-11-12.repository-depth
question: How deep should each of the four Repository features be written?
options: [full for all four; full for Add and Download-and-delete, medium for Find and Details; medium for all four]
chosen: full for all four
reason: Hitansh Chandra answered at the plan check in chat on 2026-11-12, pm:request-2026-11-12-repository.md "Full for all four". The Repository is the record of what was signed, and a delete or an erase there cannot be taken back.
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: [q.repository-depth]
changes: [feat.repository-list, feat.repository-add, feat.repository-details, feat.repository-download-and-delete]
may_change_if: the first release needs the list sooner than full depth allows
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). Every action page in part-6-vault answers not allowed, not found, bad input, empty input, two people at once, a half-done step and a deleted linked item. Each feature page carries `depth: full` in its front matter.
