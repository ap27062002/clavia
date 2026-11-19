---
id: bugs.lb-927-repo-group-icons
slice: slice.lb-927-repo-group-icons
skill_version: git:746d10f0 files:882d9a07
---

# Bugs found during slice.lb-927-repo-group-icons

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.repository-group-header-and-file-icons-mismatch | S1 | grouped by Counterparty or Type, the group header's building or layers picture was a thin 24px glyph (stroke 1.25) while each row's DOC or PDF tile was the shared 24 x 29 tile, so headers and rows looked mismatched (LB-927) | fe:clavia/repository/RepositoryListScreen.tsx "const GroupKindIc = ({ by }: { by: RepositoryGroupBy \| '' }) =>" | code | book is right: legal-repository-document.r.a-group-header-says-its-name-and-count | n/a | n/a |
