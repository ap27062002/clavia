---
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
bug: bug.playbook-delete-archives-instead
finder: b
angle: by thing
kind_of_miss: a PM answer changed a decided rule, and the book wrote the code gap only as a finding, with no gap row or ticket carrying it to the code, so the old behaviour stayed live until a person reported it
---

| place | why it may be the same miss |
|---|---|
| obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives | decided by the same 2026-11-09 answer; only in finding f.playbook-delete-still-conditioned-and-owner-only; version 5 still keeps archive to the owner: `be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Only the owner of this playbook can archive or unarchive it"` |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores | same answer, no gap row or ticket; version 5 still refuses a legal admin's restore (same quote) |
| obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu | the menu gives an admin who is not the owner only Delete: `fe:clavia/playbooks/playbookTitleMenu.ts "if (!s.mine) return [...(restoreVersion ? (['restore-version'] as const) : []), ...del]"` |
| obj-lb-playbook.lb-playbook-archive-archive.t.menu-item | the Archive item reaches the owner only: `fe:clavia/playbooks/playbookTitleMenu.ts "// - Archive, for the owner, on a playbook that is not archived"` |
| obj-lb-playbook.lb-playbook-archive-unarchive.t.menu-item | the row itself says today the owner alone sees Restore, carried only by f.playbook-row-menu-delete-owner-only |
| screen.playbook-artifact.restore-to-drafts | the viewer gates Restore on the owner: `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!mine \|\| !archived) return"` |
| screen.playbook-artifact.archived-banner-restore | the Archived band's Restore is drawn for the owner only; its gap row was closed as "code has the control" |
| obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over | a right given to an admin (2026-11-02) with only a missing-action gap row; not built |
| screen.playbook-artifact.change-owner | not built: the title menu has no change-owner item |
| obj-lb-playbook.c.may-edit | widened to anyone who can open the chat; `fe:data/playbookAccess.ts "export const canEdit = isOwner"`; no gap row |
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | decided, no gap row; code keeps editing to the owner |
| obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | carried only by f.playbook-save-chat-id-owner-only, no gap row |
| obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | decided owner or editor; the automation still names the owner alone |
| obj-lb-playbook.change-owner.r.a-hand-over-writes-one-history-row | decided; no gap row; nothing writes it |
