---
slice: slice.lb-1373-retry-saves-the-renamed-header
kind: bugs
---

# Bugs: slice.lb-1373-retry-saves-the-renamed-header

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-failed-header-rename-keeps-the-failed-name-and-retry-sends-nothing | S1 | A name typed in the playbook header (title menu, Rename) whose write failed stayed in the draft, so the header went on showing the new name while the playbook row still held the old one, and pressing Retry on "Couldn't rename this artifact. Try again." called the save again with nothing marked as changed, so no rename was sent and the name was stored only by a later edit somewhere else (Atlas LB-1373, QA run 2026-11-28-full, case qa.ui.playbooks-build.header-rename-fails) | gap | code | book is right: obj-lb-playbook.rename.r.a-failed-rename-says-so; missed by prove: the QA case read the header and the stored name after the failure but never pressed Retry, so a button that sends nothing passed as a failed rename that says so | n/a | n/a |
