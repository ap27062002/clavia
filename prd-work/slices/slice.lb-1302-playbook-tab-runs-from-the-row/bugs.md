---
slice: slice.lb-1302-playbook-tab-runs-from-the-row
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.playbook-tab-pick-read-as-a-step | S1 | The Playbook tab's rule (legal-document.run-playbook.r.the-pane-shows-words-states) said the pane shows, before a run, the chosen playbook's clauses with the line "These are the playbook’s clauses. Run it to check your document against them." and Run — a step between picking a playbook and running it. The pane has no such step: each playbook's row carries its own Run and starts that playbook's run at once (fe:review/parts/PlaybookRow.tsx "label: 'Run'"), and the line and its Run are drawn only for a playbook on show with nothing scored (fe:review/PlaybookReviewScreen.tsx "isNotRunYet && !session.runFailure"). Atlas LB-1302, "The Playbook tab starts a run at once and skips the line before it". The book was wrong; engineering kept Run on each row and dropped the step from the book, with no code change | fe:review/parts/PlaybookRow.tsx "label: 'Run'" | book | write-prd action-page-writer: it wrote the rule's "before a run" state from the Word add-in's words and the prototype's three running steps, and never asked what starts a run in our own pane, where the playbook list's own rows carry Run (fe:review/parts/LibraryList.tsx "every published playbook"); no check compared a state rule's "before a run" step with the control the started_from rows name (screen.request-doc-playbook.run sat "beside the line", while the code puts it on the row) | chg.2026-11-29.playbook-tab-runs-from-the-row | proof.before-the-first-run |
