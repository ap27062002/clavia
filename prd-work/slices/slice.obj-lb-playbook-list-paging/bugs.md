---
id: bugs.obj-lb-playbook-list-paging
slice: slice.obj-lb-playbook-list-paging
skill_version: git:none files:e3b0c442
---

# Bugs found during slice.obj-lb-playbook-list-paging

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.list-not-ok-answers-not-decided | S1 | the list shows a fixed sentence for a refused read, a dash for a failed count, short counts as true past 300 rows, and takes an answer with no status as success; the book writes these as today's answers | fe:clavia/playbooks/PlaybooksListScreen.tsx "render: (p) => p.clauseCount ?? '—'," | book | write-prd action-page-writer: K72 accepted a piece-fails n/a that only describes today's behaviour, with no decided rule for a refused, failed or cut read | chg.2026-11-03.playbooks-list-not-ok-answers | todo.42 |
