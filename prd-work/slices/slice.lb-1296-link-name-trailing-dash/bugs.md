---
slice: slice.lb-1296-link-name-trailing-dash
kind: bugs
---

# Bugs: slice.lb-1296-link-name-trailing-dash

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.link-name-shape-never-says-the-moment | S1 | The link name rule said dashes at the end are dropped "when it is set" and never said which moment sets the name, so whether the box may show a `-` at the end while the owner types was left to the reader. Atlas LB-1296 was filed as an open question on that alone. Engineering decided on 2026-11-30 (Harshal Kotti): the box may show it while typing and Publish trims it, which is what the code already does. | fe:data/playbookAccess.ts "A dash at the end is kept while" | book | write-prd action-page-writer: it wrote the link name's shape — lower case, single dashes, cut at 40 — and the moment it is written, but never said what the box shows while the name is being made, so the one state a person actually sees while typing was left unstated | chg.2026-11-30.lb-1296-link-name-trailing-dash | todo.359377 |

Kind of miss: a rule about a value the app normalises says what the value becomes when it is set, and
never says what the field shows while the value is still being typed.
