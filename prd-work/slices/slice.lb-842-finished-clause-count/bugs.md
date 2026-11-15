---
slice: slice.lb-842-finished-clause-count
kind: bugs
---

# Bugs: slice.lb-842-finished-clause-count

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.clock-estimate-not-finished-count | dev-loop | the running pill's note counted a clock estimate instead of the clauses actually finished judging | request | code | book is right: legal-document.run-playbook.r.the-pane-shows-words-states; missed by write-proofs feature mode: the progress proof only checked the count rises, so a clock estimate passed | n/a | todo.808593 |
