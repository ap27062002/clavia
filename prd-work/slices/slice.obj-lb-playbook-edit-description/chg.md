---
id: chg.2026-11-03.playbook-edit-description-server-write
kind: change
title: A playbook's description is written by an automation that checks the editor
slice: slice.obj-lb-playbook-edit-description
status: open
skill_version: git:none files:e3b0c442
---

# A playbook's description is written by an automation that checks the editor

## 1. Why

LB-302: an editor types when a playbook should be used. Today the browser writes the description onto the playbook row itself, unchecked. The PM decided every playbook write goes through an automation that refuses a person who may not edit.

The server half, shared by LB-295, LB-296, LB-297, LB-298, LB-299, LB-302 and LB-310: one callable automation that takes the playbook key and an op, reads the playbook, refuses a caller who is anonymous, is not the playbook's ownerUserId (the chat half of may-edit waits on the stored chat id), or a playbook that is archived, and only then writes the rows, as publish and the comments automation already do. The browser then calls it in place of the record bindings in persistOnce and the Rename dialog.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.edit-description | changed | part-2-playbooks/obj-lb-playbook/edit-description.md | target text kept; the code must follow it: the write moves into an automation that checks the editor; why: missing-action:obj-lb-playbook.edit-description, t.02 |
| obj-lb-playbook.r.every-write-checks-the-editor | changed | part-2-playbooks/obj-lb-playbook/00-about.md | target text kept; the code must follow it for this write. Add one line under the rule: the server can check the chat half of obj-lb-playbook.c.may-edit only once obj-lb-playbook.save-chat-id stores the chat id, decided in decide-cases (o.01); why: missing-action:obj-lb-playbook.edit-description, d.01 |
| obj-lb-playbook.r.the-browser-writes-the-row-itself | changed | part-2-playbooks/obj-lb-playbook/00-about.md | status today ends for this action once built: the browser no longer writes this field itself; write-back takes it out of the list; why: missing-action:obj-lb-playbook.edit-description, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.playbook-edit-description-server-write
why: LB-302: the obj-lb-playbook.edit-description write moves into an automation that checks the editor
decisions: []
added: []
changed: [obj-lb-playbook.edit-description, obj-lb-playbook.r.every-write-checks-the-editor, obj-lb-playbook.r.the-browser-writes-the-row-itself]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.every-write-checks-the-editor · Every playbook write goes through an automation that checks the person may edit
**The system shall** make every write to a playbook and its clauses go through an automation that refuses a person who may not edit it (obj-lb-playbook.c.may-edit), as publish already does: the name, the description, the clauses and sections, who can view it and the link name; and who can view it and the link name, which ride on Publish, are the owner's alone. Today's browser checks move into those automations, and the browser no longer writes these rows itself.

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.the-browser-writes-the-row-itself · Today the browser writes the playbook row itself, with no check on the server
**The system shall**, today, let the browser create a playbook row and change its name, description, audience, people and link name by writing the row itself, with no automation in between and no check on the server; each write replaces the whole row; Rename and the Publish and Share dialogs read the row again first, while the sheet's save and the import's tag write start from the row as the screen last read it; and when two people write at once the last write wins.

The action obj-lb-playbook.edit-description keeps its page text; its `ours: no-code-yet` mark comes off when the server write is built and proved.
