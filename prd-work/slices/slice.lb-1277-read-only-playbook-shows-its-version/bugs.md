---
id: bugs.lb-1277-read-only-playbook-shows-its-version
slice: slice.lb-1277-read-only-playbook-shows-its-version
---

# Bugs found during slice.lb-1277-read-only-playbook-shows-its-version

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.lb-1277-a-read-only-playbook-shows-no-version | S1 | A playbook opened read-only showed no version mark in its header, so a reader who is not the owner could not tell which version they were reading, and the Playbooks list's Clauses figure counted every clause row of the playbook rather than the clauses of the published version that reader may open, so the figure and the Version cell on one row could name two different versions (Atlas LB-1277, QA run 2026-11-28, case qa.flow.playbooks-list.open-anothers-published-row-shows-published) | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const readOnlyVersion = latest ? null : viewedVersionNumber({ index: current, versions, fallback: row ? listedVersionNumber(row) : 1 })" | book | write-prd action-page-writer: the canvas rule said which version a person is shown and never that the canvas names it on the screen, and the list's figures rule said a row shows its clause count without saying whose clauses those are for a row that is not the reader's own | chg.2026-11-29.lb-1277-read-only-playbook-shows-its-version | todo.398984 |
