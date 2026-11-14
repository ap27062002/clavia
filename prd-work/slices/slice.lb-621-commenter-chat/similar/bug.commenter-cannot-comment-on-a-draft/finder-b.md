---
slice: slice.lb-621-commenter-chat
bug: bug.commenter-cannot-comment-on-a-draft
finder: finder-b-lb621
angle: by screen
kind_of_miss: a who-may rule lets a chat role see or comment on something, but an automation's gate checks only the owner or the published audience and never reads the chat's grants
---

| place | why it may be the same miss |
|---|---|
| screen.playbook-comments-pane | the bug itself: every control in the panel (Comment, Reply, Resolve, Edit, Delete Thread) calls Legal Playbook \| Comments, whose gate is owner or live and visible: be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json "the playbook must be theirs, or published and visible to them" |
| obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | the panel's list read goes through the same gate, so a chat Commenter or Contributor on a draft sees no threads at all |
| obj-lb-playbook.r.the-comments-panel-says-a-read-failed | the refusal shows as a failed read ("Workflow execution failed"), not as "you may not see this", so the gate miss looks like a fault |
| obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version | anyone who may see opens every version, and may-see now includes chat Commenters; the versions read is not named as reading the chat's grants, so a Commenter on a draft may get no versions |
| screen.playbook-artifact.versions | the title menu's Versions, decided for anyone who may see; its read is the same may-see question |
| screen.canvas.version-history | the version menu beside a conversation and on the full page for anyone but the owner; a chat Commenter is exactly that person |
| screen.canvas.version-pick | opening one version reads it; canvas.set-version.r.an-unreadable-version-is-not-opened would hide the gate miss as "unreadable" |
| obj-lb-playbook.r.the-agent-reads-only-what-the-person-could-open | the agent's playbook read is live-and-visible only: be:entities/WORKFLOW_DEFINITION/6ae66c7b659a54485dfe7843_9.json "status live, visible to the running user as the app shows them"; a chat Contributor working a draft in its chat may be refused it |
| obj-lb-playbook.r.the-agent-tools-read-live-playbooks | the same Clavia \| Read playbooks gate; no row says what the agent reads for a chat Admin or Contributor on a draft |
| obj-lb-playbook.r.who-may-see-a-playbook | the list, the Review picker and any direct call must show the playbook to everyone who may see it, chat roles included; the server reads check owner or audience |
| obj-lb-playbook.c.may-see | the condition now includes chat roles (dec.2026-11-13.a-chat-commenter-reads-the-playbook-only changes it); every automation that tests "may see" with owner or `shared_with` alone misses them |
| screen.playbooks-list-screen.tab-shared | "the playbooks others own that this person may see"; a draft shared only through its chat is not in the published audience, so a read gated on audience leaves it out |
| screen.playbooks-list-screen.download | Download gives a non-owner the published version (obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version); a chat Commenter on a never-published draft has none |
| obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | its states include draft, but its source is the published version only; a chat role on a draft gets nothing |
| obj-lb-playbook.r.a-link-opens-one-playbook | the link page reads a live playbook for its audience; a chat role who may see the draft opens its link and is refused |
| screen.playbook-chat-gate.clone | Clone runs LB \| playbook.duplicate, whose gate is owner or published; obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run hides it on an unpublished playbook for a non-owner, chat roles included, with no row on whether a chat Admin may copy the draft |
| obj-lb-playbook.r.every-write-checks-the-editor | the edit automation lets the owner alone (be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "Only the owner of this playbook can edit it."); a chat Admin or Contributor is an editor and is refused |
| obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | the restore automation refuses anyone but the owner (be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json "Only the owner of this playbook can restore"), never reading the chat's grants |
| obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook | the import after each reply in the playbook's chat checks the owner alone (be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_7.json "Only the owner of the Clavia playbook an earlier import made may import into it again."), so a chat Contributor's turns do not reach the playbook |
| obj-lb-playbook.save-chat-id.r.two-first-chats-at-once | the save chat id automation is owner-only (be:entities/WORKFLOW_DEFINITION/6ae914b59be7ac5b0797cd3c_2.json "Only the owner of this playbook can save its chat.") |
| screen.playbook-artifact.rename | decided for every editor, chat roles included; the rename write goes through the owner-only edit gate |
| screen.playbook-view.title | the sheet's writing controls are drawn for editors (chat Admin, Contributor) but every write hits the owner-only edit automation |
| screen.bot-turn.artifact-card | a card in a shared chat opens a playbook or request (canvas.open-playbook, canvas.open-request); the read behind it checks the playbook's owner and audience or the request's people, never the chat's grants, so a Commenter on the chat gets the card and is refused what it opens |
| screen.thread-screen.more-view-files | lists each thing the conversation carded; the same reads as the card, with no chat grant in their gate |
| screen.request-document-artifact | the document panel beside a shared chat reads through Legal Document gates on the request's people (legal-document.r.everyone-on-the-request-sees-every-document); a chat role who is not on the request is refused |
| legal-document.propose-edits-by-chat.r.who-may-ask | Clavia proposes from both chats; whether a chat Contributor who is not on the request may ask is gated on the request, not the chat's grants, and no row says which wins |
