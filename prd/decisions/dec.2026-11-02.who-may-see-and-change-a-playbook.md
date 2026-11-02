---
id: dec.2026-11-02.who-may-see-and-change-a-playbook
kind: decision
title: The server checks every playbook write, only the Legal team creates, and an owner or a Legal Admin may hand a playbook over
status: agreed
---

# The server checks every playbook write, only the Legal team creates, and an owner or a Legal Admin may hand a playbook over

## 1. Question
Today the browser writes most playbook rows itself, so the server does not check who may edit. Anyone may create a playbook. Nobody can give a playbook to a new owner. Clavia's tools read playbooks even when sharing is off. Who may create, change, see and hand over a playbook, and who checks it?

## 2. Choice

```decision
id: dec.2026-11-02.who-may-see-and-change-a-playbook
question: Who may create, change, see and hand over a playbook, and does the server check it?
options: [the server checks every write through an automation; only Legal roles create; the owner or a Legal Admin hands a playbook to a new owner who holds a Legal role; an Admin sees drafts too; Clavia's tools read only what the person could open | the screens alone stop it, as today; anyone creates; no hand-over]
chosen: the server checks every write through an automation; only Legal roles create; the owner or a Legal Admin hands a playbook to a new owner who holds a Legal role; an Admin sees drafts too; Clavia's tools read only what the person could open
reason: the PM answered each part in chat on 2026-11-02. pm:answers.md "every playbook write (clauses, name, audience, link) goes through an automation that checks the person may edit". pm:answers.md "the Legal team only: any Legal role (Admin, Senior, Junior) may create a playbook". pm:answers.md "the owner, or an Admin on the Legal team, may hand a playbook to a new owner". pm:answers.md "the new owner must hold a Legal role (Admin, Senior or Junior)". pm:answers.md "a hand-over clears the playbook's chat id". pm:answers.md "an admin sees every playbook, draft or live". pm:answers.md "the agent's tools read only what the person could open on screen". pm:answers.md "only Legal may clone: a clone is a kind of create". pm:answers.md "only the owner presses Publish". pm:answers.md "anyone who may edit a playbook also sees it while it is a draft and while it is archived". Row 200 decides who checks; the details the server keeps come from pm:answers.md "the server does the same small things the browser does today", and pm:answers.md "only the checks are new". pm:answers.md "anyone who may edit a playbook sees it in every state".
door: one-way
decided_by: Saumya Pandey
date: 2026-11-02
answers: [q.obj-lb-playbook-server-refuses-non-editor-writes, q.obj-lb-playbook-who-may-create, q.obj-lb-playbook-owner-can-change, q.obj-lb-playbook-new-owner-who, q.obj-lb-playbook-hand-over-and-the-chat, q.obj-lb-playbook-agent-obeys-sharing-off, q.playbook-admins-see-all-drafts-too, q.obj-lb-playbook-non-legal-clone, q.obj-lb-playbook-version-who-publishes, q.obj-lb-playbook-server-keeps-todays-details, q.obj-lb-playbook-editor-sees-the-draft, q.obj-lb-playbook-editor-sees-it-in-every-state]
changes: [obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over, obj-lb-playbook.change-owner.r.the-old-owner-keeps-no-special-rights, obj-lb-playbook.change-owner.r.a-hand-over-writes-one-history-row, obj-lb-playbook.change-owner.r.who-may-be-the-new-owner, obj-lb-playbook.change-owner.r.the-chat-after-a-hand-over, obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops, obj-lb-playbook.r.every-write-checks-the-editor, obj-lb-playbook.r.the-agent-reads-only-what-the-person-could-open, obj-lb-playbook.r.an-admin-reads-drafts-too, obj-lb-playbook.rename.r.rename-writes-the-name, obj-lb-playbook.rename.r.an-unchanged-name-writes-nothing, obj-lb-playbook.rename.r.the-dialog-offers-undo, obj-lb-playbook.rename.r.a-failed-rename-says-so, obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version, obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back, obj-lb-playbook.create.r.build-manually-makes-a-blank-draft, obj-lb-playbook.create.r.only-the-legal-team-creates, obj-lb-playbook.create.r.a-second-press-does-nothing, obj-lb-playbook.set-link-name.r.the-link-name-is-set-once, obj-lb-playbook.set-link-name.r.the-link-name-shape, obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link, obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down, obj-lb-playbook-clause.reorder.r.a-carried-section-moves-whole, obj-lb-playbook-clause.reorder.r.a-move-to-the-same-place-writes-nothing, obj-lb-playbook-clause.reorder.r.nothing-is-carried-while-searching, obj-lb-playbook-clause.rename-section.r.typing-renames-every-clause-in-it, obj-lb-playbook-clause.rename-section.r.escape-puts-the-name-back, obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked, obj-lb-playbook-clause.add.r.a-new-section-is-one-blank-clause, obj-lb-playbook-clause.add.r.undo-writes-the-deleted-clauses-again, obj-lb-playbook-clause.edit.r.only-the-edited-fields-are-written, obj-lb-playbook-clause.edit.r.words-are-kept-as-typed, obj-lb-playbook-clause.edit.r.add-fallback-adds-an-empty-card, obj-lb-playbook-clause.edit.r.deleting-a-fallback-moves-the-later-ones-up, obj-lb-playbook-clause.remove.r.a-confirmed-delete-removes-the-rows, obj-lb-playbook-clause.add.t.empty-sheet, obj-lb-playbook-clause.add.t.undo, obj-lb-playbook-clause.add~obj-lb-playbook-clause.l.playbook, obj-lb-playbook-clause.edit.t.add-fallback, obj-lb-playbook-clause.edit.t.delete-fallback, obj-lb-playbook-clause.remove.t.deleted-message, obj-lb-playbook-clause.reorder.t.grip, obj-lb-playbook.c.may-see, obj-lb-playbook.change-owner~obj-lb-playbook.l.chat, obj-lb-playbook.change-owner~obj-lb-playbook.l.owner, obj-lb-playbook.create.t.way, obj-lb-playbook.rename.t.failed-header, obj-lb-playbook.rename.t.renamed, obj-lb-playbook.set-audience~obj-lb-playbook.l.shared-with, obj-lb-playbook.set-link-name.t.copy-waits, obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu, obj-lb-playbook.change-owner.t.menu-item, obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy, obj-lb-playbook-version.lb-playbook-publish.t.not-owner, canvas.l.playbook, obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook, obj-lb-playbook.set-audience.t.share-on-a-draft]
may_change_if: the Teams and Roles overlay maps Legal Admin, Senior and Junior onto stored roles in a way that changes who counts as Legal
```

## 3. Why
**Today's small details move with the writes.** Row 200 says who checks a write. It does not say what the write does. The answer on row 231 is that the server keeps today's details. A new section is still named New section 2, and a link name is still cut at 40 letters. So the clause, rename, audience and link-name rules carry this decision through row 231, and only the editor check is new.

**Not mapped yet.** Admin, Senior and Junior are not stored roles. [dec.2026-11-01.teams-and-roles-decide-visibility](dec.2026-11-01.teams-and-roles-decide-visibility.md) keeps that mapping for the developers, and no rule here assumes one.

**What it does not change.** Who besides the owner may edit, and who may see a published playbook, stay with [dec.2026-10-31.playbook-publish-follows-chargepoint](dec.2026-10-31.playbook-publish-follows-chargepoint.md).

**Reopened on 2026-11-03.** Saumya Pandey asked for the Playbooks sharing rules to go back to the PM team
(pm:request-2026-11-03-playbook-sharing-questions.md "add sharing questions as well in open questions").
These rules are unknown again, each with an open question, and this decision no longer carries them:
- obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them
- obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes
- obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view
- obj-lb-playbook.r.who-may-see-a-playbook
