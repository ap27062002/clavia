---
id: dec.2026-11-02.playbooks-depth
kind: decision
title: All four Playbooks features are written at full depth
status: agreed
---

# All four Playbooks features are written at full depth

## 1. Question
Four Playbooks features are in. Depth decides how much the book answers for each. Small is the happy path only. Medium adds the refusals and the links. Full answers every case for every action.

## 2. Choice

```decision
id: dec.2026-11-02.playbooks-depth
question: How deep should each of the four Playbooks features be written?
options: [full for all four; full for build, publish and delete, medium for the list; medium for all four]
chosen: full for all four
reason: the PM chose it in chat on 2026-11-02, pm:answers.md "full for all Playbooks features, so every action answers every case". A playbook decides what reviewers accept in a contract, and its delete and publish cannot be taken back once a review uses them.
door: two-way
decided_by: Saumya Pandey
date: 2026-11-02
answers: [q.playbook-depth]
changes: [feat.playbooks-list, feat.playbooks-build, feat.playbooks-publish, feat.playbooks-archive-and-delete]
may_change_if: the first release needs the list sooner than full depth allows
```

## 3. Why
Every action page in part-2-playbooks answers not allowed, not found, bad input, two people at once, a half-done step and a deleted linked item. Each feature page carries `depth: full` in its front matter.
