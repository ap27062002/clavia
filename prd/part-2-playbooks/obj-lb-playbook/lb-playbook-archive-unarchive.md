---
id: obj-lb-playbook.lb-playbook-archive-unarchive
kind: action
thing: obj-lb-playbook
verb: restore
title: Restore an archived playbook to drafts
feature: feat.playbooks-archive-and-delete.scope.archive-unarchive
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbook-artifact.restore-to-drafts, screen.playbook-artifact.archived-banner-restore]
started_by: []
undoes: obj-lb-playbook.lb-playbook-archive-archive
touches: []
writes_fields: [obj-lb-playbook.f.status, obj-lb-playbook.f.updated-at]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Restore an archived playbook to drafts

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-lb-playbook-archive-unarchive.md](../../answers/obj-lb-playbook-lb-playbook-archive-unarchive.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, or a Legal Admin
(obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores), opens an
archived playbook and chooses Restore, in its title menu or in the Archived
band above the sheet. The browser calls `LB | playbook.archive` with the job `unarchive`, reads the
playbook again and says what happened. These two are the only way back from the archive, since the
list's row menu no longer offers it (fe:clavia/artifact/viewers/PlaybookArtifact.tsx "an archived playbook's way back").

The PM decided a restored playbook always comes back as a draft, so reviews use it again only after
someone publishes it. Since version 4 of the automation (LB-304) the server does this, and it
refuses a playbook that is not archived (be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "Put the playbook back to draft").
**The screen's words have not caught up**: for a playbook that was ever published, the toast still
says "Restored. It is published again." (obj-lb-playbook.lb-playbook-archive-unarchive.t.toast).

## 2. Rules

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft · A restored playbook always comes back as a draft
**When** the owner, or a Legal Admin, restores an archived playbook, **the system shall** set its status to draft, whether or not it was ever published, and keep its published version number, its link name and who can view it, so reviews and its audience use it again only after it is published.

```rule
id: obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft
ears: event
uses: [obj-lb-playbook.f.status, obj-lb-playbook.f.published-version]
cases: []
states: [obj-lb-playbook.s.archived, obj-lb-playbook.s.draft]
status: today
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-unarchive-goes-to-draft]
examples: [obj-lb-playbook.lb-playbook-archive-unarchive.x.a-published-one-comes-back-as-a-draft]
proofs: [tests/automations/6ae182ccf0959a6e5a711f6f.json#lb304-restoring-a-published-playbook-sets-status-draft-never-live, tests/automations/6ae182ccf0959a6e5a711f6f.json#lb304-still-works-restoring-a-never-published-playbook-sets-draft]
sources:
  - pm:answers.md "a restored archived playbook always comes back as a draft; reviews use it again only after someone publishes it"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "Put the playbook back to draft"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "was unarchived and restored to drafts."
```

A draft is seen only by its owner, its editors and an Admin (obj-lb-playbook.r.who-may-see-a-playbook). So the other people it was
published to lose sight of it until the next publish, and its link page says the link is broken.
Publishing it again takes a new version, because a draft always counts as changed
(fe:clavia/playbooks/PublishPlaybookDialog.tsx "const contentChanged = !published || hasUnpublishedChanges(pb)").

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live · Today a playbook that was ever published goes back to published
**When** the owner restores an archived playbook that has a published version, **the system shall**, today, set it back to published at that version, so reviews and its audience use it again at once; one that was never published goes back to draft.

```rule
id: obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live
ears: event
uses: [obj-lb-playbook.f.published-version]
cases: []
states: [obj-lb-playbook.s.archived, obj-lb-playbook.s.live]
status: removed
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-unarchive.x.today-it-goes-live]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "was unarchived and restored to drafts"
```

This was the code until version 4 of the automation. The branch that sent a published playbook back
to published is gone (be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "Record the draft outcome"); every restore now follows
obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft. The rule
is kept as the record.

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored · Only an archived playbook is restored to drafts
**If** a call asks to restore a playbook that is not archived, **then the system shall** refuse and write nothing, so a restore never takes a published playbook back to a draft.

```rule
id: obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored
ears: unwanted
uses: [obj-lb-playbook.f.status]
cases: [bad-state]
states: [obj-lb-playbook.s.live, obj-lb-playbook.s.draft]
status: today
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-unarchive-goes-to-draft, q.playbook-publish-and-share]
examples: [obj-lb-playbook.lb-playbook-archive-unarchive.x.a-live-one-is-not-unpublished]
proofs: [tests/automations/6ae182ccf0959a6e5a711f6f.json#lb304-unarchiving-a-playbook-that-is-not-archived-is-refused]
sources:
  - pm:answers.md "a restored archived playbook always comes back as a draft"
  - pm:answers.md "one Publish dialog that also decides who can view, and no Unpublish"
  - fe:clavia/playbooks/playbookTitleMenu.ts "const archiveOrRestore = s.archived"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "Refuse an unarchive of a playbook that is not archived"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "is not archived, so there is nothing to unarchive. Nothing was written."
```

The screen offers the item only on archived playbooks, and since version 4 the automation checks
the status too, so a direct call on a published playbook cannot unpublish it.

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores · The owner, or a Legal Admin, restores an archived playbook
**When** the restore comes from the playbook's owner, or from a Legal Admin, **the system shall** restore it to drafts; **if** it comes from anyone else, **then it shall** turn it down with no write. Who is a Legal Admin: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook.

```rule
id: obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores
ears: complex
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely]
examples: [obj-lb-playbook.lb-playbook-archive-unarchive.x.an-admin-restores-anothers-playbook]
proofs: []
sources:
  - pm:request-2026-11-09-admin-deletes-playbooks.md "a legal admin can delete and archive playbook completely"
  - pm:answers.md "so may restore an archived one to drafts"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

The PM's 2026-11-09 ruling gives a Legal Admin archive on any playbook, and the restore is its way
back, so it goes with it. **The screens follow this; the server does not yet**: the title menu and
Archived band offer Restore to the owner and to a Legal Admin
(fe:data/playbookAccess.ts "export function mayRestorePlaybook(row: Pick<PlaybookRow, 'ownerUserId'>, me: Viewer): boolean {"),
while the automation still refuses everyone but the owner, the gap
`f.playbook-delete-still-conditioned-and-owner-only`.

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.only-the-owner-restores-to-drafts · Only the owner may restore an archived playbook
**If** a restore to drafts comes from anyone but the owner, **then the system shall** turn it down with no write; the title menu offers the item to the owner alone. (Since the ruling of 2026-11-09 a Legal Admin restores any archived playbook too: obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores.)

```rule
id: obj-lb-playbook.lb-playbook-archive-unarchive.r.only-the-owner-restores-to-drafts
ears: unwanted
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: [obj-lb-playbook.s.archived]
status: removed
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-unarchive.x.priya-cannot-restore]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Only the owner of this playbook can archive or unarchive it"
  - fe:clavia/playbooks/playbookTitleMenu.ts "if (!s.mine) return restoreVersion ? ['restore-version'] : []"
```

The example below is kept as the record of today's behaviour, which is now the gap, not the rule.

#### obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so · After a restore the playbook is read again and the screen says where it went
**When** the restore answers that it restored the playbook, **the system shall** read the playbook again and say "Restored to drafts."; when it is refused, fails, or answers with no success, it shall say why, or "This playbook could not be changed.", and leave the playbook archived on screen.

```rule
id: obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so
ears: event
uses: []
cases: [call-fails]
states: [obj-lb-playbook.s.archived]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-unarchive.x.a-published-one-comes-back-as-a-draft, obj-lb-playbook.lb-playbook-archive-unarchive.x.the-call-fails]
proofs: []
sources:
  - fe:clavia/playbooks/playbookTitleMenu.ts "export const RESTORED_TO_DRAFTS = 'Restored to drafts.'"
  - fe:clavia/playbooks/playbookTitleMenu.ts "if (result?.success === true && result.action_taken === 'unarchive') return { ok: true, words: RESTORED_TO_DRAFTS }"
  - fe:clavia/playbooks/playbookTitleMenu.ts "export const NOT_CHANGED = 'This playbook could not be changed.'"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const result = await archive({ playbookKey: pb.id, action: 'unarchive' })"
```

Since LB-304 the words no longer read the published version: they say "Restored to drafts." only
when the automation answers that it unarchived, and a refusal shows the automation's own words
(prd-work/slices/slice.obj-lb-playbook-lb-playbook-archive-unarchive/evidence.md). The playbook
and the list are read again either way. Restore runs once per press, and reads "Restoring…" while
the call is out (fe:clavia/artifact/viewers/PlaybookArtifact.tsx "running === 'restore' ? 'Restoring…' : RESTORE").
Whether the automation itself sends a once-published playbook to drafts is
obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft.

## 3. Examples

```example
id: obj-lb-playbook.lb-playbook-archive-unarchive.x.a-published-one-comes-back-as-a-draft
rules: [obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft, obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so]
case: restore
states: [obj-lb-playbook.s.archived]
given:
  - Ana owns "Vendor MSA", published as v3 to the workspace, then archived
  - Ben could see it while it was published
when: Ana opens it and chooses Restore
then:
  - its status is draft; its published version stays 3 and its link name and audience stay
  - the screen says "Restored to drafts."
  - Ben no longer sees "Vendor MSA" until Ana publishes it again
  - read back: the Playbooks list, read again, shows "Vendor MSA" as Draft
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-unarchive.x.today-it-goes-live
rules: [obj-lb-playbook.lb-playbook-archive-unarchive.r.today-a-published-one-goes-back-live]
case: restore
states: [obj-lb-playbook.s.archived]
given:
  - Ana owns "Vendor MSA", published as v3, then archived
when: Ana chooses Restore
then:
  - until version 4 of the automation, its status was published at v3, and new reviews could pick it at once
  - the screen said "Restored. It is published again."
  - read back: the Playbooks list, read again, showed "Vendor MSA" as Published
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-unarchive.x.a-live-one-is-not-unpublished
rules: [obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored]
case: bad-state
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "NDA", published as v2 and not archived
when: Ana calls the restore job for "NDA" directly, going round the screens
then:
  - the call is refused, and nothing is written
  - "NDA" stays published at v2
proof: none
```

History, kept with the removed rule only-the-owner-restores-to-drafts: under the decided rule obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores, Priya, a Legal Admin, is offered Restore and her call goes through. The refusal below is what today's automation says, the named gap.

```example
id: obj-lb-playbook.lb-playbook-archive-unarchive.x.priya-cannot-restore
rules: [obj-lb-playbook.lb-playbook-archive-unarchive.r.only-the-owner-restores-to-drafts]
case: who-may
states: [obj-lb-playbook.s.archived]
given:
  - Ana's "Vendor MSA" is archived
  - Priya is a Legal Admin, not its owner, and may see it
when: Priya opens its title menu
then:
  - the menu offers nothing, and no Restore
  - a direct call from Priya is refused with "Only the owner of this playbook can archive, unarchive or delete it. Nothing was written."
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-unarchive.x.an-admin-restores-anothers-playbook
rules: [obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores]
case: who-may
states: [obj-lb-playbook.s.archived]
given:
  - Ana's "Vendor MSA" is archived
  - Priya is a Legal Admin and is not its owner
when: Priya restores "Vendor MSA"
then:
  - its status is draft, and the screen says "Restored to drafts."
  - today the deployed automation refuses Priya and the menu offers her no Restore, which is the gap and not the rule
  - read back: the Playbooks list, read again, shows "Vendor MSA" as Draft
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-unarchive.x.the-call-fails
rules: [obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so]
case: call-fails
states: [obj-lb-playbook.s.archived]
given:
  - Ana's "Vendor MSA" is archived, and the network drops
when: Ana chooses Restore
then:
  - the screen says "This playbook could not be changed."
  - read back: the playbook, opened again, is still Archived
proof: none
```

## 4. Ripple
None: a restore to drafts changes only the status and the last change, and no link is changed by it.

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4). A draft is never used by a new
review, so nothing starts using it until it is published.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.lb-playbook-archive-unarchive.k.same-time | same-time | obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.copy | copy | n/a: a restore never copies; a copy of an archived playbook is already a draft of its own |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.outside | outside | n/a: nothing leaves Legal Brain |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.who-may | who-may | obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.time | time | n/a: the restore takes effect at once |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.changed-while-open | changed-while-open | obj-lb-playbook.lb-playbook-archive-unarchive.r.the-screen-reads-it-again-and-says-so |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.empty-input | empty-input | n/a: the restore takes only the playbook's key, from the menu of the playbook on screen; nothing is typed |
| obj-lb-playbook.lb-playbook-archive-unarchive.k.deleted-link | deleted-link | obj-lb-playbook.r.a-link-opens-one-playbook |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-unarchive.t.toast | screen.playbook-artifact.restore-to-drafts | Restored to drafts. | the playbook is a draft again, whether or not it was ever published | obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | yes |
| obj-lb-playbook.lb-playbook-archive-unarchive.t.menu-item | screen.playbook-artifact.restore-to-drafts | Restore | shown only on an archived playbook, in the title menu and in the Archived band; decided: to the owner and to a Legal Admin (2026-11-09); today the owner alone sees it, the gap `f.playbook-row-menu-delete-owner-only` | obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored | no |

## 8. Open questions

```question
id: q.obj-lb-playbook-unarchive-goes-to-draft
blocks: [obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft, obj-lb-playbook.lb-playbook-archive-unarchive.r.only-an-archived-playbook-is-restored]
ask: Restore to drafts puts a playbook that was ever published straight back to published, while the toast says "Back in drafts." Which should it be?
options: [always a draft: reviews use it again only after someone publishes it (recommended); as today: back to published when it was ever published]
recommended: always a draft: reviews use it again only after someone publishes it (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "a restored archived playbook always comes back as a draft; reviews use it again only after someone publishes it". dec.2026-11-02.playbook-delete-and-archive carries it
```
