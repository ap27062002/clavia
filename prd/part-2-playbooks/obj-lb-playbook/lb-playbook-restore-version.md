---
id: obj-lb-playbook.lb-playbook-restore-version
kind: action
thing: obj-lb-playbook
verb: restore
title: Restore an older version's clauses into the draft
feature: feat.playbooks-publish.scope.restore-version
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbook-artifact.restore-version]
started_by: []
touches: [obj-lb-playbook-clause.l.playbook, obj-lb-playbook-version.l.snapshot-clauses, obj-lb-contract-review-clause.l.playbook-clause]
writes_fields: [obj-lb-playbook.f.updated-at, obj-lb-playbook-clause.f.clause-key, obj-lb-playbook-clause.f.playbook, obj-lb-playbook-clause.f.section, obj-lb-playbook-clause.f.section-order, obj-lb-playbook-clause.f.clause-order, obj-lb-playbook-clause.f.title, obj-lb-playbook-clause.f.starting-position, obj-lb-playbook-clause.f.not-acceptable, obj-lb-playbook-clause.f.fallback-1, obj-lb-playbook-clause.f.fallback-2, obj-lb-playbook-clause.f.fallback-3, obj-lb-playbook-clause.f.fallback-4]
writes_history: [kind.playbook-history.restored]
edits_kinds: []
reads: [obj-lb-playbook-version, obj-lb-playbook-clause, obj-lb-contract-review-clause]
status: draft
old_ids: [obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-kept -> obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too]
---

# Restore an older version's clauses into the draft

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-lb-playbook-restore-version.md](../../answers/obj-lb-playbook-lb-playbook-restore-version.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft · A restore writes the older version's clauses into the draft, and publishes nothing
**When** an owner or an editor restores an older version, **the system shall** write each clause of that version's snapshot over the clause row with the same key, add the ones that are missing, remove the ones the snapshot does not hold, and leave the version number, the published version and every version row as they were, so publishing it stays a separate step.

```rule
id: obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft
ears: event
uses: [obj-lb-playbook-version.f.snapshot, obj-lb-playbook.f.published-version]
cases: []
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-restore-version-control]
examples: [obj-lb-playbook.lb-playbook-restore-version.x.ana-restores-v2]
proofs: []
sources:
  - pm:answers.md "an owner or an editor restores an older version into the draft"
  - pm:answers.md "publishing it stays a separate step"
  - be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "leaves version and published_version untouched"
```

#### obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore · The owner or an editor may restore a version
**If** the person who asks may not edit the playbook, **then the system shall** refuse and write nothing.

```rule
id: obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore
ears: unwanted
uses: [obj-lb-playbook.c.may-edit]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-restore-version-control]
examples: [obj-lb-playbook.lb-playbook-restore-version.x.ben-cannot-restore]
proofs: []
sources:
  - pm:answers.md "an owner or an editor restores an older version into the draft"
```

Today's automation refuses anyone but the owner (be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_5.json "Only the owner of this playbook can restore one of its versions."). A playbook's chat can already be shared, so an editor who is not the owner can exist today, and the automation refuses them.

#### obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row · A restore writes one history row of ids
**When** a version is restored, **the system shall** write one history row of kind kind.playbook-history.restored that holds who restored it, as a platform user id, which playbook, which version number, and when.

```rule
id: obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row
ears: event
uses: [obj-lb-playbook.f.playbook-key, obj-lb-playbook-version.f.number]
cases: [history]
states: []
status: decided
decision: dec.2026-11-30.playbook-history-rows-live-in-their-own-object
questions: [q.obj-lb-playbook-restore-version-control]
examples: [obj-lb-playbook.lb-playbook-restore-version.x.ana-restores-v2]
proofs: []
sources:
  - pm:answers.md "a history row records who restored which version and when"
  - be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "Write one restored history row of ids (LB-1362)"
```

After it stamps the playbook, `LB | playbook.restore_version` adds a restored row, with the
restored version's number, to OBJ_lb_playbook_history (built 2026-11-30). A refused restore adds
nothing, and the restore still succeeds when that one write fails (dec.2026-11-30.playbook-history-rows-live-in-their-own-object).

#### obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu · Restore version is an item in the playbook's title menu
**When** an owner or an editor opens the title menu, **the system shall** offer Restore version beside Versions; which version it restores is obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored.

```rule
id: obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu
ears: event
uses: [obj-lb-playbook.c.may-edit]
cases: []
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: today
decision: dec.2026-11-02.playbook-new-controls-place
questions: [q.obj-lb-playbook-new-controls-place, q.obj-lb-playbook-restore-version-control]
examples: [obj-lb-playbook.lb-playbook-restore-version.x.ana-restores-v2]
proofs: []
sources:
  - pm:answers.md "add a Restore control"
  - fe:clavia/playbooks/playbookTitleMenu.ts "...(restoreVersion ? (['restore-version'] as const) : []),"
```

#### obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored · Restore version restores the older version on screen
**When** an owner or an editor reads an older version, opened from Versions, and chooses Restore version, **the system shall** restore that version; the item shows only while an older version is on screen.

```rule
id: obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored
ears: event
uses: []
cases: []
states: []
status: today
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-restore-which-version]
examples: [obj-lb-playbook.lb-playbook-restore-version.x.which-one]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "only the owner, on the newest, edits; an older version is read-only"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const n = versions[current ?? last]?.number"
```

#### obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too · A clause the older version lacks is removed, even one a review cites
**When** a restore removes the clause rows the older version does not hold, **the system shall** take out a cited clause as well, and the review that cites it carries on from its pinned version.

```rule
id: obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too
ears: event
uses: [obj-lb-playbook-clause.f.clause-key]
cases: [in-progress]
states: [obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-replaced-clause-a-review-cites]
examples: [obj-lb-playbook.lb-playbook-restore-version.x.a-cited-clause-goes]
proofs: []
sources:
  - pm:answers.md "a clause a review cites is removed from the draft, by hand, by Restore and by the agent's import alike"
```

**Today's restore automation does the opposite**: it keeps a clause a review cites and names it in its
answer (be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "unless a contract review cites them"). That is a gap
for the developers, f.playbook-restore-keeps-cited-clauses.

#### obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored · Restore version is refused on an archived playbook
**If** an owner or an editor asks to restore a version of an archived playbook, **then the system shall** refuse, write nothing, and say to restore it to a draft first (in words such as "Restore it to a draft first.", which the developers may change).

```rule
id: obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored
ears: unwanted
uses: [obj-lb-playbook.f.status]
cases: [locked]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-clause-archived-is-read-only]
examples: [obj-lb-playbook.lb-playbook-restore-version.x.an-archived-one-is-refused]
proofs: []
sources:
  - pm:answers.md "the clauses of an archived playbook cannot be edited, added or removed; to change it, restore it to a draft first"
  - be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "is archived, so no version can be restored into it. Restore it to a draft first."
```

This is obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only for Restore version. So
the only way out of the archive is Restore to drafts (obj-lb-playbook.lb-playbook-archive-unarchive).
Since v5 the restore automation refuses an archived playbook and writes nothing
(be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "is archived, so no version can be restored into it. Restore it to a draft first."),
and its last step stamps only the last change, never the status
(be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "properties.updated_at"). That closes the server half of
f.playbook-restore-takes-a-playbook-out-of-the-archive. The rule stays `decided`: nothing in the
app starts a restore yet.

#### obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once · A restore saves typing first, and two restores run one after the other
**When** an owner or an editor restores a version, **the system shall** first save the typing not yet saved, then restore; and **if** two restores of one playbook run at once, **then** each writes in turn, so the one that lands last stands, and each writes its own history row.

```rule
id: obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once
ears: complex
uses: []
cases: [same-time, changed-while-open]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-restore-same-time]
examples: [obj-lb-playbook.lb-playbook-restore-version.x.two-restores]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - fe:clavia/playbooks/usePlaybookEditor.ts "calls `flush` FIRST and leaves the draft clean"
```

#### obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused · An open sheet's save of a clause a restore removed is refused, and the words stay on screen
**If** another editor's sheet saves typing into a clause that a restore has just removed, **then the system shall** refuse that save, keep the typing on that screen, and say the clause was removed by a restore, so the editor may add it again; then that sheet reads the playbook again.

```rule
id: obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused
ears: unwanted
uses: [obj-lb-playbook-clause.f.clause-key]
cases: [changed-while-open]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-edit-of-a-removed-clause]
examples: [obj-lb-playbook.lb-playbook-restore-version.x.ben-typed-into-a-removed-clause]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - fe:clavia/playbooks/usePlaybookEditor.ts "const result = await edit(editOpInput(key, op))"
```

Today `LB | playbook.edit` refuses an edit of a clause that is not on the playbook and writes nothing;
the sheet keeps the typing and shows its words, which do not yet name the restore
(f.playbook-save-over-a-removed-clause). When nothing is unsaved, an open sheet just
shows the restore (obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved).

#### obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks · The restore keeps the automation's own refusals
**If** the version holds no clauses, its snapshot cannot be read, the number names no version, or the playbook has more than 500 clause rows, **then the system shall** refuse and write nothing; and a run that fails part way is left as it stopped, so restoring again finishes it.

```rule
id: obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks
ears: unwanted
uses: [obj-lb-playbook-version.f.snapshot]
cases: [bad-input, not-found, part-done, call-fails]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-restore-keeps-the-automations-checks]
examples: [obj-lb-playbook.lb-playbook-restore-version.x.an-empty-version]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "holds no clauses, so restoring it would empty the playbook."
  - be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "has more than 500 clause rows, which this automation does not restore."
```

The automation writes the clauses, then removes the extra ones one by one, then stamps the
playbook. These are not one transaction: a failure part way leaves the old version's clauses beside
some extra ones not removed yet, and restoring again finishes it.

## 3. Examples

```example
id: obj-lb-playbook.lb-playbook-restore-version.x.ana-restores-v2
rules: [obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft, obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row, obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu]
case: restore
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published as v3 with 12 clauses; v2 had 10 of them, with older wording
when: Ana opens v2 from Versions and chooses Restore version in the title menu
then:
  - the sheet holds the 10 clauses of v2, worded as in v2, and the 2 later clauses are removed
  - the playbook stays published at v3, and reviews still use v3
  - one history row of kind restored holds Ana's user id, the key of "Vendor MSA", the number 2 and the time
  - read back: the playbook, opened again, shows 10 clauses and "unpublished changes", and the Versions list still ends at v3
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-restore-version.x.ben-cannot-restore
rules: [obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ben may see Ana's published "Vendor MSA" and may not open its chat
when: Ben calls the restore for v2 directly, going round the screens
then:
  - the call is refused, and nothing is written
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-restore-version.x.which-one
rules: [obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored]
case: restore
states: [obj-lb-playbook.s.live]
given:
  - Ana is reading v2 of "Vendor MSA", opened from Versions
when: Ana chooses Restore version
then:
  - v2 is restored
  - read back: the playbook, opened again, shows the clauses of v2
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-restore-version.x.a-cited-clause-goes
rules: [obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too]
case: in-progress
states: [obj-lb-playbook.s.live]
given:
  - "Vendor MSA" v3 added the clause "Audit rights", and a contract review cites it
when: Ana restores v2, which has no "Audit rights"
then:
  - "Audit rights" is removed from the draft
  - the review goes on, reading "Audit rights" from the version it pinned
  - read back: the sheet, read again, has no "Audit rights"
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-restore-version.x.an-archived-one-is-refused
rules: [obj-lb-playbook.lb-playbook-restore-version.r.an-archived-playbook-is-not-restored]
case: locked
states: [obj-lb-playbook.s.archived]
given:
  - Ana's "Vendor MSA" is archived, with versions v1 to v3
when: Ana opens v2 and asks for obj-lb-playbook.lb-playbook-restore-version
then:
  - the restore is refused with "Restore it to a draft first.", and nothing is written
  - read back: the playbook, opened again, is still Archived with its clauses unchanged
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-restore-version.x.two-restores
rules: [obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once]
case: same-time
states: [obj-lb-playbook.s.live]
given:
  - Ana and Ben may both edit "Vendor MSA", and Ben has typing not yet saved
when: Ana restores v1 and Ben restores v2 a moment later
then:
  - Ben's typing is saved before his restore runs
  - the restore that lands last stands, here v2, and two history rows are written
  - read back: the playbook, opened again, shows the clauses of v2
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-restore-version.x.ben-typed-into-a-removed-clause
rules: [obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused]
case: changed-while-open
states: [obj-lb-playbook.s.live]
given:
  - Ana and Ben may both edit "Vendor MSA"; Ben has "Audit rights" open on his sheet
when: Ana restores v2, which has no "Audit rights", and then Ben's typing in "Audit rights" saves
then:
  - Ben's save is refused, his words stay on his screen, and he is told the clause was removed by a restore
  - read back: Ben's sheet, read again, has no "Audit rights", and he may add it again
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-restore-version.x.an-empty-version
rules: [obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks]
case: bad-input
states: [obj-lb-playbook.s.draft]
given:
  - "NDA" v1 is a copy's version 1 with no clauses
when: Ana restores v1
then:
  - the restore is refused, because it would empty the playbook, and nothing is written
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-clause.l.playbook | obj-lb-playbook-clause.l.playbook | cascade | the playbook's clause rows become the version's: written over, added, or removed | obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft | decided | see obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-version.l.snapshot-clauses | obj-lb-playbook-version.l.snapshot-clauses | keep | every version row stays as it is; a clause removed since that version comes back under its old key | obj-lb-playbook-version.r.a-version-never-changes | decided | see obj-lb-playbook-version.r.a-version-never-changes |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-contract-review-clause.l.playbook-clause | obj-lb-contract-review-clause.l.playbook-clause | keep | The review clause keeps the removed clause's key and reads its wording from the version it pinned. The store holds that key with a foreign key, so the foreign key must let the clause row go (f.review-clause-fk-blocks-clause-delete) | obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too | decided | see obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too |

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4). Reviews under way grade against
the published version, which a restore leaves alone.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.lb-playbook-restore-version.k.same-time | same-time | obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once |
| obj-lb-playbook.lb-playbook-restore-version.k.copy | copy | n/a: a restore writes into the same playbook; copying from a version is obj-lb-playbook.lb-playbook-duplicate |
| obj-lb-playbook.lb-playbook-restore-version.k.outside | outside | n/a: nothing leaves Legal Brain |
| obj-lb-playbook.lb-playbook-restore-version.k.who-may | who-may | obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore |
| obj-lb-playbook.lb-playbook-restore-version.k.time | time | n/a: the restore takes effect at once; publishing is a separate step |
| obj-lb-playbook.lb-playbook-restore-version.k.part-done | part-done | obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks |
| obj-lb-playbook.lb-playbook-restore-version.k.call-fails | call-fails | obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks |
| obj-lb-playbook.lb-playbook-restore-version.k.changed-while-open | changed-while-open | obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused |
| obj-lb-playbook.lb-playbook-restore-version.k.empty-input | empty-input | obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks |
| obj-lb-playbook.lb-playbook-restore-version.k.deleted-link | deleted-link | obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-restore-version.t.menu-item | screen.playbook-artifact.restore-version | Restore version (Restoring… while it runs); then Restored v<n> into the draft. Publish to make it live. | the older version on screen is written into the draft; nothing is published | obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu | yes |

## 8. Open questions

```question
id: q.obj-lb-playbook-restore-version-control
blocks: [obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft, obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore, obj-lb-playbook.lb-playbook-restore-version.r.a-restore-writes-one-history-row]
ask: The restore automation exists and no screen calls it. Should there be a Restore control, who may use it, and does it publish?
options: [add a Restore control: an owner or an editor restores an older version into the draft, a history row records it, and publishing stays a separate step (recommended); no Restore control, as today]
recommended: add a Restore control: an owner or an editor restores an older version into the draft, a history row records it, and publishing stays a separate step (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "add a Restore control: an owner or an editor restores an older version into the draft, a history row records who restored which version and when, and publishing it stays a separate step". dec.2026-11-02.playbook-versions-and-history carries it
```

```question
id: q.obj-lb-playbook-restore-which-version
blocks: [obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored]
ask: Restore version sits in the title menu. Which version does it restore?
options: [the older version on screen, opened from Versions; the item shows only while an older version is on screen (recommended); a list of versions under the item, as Versions has, and the one picked]
recommended: the older version on screen, opened from Versions; the item shows only while an older version is on screen (recommended)
default_if_no_answer: the older version on screen, opened from Versions; the item shows only while an older version is on screen (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-replaced-clause-a-review-cites
blocks: [obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too, obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed, obj-lb-playbook.lb-playbook-restore-version~obj-lb-contract-review-clause.l.playbook-clause, obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-contract-review-clause.l.playbook-clause]
ask: Restore and the agent import both replace a draft's clauses. A contract review may cite a clause they would remove. Restore keeps such a clause; the import removes it. Which way for both?
options: [keep a clause a review cites, and say it was kept, in both; remove it in both, and the review reads the clause from the version it pinned]
recommended: keep a clause a review cites, and say it was kept, in both
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the second option — pm:answers.md "remove it, and the review uses its version". dec.2026-11-02.playbook-versions-and-history carries it. Restore's automation keeps such a clause today, so restore is the gap
```

```question
id: q.obj-lb-playbook-restore-keeps-the-automations-checks
blocks: [obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks]
ask: When the Restore control is built on today's restore automation, does it keep its own checks: refuse an empty version, an unreadable snapshot, a number with no version and more than 500 clause rows; and leave a half-done run as it stopped?
options: [keep them all, as today (recommended); change them, one by one]
recommended: keep them all, as today (recommended)
default_if_no_answer: keep them all, as today (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-restore-same-time
blocks: [obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once]
ask: Two editors restore versions of one playbook at once, or one restores while another has typing not yet saved. What happens?
options: [typing is saved first; the restores run one after the other, the last one stands, and each writes its history row (recommended); the second restore is refused while the first runs]
recommended: typing is saved first; the restores run one after the other, the last one stands, and each writes its history row (recommended)
default_if_no_answer: typing is saved first; the restores run one after the other, the last one stands, and each writes its history row (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-edit-of-a-removed-clause
blocks: [obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused]
ask: An editor's open sheet holds a clause that another editor's restore just removed, and saves typing into it. What happens to that typing?
options: [refuse the save, keep the typing on screen, say the clause was removed by a restore, and read the playbook again (recommended); bring the clause back with the new words]
recommended: refuse the save, keep the typing on screen, say the clause was removed by a restore, and read the playbook again (recommended)
default_if_no_answer: refuse the save, keep the typing on screen, say the clause was removed by a restore, and read the playbook again (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
