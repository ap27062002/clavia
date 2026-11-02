---
id: dec.2026-10-31.playbook-publish-follows-chargepoint
kind: decision
title: Publishing, sharing and editing a playbook follow the ChargePoint enterprise chat, and the server enforces who sees it
status: agreed
---

# Publishing, sharing and editing a playbook follow the ChargePoint enterprise chat, and the server enforces who sees it

## 1. Question
On 2026-10-31 seven questions asked how publish, share and edit work for a playbook. For each one the options were the ChargePoint enterprise chat's way, the Vercel prototype's way, or the owner alone. The PM answered all seven at once.

## 2. Choice

```decision
id: dec.2026-10-31.playbook-publish-follows-chargepoint
question: Do publish, share, edit and the list row menu follow the ChargePoint enterprise chat, for all seven questions?
options: [ChargePoint for all seven: chat-openers may edit, the row menu holds Copy Link and Download, admins see every playbook, the app's settings decide the audience choices, the link name is unique across every kind of artifact, one Publish dialog with no Unpublish, and the server enforces who may see | Vercel's way: Viewer and Editor roles, and a separate Publish and Share | the owner alone edits, and the screens alone hide what others may not see]
chosen: ChargePoint for all seven: chat-openers may edit, the row menu holds Copy Link and Download, admins see every playbook, the app's settings decide the audience choices, the link name is unique across every kind of artifact, one Publish dialog with no Unpublish, and the server enforces who may see
reason: Harshal Kotti answered all seven in the same words, pm:answers.md "anyone who can open the chat behind a playbook may edit it". pm:answers.md "a Playbooks list row's menu holds Copy Link and Download only". pm:answers.md "an admin sees every playbook whoever it is shared with". pm:answers.md "there is no public". pm:answers.md "unique across every kind of artifact, not only playbooks". pm:answers.md "one Publish dialog that also decides who can view, and no Unpublish". pm:answers.md "the server enforces who may see a playbook".
door: one-way
decided_by: Harshal Kotti
date: 2026-10-31
answers: [q.playbook-publish-who-edits, q.playbook-list-row-menu, q.playbook-admins-see-all, q.playbook-audience-options, q.playbook-link-name-scope, q.playbook-publish-and-share, q.playbook-access-enforced-by-server]
changes: [obj-lb-playbook-version.lb-playbook-publish.r.there-is-no-unpublish, obj-lb-playbook.edit-description.r.only-the-newest-is-edited, obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download, obj-lb-playbook.set-link-name.r.unique-across-every-kind-of-artifact, obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook, obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook, obj-lb-playbook.lb-playbook-archive-delete.t.list-item, obj-lb-playbook.lb-playbook-duplicate.t.list-item, obj-lb-playbook.rename.t.list-item, obj-lb-playbook.s.draft, obj-lb-playbook.set-audience.t.share-dialog, obj-lb-playbook.set-audience.t.share-failed, obj-lb-playbook.set-audience.t.share-on-a-draft, obj-lb-playbook.set-link-name.t.available, obj-lb-playbook.set-link-name.t.taken, obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored, obj-lb-playbook.lb-playbook-archive-unarchive.t.menu-item, obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook, canvas.l.playbook, chat-thread.l.playbook]
may_change_if: the firm wants Viewer and Editor roles on a playbook rather than the chat deciding who edits
```

## 3. Why
**It replaces part of an earlier decision of the same day.** [dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat](dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat.md) said the owner alone changes a playbook and the platform does not enforce who sees it. Both points came out the other way here. One of its points still stands: Publish picks the audience. Two more changed on 2026-11-02. A draft is seen by its owner, its editors and an Admin, pm:answers.md "anyone who may edit a playbook also sees it while it is a draft" and pm:answers.md "an admin sees every playbook, draft or live". An editor sees it in every state, pm:answers.md "sees it in every state, draft, published and archived". And only Legal may clone, pm:answers.md "a Non-Legal person cannot clone a playbook". Both are in [dec.2026-11-02.who-may-see-and-change-a-playbook](dec.2026-11-02.who-may-see-and-change-a-playbook.md).

**Today is a gap.** The app's default role lets every user read every playbook. The list menu still holds six items. The Share dialog is still separate. Each is a gap row in `prd-work/findings.md`.

**Reopened on 2026-11-03.** Saumya Pandey asked for the Playbooks sharing rules to go back to the PM team
(pm:request-2026-11-03-playbook-sharing-questions.md "add sharing questions as well in open questions").
These rules are unknown again, each with an open question, and this decision no longer carries them:
- obj-lb-playbook.r.who-may-see-a-playbook
- obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view
- obj-lb-playbook.set-audience.r.the-apps-settings-decide-the-choices
