---
slice: slice.lb-621-commenter-chat
bug: bug.commenter-cannot-comment-on-a-draft
finder: finder-a-lb621
angle: by thing
kind_of_miss: a who-may rule lets a chat role see or comment on something, but an automation's gate checks only the owner or the published audience and never reads the chat's grants
---

| place | why it may be the same miss |
|---|---|
| obj-lb-playbook.r.the-comments-panel-says-a-read-failed | the panel's read and every write (comment, reply, edit, delete, resolve) go through Legal Playbook \| Comments, whose gate is owner or live and visible (be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json "if (!callerOwns && !visible) throw new IllegalArgumentException(notFound)"); clause comments share it |
| obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | comments on an older version are read by the same automation; a chat role on a draft or never-published playbook is refused there too |
| obj-lb-playbook.c.may-see | may-see takes anyone the playbook's chat is shared with "in any role, a Commenter included, in every state", yet its note says "the server checks nothing" or checks without that case; every server read must read the chat grants |
| obj-lb-playbook.r.who-may-see-a-playbook | the list and any direct call return a draft to the owner, editors and an Admin; a read automation gating on owner or published audience leaves out chat sharees |
| obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version | anyone who may see (chat sharees included) opens each version; the versions read may gate on owner or published only |
| obj-lb-playbook-version.r.the-versions-list-reads-up-to-100 | the Versions list read for a chat Commenter on a draft goes through the same kind of gate |
| obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses | the sheet's clause read for a Commenter on a draft's chat; if the read automation tests owner or live, the sheet is empty or fails |
| canvas.r.who-may | the playbook viewer must show a chat sharee the playbook read-only; its reads go through automations whose gate may not read the chat's grants |
| chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | opening the playbook's chat reads `chat_id` from the playbook; a Commenter on a draft may be refused that read |
| obj-lb-playbook.r.the-agent-reads-only-what-the-person-could-open | the agent should read what the person could open (editors, chat sharees); the today rule obj-lb-playbook.r.the-agent-tools-read-live-playbooks reads published only |
| obj-lb-playbook.r.the-agent-tools-read-live-playbooks | agent tools read live playbooks only, so a chat Admin or Contributor working on a draft in its chat gets no playbook from the tools |
| obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | download gives a non-owner the published version only; a chat editor or Commenter of a draft gets "Couldn't download this playbook", the gate reads only owner and published |
| obj-lb-playbook.lb-playbook-duplicate.r.someone-else-copies-only-the-published-version | the duplicate gate splits owner versus someone else; a chat Admin/Contributor editor is treated as someone else and cannot copy the draft they edit |
| obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run | Clone offered by owner or published; follows the same gate and never the chat's role |
| obj-lb-playbook.save-chat-id.r.the-first-turn-stores-the-chat-id | decided any editor stores the chat id; the save automation refused all but the owner ("Only the owner of this playbook can save its chat") |
| obj-lb-playbook.save-chat-id.r.two-first-chats-at-once | two editors starting a chat at once presumes the gate lets chat editors in |
| obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore | decided editors restore; the restore automation said "Only the owner of this playbook can restore one of its versions."; check every copy (QA and UAT) reads the chat's grants |
| obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook | decided any editor imports; "Only the owner of playbook <key> can import into it." |
| obj-lb-playbook.r.every-write-checks-the-editor | every write must go through an automation that tests obj-lb-playbook.c.may-edit; may-edit itself notes "UAT's copies still let the owner alone" |
| obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | `LB \| playbook.edit` refused anyone but the owner; fixed on QA only per obj-lb-playbook.c.may-edit, so UAT copies never read the chat's grants |
| obj-lb-playbook.rename.r.rename-writes-the-name | rename is an editor's; the rename write's gate may test the owner only and never the chat's role |
| obj-lb-playbook.edit-description.r.only-the-newest-is-edited | the description is typed by an editor; its save may gate on the owner only |
| obj-lb-playbook.r.an-admin-reads-drafts-too | same gate shape with another role: an Admin should see every draft, but gates testing owner or published audience leave the Admin out |
| obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over | after a hand-over the chat id is cleared; gates that read the chat's grants must follow the new chat, and ones that read none keep the old sharees out or in wrongly |
| legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned | playbook comments are `legal_comment` rows (dec.2026-11-02.playbook-comments-are-legal-comments); who may read and write one on a playbook must come from the chat role, not only from the request-side read tests or the owner |
| chat-thread.request-thread.r.the-draft-comes-first-and-names-the-conversation | a request chat that is shared: the draft behind it may be read only by its requester, so a chat sharee who may read the chat gets nothing from the draft's read |
