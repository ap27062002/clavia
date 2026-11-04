---
id: dec.2026-11-04.playbook-row-menu-all-options
kind: decision
title: A Playbooks list row's menu holds every option again, Share included, beside Copy Link and Download
status: agreed
---

# A Playbooks list row's menu holds every option again, Share included, beside Copy Link and Download

## 1. Question
LB-212. Since LB-309 (dec.2026-11-03.playbooks-list-honest-and-row-menu) a Playbooks list row's menu
held Copy Link and Download only, as Harshal Kotti answered q.playbook-list-row-menu on 2026-10-31.
Vinay Khatri asked on 2026-11-04 for "all options" on the row: view, edit with chat, rename,
duplicate, share and delete, the prototype's six items. What does the row menu hold now, and is
Share on the row a second place that sets who can view (q.playbook-sharing-where-chosen)?

## 2. Choice

```decision
id: dec.2026-11-04.playbook-row-menu-all-options
question: What does a Playbooks list row's menu hold, and does its Share set who can view?
options: [the prototype's six items, View, Edit with Chat, Rename, Share, Duplicate and Delete, with Copy Link and Download kept beside them, each item shown only to whoever the same action lets in on the playbook itself, and Share opening the Share dialog, owner only | Copy Link and Download only, as decided on 2026-10-31 | the prototype's six items only, with Copy Link and Download dropped]
chosen: the prototype's six items, View, Edit with Chat, Rename, Share, Duplicate and Delete, with Copy Link and Download kept beside them, each item shown only to whoever the same action lets in on the playbook itself, and Share opening the Share dialog, owner only
reason: asked in chat on 2026-11-04, pm:request-2026-11-04-playbook-row-menu-all-options.md "we want all options", pm:answers.md "view , edit with chat , rename , duplicate , share and delete". "All options" keeps the two items the row already had, so Copy Link and Download stay, between Duplicate and the rule above Delete, which keeps the prototype's order and its one destructive item last. Share is one of the items asked for, which answers q.playbook-sharing-where-chosen: pm:answers.md "keep a separate Share dialog too"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-04
answers: [q.playbook-list-row-menu, q.playbook-sharing-where-chosen]
changes: [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download, obj-lb-playbook.set-audience.r.the-publish-dialog-decides-who-can-view, obj-lb-playbook.lb-playbook-archive-delete.t.list-item, obj-lb-playbook.lb-playbook-duplicate.t.list-item, obj-lb-playbook.rename.t.list-item, obj-lb-playbook.set-audience.t.share-dialog, obj-lb-playbook.set-audience.t.share-failed, screen.playbooks-list-screen.view, screen.playbooks-list-screen.edit-with-chat, screen.playbooks-list-screen.rename, screen.playbooks-list-screen.share, screen.playbooks-list-screen.duplicate, screen.playbooks-list-screen.delete, screen.rename-playbook-dialog, screen.share-playbook-dialog]
may_change_if: the PM team decides the row menu again, or decides that who can view is chosen in the Publish dialog only
```

## 3. Why
**This reverses an answer.** Harshal Kotti's answer of 2026-10-31 to q.playbook-list-row-menu (Copy
Link and Download only) stays in `prd-work/pm/answers.md` as the record; the answer row of
2026-11-04 is the one that holds now.

**One-way door.** Share on the row writes who can view a playbook (privacy), and the row's Delete
deletes data. Both are decided by a person, Vinay Khatri, and neither widens who may do them: each
item is shown to whoever the same action already lets in where the playbook itself offers it. Share
and Rename are the owner's, not on an archived playbook; Delete is the owner's; Edit with Chat is an
editor's (today the owner), not on an archived playbook; Duplicate is where Clone can run (a Legal
role, and another's playbook only once published); View, Copy Link and Download are everyone's who
sees the row.

**What this does not decide.** Who may set who can view (q.playbook-sharing-who-publishes) and which
choices are offered (q.playbook-sharing-view-choices) stay open. The Share dialog offers what it
offered before LB-309: Restricted with the people added, or everyone at the workspace, the owner
alone. The Share dialog still writes the row from the browser
(obj-lb-playbook.r.the-browser-writes-the-row-itself), which is not changed here.

The standing authority for an answer of this kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
