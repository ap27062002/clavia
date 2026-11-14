---
slice: slice.lb-621-commenter-chat
bug: bug.commenter-gets-a-composer
finder: finder-a-lb621
angle: by thing
kind_of_miss: a who-may rule takes a control away from a role, but the screen reads the merged platform rights every user holds, so the role keeps the control
---

| place | why it may be the same miss |
|---|---|
| chat-thread.r.only-the-starter-may-read-it | the role table says Rename needs EDIT, Delete DELETE, Share SHARE; all come from the same merged `may()` as the composer (fe:data/chatShare.ts "canEdit: may('EDIT'), canDelete: may('DELETE'), canShare: may('SHARE')"), so a Commenter may keep Rename, Delete or Share too |
| chat-thread.rename | who_may is the starter or a chat Admin/Contributor; the header's Rename reads `canEdit` from the record's merged rights, which add the app-wide EDIT on chats every user holds |
| chat-thread.remove | Delete on a shared chat is an Admin's (DELETE); the header reads `canDelete` from the same merged rights, so a Commenter or Contributor may be offered Delete |
| chat-thread.ask | the composer on every saved chat (thread screen and home copilot) hides only on `canSend` (fe:clavia/chat/ThreadScreen.tsx "hidden={!!chatCase && !chatCase.can.canSend}"), and canSend is may('CREATE') over merged rights |
| chat-thread.r.the-screens-follow-the-persons-own-access | says screens draw only from the access the person's own account was given; the merged rights include the app's role given to every user, the same trap on any screen that reads them |
| chat-thread.r.a-row-menu-pins-renames-and-deletes | the History row menu offers Rename and Delete; on a chat shared to a Commenter it may follow the same merged rights or none at all |
| obj-lb-playbook.c.may-edit | the playbook's edit test reads the chat's `canSend` (fe:data/playbookAccess.ts "return isOwner(row, me) \|\| !!chat?.canSend"); check that `chatRightsOf` never falls back to the merged record rights (fe:data/chatShare.ts "return { canSend: works, canComment: works") |
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | a Commenter has "no composer and no edits"; the sheet's fields, section menus and Add clause may still follow a right a Commenter holds through the app role |
| obj-lb-playbook.c.may-see | the may-see test takes a chat role in any role; a screen that reads the record's merged VIEW would let everyone see a restricted or draft playbook |
| obj-lb-playbook.r.who-may-see-a-playbook | its own source says "the app's role stops letting every user read every playbook": the app role is the merged right every user holds; any screen still reading it shows playbooks to people the audience leaves out |
| obj-lb-playbook.r.an-admin-reads-drafts-too | an Admin who is not an editor reads only, with no field to type in; if the sheet reads merged EDIT the Admin keeps the fields |
| canvas.r.who-may | someone who may see but not edit gets every version read-only; the viewer's read-only test must not read the record's merged rights |
| canvas.set-version.r.an-older-version-is-read-only | read-only keys on `owner` (canEdit); a merged right that says EDIT would leave a non-editor's latest version editable |
| canvas.open-playbook.r.edit-with-chat-moves-the-canvas-to-the-conversation | Edit with Chat is an editor's control; a Commenter must not be offered it, and it follows the same edit test |
| obj-lb-playbook.edit-description.r.only-the-newest-is-edited | the description is typed only by an editor; the box may follow a merged right a Commenter or Admin holds |
| obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | today rule: the store's own write of clause rows stays open; the platform's merged rights on the clause object let any user write, whatever the chat role says |
| obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes | Publish is drawn for the owner alone; a screen test reading merged rights (PUBLISH/EDIT from the app role) would offer it to chat Admins and Commenters |
| obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view | who can view and the link name are the owner's alone; same risk if the dialog's gate reads merged rights |
| obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over | Change owner is the owner's or an Admin's; the title menu may follow a merged right every user holds |
| obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights | the old owner is treated like anyone else; grants left on the platform record would still merge into their rights and keep their controls |
| obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook | New Playbook hidden for Non-Legal; obj-lb-playbook.c.may-create notes "a direct write of the row is still open to anyone signed in", i.e. the app role gives CREATE to everyone |
| obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy | Clone is taken from Non-Legal people; the screen must test the Legal role, not a merged right every user holds |
| legal-template.create.r.who-may | New Template for a legal admin only; if the screen reads the template object's merged rights, every user keeps it |
| legal-template.update.r.who-may | editing and Publish/Unpublish for a legal admin only; same merged-rights risk |
| legal-template.open-in-editor.r.who-may | Open in Word/Docs for a legal admin only; same merged-rights risk |
| legal-document.edit-in-place.r.who-may | editable only for the Legal or Admin app role; the editor may follow the document record's merged EDIT instead |
| legal-document.save-version.r.who-may | Save as Version offered to Legal or Admin only, and the automation "does not read the caller's role"; the screen gate is the only one |
| legal-document.open-in-editor.r.who-may | Open in Word for a lawyer or legal admin only; a stakeholder must not reach it through merged rights |
| legal-document.run-playbook.r.no-results-for-non-legal | the side pane shows no playbook result to a non-Legal person; a pane that reads merged VIEW would show it |
| legal-document.ask-in-pane.r.who-may-ask | the Ask Clavia composer in the document pane is refused for non-Legal; the composer may still be drawn from merged rights |
| legal-repository-document.r.only-legal-roles-use-the-repository | Non-legal people must not see the Repository at all; the rail item may follow the object's merged rights every user holds |
| obj-lb-contract-review-clause.r.who-may-redline | Review controls drawn only for a Legal role holder; same merged-rights risk |
| legal-comment.r.only-its-author-may-edit-or-delete-it | Edit and Delete on a comment are the author's; the thread menu may follow the comment record's merged EDIT/DELETE |
| legal-comment.r.phase-1-comments-are-read-only | Phase 1 shows no write on a thread; any write control gated on a merged right would come back |
| legal-request.r.who-may-read-a-request | requesters and the deal team read only their own requests at the row level; record rights merged with the app role may show every request |
| legal-request.r.settings-signing-is-admin-only-in-part-1 | signing settings are an Admin's; a settings screen reading merged rights would show them to all |
