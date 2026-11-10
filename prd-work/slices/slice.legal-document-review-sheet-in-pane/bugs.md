---
id: bugs.legal-document-review-sheet-in-pane
slice: slice.legal-document-review-sheet-in-pane
---

# Bugs found during slice.legal-document-review-sheet-in-pane

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.review-sheet-over-page | S1 | View playbook clause and Run a playbook opened across the whole browser window, not in the side pane | fe:review/parts/ReviewSheet.tsx "word-rv-sheet word-review-portal" | code | book is right: legal-document.run-playbook.r.the-pane-shows-words-states | n/a | n/a |
