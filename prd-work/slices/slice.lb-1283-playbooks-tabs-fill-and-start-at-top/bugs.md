---
id: bugs.lb-1283-playbooks-tabs-fill-and-start-at-top
slice: slice.lb-1283-playbooks-tabs-fill-and-start-at-top
skill_version: git:9f4621e8a files:882d9a07
---

# Bugs found during slice.lb-1283-playbooks-tabs-fill-and-start-at-top

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.lb-1283-tab-switch-keeps-the-scroll | S1 | Switching a Playbooks tab changed the tab and left the page's scroller where the last tab was scrolled to, and the book never said what a chosen tab looks like or where the list stands after a switch, so the QA case qa.ui.playbooks-list.transition-tab-switch was the only statement of either (Atlas LB-1283, QA run 2026-11-28) | fe:clavia/playbooks/PlaybooksListScreen.tsx "onTabChange={setTab}" | book | write-prd action-page-writer: the screens rows named the tabs and their counts and never wrote what a chosen tab looks like, and the list's own paging rule said what the tabs narrow and never where the list stands after one is pressed | chg.2026-11-29.lb-1283-playbooks-tabs-fill-and-start-at-the-top | todo.839356 |
