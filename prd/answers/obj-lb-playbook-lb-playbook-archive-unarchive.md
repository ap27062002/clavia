---
id: book.answer-obj-lb-playbook-lb-playbook-archive-unarchive
kind: generated
title: What happens when someone does this: Restore an archived playbook to drafts
status: generated
---

# What happens when: Restore an archived playbook to drafts

Action `obj-lb-playbook.lb-playbook-archive-unarchive`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Restore, in a band that says "Archived · read-only. Restore it to edit or publish it."" on Playbook header and title menu (above the sheet of an archived playbook; for the owner and for an Admin on the Legal team (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores); others see "Archived · read-only" alone); "Restore, and Restoring… while it runs" on Playbook header and title menu (the title menu, on an archived playbook; for the owner and for an Admin on the Legal team (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores)).
- **Where the code starts it:** `screen.playbook-artifact.restore-to-drafts`, `screen.playbook-artifact.archived-banner-restore`.
- **Its own rules:** 6 (1 decided, 2 removed, 3 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

The owner, or an Admin on the Legal team
(obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores), opens an
archived playbook and chooses Restore, in its title menu or in the Archived
band above the sheet. The browser calls `LB | playbook.archive` with the job `unarchive`, reads the
playbook again and says what happened. These two are the only way back from the archive, since the
list's row menu no longer offers it (fe:clavia/artifact/viewers/PlaybookArtifact.tsx "an archived playbook's way back").

The PM decided a restored playbook always comes back as a draft, so reviews use it again only after
someone publishes it. Since version 4 of the automation (LB-304) the server does this, and it
refuses a playbook that is not archived (be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Put the playbook back to draft").
**The screen's words have not caught up**: for a playbook that was ever published, the toast still
says "Restored. It is published again." (obj-lb-playbook.lb-playbook-archive-unarchive.t.toast).

(from [part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md))

## 2. Rules it follows

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft · A restored playbook always comes back as a draft
**When** the owner, or an Admin on the Legal team, restores an archived playbook, **the system shall** set its status to draft, whether or not it was ever published, and keep its published version number, its link name and who can view it, so reviews and its audience use it again only after it is published.
- Status: today; answered: q.obj-lb-playbook-unarchive-goes-to-draft.
- Example obj-lb-playbook.lb-playbook-archive-unarchive.x.a-published-one-comes-back-as-a-draft: Given Ana owns "Vendor MSA", published as v3 to the workspace, then archived; Ben could see it while it was published. When Ana opens it and chooses Restore. Then its status is draft; its published version stays 3 and its link name and audience stay; the screen says "Restored to drafts."; Ben no longer sees "Vendor MSA" until Ana publishes it again; read back: the Playbooks list, read again, shows "Vendor MSA" as Draft.

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live · Today a playbook that was ever published goes back to published
**When** the owner restores an archived playbook that has a published version, **the system shall**, today, set it back to published at that version, so reviews and its audience use it again at once; one that was never published goes back to draft.
- Status: removed.
- Example obj-lb-playbook.lb-playbook-archive-unarchive.x.today-it-goes-live: Given Ana owns "Vendor MSA", published as v3, then archived. When Ana chooses Restore. Then until version 4 of the automation, its status was published at v3, and new reviews could pick it at once; the screen said "Restored. It is published again."; read back: the Playbooks list, read again, showed "Vendor MSA" as Published.

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored · Only an archived playbook is restored to drafts
**If** a call asks to restore a playbook that is not archived, **then the system shall** refuse and write nothing, so a restore never takes a published playbook back to a draft.
- Status: today; answered: q.obj-lb-playbook-unarchive-goes-to-draft, q.playbook-publish-and-share.
- Example obj-lb-playbook.lb-playbook-archive-unarchive.x.a-live-one-is-not-unpublished: Given Ana owns "NDA", published as v2 and not archived. When Ana calls the restore job for "NDA" directly, going round the screens. Then the call is refused, and nothing is written; "NDA" stays published at v2.

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores · The owner, or an Admin on the Legal team, restores an archived playbook
**When** the restore comes from the playbook's owner, or from an Admin on the Legal team, **the system shall** restore it to drafts; **if** it comes from anyone else, **then it shall** turn it down with no write.
- Status: decided; answered: q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely.
- Example obj-lb-playbook.lb-playbook-archive-unarchive.x.an-admin-restores-anothers-playbook: Given Ana's "Vendor MSA" is archived; Priya is an Admin on the Legal team and is not its owner. When Priya restores "Vendor MSA". Then its status is draft, and the screen says "Restored to drafts."; today the deployed automation refuses Priya and the menu offers her no Restore, which is the gap and not the rule; read back: the Playbooks list, read again, shows "Vendor MSA" as Draft.

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.only-the-owner-restores-to-drafts · Only the owner may restore an archived playbook
**If** a restore to drafts comes from anyone but the owner, **then the system shall** turn it down with no write; the title menu offers the item to the owner alone. (Since the ruling of 2026-11-09 a Legal Admin restores any archived playbook too: obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores.)
- Status: removed.
- Example obj-lb-playbook.lb-playbook-archive-unarchive.x.priya-cannot-restore: Given Ana's "Vendor MSA" is archived; Priya is an Admin on the Legal team, not its owner, and may see it. When Priya opens its title menu. Then the menu offers nothing, and no Restore; a direct call from Priya is refused with "Only the owner of this playbook can archive, unarchive or delete it. Nothing was written.".

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so · After a restore the playbook is read again and the screen says where it went
**When** the restore answers that it restored the playbook, **the system shall** read the playbook again and say "Restored to drafts."; when it is refused, fails, or answers with no success, it shall say why, or "This playbook could not be changed.", and leave the playbook archived on screen.
- Status: today.
- Example obj-lb-playbook.lb-playbook-archive-unarchive.x.a-published-one-comes-back-as-a-draft: Given Ana owns "Vendor MSA", published as v3 to the workspace, then archived; Ben could see it while it was published. When Ana opens it and chooses Restore. Then its status is draft; its published version stays 3 and its link name and audience stay; the screen says "Restored to drafts."; Ben no longer sees "Vendor MSA" until Ana publishes it again; read back: the Playbooks list, read again, shows "Vendor MSA" as Draft.
- Example obj-lb-playbook.lb-playbook-archive-unarchive.x.the-call-fails: Given Ana's "Vendor MSA" is archived, and the network drops. When Ana chooses Restore. Then the screen says "This playbook could not be changed."; read back: the playbook, opened again, is still Archived.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md) · After a restore the playbook is read again and the screen says where it went (today).
- **copy**: n/a, a restore never copies; a copy of an archived playbook is already a draft of its own.
- **deleted-link**: [obj-lb-playbook.r.a-link-opens-one-playbook](../part-2-playbooks/obj-lb-playbook/00-about.md) · A playbook's own address and its link page open it, or say why not (today).
- **empty-input**: n/a, the restore takes only the playbook's key, from the menu of the playbook on screen; nothing is typed.
- **outside**: n/a, nothing leaves Legal Brain.
- **same-time**: [obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md) · Only an archived playbook is restored to drafts (today; answered: q.obj-lb-playbook-unarchive-goes-to-draft, q.playbook-publish-and-share).
- **time**: n/a, the restore takes effect at once.
- **who-may**: [obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md) · The owner, or an Admin on the Legal team, restores an archived playbook (decided; answered: q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely).

## 8. Where the screen says something else

- screen.playbook-artifact.restore-to-drafts shows: Restore. What really happens: shown only on an archived playbook, in the title menu and in the Archived band; decided: to the owner and to an Admin on the Legal team (2026-11-09); today the owner alone sees it, the gap `f.playbook-row-menu-delete-owner-only` (rule [obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook.r.a-link-opens-one-playbook](../part-2-playbooks/obj-lb-playbook/00-about.md) · A playbook's own address and its link page open it, or say why not (today).

## 10. Open questions on the way

- [q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (one-way door, answered): Who may delete and archive a playbook, and when is a delete real? Today delete and archive are the owner's alone, and a delete is real only when the playbook was never published and no contract uses it, else it archives instead. If no answer: wait.
- [q.obj-lb-playbook-unarchive-goes-to-draft](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md) (one-way door, answered): Restore to drafts puts a playbook that was ever published straight back to published, while the toast says "Back in drafts." Which should it be? If no answer: wait.
- [q.playbook-publish-and-share](../part-2-playbooks/obj-lb-playbook/set-audience.md) (one-way door, answered): Is who can view a playbook chosen in the Publish dialog, or in a separate Share dialog? Is there an Unpublish? If no answer: wait.

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
