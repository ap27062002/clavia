---
slice: slice.lb-1711-extract-context-hint
kind: bugs
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.extract-context-hint-names-the-playbook | S1 | The Extract dialog's Context box showed the hint 'e.g. Prefer our playbook where they differ', the prototype's example, though the book replaced it because templates use no playbooks; the QA run 2026-12-01-1051 caught it | fe:clavia/templates/chat/FileDialog.tsx "'e.g. Prefer our playbook where they differ'" | code | book is right: screen.extract-contracts-dialog.context | n/a | n/a |
