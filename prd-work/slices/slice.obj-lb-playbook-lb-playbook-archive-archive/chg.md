---
id: chg.2026-11-03.playbook-archive-from-title-menu
kind: change
title: The owner archives a playbook from its title menu
slice: slice.obj-lb-playbook-lb-playbook-archive-archive
status: open
skill_version: git:none files:e3b0c442
---

# The owner archives a playbook from its title menu

## 1. Why
LB-303. The PM asked for an Archive item in the playbook's title menu. The automation can archive, but no screen calls it, and it archives an archived playbook again.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | target text kept; the code must follow it: the title menu calls the job archive; ours: no-code-yet goes once built (write-back); why: missing-action:obj-lb-playbook.lb-playbook-archive-archive, d.01 |
| obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | target text kept; the code must follow it; why: missing-action:obj-lb-playbook.lb-playbook-archive-archive, d.01 |
| obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | target text kept; the code must follow it: refuse the job archive on an archived playbook before the shared step (h.01); why: seed:obj-lb-playbook-the-archive-automation, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.playbook-archive-from-title-menu
why: build the decided Archive item and its refusal
decisions: []
added: []
changed: [obj-lb-playbook.lb-playbook-archive-archive, obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu, obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook]
removed: []
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md, 2. Rules

#### obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu · Archive is an item in the playbook's title menu
**When** the owner opens the title menu of a playbook that is not archived, **the system shall** offer Archive, and on its press archive the playbook and say so.

#### obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook · Archiving an archived playbook is refused
**If** a call asks to archive a playbook that is already archived, **then the system shall** refuse it, write nothing, and say it is already archived.

The action row itself keeps its text; only its `ours: no-code-yet` marker goes when it is built.

**Open PR #256 and this slice.** Branch `fix/playbook-title-menu-archive-restore` (unmerged, stacked on unmerged #258) adds Archive to the title menu: owner only, not on an archived playbook, saves unsaved typing first, calls the job `archive`, re-reads the playbook and the list, says "“<name>” was archived.", and runs once per press (`oneAtATime`, plus a guard while the re-read lands). Its app files merge into main with no conflict; its book files conflict and must be rebuilt after #258. It can be reused as the UI half of LB-303 as it is, once #258 is merged. The automation half (the refusal) is not in it.

**Build notes (LB playbook.archive 6ae182ccf0959a6e5a711f6f, job archive).**
- Gate: keep the owner check on RUN.userId (t.06, t.07).
- Refusal: on the job archive only, before the shared step `Archive the playbook`, answer success false with "already archived" words, action_taken none, when the row's status is archived; write nothing (t.04, h.01). The delete fallback keeps using the shared step.
- Cascade: none; archive writes only status and updated_at (t.05).
- UI: the Archive item in the title menu, as PR #256 builds it.