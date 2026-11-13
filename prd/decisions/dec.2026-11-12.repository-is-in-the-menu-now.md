---
id: dec.2026-11-12.repository-is-in-the-menu-now
kind: decision
title: The Repository is in the rail now
status: agreed
---

# The Repository is in the rail now

## 1. Question
LB-573 (chg.2026-11-11.lb-573-sign-out-and-phase-menu) hid the Vault from the rail for this phase, with Templates, Agents, Contracts and Projects. The Repository replaces the Vault. Is it shown now, or hidden with the others?

## 2. Choice

```decision
id: dec.2026-11-12.repository-is-in-the-menu-now
question: Should the Repository be in the rail now, although LB-573 hid the Vault for this phase?
options: [yes, add it now, for Legal roles only; no, keep it hidden with the other later sections]
chosen: yes, add it now, for Legal roles only
reason: Hitansh Chandra answered in chat on 2026-11-12, pm:request-2026-11-12-repository.md "Yes, add it now". Only Legal roles see it: pm:request-2026-11-12-repository.md "Non-legal Admin, Senior, Junior" do not.
door: two-way
decided_by: Hitansh Chandra
date: 2026-11-12
answers: []
changes: [screen.rail, feat.repository-list.scope.menu-item, legal-repository-document.r.where-the-repository-sits]
may_change_if: the first release has to ship without the Repository
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-12, in the request's own answer sections (pm:request-2026-11-12-repository.md). This reverses LB-573 for this one item. Templates, Agents, Contracts and Projects stay hidden. The rail row screen.rail is part-1's, and its owner changes it under this decision (the change note lists it as changed). Where the item sits and its address are the answered two-way question q.legal-repository-route-and-rail-place, carried by the rule legal-repository-document.r.where-the-repository-sits.
