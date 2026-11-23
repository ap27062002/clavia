---
id: obj-lb-playbook.lb-playbook-archive-archive
kind: action
thing: obj-lb-playbook
verb: archive
title: Archive a playbook on purpose, so reviews stop using it
feature: feat.playbooks-archive-and-delete.scope.archive-archive
who_may: [actor.legal-admin]
started_from: [screen.playbook-artifact.archive]
started_by: []
touches: [obj-lb-playbook-clause.l.playbook, obj-lb-playbook-version.l.playbook, legal-request.l.playbook, canvas.l.playbook, chat-thread.l.playbook, obj-lb-contract-review-clause.l.playbook-clause]
writes_fields: [obj-lb-playbook.f.status, obj-lb-playbook.f.updated-at]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Archive a playbook on purpose, so reviews stop using it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-lb-playbook-archive-archive.md](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Archive sits in the playbook's title menu. Until 2026-11-09 it was the owner's; from then it was the
owner's and an Admin's on any playbook; and since 2026-11-17 it is an Admin's alone, its owner
included among those refused
(obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives). The playbook's
status becomes archived, and nothing else on it changes. Reviews stop using it, and it can be
restored to a draft (obj-lb-playbook.lb-playbook-archive-unarchive).

**The title menu starts it (LB-303).** A Legal Admin's title menu offers Archive on a playbook that is
not archived, and the owner's does not unless they are a Legal Admin
(fe:clavia/playbooks/playbookTitleMenu.ts "Archive, on a playbook that is not archived, for a Legal Admin ALONE"), which
calls the job `archive` of `LB | playbook.archive`
(fe:clavia/artifact/viewers/PlaybookArtifact.tsx "await archive({ playbookKey: pb.id, action: 'archive' })").
The screens read who may archive through `mayArchiveOrDeletePlaybook`
(fe:data/playbookAccess.ts "export function mayArchiveOrDeletePlaybook(me: Viewer): boolean {"). Until 2026-11-09
a playbook also became archived when a delete could not be real; the PM removed that guard, so a
delete never archives any more
(obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional).

## 2. Rules

#### obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions · Archiving changes only the status; clauses and versions stay
**When** a playbook is archived, **the system shall** set its status to archived and stamp its last change, and shall leave its clauses, its versions, its published version, its link name and who can view it as they were.

```rule
id: obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions
ears: event
uses: [obj-lb-playbook.f.status]
cases: [keep]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-archive-control]
examples: [obj-lb-playbook.lb-playbook-archive-archive.x.ana-archives-vendor-msa]
proofs: [proof.playbook-archive-keeps-clauses-versions-link-and-audience]
sources:
  - pm:answers.md "an owner archives a playbook on purpose, reviews stop using it, and it can be restored to a draft"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "archived"
  - be:docs/automations/lb-playbook-archive.md "Writes name only `status` and `updated_at`"
```

#### obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook · A new review never picks an archived playbook
**While** a playbook is archived, **the system shall** leave it out when a contract review picks a playbook, by hand or by type, and shall leave it out of the agent's playbook tools.

```rule
id: obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook
ears: state
uses: [obj-lb-playbook.f.status]
cases: []
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-archive-control]
examples: [obj-lb-playbook.lb-playbook-archive-archive.x.a-new-review-skips-it]
proofs: []
sources:
  - pm:answers.md "reviews stop using it"
  - be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json "Auto: finds the live playbooks whose applies_to holds the request type code"
  - live:clavia.read_playbooks.v7.ts "properties_status"
```

A review already under way goes on:
obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version.

#### obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version · A review already started finishes against the version it pinned
**While** a contract's review already uses a playbook that is then archived, **the system shall** let that review finish against the version it pinned, and change nothing on the contract or its review clauses.

```rule
id: obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version
ears: state
uses: [obj-lb-playbook.f.published-version]
cases: [in-progress]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-archive-reviews-under-way]
examples: [obj-lb-playbook.lb-playbook-archive-archive.x.a-review-under-way]
proofs: [proof.playbook-archive-leaves-a-review-under-way-on-its-version]
sources:
  - pm:answers.md "a review already started finishes against the version it pinned, and only new reviews cannot pick the archived playbook"
  - be:docs/automations/lb-playbook-archive.md "Writes name only `status` and `updated_at`"
```

The code already does this: the archive writes only the status and the last change.

#### obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives · The owner, or an Admin on the Legal team, archives a playbook
**When** the asker is the playbook's owner, or an Admin on the Legal team, **the system shall** archive it; **if** the asker is neither, **then it shall** refuse it, with nothing written.

```rule
id: obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives
ears: complex
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely]
examples: [obj-lb-playbook.lb-playbook-archive-archive.x.ben-cannot-archive, obj-lb-playbook.lb-playbook-archive-archive.x.an-admin-archives-anothers-playbook]
proofs: []
sources:
  - pm:request-2026-11-09-admin-deletes-playbooks.md "a legal admin can delete and archive playbook completely"
  - pm:answers.md "an Admin on the Legal team has them on every playbook"
```

**Withdrawn on 2026-11-17.** Putting a playbook away became one circle's work rather than two: the
PM gave the archive to the Admins and took it off the owners (pm:request-2026-11-17-playbook-roles-and-teams.md) — so the owner's half
she had given it to both eight days earlier, and now only the second of
them keeps it: obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives. The rule
below is what the book said for those eight days, and is left here for anyone reading back.

#### obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives · Only a Legal Admin archives a playbook, never its owner
**When** a Legal Admin asks to archive a playbook, **the system shall** archive it, whoever owns it; **if** anybody else asks, its owner included, **then it shall** refuse and write nothing, so putting a playbook away is one circle's and the owner of a playbook cannot put their own away. Who is a Legal Admin: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook.

```rule
id: obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives
ears: complex
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.obj-lb-playbook-archive-and-delete-are-an-admins-alone]
examples: [obj-lb-playbook.lb-playbook-archive-archive.x.an-owner-cannot-archive-their-own]
proofs: []
sources:
  - pm:answers.md "archiving and deleting a playbook belong to an Admin on the Legal team alone, and not to the owner"
  - pm:request-2026-11-17-playbook-roles-and-teams.md "archive or delete only a legal admin can do"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

**The screens follow this; the deployed automation is the opposite.** The title menu now offers
Archive to a Legal Admin alone, its owner included among those refused. The automation still refuses
everyone but the owner (`f.playbook-delete-still-conditioned-and-owner-only`), and has to be turned
around, not extended: the Admin is let in and the owner is shut out. An Admin who also owns a playbook archives it as an
Admin, not as its owner, so nothing about them changes.

```example
id: obj-lb-playbook.lb-playbook-archive-archive.x.an-owner-cannot-archive-their-own
rules: [obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana, a Legal Senior, owns the published playbook "Vendor MSA" and wants it out of the way
  - Priya is a Legal Admin
when: Ana chooses Archive in its title menu, and then asks Priya to do it
then:
  - Ana is refused and nothing is written, because she owns it and is not an Admin
  - Priya's archive goes through and the playbook reads Archived
  - read back: new reviews can no longer pick "Vendor MSA", and Ana still sees it in her list as Archived
proof: none
```

#### obj-lb-playbook.lb-playbook-archive-archive.r.only-the-owner-archives · Only the owner may archive a playbook
**If** someone other than its owner asks to archive a playbook, **then the system shall** refuse it, with nothing written. (This held until the ruling of 2026-11-09 gave a Legal Admin the archive on every playbook: obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives.)

```rule
id: obj-lb-playbook.lb-playbook-archive-archive.r.only-the-owner-archives
ears: unwanted
uses: [obj-lb-playbook.f.owner-user-id]
cases: [who-may]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-playbook.lb-playbook-archive-archive.x.ben-cannot-archive]
proofs: []
sources:
  - pm:answers.md "an owner archives a playbook on purpose"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_5.json "Only the owner of this playbook can archive or unarchive it"
```

#### obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu · Archive is an item in the playbook's title menu
**When** a Legal Admin opens the title menu of a playbook that is not archived, **the system shall** offer Archive, and on its press archive the playbook and say so; the owner, unless they are also a Legal Admin, is not offered it (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives).

```rule
id: obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu
ears: event
uses: []
cases: []
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: today
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-archive-control]
examples: [obj-lb-playbook.lb-playbook-archive-archive.x.ana-archives-vendor-msa]
proofs: []
sources:
  - pm:answers.md "yes, an Archive item in the playbook's title menu"
  - fe:clavia/playbooks/playbookTitleMenu.ts "const archiveOrRestore = s.archived"
  - fe:clavia/playbooks/playbookTitleMenu.ts "Archive, on a playbook that is not archived, for a Legal Admin ALONE"
  - fe:clavia/playbooks/playbookTitleMenu.ts "was archived."
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Couldn't save your last changes, so the playbook was not archived. Try again."
```

Built in LB-303. What is typed and not saved yet is written first. One press runs once: while the
call is out the item reads "Archiving…" and is greyed (fe:clavia/artifact/viewers/PlaybookArtifact.tsx "running === 'archive' || archiveLanding ? 'Archiving…' : 'Archive'").
The toast names the playbook only when the answer says it archived; a refusal shows the automation's
own words (fe:clavia/playbooks/playbookTitleMenu.ts "if (result?.success === true && result.action_taken === 'archive') return { ok: true, words: archivedWords(name) }").
The browser check is prd-work/slices/slice.obj-lb-playbook-lb-playbook-archive-archive/evidence.md.

On an archived playbook the same menu offers Restore instead
(fe:clavia/artifact/viewers/PlaybookArtifact.tsx "label: running === 'restore' ? 'Restoring…' : RESTORE"). What a direct
call that archives an archived playbook does is
obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook.

#### obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook · Archiving an archived playbook is refused
**If** a call asks to archive a playbook that is already archived, **then the system shall** refuse it, write nothing, and say it is already archived.

```rule
id: obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook
ears: unwanted
uses: [obj-lb-playbook.f.status]
cases: [bad-state]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-archive-an-archived-one]
examples: [obj-lb-playbook.lb-playbook-archive-archive.x.archive-twice]
proofs: [tests/automations/6ae182ccf0959a6e5a711f6f.json#lb303-archive-already-archived-is-refused]
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "Archiving a playbook that is already archived?"
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "is already archived. Nothing was written."
```

Since version 4 of the automation (LB-303), an archive of a playbook that is already archived is
refused before the write (be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_21.json "Refuse to archive it again"), and its last change stays as it was. The test row proves it on the
server. The rule stays decided because no screen starts an archive yet (this page is
`ours: no-code-yet`).

## 3. Examples

```example
id: obj-lb-playbook.lb-playbook-archive-archive.x.ana-archives-vendor-msa
rules: [obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu]
case: keep
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published as v3 to the workspace, with 12 clauses and link name vendor-msa-a1b2c3
  - Lena is a Legal Admin and does not own it
when: Lena opens its title menu and chooses Archive
then:
  - its status is archived; its 12 clauses, its 3 versions, its published version 3, its link name and its audience are unchanged
  - read back: the Playbooks list, read again, shows "Vendor MSA" as Archived, and the Archived status filter lists it
proof: proof.playbook-archive-keeps-clauses-versions-link-and-audience
```

```example
id: obj-lb-playbook.lb-playbook-archive-archive.x.a-new-review-skips-it
rules: [obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook]
case: archived
states: [obj-lb-playbook.s.archived]
given:
  - "Vendor MSA" is archived, and it was the only playbook whose applies_to holds contract_review
when: a new contract review asks the match to pick a playbook by type
then:
  - "Vendor MSA" is not picked
  - the agent's playbook tools do not return "Vendor MSA"
  - read back: the contract's review shows no playbook picked
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-archive.x.a-review-under-way
rules: [obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version]
case: in-progress
states: [obj-lb-playbook.s.archived]
given:
  - a contract is under review against "Vendor MSA" version 3, with 4 of 12 clauses decided
when: Ana archives "Vendor MSA"
then:
  - the review goes on against version 3, and its 4 decisions stay
  - read back: the contract's review, opened again, still shows version 3 and its 4 decisions
proof: proof.playbook-archive-leaves-a-review-under-way-on-its-version
```

```example
id: obj-lb-playbook.lb-playbook-archive-archive.x.ben-cannot-archive
rules: [obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives, obj-lb-playbook.lb-playbook-archive-archive.r.only-the-owner-archives]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published to the workspace
  - Ben may see it, is not an Admin, and is not its owner
when: Ben calls the archive automation for "Vendor MSA", going round the screens
then:
  - the call is refused, and nothing is written
  - "Vendor MSA" stays published
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-archive.x.an-admin-archives-anothers-playbook
rules: [obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published to the workspace
  - Priya is a Legal Admin and is not its owner
when: Priya archives "Vendor MSA"
then:
  - its status is archived, and nothing else on it changes
  - today the deployed automation refuses Priya, which is the gap and not the rule
  - read back: the Playbooks list, read again, shows "Vendor MSA" as Archived
proof: none
```

```example
id: obj-lb-playbook.lb-playbook-archive-archive.x.archive-twice
rules: [obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook]
case: bad-state
states: [obj-lb-playbook.s.archived]
given:
  - "Vendor MSA" was archived yesterday
when: a direct call archives it again
then:
  - the call is refused with words that say it is already archived, and nothing is written
  - read back: "Vendor MSA" is still archived, and its last change is still yesterday
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-clause.l.playbook | obj-lb-playbook-clause.l.playbook | keep | every clause row stays as it is | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | decided | see obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-playbook-version.l.playbook | obj-lb-playbook-version.l.playbook | keep | every version row stays as it is | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | decided | see obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive~legal-request.l.playbook | legal-request.l.playbook | keep | a request keeps the playbook id it holds; no request run writes one today | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | decided | see obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions |
| obj-lb-playbook.lb-playbook-archive-archive~canvas.l.playbook | canvas.l.playbook | keep | a canvas open on it keeps its key; the owner, its editors and an Admin still see it, and anyone else gets the no-access page on the next read | obj-lb-playbook.r.who-may-see-a-playbook | decided | see obj-lb-playbook.r.who-may-see-a-playbook |
| obj-lb-playbook.lb-playbook-archive-archive~chat-thread.l.playbook | chat-thread.l.playbook | keep | the playbook's chat keeps its address and still opens for an editor | obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | decided | see obj-lb-playbook.r.editors-are-the-owner-and-chat-openers |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause | obj-lb-contract-review-clause.l.playbook-clause | keep | a review clause keeps the clause it cites, and its review finishes against the version it pinned | obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version | decided | see obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version |

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4). Contracts under review are
part-7's records; what their reviews do is
obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive.k.same-time | same-time | obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook |
| obj-lb-playbook.lb-playbook-archive-archive.k.copy | copy | n/a: a copy is its own draft and archiving the source does not touch it |
| obj-lb-playbook.lb-playbook-archive-archive.k.outside | outside | n/a: nothing leaves Legal Brain |
| obj-lb-playbook.lb-playbook-archive-archive.k.who-may | who-may | obj-lb-playbook.lb-playbook-archive-archive.r.the-owner-or-a-legal-admin-archives |
| obj-lb-playbook.lb-playbook-archive-archive.k.time | time | n/a: the archive takes effect at once |
| obj-lb-playbook.lb-playbook-archive-archive.k.changed-while-open | changed-while-open | obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only |
| obj-lb-playbook.lb-playbook-archive-archive.k.empty-input | empty-input | n/a: the archive takes only the playbook's key, from the menu of the playbook on screen; nothing is typed |
| obj-lb-playbook.lb-playbook-archive-archive.k.deleted-link | deleted-link | obj-lb-playbook.r.a-link-opens-one-playbook |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive.t.menu-item | screen.playbook-artifact.archive | Archive (Archiving… while the call is out); then “<name>” was archived. | the owner's playbook is archived, after unsaved typing is saved; it reads only until restored | obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu | yes |

## 8. Open questions

```question
id: q.obj-lb-playbook-archive-control
blocks: [obj-lb-playbook.lb-playbook-archive-archive.r.the-archive-item-sits-in-the-title-menu, obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions, obj-lb-playbook.lb-playbook-archive-archive.r.reviews-stop-using-an-archived-playbook, obj-lb-playbook.lb-playbook-archive-archive.r.only-the-owner-archives]
ask: The archive job exists and nothing calls it. Should a playbook be archived on purpose, from its own menu?
options: [yes, an Archive item in the playbook's title menu (recommended); no, a playbook is archived only when a delete may not be real, as today]
recommended: yes, an Archive item in the playbook's title menu (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, an Archive item in the playbook's title menu: an owner archives a playbook on purpose, reviews stop using it, and it can be restored to a draft". dec.2026-11-02.playbook-delete-and-archive carries it. The owner-only half was superseded on 2026-11-09: a Legal Admin archives any playbook too (q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely)
```

```question
id: q.obj-lb-playbook-archive-reviews-under-way
blocks: [obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version, obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause]
ask: The PM said reviews stop using an archived playbook. A contract may already be part way through a review against it. Does that review go on, or stop?
options: [a review already started goes on against the version it pinned, and only new reviews leave the playbook out (recommended); every open review against it stops, and the lawyer picks another playbook]
recommended: a review already started goes on against the version it pinned, and only new reviews leave the playbook out (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "they go on: a review already started finishes against the version it pinned". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.obj-lb-playbook-archive-an-archived-one
blocks: [obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook]
ask: A direct call may ask to archive a playbook that is already archived. Should it be refused, or done again?
options: [refuse it, write nothing, and say it is already archived (recommended); archive it again, as the automation does, which moves its last change]
recommended: refuse it, write nothing, and say it is already archived (recommended)
default_if_no_answer: refuse it, write nothing, and say it is already archived (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
