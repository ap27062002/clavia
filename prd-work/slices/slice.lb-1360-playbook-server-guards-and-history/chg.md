---
id: chg.2026-11-30.lb-1360-playbook-server-guards-and-history
kind: change
title: The playbook server holds the audience, link name and history rules
slice: slice.lb-1360-playbook-server-guards-and-history
status: done
---

# The playbook server holds the audience, link name and history rules

## 1. Why
Eleven QA tickets from the run of 2026-11-28 found the playbook automations did not follow decided
rules. Harshal Kotti decided each for engineering on 2026-11-30 (comments on each ticket), and built
and deployed the backend on QA the same day.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version | changed | part-2-playbooks/obj-lb-playbook/set-audience.md | who can view and the link name leave the change time; why: LB-1360, LB-1376 |
| obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | changed | part-2-playbooks/obj-lb-playbook/set-audience.md | the server's refusal words; why: LB-1294, LB-1344, LB-1356 |
| obj-lb-playbook.set-link-name.r.the-link-name-shape | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | the server shapes a sent name; why: LB-1176 |
| obj-lb-playbook.set-link-name.r.the-link-name-is-set-once | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | a different name is refused, the same one answers ok; why: LB-1175 |
| obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact | changed | part-2-playbooks/obj-lb-playbook/set-link-name.md | the loser writes no version and stays a draft; why: LB-1299 |
| obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row | changed | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | written to OBJ_lb_playbook_history; why: LB-1361 |
| obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | written to OBJ_lb_playbook_history; why: LB-1358 |
| obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | written to OBJ_lb_playbook_history; why: LB-1362 |
| kind.playbook-history | changed | part-2-playbooks/kinds-playbook-history.md | the store is named; three kinds built; why: f.playbook-history-has-no-store |
| obj-lb-playbook.history.playbook-events, obj-lb-playbook-version.history.published | changed | the two 00-about pages | the store is named; why: LB-1358, LB-1361, LB-1362 |

```change
id: chg.2026-11-30.lb-1360-playbook-server-guards-and-history
why: engineering decisions of 2026-11-30 on eleven QA tickets; the code follows the book
decisions: [dec.2026-11-30.who-can-view-and-the-link-name-leave-the-change-time, dec.2026-11-30.the-server-refuses-a-legal-admin-on-who-can-view, dec.2026-11-30.the-server-shapes-claims-and-keeps-the-link-name, dec.2026-11-30.playbook-history-rows-live-in-their-own-object]
added: []
changed: [obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version, obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view, obj-lb-playbook.set-link-name.r.the-link-name-shape, obj-lb-playbook.set-link-name.r.the-link-name-is-set-once, obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact, obj-lb-playbook-version.lb-playbook-publish.r.each-publish-writes-one-history-row, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row, obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row]
removed: []
```
