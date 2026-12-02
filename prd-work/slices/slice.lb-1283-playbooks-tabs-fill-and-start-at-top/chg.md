---
id: chg.2026-11-29.lb-1283-playbooks-tabs-fill-and-start-at-the-top
kind: change
title: The Playbooks list's tabs are filled pills and a switch of tab starts the list at its first row
slice: slice.lb-1283-playbooks-tabs-fill-and-start-at-top
status: open
skill_version: git:9f4621e8a files:882d9a07
---

# The Playbooks list's tabs are filled pills and a switch of tab starts the list at its first row

## 1. Why
LB-1283 (automated QA run, 2026-11-28, case qa.ui.playbooks-list.transition-tab-switch): the case
expected a tab underline that moves with a transform transition and a table scrolled back to its first
row. The app draws the chosen tab as a filled pill with the sliding bar hidden, and it kept the page's
scroll across a switch. The book named the tabs and never said what a chosen one looks like or where
the list stands after a press, so engineering decided on 2026-11-29 (Harshal Kotti): keep the filled
tab shape with no line under it, and take the list back to its first row on every tab switch. The book
is right about the shape and gains the start at the top. Recorded as
dec.2026-11-29.playbooks-tabs-fill-and-start-at-the-top, `decided_by engineering` (two-way door).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the chosen tab is a filled pill with no line under it, and a switch of tab starts the list again at its first row; status becomes decided under dec.2026-11-29.playbooks-tabs-fill-and-start-at-the-top; why: rule-differs:feat.playbooks-list.step.tab.lb-1283, d.01, t.02, t.05 |
| obj-lb-playbook.x.a-tab-switch-starts-at-the-top | added | part-2-playbooks/obj-lb-playbook/00-about.md | the example of a switch of tab, scrolled past the first rows and back at the top; why: t.02, t.05 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1283-playbooks-tabs-fill-and-start-at-the-top
why: LB-1283 — the book never said what a chosen tab looks like on the Playbooks list or where the list stands after a switch of tab; engineering kept the filled pill and wants the list back at its first row
bug: bug.lb-1283-tab-switch-keeps-the-scroll
decisions: [dec.2026-11-29.playbooks-tabs-fill-and-start-at-the-top]
added: [obj-lb-playbook.x.a-tab-switch-starts-at-the-top]
changed: [obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time · The list reads every playbook, 200 at a time, and draws 25 more as you scroll
**The system shall** read every playbook for the Playbooks list, 200 to a page, newest change first, to the total the first page states, show "Loading playbooks…" until every page answers, and draw 25 rows at a time as the person scrolls, with no line under the table that says how many, as Intake has none; the tabs, the status filter, the search and the sort all work in the browser on the whole read, so clearing them shows every playbook in it again. The chosen tab **shall** be drawn as a filled pill, with no line drawn under it, and **when** a tab is chosen **the system shall** start the list again at its first row, since the new tab shows other rows.

```example
id: obj-lb-playbook.x.a-tab-switch-starts-at-the-top
rules: [obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time]
case: filter-cleared
states: []
given:
  - Ana owns 60 playbooks and may see 40 of Priya's, so the All tab lists 100
when: Ana opens the Playbooks list, scrolls past the first 50 rows, then presses the tab "Yours"
then:
  - the "Yours" tab is drawn as a filled pill, and no line is drawn under it
  - the list shows Ana's own playbooks, at its first row, not where the All list was scrolled to
proof: none
```
