---
id: dec.2026-11-26.templates-is-in-the-menu-now
kind: decision
title: Templates is in the rail now, for everyone
status: agreed
---

# Templates is in the rail now, for everyone

## 1. Question
LB-573 (its change note of 11 Nov) hid Templates from the rail for this phase. The request puts it back. Is it shown now, and to whom?

## 2. Choice

```decision
id: dec.2026-11-26.templates-is-in-the-menu-now
question: LB-573 (its change note of 11 Nov) hid Templates from the rail for this phase. The request puts it back. Is it shown now, and to whom?
options: [yes, between Playbooks and Intake, for everyone signed in; yes, for Legal roles only; no, keep it hidden this phase]
chosen: yes, between Playbooks and Intake, for everyone signed in
reason: The request says so in its own words, pm:request-2026-11-26-templates.md "(The PRD today hides Templates this phase; that rule is lifted.)", and pm:request-2026-11-26-templates.md "is a top-level navigation item, between Playbooks and Intake, shown to **everyone** signed in."
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-26
answers: []
changes: [screen.rail, screen.templates-list, chat-thread.r.a-hidden-section-address-opens-new-chat, feat.templates-list.scope.menu-item]
may_change_if: the first release has to ship without Templates
```

## 3. Why
This lifts LB-573 for Templates alone; Agents, Contracts and Projects stay hidden. Everyone sees the item because everyone may see and use a published template. The rail row is part 1's, and its writer changed it under this page.
