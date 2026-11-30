---
id: dec.2026-11-30.the-link-name-box-keeps-a-dash-while-typing
kind: decision
title: The link name box may show a dash at the end while typing, and Publish trims it
status: agreed
---

# The link name box may show a dash at the end while typing, and Publish trims it

## 1. Question
A QA case on Atlas LB-1296 asked whether the link name box on the Publish dialog should be allowed to
keep a `-` at the end while the owner is typing, or whether every dash at the end must leave at once
as the name is made. The book's rule said "drop dashes at the start and, when it is set, at the end",
which does not say which moment sets the name, so both readings stood.

## 2. Choice

```decision
id: dec.2026-11-30.the-link-name-box-keeps-a-dash-while-typing
question: May the link name box show a dash at the end while the owner is typing, or must every dash at the end leave at once?
options: [the box may show a dash at the end while a name is typed, and Publish trims it, so the name that is written carries no dash at the end; every dash at the end leaves the box the moment it is typed]
chosen: the box may show a dash at the end while a name is typed, and Publish trims it, so the name that is written carries no dash at the end
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1296: keep option A. A dash at the end is an ordinary step of typing a name like vendor-msa, so the box keeps it and the moment that sets the name takes it away; the code already does this, so only the book's wording changes.
door: two-way
decided_by: Harshal Kotti (engineering), 2026-11-30
date: 2026-11-30
answers: []
changes: [obj-lb-playbook.set-link-name.r.the-link-name-shape]
may_change_if: the PM wants the dash at the end taken out of the box while it is typed, which is a change to the field's own typing behaviour
```

## 3. Why
The rule already said a dash at the end is dropped "when it is set"; what it never said is which moment
sets the name. Engineering's answer is that typing does not: the box may show the dash while a name is
being made, and the moment the name is set — Publish — trims it, so the name that is written onto the
playbook carries none. Nothing is stored differently, nothing is deleted, nothing is sent and nobody's
permissions change: it is a wording decision, so it is two-way and no PM answer is needed.

The code already does exactly this: the box keeps the typed dash
(`fe:data/playbookAccess.ts "A dash at the end is kept while"`), and the committed name drops it
(`fe:data/playbookAccess.ts "return name.replace(/-+$/, '')"`), which the Publish dialog's own commit
uses (`fe:clavia/playbooks/PublishPlaybookDialog.tsx "const committed = linkCandidate(raw) || defaultName"`).
So this carries no code change; the row
`obj-lb-playbook.set-link-name.r.the-link-name-shape` gains the one line that says it.

Atlas LB-1296, decided by engineering on 2026-11-30 (Harshal Kotti), no PM question left open.
