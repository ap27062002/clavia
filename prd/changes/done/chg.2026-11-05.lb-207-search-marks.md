---
id: chg.2026-11-05.lb-207-search-marks
kind: change
title: A playbook search marks what it finds and counts the matches (LB-207)
status: done
---

# A playbook search marks what it finds and counts the matches (LB-207)

## 1. Why
QA sent back LB-207 (`prd-work/pm/request-2026-11-05-lb-207-search-state.md`): the reference marks every place a search's words sit in the playbook and says "9 matches"; the playbook page only kept the clauses that hold them and said "13 of 20". The page now marks the words as the reference does, counts the matches, and moves between them with Enter and Shift+Enter. The search still writes nothing.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook-clause.r.the-sheet-counts-its-clauses | changed | part-2-playbooks/obj-lb-playbook-clause/00-about.md | the search marks the words and counts the matches |
| obj-lb-playbook-clause.x.fee-finds-two | changed | part-2-playbooks/obj-lb-playbook-clause/00-about.md | says 2 matches, and 2 of 12 on a playbook that reads only |
| screen.playbook-view.search | changed | screens/part-2-playbooks.md | marks the words; Enter and Shift+Enter move between them |

## 3. New and changed rows in full

```change
id: chg.2026-11-05.lb-207-search-marks
why: QA asked for the reference's search state, which marks the words found and counts them
decisions: []
added: []
changed: [obj-lb-playbook-clause.r.the-sheet-counts-its-clauses, obj-lb-playbook-clause.x.fee-finds-two, screen.playbook-view.search]
removed: []
```

The rows are on their pages.
