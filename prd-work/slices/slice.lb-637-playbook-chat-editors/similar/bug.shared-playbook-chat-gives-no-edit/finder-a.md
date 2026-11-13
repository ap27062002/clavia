---
slice: slice.lb-637-playbook-chat-editors
bug: bug.shared-playbook-chat-gives-no-edit
finder: finder-a-lb637
angle: by thing
kind_of_miss: a decided who-may rule lets more people act than the code lets in, and no gap row carried the difference to the code
---

| place | why it may be the same miss |
|---|---|
| obj-lb-playbook.r.an-admin-reads-drafts-too | decided: a Legal Admin sees every playbook, drafts too; its own note says "Today an Admin sees no more than anyone else", so the code lets fewer people see than the decided rule |
| obj-lb-playbook.c.may-see | decided condition takes in a Legal Admin; its test says "Today the screens check it without the Admin case, and the server checks nothing" (fe:data/playbookAccess.ts "export function canSee(row: Access, me: string") |
| obj-lb-playbook.r.the-agent-reads-only-what-the-person-could-open | decided: the agent reads what the person could open (editors, chat sharees, Admin); the today rule obj-lb-playbook.r.the-agent-tools-read-live-playbooks reads published only and "The Admin case is missing here too" |
| obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives | decided owner or Legal Admin archives; "Today it is not so": the automation refuses all but the owner and the title menu offers Archive to the owner alone |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores | decided owner or Legal Admin restores; "Today it is not so": automation and title menu/Archived band are owner-only |
| obj-lb-playbook.lb-playbook-archive-delete.r.the-owner-or-a-legal-admin-deletes | decided owner or Legal Admin deletes; automation v4 and the row menu were owner-only (f.playbook-row-menu-delete-owner-only); check the LB-642 close reached every copy and both screens |
| obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | decided anyone who may edit restores; code refuses all but the owner: be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json "Only the owner of this playbook can restore one of its versions." and the menu offers it to the owner alone |
| obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook | decided any editor (chat opener) imports; "Today the import is the owner's alone": "Only the owner of playbook <key> can import into it." (f.playbook-import-owner-only) |
| obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | decided any editor stores the chat id on the first turn; be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json "Only the owner of this playbook can save its chat. Nothing was written." (f.playbook-save-chat-id-owner-only) |
| obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | today rule: `LB \| playbook.edit` "refuses anyone but the playbook's owner" for clause rows (fe:data/playbookActions.ts "Only the owner may edit"), while decided obj-lb-playbook.c.may-edit lets chat Admins and Contributors edit clauses; QA-only fix, UAT copies still owner-only |
| canvas.set-version.r.an-older-version-is-read-only | read-only test keys on the owner: fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const latest = owner && current === last", so a non-owner editor's latest may draw read-only though the decided editors rule lets them edit |
| canvas.open-playbook.r.edit-with-chat-moves-the-canvas-to-the-conversation | today rule offers Edit with Chat to the owner alone ("if the person is not the owner ... offer them no Edit with Chat at all"; fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{full && owner && !renaming && ("), while decided editors (chat Admins/Contributors) work on the playbook in its chat |
| legal-request.r.roles-widen-who-may-read | decided: an Admin sees every request and a Senior adds their reportees'; its note says "Nothing in the code has any of this", so the code lets fewer people read than the decided rule |
| legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags | decided: all of Legal reads every comment and a Senior Non-Legal reads every comment they are tagged in; note says no store holds a Senior or a Junior: "decided, no code" |
| legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | decided Senior Non-Legal sees everything they are tagged in and may reply; note says "The rest does not run: no store holds a team or a role, so there is no Junior or Senior Non-Legal split" |
