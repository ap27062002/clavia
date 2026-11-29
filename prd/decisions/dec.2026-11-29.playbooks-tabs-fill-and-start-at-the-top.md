---
id: dec.2026-11-29.playbooks-tabs-fill-and-start-at-the-top
kind: decision
title: The Playbooks list's tabs are filled pills with no line under them, and a switch of tab starts the list at its first row
status: agreed
---

# The Playbooks list's tabs are filled pills with no line under them, and a switch of tab starts the list at its first row

## 1. Question
The automated QA run of 2026-11-28 filed Atlas LB-1283 from the case
qa.ui.playbooks-list.transition-tab-switch: its expected row said the tab underline moves to the
pressed tab with a transform transition and the rows redraw once, from the top. What the app draws
is a filled pill on the chosen tab and no line at all, and the list keeps the page's scroll where
the last tab left it. The book said nothing about the shape of a tab on this list, and nothing about
where the list stands after a switch, so the QA case was the only statement of either.

## 2. Choice

```decision
id: dec.2026-11-29.playbooks-tabs-fill-and-start-at-the-top
question: On the Playbooks list, what does the chosen tab look like, and where does the list stand after a switch of tab?
options: [the chosen tab is a filled pill and no line is drawn under it, and every switch of tab starts the list again at its first row (recommended); a line slides under the chosen tab, and the list keeps where the last tab was scrolled to]
chosen: the chosen tab is a filled pill and no line is drawn under it, and every switch of tab starts the list again at its first row
reason: Harshal Kotti decided this for engineering on 2026-11-29, on Atlas LB-1283: keep the filled tab shape with no line under it, and take the list back to its first row on every tab switch, since a new tab shows other rows. The book said neither, and the app already draws the filled pill, so the shape is kept and the list gains the start at its top (the Intake list starts at the top of its view the same way, legal-request.r.the-intake-list-loads-in-three-reads)
door: two-way
decided_by: engineering
date: 2026-11-29
answers: []
changes: [obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time, obj-lb-playbook.x.a-tab-switch-starts-at-the-top]
may_change_if: the PM asks for the enterprise chat's sliding line under the chosen tab, or for the list to keep its scroll across a switch of tab
```

## 3. Why
Neither row is a one-way door: what a tab looks like and where a list stands are screen behaviour,
nothing is stored, nothing is sent to anybody, and either pick can be swapped for the other by a
code change with no loss. The shape half is already what the code draws
(fe:clavia/clavia.css ".pb-tab-bar { display: none; }"), so the app follows it today and no line is
built; the start-at-the-top half is what the list gains, and the Intake list already behaves that way
after its filters are cleared (legal-request.r.the-intake-list-loads-in-three-reads).
