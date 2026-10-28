---
id: hard-parts.slice.label-untag-all
kind: hard-parts
slice: slice.label-untag-all
change: chg.2026-10-18.task-fixture
status: done
---

# Hard parts: slice.label-untag-all

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 1 |
| code | the code of the touched actions | finders/code.md | 1 |
| reference | the reference product docs | finders/reference.md | 1 |
| findings | the findings file | finders/findings.md | 1 |
| scale | read limits in the code (limits.md) | finders/scale.md | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.untag-past-500 | the untag read stops at 500 tasks, so labels on later tasks stay | the fix must page through every task | scale.1, reference.1 | app:server.py:3 "limit=500" | label.delete~task.l.labels | kept |
| hp.untag-reads-500 | label delete reads only 500 tasks | same bug seen twice | scale.2 | app:server.py:3 "limit=500" | same as hp.untag-past-500 | merged |
| hp.tag-during-untag | a task tagged during the untag pass keeps the dead label | read and delete are not held together | code.1 | app:server.py:3 "limit=500" | label.delete.k.same-time | kept |
| hp.kind-change-filters | a label kind change changes what task filters find | task.l.labels depends on label.f.kind | book.1 | task.l.labels | label.update~task.l.labels | kept |
| hp.done-row-copies-email | done history rows copy the assignee email | the history row is in scope and must stop copying it | findings.1 | findings:for-the-owner.md:5 "Done history rows copy the assignee email" | task.complete~task.history.events | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.done-row-copies-email |
| Scale and read limits | hp.untag-past-500 |
| Abuse | does not apply: no outside caller can reach label delete in this app |
| Who may do it | does not apply: the change does not touch who may delete a label |
| How it reaches people | does not apply: untagging sends nothing to anyone |
| Links to other things | hp.kind-change-filters |
| History that must survive a delete | hp.done-row-copies-email |
| People part way through | does not apply: label delete reaches no person part way through |
| Different behaviour per kind | hp.kind-change-filters |
| Two things at the same time | hp.tag-during-untag |
| A trigger or timer that runs twice | does not apply: the fires-again row in cases.md covers the only trigger |
| Old data and the move to the new rule | does not apply: tasks already untagged need nothing moved |
