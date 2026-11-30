---
slice: slice.obj-lb-playbook-version-rules
kind: bugs
---

# Bugs: slice.obj-lb-playbook-version-rules

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.version-row-names-no-author | S1 | A row of the Versions list showed the version's number, its title and the day and time or Latest, and never named the person who wrote the version, so v2 read as the latest with no author (LB-1374, caught by the automated QA run of 2026-11-28, case qa.access.playbooks-publish.admin-publish-stamps-admin-as-author-r) | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{i === last ? <span className=\"ver-row-latest\">Latest</span> : at?.time}" | code | book is right: canvas.set-version.t.version-row | chg.2026-11-29.version-rows-name-their-author | n/a |