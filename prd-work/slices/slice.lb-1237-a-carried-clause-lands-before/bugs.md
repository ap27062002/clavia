---
slice: slice.lb-1237-a-carried-clause-lands-before
kind: bugs
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs: slice.lb-1237-a-carried-clause-lands-before

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.carried-clause-lands-after | S1 | a clause carried in the sheet and put down on the lower half of a clause, or after the sheet moved under the hand, landed after that clause, not just before it (LB-1237, QA run 2026-11-28) | fe:clavia/playbooks/PlaybookView.tsx "return d.y < r.top + r.height / 2" | code | book is right: obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | n/a | n/a |
