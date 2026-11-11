---
id: chg.2026-11-11.lb-568-569-playbook-list
kind: change
title: The Playbooks list reads every playbook and behaves as Intake (LB-569)
status: done
---

# The Playbooks list reads every playbook and behaves as Intake (LB-569)

## 1. Why
QA reported a foot line reading "the first 200 playbooks" under a list drawing about 25 (LB-569), and Harshal Kotti asked in chat that the list behave as Intake, 25 at a time (`prd-work/pm/request-2026-11-11-lb-568-569-playbook-list.md`). The playbook read stopped at 200. It now reads every playbook page by page to the total the first page states, as the clause counts do since LB-568, and nothing is written under the table in the normal case.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | changed | part-2-playbooks/obj-lb-playbook/00-about.md | reads every playbook, 200 at a time; no count line, as Intake |
| obj-lb-playbook.x.sixty-playbooks-scroll-in | changed | part-2-playbooks/obj-lb-playbook/00-about.md | no line under the table as you scroll |
| obj-lb-playbook.r.the-list-says-what-went-wrong | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the playbook read is cut only past 10000, with new words |
| feat.playbooks-list.scope.paging | changed | part-2-playbooks/feature-playbooks-list.md | as Intake, and the whole read |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.lb-568-569-playbook-list
why: the Playbooks list said "Showing the first 200 playbooks" under 25 rows; asked to behave as Intake
decisions: [dec.2026-11-03.playbooks-list-honest-and-row-menu]
added: []
changed: [obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time, obj-lb-playbook.x.sixty-playbooks-scroll-in, obj-lb-playbook.r.the-list-says-what-went-wrong, feat.playbooks-list.scope.paging]
removed: []
```

The rows are on their pages.
