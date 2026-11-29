---
id: book.answer-obj-lb-playbook-lb-playbook-restore-version
kind: generated
title: What happens when someone does this: Restore an older version's clauses into the draft
status: generated
---

# What happens when: Restore an older version's clauses into the draft

Action `obj-lb-playbook.lb-playbook-restore-version`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Restore version, and Restoring… while it runs" on Playbook header and title menu (the title menu, beside Versions, while an older version is open and the playbook is not archived, for every editor: the owner, an Admin or a Contributor on the playbook's chat, and a Legal Admin on any playbook (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, dec.2026-11-19.side-and-level-roles-given-by-six-teams)); the Version restored kind on Playbook history rows.
- **Where the code starts it:** `screen.playbook-artifact.restore-version`.
- **Its own rules:** 10 (8 decided, 2 today).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-contract-review-clause.l.playbook-clause → keep; obj-lb-playbook-clause.l.playbook → cascade; obj-lb-playbook-version.l.snapshot-clauses → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

An owner or an editor reads an older version and chooses Restore version in the playbook's title
menu. The older version's clauses are written back into the playbook as its draft. Nothing is
published: the published version, and what reviews use, stay as they were until someone publishes.
A history row records who restored which version and when.

**The title menu starts it (LB-307).** While an older version is on screen and the playbook is not
archived, the title menu offers Restore version beside Versions
(fe:clavia/playbooks/playbookTitleMenu.ts "const restoreVersion = s.editor && s.viewingOld && !s.archived"),
which saves unsaved typing, then calls `LB | playbook.restore_version` through the app's wrapper
(fe:data/playbookActions.ts "export function useRestorePlaybookVersion() {") and goes back to the
newest. The toast says "Restored v<n> into the draft. Publish to make it live.", and names any clause
the automation kept because a review cites it (fe:clavia/playbooks/playbookTitleMenu.ts "Kept because a review cites"). A refusal
shows the automation's own words. v5 of the automation is deployed and is the export quoted here
(LB-307). Since v5 it refuses an anonymous caller first
(be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "Sign in to restore a playbook version. Nothing was written."),
then anyone but the owner, then an archived playbook, and it never writes the status. Today the
automation lets only the owner restore and writes no
history row (be:docs/automations/lb-playbook-restore-version.md "A restore writes no history row"),
so both are gaps; an editor is the owner in the app today, so the menu offers it to the owner alone.

(from [part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md))

## 2. Rules it follows

#### obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft · A restore writes the older version's clauses into the draft, and publishes nothing
**When** an owner or an editor restores an older version, **the system shall** write each clause of that version's snapshot over the clause row with the same key, add the ones that are missing, remove the ones the snapshot does not hold, and leave the version number, the published version and every version row as they were, so publishing it stays a separate step.
- Status: decided; answered: q.obj-lb-playbook-restore-version-control.
- Example obj-lb-playbook.lb-playbook-restore-version.x.ana-restores-v2: Given Ana owns "Vendor MSA", published as v3 with 12 clauses; v2 had 10 of them, with older wording. When Ana opens v2 from Versions and chooses Restore version in the title menu. Then the sheet holds the 10 clauses of v2, worded as in v2, and the 2 later clauses are removed; the playbook stays published at v3, and reviews still use v3; one history row of kind restored holds Ana's user id, the key of "Vendor MSA", the number 2 and the time; read back: the playbook, opened again, shows 10 clauses and "unpublished changes", and the Versions list still ends at v3.

#### obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore · The owner or an editor may restore a version
**If** the person who asks may not edit the playbook, **then the system shall** refuse and write nothing.
- Status: decided; answered: q.obj-lb-playbook-restore-version-control.
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). Those are share roles on that one chat: the chat's Admin is not the Admin level role and never makes a person a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin may edit every playbook, their own and anybody else's, without being an editor of it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637)
- Example obj-lb-playbook.lb-playbook-restore-version.x.ben-cannot-restore: Given Ben may see Ana's published "Vendor MSA" and may not open its chat. When Ben calls the restore for v2 directly, going round the screens. Then the call is refused, and nothing is written.

#### obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row · A restore writes one history row of ids
**When** a version is restored, **the system shall** write one history row of kind kind.playbook-history.restored that holds who restored it, as a platform user id, which playbook, which version number, and when.
- Status: decided; answered: q.obj-lb-playbook-restore-version-control.
- Example obj-lb-playbook.lb-playbook-restore-version.x.ana-restores-v2: Given Ana owns "Vendor MSA", published as v3 with 12 clauses; v2 had 10 of them, with older wording. When Ana opens v2 from Versions and chooses Restore version in the title menu. Then the sheet holds the 10 clauses of v2, worded as in v2, and the 2 later clauses are removed; the playbook stays published at v3, and reviews still use v3; one history row of kind restored holds Ana's user id, the key of "Vendor MSA", the number 2 and the time; read back: the playbook, opened again, shows 10 clauses and "unpublished changes", and the Versions list still ends at v3.

#### obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu · Restore version is an item in the playbook's title menu
**When** an owner or an editor opens the title menu, **the system shall** offer Restore version beside Versions; which version it restores is obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored.
- Status: today; answered: q.obj-lb-playbook-new-controls-place, q.obj-lb-playbook-restore-version-control.
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). Those are share roles on that one chat: the chat's Admin is not the Admin level role and never makes a person a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin may edit every playbook, their own and anybody else's, without being an editor of it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637)
- Example obj-lb-playbook.lb-playbook-restore-version.x.ana-restores-v2: Given Ana owns "Vendor MSA", published as v3 with 12 clauses; v2 had 10 of them, with older wording. When Ana opens v2 from Versions and chooses Restore version in the title menu. Then the sheet holds the 10 clauses of v2, worded as in v2, and the 2 later clauses are removed; the playbook stays published at v3, and reviews still use v3; one history row of kind restored holds Ana's user id, the key of "Vendor MSA", the number 2 and the time; read back: the playbook, opened again, shows 10 clauses and "unpublished changes", and the Versions list still ends at v3.

#### obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored · Restore version restores the older version on screen
**When** an owner or an editor reads an older version, opened from Versions, and chooses Restore version, **the system shall** restore that version; the item shows only while an older version is on screen.
- Status: today; answered: q.obj-lb-playbook-restore-which-version.
- Example obj-lb-playbook.lb-playbook-restore-version.x.which-one: Given Ana is reading v2 of "Vendor MSA", opened from Versions. When Ana chooses Restore version. Then v2 is restored; read back: the playbook, opened again, shows the clauses of v2.

#### obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too · A clause the older version lacks is removed, even one a review cites
**When** a restore removes the clause rows the older version does not hold, **the system shall** take out a cited clause as well, and the review that cites it carries on from its pinned version.
- Status: decided; answered: q.obj-lb-playbook-replaced-clause-a-review-cites.
- Example obj-lb-playbook.lb-playbook-restore-version.x.a-cited-clause-goes: Given "Vendor MSA" v3 added the clause "Audit rights", and a contract review cites it. When Ana restores v2, which has no "Audit rights". Then "Audit rights" is removed from the draft; the review goes on, reading "Audit rights" from the version it pinned; read back: the sheet, read again, has no "Audit rights".

#### obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored · Restore version is refused on an archived playbook
**If** an owner or an editor asks to restore a version of an archived playbook, **then the system shall** refuse, write nothing, and say to restore it to a draft first (in words such as "Restore it to a draft first.", which the developers may change).
- Status: decided; answered: q.obj-lb-playbook-clause-archived-is-read-only.
- Example obj-lb-playbook.lb-playbook-restore-version.x.an-archived-one-is-refused: Given Ana's "Vendor MSA" is archived, with versions v1 to v3. When Ana opens v2 and asks for obj-lb-playbook.lb-playbook-restore-version. Then the restore is refused with "Restore it to a draft first.", and nothing is written; read back: the playbook, opened again, is still Archived with its clauses unchanged.

#### obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once · A restore saves typing first, and two restores run one after the other
**When** an owner or an editor restores a version, **the system shall** first save the typing not yet saved, then restore; and **if** two restores of one playbook run at once, **then** each writes in turn, so the one that lands last stands, and each writes its own history row.
- Status: decided; answered: q.obj-lb-playbook-restore-same-time.
- Example obj-lb-playbook.lb-playbook-restore-version.x.two-restores: Given Ana and Ben may both edit "Vendor MSA", and Ben has typing not yet saved. When Ana restores v1 and Ben restores v2 a moment later. Then Ben's typing is saved before his restore runs; the restore that lands last stands, here v2, and two history rows are written; read back: the playbook, opened again, shows the clauses of v2.

#### obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused · An open sheet's save of a clause a restore removed is refused, and the words stay on screen
**If** another editor's sheet saves typing into a clause that a restore has just removed, **then the system shall** refuse that save, keep the typing on that screen, and say the clause was removed by a restore, so the editor may add it again; then that sheet reads the playbook again.
- Status: decided; answered: q.obj-lb-playbook-edit-of-a-removed-clause.
- Example obj-lb-playbook.lb-playbook-restore-version.x.ben-typed-into-a-removed-clause: Given Ana and Ben may both edit "Vendor MSA"; Ben has "Audit rights" open on his sheet. When Ana restores v2, which has no "Audit rights", and then Ben's typing in "Audit rights" saves. Then Ben's save is refused, his words stay on his screen, and he is told the clause was removed by a restore; read back: Ben's sheet, read again, has no "Audit rights", and he may add it again.

#### obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks · The restore keeps the automation's own refusals
**If** the version holds no clauses, its snapshot cannot be read, the number names no version, or the playbook has more than 500 clause rows, **then the system shall** refuse and write nothing; and a run that fails part way is left as it stopped, so restoring again finishes it.
- Status: decided; answered: q.obj-lb-playbook-restore-keeps-the-automations-checks.
- Example obj-lb-playbook.lb-playbook-restore-version.x.an-empty-version: Given "NDA" v1 is a copy's version 1 with no clauses. When Ana restores v1. Then the restore is refused, because it would empty the playbook, and nothing is written.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-contract-review-clause.l.playbook-clause** (obj-lb-contract-review-clause → obj-lb-playbook-clause): **keep**. The review clause keeps the removed clause's key and reads its wording from the version it pinned. The store holds that key with a foreign key, so the foreign key must let the clause row go (f.review-clause-fk-blocks-clause-delete).
  - Rule [obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) · A clause the older version lacks is removed, even one a review cites (its words are above).
- **obj-lb-playbook-clause.l.playbook** (obj-lb-playbook-clause → obj-lb-playbook): **cascade**. The playbook's clause rows become the version's: written over, added, or removed.
  - Rule [obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) · A restore writes the older version's clauses into the draft, and publishes nothing (its words are above).
- **obj-lb-playbook-version.l.snapshot-clauses** (obj-lb-playbook-version → obj-lb-playbook-clause): **keep**. Every version row stays as it is; a clause removed since that version comes back under its old key.
  - Rule [obj-lb-playbook-version.r.a-version-never-changes](../part-2-playbooks/obj-lb-playbook-version/00-about.md) (today): **The system shall** never change a version row after it is written; restoring a version writes the playbook's clause rows and leaves every version row as it was, and only a real delete of the playbook removes its versions.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Version restored (kind.playbook-history.restored): the Version restored kind on Playbook history rows. Home: [kind.playbook-history.restored](../part-2-playbooks/kinds-playbook-history.md).

History types it writes, and the triggers that listen to them:

- Version restored (kind.playbook-history.restored). Triggers that listen: none.

## 6. History rows it writes

- [obj-lb-playbook.history.playbook-events](../part-2-playbooks/obj-lb-playbook/00-about.md): one playbook history row each (decided), of a kind from kinds-playbook-history.md: kind.playbook-history.deleted, kind.playbook-history.restored, kind.playbook-history.owner-changed. Each carries who acted, as a platform user id, and when. They are kept in OBJ_lb_playbook_history (dec.2026-11-30.playbook-history-rows-live-in-their-own-object): a real delete and a restore write theirs; a change of owner is not built, so none of that kind is written yet. Copies: obj-lb-playbook.f.playbook-key · obj-lb-playbook.f.owner-user-id · obj-lb-playbook-version.f.number. Name readable after the target is deleted: no: the row keeps ids only, never a name or an email, so after a delete the screen shows the plain deleted state (conv.deleted-link.r.a-deleted-link-reads-as-deleted). Kept for: for ever, ids only; a person who is erased keeps their id and the screen shows Deleted user (q.obj-lb-playbook-history-kept-for).
- A person's history row of type Version restored (kind.playbook-history.restored); see [kind.playbook-history.restored](../part-2-playbooks/kinds-playbook-history.md).

## 7. Other cases

- **call-fails**: [obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) · The restore keeps the automation's own refusals (decided; answered: q.obj-lb-playbook-restore-keeps-the-automations-checks).
- **changed-while-open**: [obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) · An open sheet's save of a clause a restore removed is refused, and the words stay on screen (decided; answered: q.obj-lb-playbook-edit-of-a-removed-clause).
- **copy**: n/a, a restore writes into the same playbook; copying from a version is obj-lb-playbook.lb-playbook-duplicate.
- **deleted-link**: [obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) · The restore keeps the automation's own refusals (decided; answered: q.obj-lb-playbook-restore-keeps-the-automations-checks).
- **empty-input**: [obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) · The restore keeps the automation's own refusals (decided; answered: q.obj-lb-playbook-restore-keeps-the-automations-checks).
- **outside**: n/a, nothing leaves Legal Brain.
- **part-done**: [obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) · The restore keeps the automation's own refusals (decided; answered: q.obj-lb-playbook-restore-keeps-the-automations-checks).
- **same-time**: [obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) · A restore saves typing first, and two restores run one after the other (decided; answered: q.obj-lb-playbook-restore-same-time).
- **time**: n/a, the restore takes effect at once; publishing is a separate step.
- **who-may**: [obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) · The owner or an editor may restore a version (decided; answered: q.obj-lb-playbook-restore-version-control).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook-version.r.a-version-never-changes](../part-2-playbooks/obj-lb-playbook-version/00-about.md) · A version row is written once and never changed (today).
- [conv.deleted-link.r.a-deleted-link-reads-as-deleted](../conventions/deleted-link.md) · A link to a thing that is gone shows a plain deleted state (decided; answered: q.obj-lb-playbook-version-publish-history-row).

## 10. Open questions on the way

- [q.obj-lb-playbook-history-kept-for](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): How long are the playbook history rows kept (deleted, restored, owner changed, published)? They hold ids only. If no answer: wait.
- [q.obj-lb-playbook-replaced-clause-a-review-cites](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) (one-way door, answered): Restore and the agent import both replace a draft's clauses. A contract review may cite a clause they would remove. Restore keeps such a clause; the import removes it. Which way for both? If no answer: wait.
- [q.obj-lb-playbook-restore-version-control](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) (one-way door, answered): The restore automation exists and no screen calls it. Should there be a Restore control, who may use it, and does it publish? If no answer: wait.
- [q.obj-lb-playbook-version-publish-history-row](../part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md) (one-way door, answered): Should each publish write a history row, and what may it copy? If no answer: wait.
- [q.obj-lb-playbook-clause-archived-is-read-only](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) (two-way door, answered): May the clauses of an archived playbook be edited, added or removed? If no answer: no, read only: restore it to a draft first (recommended).
- [q.obj-lb-playbook-edit-of-a-removed-clause](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) (two-way door, answered): An editor's open sheet holds a clause that another editor's restore just removed, and saves typing into it. What happens to that typing? If no answer: refuse the save, keep the typing on screen, say the clause was removed by a restore, and read the playbook again (recommended).
- [q.obj-lb-playbook-new-controls-place](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): Where do the new Change owner and Restore version controls sit? The PM said what they do, not where. If no answer: both in the playbook's title menu (recommended).
- [q.obj-lb-playbook-restore-keeps-the-automations-checks](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) (two-way door, answered): When the Restore control is built on today's restore automation, does it keep its own checks: refuse an empty version, an unreadable snapshot, a number with no version and more than 500 clause rows; and leave a half-done run as it stopped? If no answer: keep them all, as today (recommended).
- [q.obj-lb-playbook-restore-same-time](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) (two-way door, answered): Two editors restore versions of one playbook at once, or one restores while another has typing not yet saved. What happens? If no answer: typing is saved first; the restores run one after the other, the last one stands, and each writes its history row (recommended).
- [q.obj-lb-playbook-restore-which-version](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) (two-way door, answered): Restore version sits in the title menu. Which version does it restore? If no answer: the older version on screen, opened from Versions; the item shows only while an older version is on screen (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
