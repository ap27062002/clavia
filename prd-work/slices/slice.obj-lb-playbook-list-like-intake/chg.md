---
slice: slice.obj-lb-playbook-list-like-intake
kind: chg
change: chg.2026-11-11.lb-568-569-playbook-list
---

# Change: the Playbooks list behaves as Intake

The change note is `prd/changes/done/chg.2026-11-11.lb-568-569-playbook-list.md`. The list reads
every playbook and every clause row, page after page, and draws 25 rows at a time as you scroll
with no line under it saying how many, as Intake does.

```change
id: chg.2026-11-11.lb-568-569-playbook-list
why: the list said "Showing the first 200 playbooks" under 25 rows; asked to behave as Intake
added: []
changed: [obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time, obj-lb-playbook.x.sixty-playbooks-scroll-in, obj-lb-playbook.r.the-list-says-what-went-wrong, feat.playbooks-list.scope.paging]
removed: []
```
