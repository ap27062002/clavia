---
id: dec.2026-11-02.playbook-delete-and-archive
kind: decision
title: A playbook is deleted for real only when nothing uses it, archive is on purpose, and a restored playbook is always a draft
status: agreed
---

# A playbook is deleted for real only when nothing uses it, archive is on purpose, and a restored playbook is always a draft

## 1. Question
When does Delete really remove a playbook, and what does it erase? Can an owner archive a playbook on purpose? What state does a restored playbook come back in, and can an archived one be published? What happens to reviews already under way, and to a delete that stops half way?

## 2. Choice

```decision
id: dec.2026-11-02.playbook-delete-and-archive
question: When is a playbook deleted, archived or restored, and what happens to the things that use it?
options: [delete for real only a playbook never published and used by no contract, else archive it; a real delete erases clauses and versions and writes one history row of ids; a 6-second Undo in the browser; an Archive item in the title menu; a restored playbook is always a draft; publish refuses an archived playbook; a review under way finishes on its pinned version; a delete that stops half way is finished by pressing Delete again | delete only when no open contract uses it | always delete]
chosen: delete for real only a playbook never published and used by no contract, else archive it; a real delete erases clauses and versions and writes one history row of ids; a 6-second Undo in the browser; an Archive item in the title menu; a restored playbook is always a draft; publish refuses an archived playbook; a review under way finishes on its pinned version; a delete that stops half way is finished by pressing Delete again
reason: the PM answered each part in chat on 2026-11-02. pm:answers.md "a delete really deletes only when the playbook was never published and no contract, open or closed, uses it". pm:answers.md "a real delete erases the playbook, its clause rows and its version rows". pm:answers.md "keep it: a 6-second Undo kept in the browser". pm:answers.md "yes, an Archive item in the playbook's title menu". pm:answers.md "a restored archived playbook always comes back as a draft". pm:answers.md "refuse: publish refuses an archived playbook". pm:answers.md "a review already started finishes against the version it pinned". pm:answers.md "a retry finishes it". pm:answers.md "the clauses of an archived playbook cannot be edited, added or removed". pm:answers.md "while a playbook is archived its title and description cannot be changed either".
door: one-way
decided_by: Saumya Pandey
date: 2026-11-02
answers: [q.obj-lb-playbook-when-delete-is-real, q.obj-lb-playbook-what-delete-erases, q.obj-lb-playbook-delete-undo-window, q.obj-lb-playbook-archive-control, q.obj-lb-playbook-unarchive-goes-to-draft, q.obj-lb-playbook-publish-from-archived, q.obj-lb-playbook-archive-reviews-under-way, q.obj-lb-playbook-delete-half-done, q.obj-lb-playbook-clause-archived-is-read-only, q.obj-lb-playbook-archived-name-is-read-only]
changes: [obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook, obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version, obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu, obj-lb-playbook.r.publish-from-archived, obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft, obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-delete.r.the-delete-waits-out-a-6-second-undo, obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-writes-one-history-row, obj-lb-playbook.lb-playbook-archive-delete.r.a-failed-step-stops-the-run, obj-lb-playbook-clause.l.playbook, obj-lb-playbook-version.l.playbook, obj-lb-playbook-version.lb-playbook-publish.t.archived, obj-lb-playbook.lb-playbook-archive-archive.t.menu-item, obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook, obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause, obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook, obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook, obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast, obj-lb-playbook.lb-playbook-archive-delete.t.confirm, obj-lb-playbook.lb-playbook-archive-delete.t.deleted-toast, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-clause.l.playbook, obj-lb-playbook.lb-playbook-archive-delete~obj-lb-playbook-version.l.playbook, obj-lb-playbook.lb-playbook-archive-unarchive.t.menu-item, obj-lb-playbook.lb-playbook-archive-unarchive.t.toast, obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only, legal-request.l.playbook, obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import, obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored, obj-lb-playbook.edit-description.r.an-archived-description-is-read-only, obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed]
may_change_if: the firm must keep a deleted playbook for a fixed time, or wants a bin
```

## 3. Why
**Same as today, and gaps.** When a delete is real is today's rule. Today a real delete writes no history row. Restore to drafts sends a published playbook back to live. Publish puts an archived playbook live again. The Archive item is not built. Each is a findings row.

**History rows.** How long they are kept is in [dec.2026-11-02.playbook-versions-and-history](dec.2026-11-02.playbook-versions-and-history.md).

**Later, 2026-11-09: the PM overruled the delete guard and the owner-only hold.** Apoorva Ankit,
shown "a playbook is truly deleted only if it was never published and no contract uses it.
Otherwise it is archived instead", said "a legal admin can delete and archive playbook completely ,
change this in prd", then "without any ccondition"
(pm:request-2026-11-09-admin-deletes-playbooks.md). A delete is now always complete, with no
condition at all, and nothing archives instead; and a Legal Admin may delete, archive and restore
any playbook beside the owner. The erase set, the one history row of ids, the 6-second Undo, the
Archive item, restore always to a draft, publish refusing an archived playbook, the review-under-way
answer and the half-way retry all stand. This page is kept as decided rather than rewritten;
q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely is where the ruled behaviour now
lives. What a review that pinned a deleted playbook's version shows afterwards was answered on
2026-11-13: nothing is kept for it
([dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews](dec.2026-11-13.a-playbook-delete-keeps-nothing-for-reviews.md)). The standing authority for an answer of this
kind is [dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
