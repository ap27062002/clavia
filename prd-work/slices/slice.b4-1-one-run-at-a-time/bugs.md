---
slice: slice.b4-1-one-run-at-a-time
kind: bugs
skill_version: git:c887d863 files:882d9a07
---

# Bugs: slice.b4-1-one-run-at-a-time

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.second-run-silently-dropped-the-first | dev-loop | With "QA Cority - Pilatus 15Nov" running (0 of 19), the "Run a playbook" sheet's dropdown still offered Run on every playbook and Re-run on the current one; running "Cority – Mutual NDA" started a new run and silently dropped the Pilatus one, which went on on the server; back on Pilatus it showed Run and restarted from 0 of 19 | request | code | book is right: legal-document.run-playbook.r.one-run-at-a-time; missed by write-proofs [card]: proof.one-run-at-a-time-in-a-pane's own action tests Re-run on the same playbook and a second person, Ben, in his own browser pane — it never presses Run on a DIFFERENT playbook from the same pane's own "Run a playbook" picker while the first run goes, so the picker's own Run buttons on other playbooks were never exercised by the proof | n/a | todo.504872 |
