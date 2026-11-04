---
id: chg.2026-11-04.playbook-row-menu-all-options
kind: change
title: A Playbooks list row's menu holds every option again, Share included, beside Copy Link and Download (LB-212)
status: done
---

# A Playbooks list row's menu holds every option again, Share included, beside Copy Link and Download (LB-212)

## 1. Why
LB-212: Vinay Khatri asked on 2026-11-04 for "all options" on a Playbooks list row, the prototype's
View, Edit with Chat, Rename, Duplicate, Share and Delete
(`prd-work/pm/request-2026-11-04-playbook-row-menu-all-options.md`). That reverses Harshal Kotti's
answer of 2026-10-31 (Copy Link and Download only), which LB-309 built. Copy Link and Download stay.
Share on the row answers q.playbook-sharing-where-chosen: the list's Share dialog is a second place
that sets who can view. dec.2026-11-04.playbook-row-menu-all-options carries both.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | changed | part-2-playbooks/obj-lb-playbook/00-about.md | eight items, each for whoever the same action lets in; id kept |
| obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view | changed | part-2-playbooks/obj-lb-playbook/set-audience.md | the Publish dialog, or the list's Share dialog; decided |
| screen.playbooks-list-screen.view | changed | screens/part-2-playbooks.md | back on the row |
| screen.playbooks-list-screen.edit-with-chat | changed | screens/part-2-playbooks.md | back on the row, for an editor, not on an archived playbook |
| screen.playbooks-list-screen.rename | changed | screens/part-2-playbooks.md | back on the row, for the owner, not on an archived playbook |
| screen.playbooks-list-screen.share | changed | screens/part-2-playbooks.md | back on the row, for the owner, not on an archived playbook, while sharing is on |
| screen.playbooks-list-screen.duplicate | changed | screens/part-2-playbooks.md | back on the row, where a copy can run |
| screen.playbooks-list-screen.delete | changed | screens/part-2-playbooks.md | back on the row, for the owner |
| screen.rename-playbook-dialog | changed | screens/part-2-playbooks.md | opened from a row's Rename again |
| screen.share-playbook-dialog | changed | screens/part-2-playbooks.md | opened from a row's Share again |
| obj-lb-playbook.lb-playbook-duplicate | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | started from the list's Duplicate again |
| obj-lb-playbook.lb-playbook-archive-delete | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | started from the list's Delete again |
| chat-thread.playbook-thread | changed | part-1-chat/chat-thread/playbook-thread.md | started from the list's Edit with Chat again |
| feat.playbooks-archive-and-delete.step.duplicate-from-a-row | added | part-2-playbooks/feature-playbooks-archive-and-delete.md | duplicate from a row's menu |
| feat.playbooks-archive-and-delete.step.delete-from-a-row | added | part-2-playbooks/feature-playbooks-archive-and-delete.md | delete from a row's menu |

## 3. New and changed rows in full

```change
id: chg.2026-11-04.playbook-row-menu-all-options
why: the PM asked for every option on a Playbooks list row again, Share included, reversing Copy Link and Download only
decisions: [dec.2026-11-04.playbook-row-menu-all-options]
added: [feat.playbooks-archive-and-delete.step.duplicate-from-a-row, feat.playbooks-archive-and-delete.step.delete-from-a-row]
changed: [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download, obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view, screen.playbooks-list-screen.view, screen.playbooks-list-screen.edit-with-chat, screen.playbooks-list-screen.rename, screen.playbooks-list-screen.share, screen.playbooks-list-screen.duplicate, screen.playbooks-list-screen.delete, screen.rename-playbook-dialog, screen.share-playbook-dialog, obj-lb-playbook.lb-playbook-duplicate, obj-lb-playbook.lb-playbook-archive-delete, chat-thread.playbook-thread]
removed: []
```

The rows are on their pages.
