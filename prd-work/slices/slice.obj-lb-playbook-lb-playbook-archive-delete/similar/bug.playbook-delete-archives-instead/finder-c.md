---
slice: slice.obj-lb-playbook-lb-playbook-archive-delete
bug: bug.playbook-delete-archives-instead
finder: c
angle: by code
kind_of_miss: a PM answer changed a decided rule, and the book wrote the code gap only as a finding, with no gap row or ticket carrying it to the code, so the old behaviour stayed live until a person reported it
---

| place | why it may be the same miss |
|---|---|
| obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores | decided 2026-11-09; Restore is still owner-only in the title menu: `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!mine \|\| !archived) return"` |
| obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives | decided 2026-11-09; Archive is still gated on the owner: `fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!mine \|\| archived \|\| archiveLanding) return"` |
| obj-lb-playbook.r.an-admin-reads-drafts-too | an admin sees every playbook; the list filters to the owner or the audience: `fe:clavia/playbooks/PlaybooksListScreen.tsx "(sharing ? canSee(p, me.userId) : isOwner(p, me.userId))"` |
| obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over | decided, no code path; the title menu lists no Change owner |
| obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | decided owner or editor; `be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json "only the playbook's owner may restore one of its versions"` |
| obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook | decided anyone who may edit; the import skips anyone but the owner |
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | decided owner and chat openers; both sides check the owner: `fe:data/playbookActions.ts "Only the owner may edit"` |
| obj-lb-playbook.save-chat-id.r.two-first-chats-at-once | the rule speaks of two editors; the automation refuses everyone but the owner |
| obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | decided; no code clears the chat id when the chat is deleted |
| obj-lb-playbook.r.who-may-see-a-playbook | review picks only the owner's live playbooks when sharing is off, with no admin case |
| legal-document.r.a-documents-own-delete-is-permanent | decided permanent, but the newest automation still describes a restorable delete |
| legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete | the old soft-delete flag is still checked; carried only as a finding |
| legal-activity.legal-intake-update-field.r.the-flag-hides-and-keeps | dec.2026-10-28.delete-is-a-hard-delete left the soft delete live, carried only as finding f.update-field-delete-is-soft |
