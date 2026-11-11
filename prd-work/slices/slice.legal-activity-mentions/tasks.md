---
id: tasks.legal-activity-mentions
kind: tasks
slice: slice.legal-activity-mentions
change: chg.2026-11-05.mentions-is-a-list-of-people
planned_by: lb-325 dev agent
status: done
---

# Tasks: slice.legal-activity-mentions

| id | what | rows | side | entity | order | state |
|---|---|---|---|---|---|---|
| t.01 | Back up and check the 34 text rows | legal-activity.f.mentions | backend | legal_activity | 1 | done |
| t.02 | `mentions` as a list of `{userId, name}`; declare `who.onBehalfOf` (v2 → v5); convert rows | legal-activity.f.mentions, legal-activity.f.who | backend | legal_activity | 2 | done on UAT |
| t.03 | List Activity (gated) v6 on the typed columns, deployed | legal-activity.f.mentions | backend | 6ae7293a2d67f044dba61625 | 3 | done, deployed |
| t.04 | Test rows m1, m2 (Add Note) and la1 (List Activity) | legal-activity.legal-intake-add-note | test | tests/automations/ | 4 | written |
| t.05 | Book: field rows, decision pages, answer rows, findings | chg.2026-11-05.mentions-is-a-list-of-people | book | prd/ | 0 | done |
| t.06 | Personal mark (`piiFields`) | legal-activity.conflict.mentions-is-a-list-of-people | backend | legal_activity | — | open: q.legal-activity-mentions-pii-marker |
