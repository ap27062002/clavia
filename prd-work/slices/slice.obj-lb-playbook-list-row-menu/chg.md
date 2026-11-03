---
id: chg.2026-11-02.obj-lb-playbook-list-row-menu
kind: change
title: The list row menu holds only Copy Link and Download
slice: slice.obj-lb-playbook-list-row-menu
status: open
skill_version: git:none files:e3b0c442
---

# The list row menu holds only Copy Link and Download

## 1. Why
The PM decided a Playbooks list row's menu holds Copy Link and Download only (LB-309). Today it holds View, Edit with Chat, Rename, Share, Duplicate and Delete.

The fix touches app/src only: `fe:clavia/playbooks/PlaybooksListScreen.tsx` (the rowMenu, mount `PlaybookDownload`, drop the Rename, Share, Duplicate and Delete handlers), `fe:clavia/playbooks/playbookListRules.ts` (the two-item menu, replacing `NOT_FOR_ARCHIVED`) and its test. No backend change.

The change already exists in open PR #258 (branch fix/playbooks-list-menu-and-roles, not merged). Not reusable as-is: that PR also gates New Playbook and admin sight by role, removes the Share dialog and edits prd/. Lift only its menu part (`playbookRowMenu`, `copyRowLink`, `downloadsCurrent`, the list's rowMenu and the `PlaybookDownload` mount) onto a branch from main; do not stack on #258.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | changed | part-2-playbooks/obj-lb-playbook/00-about.md | target text kept; the code must follow it; why: seed:obj-lb-playbook-the-list-row, d.01, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.obj-lb-playbook-list-row-menu
why: the row menu holds six other items; the decided rule says Copy Link and Download only
decisions: []
added: []
changed: [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download]
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download · A list row's menu holds Copy Link and Download only
**The system shall** give a row of the Playbooks list a menu of Copy Link and Download only, and shall offer Clone, Delete, Edit with chat and Restore to drafts on the playbook itself, not in the list.

What Copy Link copies for a draft, and which version Download gives a non-owner, are decided in decide-cases (o.01, o.02).
