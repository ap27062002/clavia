---
slice: slice.lb-1418-gate-side-view-steps-aside
kind: bugs
---

# Bugs: slice.lb-1418-gate-side-view-steps-aside

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.narrow-rule-says-nothing-about-a-page-in-the-conversation-place | S1 | The rule canvas.r.on-a-narrow-window-it-covers-the-conversation said what the canvas takes below 1000 px and never said what happens to a page drawn in the conversation's own column — the playbook chat gate, the no-access page, the loader, the page that says the chat could not be checked. The code gave that column no width, so the gate's heading, its sentence and Clone were behind the docked side view (Atlas LB-1418, QA run 2026-11-28, qa.ui.playbooks-archive-and-delete.gate-narrow). Engineering decided it on 2026-11-30 (Harshal Kotti): the page keeps the whole main area, the side view steps aside, and the gate closes the side view | fe:clavia/clavia.css "grid-template-columns: 0 0 minmax(0, 1fr);" | book | write-prd action-page-writer: it wrote what the canvas takes from the conversation on a narrow window, one column of a three-column grid, and never wrote what the pages the chat itself draws in that column get — so the gate, its loader and the two blocked pages were left unstated and the build had nothing to follow | chg.2026-11-30.lb-1418-narrow-gate-keeps-the-main-area | proof.canvas-a-narrow-window-keeps-a-page-of-the-chat-on-screen |

Kind of miss: a rule for a narrow window says what the canvas takes there, and never says what a page
drawn in the conversation's own column does at that width.
