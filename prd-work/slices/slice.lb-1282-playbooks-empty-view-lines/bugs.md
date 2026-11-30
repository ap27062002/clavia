---
slice: slice.lb-1282-playbooks-empty-view-lines
kind: bugs
---

# Bugs: slice.lb-1282-playbooks-empty-view-lines

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.playbooks-empty-view-second-lines | S1 | The Playbooks list drew a second line under each of its four empty titles, and the Intake list drew its own empty titles and lines, and no book row held either set of words, so the words reached the screen with no PM answer or decision behind them (Atlas LB-1282, found by the QA run of 2026-11-28, case qa.ui.playbooks-list.empty-state-body-words) | fe:clavia/playbooks/PlaybooksListScreen.tsx "const emptyLabel =" | book | write-prd action-page-writer: the Playbooks list's Empty bullet was written from the code's four titles and stopped there, so the line the code draws under each title was never written down, and the Intake list's screen row named only where the screen sits | chg.2026-11-30.playbooks-empty-view-second-lines | proof.playbook-list-empty-views-second-lines |