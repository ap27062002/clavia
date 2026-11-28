---
slice: slice.lb-1278-sort-by-the-shown-name
kind: bugs
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs: slice.lb-1278-sort-by-the-shown-name

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.name-sort-puts-untitled-first | S1 | The Playbooks list's Name sort ordered by the stored name, empty for a playbook with no name, while the Name column shows "Untitled playbook", so Name ascending put every untitled row first (LB-1278, caught by the automated QA run of 2026-11-28, case qa.flow.playbooks-list.sort-by-name) | fe:clavia/playbooks/PlaybooksListScreen.tsx "label: 'Name'," | code | book is right: screen.playbooks-list-screen.sort | n/a | n/a |
