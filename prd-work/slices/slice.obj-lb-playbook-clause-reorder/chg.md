---
id: chg.2026-11-03.playbook-clause-reorder-server-write
kind: change
title: A new clause order is written by an automation that checks the editor
slice: slice.obj-lb-playbook-clause-reorder
status: open
skill_version: git:none files:e3b0c442
---

# A new clause order is written by an automation that checks the editor

## 1. Why

LB-299: an editor carries a clause or a section to a new place. Today the browser writes the new order onto the clause rows itself, unchecked. The PM decided every playbook write goes through an automation that refuses a person who may not edit.

The server half, shared by LB-295, LB-296, LB-297, LB-298, LB-299, LB-302 and LB-310: one callable automation that takes the playbook key and an op, reads the playbook, refuses a caller who is anonymous, is not the playbook's ownerUserId (the chat half of may-edit waits on the stored chat id), or a playbook that is archived, and only then writes the rows, as publish and the comments automation already do. The browser then calls it in place of the record bindings in persistOnce and the Rename dialog.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook-clause.reorder | changed | part-2-playbooks/obj-lb-playbook-clause/reorder.md | target text kept; the code must follow it: the write moves into an automation that checks the editor; why: missing-action:obj-lb-playbook-clause.reorder, t.02 |
| obj-lb-playbook.r.every-write-checks-the-editor | changed | part-2-playbooks/obj-lb-playbook/00-about.md | target text kept; the code must follow it for this write. Add one line under the rule: the server can check the chat half of obj-lb-playbook.c.may-edit only once obj-lb-playbook.save-chat-id stores the chat id, decided in decide-cases (o.01); why: missing-action:obj-lb-playbook-clause.reorder, d.01 |
| obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | changed | part-2-playbooks/obj-lb-playbook-clause/00-about.md | status today ends for this action once built: the browser no longer writes these rows itself; write-back takes it out of the list; why: missing-action:obj-lb-playbook-clause.reorder, t.02 |
| obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only | changed | part-2-playbooks/obj-lb-playbook-clause/00-about.md | rule text kept; the line 'Today it is not so' is wrong: the sheet is read only on an archived playbook, only the server refusal is missing, and the new automation refuses it; why: d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.playbook-clause-reorder-server-write
why: LB-299: the obj-lb-playbook-clause.reorder write moves into an automation that checks the editor
decisions: []
added: []
changed: [obj-lb-playbook-clause.reorder, obj-lb-playbook.r.every-write-checks-the-editor, obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself, obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.every-write-checks-the-editor · Every playbook write goes through an automation that checks the person may edit
**The system shall** make every write to a playbook and its clauses go through an automation that refuses a person who may not edit it (obj-lb-playbook.c.may-edit), as publish already does: the name, the description, the clauses and sections, who can view it and the link name; and who can view it and the link name, which ride on Publish, are the owner's alone. Today's browser checks move into those automations, and the browser no longer writes these rows itself.

### part-2-playbooks/obj-lb-playbook-clause/00-about.md, 9. Always-true rules

#### obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself · Today the browser writes clause rows itself, with no check on the server
**The system shall**, today, let the browser create, change and delete clause rows itself, with no automation in between and no check on the server; it writes only the fields edited since its last save, on top of the row as stored, so when two people change one field at once the last write wins.

### part-2-playbooks/obj-lb-playbook-clause/00-about.md, 9. Always-true rules

#### obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only · The clauses of an archived playbook cannot be changed; restore it to a draft first
**While** a playbook is archived, **the system shall** refuse every clause write on it (an edit, an add, a delete, a move, a section rename, a Restore version), skip bringing the agent's playbook in with that reason, write nothing, and say to restore it to a draft first; the sheet shows the clauses read only, with no control that writes, and says the playbook is archived; the words are the developers' to choose.

The action obj-lb-playbook-clause.reorder keeps its page text; its `ours: no-code-yet` mark comes off when the server write is built and proved.
