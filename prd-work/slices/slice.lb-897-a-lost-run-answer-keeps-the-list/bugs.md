---
slice: slice.lb-897-a-lost-run-answer-keeps-the-list
kind: bugs
skill_version: git:c887d863 files:882d9a07
---

# Bugs: slice.lb-897-a-lost-run-answer-keeps-the-list

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.gateway-answer-replaced-the-clause-list | dev-loop | On QA, a run longer than about 4 minutes (RUN_TIMEOUT_MS) hit a gateway that answered 502, 503 or 504 with its own HTML page; the pane took that answer as the run failing, so the whole list, Added cards and their Undo too, was replaced by "Couldn't run the playbook: <html><head><title>504 Gateway Time-out…"; a 58-clause run took 6 to 7 minutes and the pane gave up at 4 while the run went on | request | code | book is right: legal-document.run-playbook.r.the-pane-shows-words-states; missed by write-proofs [proof.a-run-that-fails]: that proof row turns the analysis automation off, a definite error with a real reason in words; it never ran a gateway's own HTML page as the automation's answer, and never ran a playbook long enough to outlive the pane's own RUN_TIMEOUT_MS wait, so neither of this bug's two causes had a proof before QA hit both | n/a | todo.818108 |

## Out of slice
The backend side of LB-897 (why a run longer than about 4 minutes reaches the gateway at all,
rather than finishing inside it) is out of this slice: it is the agent team's work, and Naman
Kumar is also assigned on LB-897. This slice only stops the pane from showing a lost gateway
answer as a failure and stops it giving up before a real long run is done; it does not make the
run itself finish any faster.
