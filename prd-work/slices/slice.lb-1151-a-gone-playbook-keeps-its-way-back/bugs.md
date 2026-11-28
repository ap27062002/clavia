---
slice: slice.lb-1151-a-gone-playbook-keeps-its-way-back
kind: bugs
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs: slice.lb-1151-a-gone-playbook-keeps-its-way-back

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.gone-playbook-has-no-way-out | check-today | A playbook that is not there, opened full screen at /playbooks/<key>, showed only "This playbook no longer exists." with no canvas header, so there was no Back to Playbooks and no Close (the failed-read page too). Found by the automated QA run of 2026-11-28, case qa.flow.chat-canvas.never-made-key-says-gone, filed as LB-1151 | gap | code | book is right: canvas.close.t.back | n/a | n/a |
