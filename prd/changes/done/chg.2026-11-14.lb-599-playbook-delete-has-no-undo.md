---
id: chg.2026-11-14.lb-599-playbook-delete-has-no-undo
kind: change
title: A confirmed playbook delete goes out at once, with no Undo (Atlas LB-599)
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
status: done
---

# A confirmed playbook delete goes out at once, with no Undo (Atlas LB-599)

## 1. Why
On Atlas LB-599 Harshal Kotti asked why a "Deleted" snack bar with Undo follows the delete dialog, and said he does not want it. The dialog is the one check.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once | added | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | the delete goes out at once, with no Undo; why: request |
| obj-lb-playbook.lb-playbook-archive-delete.x.a-confirmed-delete-goes-out-at-once | added | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | its example; why: request |
| q.obj-lb-playbook-delete-has-no-undo | added | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | the question, answered in chat; why: request |
| obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | removed; why: request |
| obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | removed; why: request |
| obj-lb-playbook.lb-playbook-archive-delete.t.deleted-toast | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | shown once the delete is done, no Undo; why: request |
| obj-lb-playbook.lb-playbook-archive-delete.t.list-item | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | deletes at once; why: request |
| feat.playbooks-archive-and-delete.scope.undo | changed | part-2-playbooks/feature-playbooks-archive-and-delete.md | in to out; why: request |
| feat.playbooks-archive-and-delete.scope.bin | changed | part-2-playbooks/feature-playbooks-archive-and-delete.md | no Undo to name; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.lb-599-playbook-delete-has-no-undo
why: Harshal Kotti asked on Atlas LB-599 for no Undo after a confirmed playbook delete
added: [obj-lb-playbook.lb-playbook-archive-delete.r.a-confirmed-delete-goes-out-at-once, obj-lb-playbook.lb-playbook-archive-delete.x.a-confirmed-delete-goes-out-at-once, q.obj-lb-playbook-delete-has-no-undo]
changed: [obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo, obj-lb-playbook.lb-playbook-archive-delete.r.undo-after-the-send-is-too-late, obj-lb-playbook.lb-playbook-archive-delete.t.deleted-toast, obj-lb-playbook.lb-playbook-archive-delete.t.list-item, feat.playbooks-archive-and-delete.scope.undo, feat.playbooks-archive-and-delete.scope.bin]
removed: []
decisions: [dec.2026-11-14.a-playbook-delete-has-no-undo]
```
