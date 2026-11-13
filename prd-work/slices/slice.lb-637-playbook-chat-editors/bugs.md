---
id: bugs.lb-637-playbook-chat-editors
slice: slice.lb-637-playbook-chat-editors
skill_version: git:a264ba28 files:829bc25f
---

# Bugs found during slice.lb-637-playbook-chat-editors

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.shared-playbook-chat-gives-no-edit | S1 | A person the playbook's chat was shared with could not edit the playbook, whatever their role on the chat: the screens let the owner alone (QA, Atlas LB-637) | request | code | book is right: obj-lb-playbook.r.editors-are-the-owner-and-chat-openers; missed by scan-gaps rule-differs rows: the decided editors rule said chat openers edit while its own quote showed the code let the owner alone, and no gap row or ticket carried that difference to the code | chg.2026-11-13.lb-637-playbook-chat-editors | proof.playbook-chat-contributor-edits-commenter-reads |
