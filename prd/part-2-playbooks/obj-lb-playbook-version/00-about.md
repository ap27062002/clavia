---
id: obj-lb-playbook-version
kind: thing
title: Playbook version
part: part-2-playbooks
features: [feat.playbooks-publish]
stored_as: OBJ_lb_playbook_version
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Playbook version

## 1. What it is
One saved version of a playbook: v1, v2 and on. It is one row in `OBJ_lb_playbook_version`, written
once and never changed. It holds the playbook as it read at that moment, as JSON text: its name, its
description and every clause (be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "One saved version of a playbook (v1, v2 ...)").

A version is made when a playbook is published, and when a playbook is copied. Reviews of contracts
use the version the playbook's `published_version` names. An older version can be opened to read, and
restored into the draft (obj-lb-playbook.lb-playbook-restore-version).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook-version.f.record-id | record id | `id` | text | yes | no | n/a: the row's own record id, not a link to another record | the id the platform gives the row | fe:data/playbooks.ts "id: string" |
| obj-lb-playbook-version.f.version-key | version key | `version_key` | text | yes | no | n/a: the row's own key, not a link to another record | the playbook's key, `-v`, and the number | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "<playbook>-v<n>, e.g. saas-v4." |
| obj-lb-playbook-version.f.playbook | playbook | `playbook` | id | yes | no | obj-lb-playbook-version.l.playbook | the key of the playbook this is a version of | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "ENTITY_ID:OBJ_lb_playbook" |
| obj-lb-playbook-version.f.number | number | `number` | number | yes | no | n/a: a number, not an id | the version number, from 1. Unique within one playbook | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "playbook_number_unique" |
| obj-lb-playbook-version.f.name | name | `name` | text | yes | no | n/a: words, not an id | what changed. Publish writes the change note it is given, or "Version" and the number when there is none. On publish no person types it: no screen types a version name or change note, since the dialog never sends one, so every published version is "Version <number>" | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "What changed, e.g. First draft." · live:playbook.publish.v3.ts "versionName = note.isEmpty() ? ('Version ' + nextNumber) : note" |
| obj-lb-playbook-version.f.by | by (old) | `by` | id | no | yes | obj-lb-playbook-version.l.by | once a member key, now a platform user id; nothing reads it. It is to be dropped (obj-lb-playbook.r.old-member-fields-go-after-the-move) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "ENTITY_ID:OBJ_lb_member" · fe:data/playbooks.ts "NOT READ: a platform user id since dec 2026-11-02 (was a member key)." |
| obj-lb-playbook-version.f.by-label | by, as words (old) | `by_label` | text | yes | yes | n/a: words, not an id | meant to hold "Assistant" or the person's name, so it is personal. Every version written now holds "Unknown user". The Versions list reads it only when the platform cannot name the author, and never reads the "Unknown user" placeholder as a name. It is to be dropped after any value still needed is moved (obj-lb-playbook.r.old-member-fields-go-after-the-move) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "Assistant, or the person's name." · live:playbook.publish.v3.ts "Unknown user" · fe:clavia/playbooks/playbookModel.ts "person(row.ownerUserId, row.by_label)" |
| obj-lb-playbook-version.f.created-at | created | `created_at` | date | yes | no | n/a: a time, not an id | when the version was written, in epoch milliseconds | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "epoch" |
| obj-lb-playbook-version.f.snapshot | snapshot | `snapshot` | json | yes | no | obj-lb-playbook-version.l.snapshot-clauses | the playbook as it read, as JSON text: `name`, `description` and `clauses`. Each clause has `id` (its clause key without the playbook key and the dash), `section`, `section_order`, `clause_order`, and each wording field that is not blank, up to `fallback_4_drafting` (the last wording column of today's clause store; the product puts no ceiling on fallbacks, obj-lb-playbook-clause.r.any-number-of-fallbacks) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "JSON {name, description, clauses}; clauses use the Clavia Playbook Clause field names plus id." · live:playbook.publish.v3.ts "m['id'] = id.toString()" |
| obj-lb-playbook-version.f.author | author | `ownerUserId` | id | yes | no | obj-lb-playbook-version.l.author | the platform user whose run wrote the version. The platform stamps it. The Versions list shows this person as the author | fe:data/playbooks.ts "The platform user whose run wrote this version — its author. Stamped by the platform." |

## 3. States
None: a version row has no status. It is written once and never changed, and it goes only when its
playbook is really deleted (obj-lb-playbook-version.r.a-version-never-changes).

## 4. Part-way states
None: nobody moves through a version over time. A contract review uses a version by its number, and
where the review stands is stored on part-7-contracts' records.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook-version.l.playbook | obj-lb-playbook | `playbook` (the playbook's `playbook_key`) | one | nothing | id only | cascade obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | n/a: playbooks are never merged; no automation folds two into one | n/a: a version is never copied; a playbook copy writes its own version 1 for the new playbook (obj-lb-playbook.lb-playbook-duplicate) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "ENTITY_ID:OBJ_lb_playbook" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its version rows" |
| obj-lb-playbook-version.l.by | n/a: a platform user, not a record of this app, since dec.2026-11-02.no-member-records; the stored field still declares a foreign key into `OBJ_lb_member`, which nothing reads any more | `by` | one | nothing | id only | n/a: no action in this book deletes a member, and nothing reads this field | n/a: no action in this book archives a member | n/a: members are never merged | n/a: a version is never copied | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "ENTITY_ID:OBJ_lb_member" |
| obj-lb-playbook-version.l.author | n/a: a platform user of the tenant, which is not a record of this app and has no page | `ownerUserId` | one | nothing | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | n/a: a platform user has no archived state in this app | n/a: platform users are never merged by this app | n/a: a version is never copied | fe:data/playbooks.ts "Stamped by the platform." · fe:data/users.ts "export function personLabel(" |
| obj-lb-playbook-version.l.snapshot-clauses | obj-lb-playbook-clause | `snapshot.clauses[].id` (the clause key without the playbook key and the dash) | many | nothing | id only | keep obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause | n/a: a clause has no archived state | n/a: clauses are never merged | n/a: a version is never copied | live:playbook.publish.v3.ts "def id = (ck.startsWith(key + '-')" · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "def ck = key + '-' + id" |

A snapshot keeps the clause's wording, not only its id. So when a clause is deleted, its version
still reads as it was, and restoring that version writes the clause again under the same key
(be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "upserts the snapshot's clause rows").

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Publish a playbook as a new version](../../answers/obj-lb-playbook-version-lb-playbook-publish.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | obj-lb-playbook-version.l.playbook | keep | Archiving changes only the status; clauses and versions stay | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | obj-lb-playbook-version.l.playbook | cascade | A real delete removes every clause, every version and then the playbook | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| obj-lb-playbook-clause.remove (Delete a clause or a whole section) | obj-lb-playbook-version.l.snapshot-clauses | keep | Every version keeps a deleted clause as it was | obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause | [open](../../answers/obj-lb-playbook-clause-remove.md) |
| obj-lb-playbook-clause.remove (Delete a clause or a whole section) | obj-lb-playbook-version.l.snapshot-clauses | keep | every version keeps the clause's id and its wording in its snapshot, unchanged | obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause | [open](../../answers/obj-lb-playbook-clause-remove.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | obj-lb-playbook-version.l.playbook | keep | every version row stays as it is | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | obj-lb-playbook-version.l.playbook | cascade | every version row of the playbook is removed, before the playbook row | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| obj-lb-playbook.lb-playbook-duplicate (Copy a playbook (Duplicate, or Clone)) | obj-lb-playbook-version.l.playbook | clear | the source's versions are not copied; the copy gets one version row of its own, version 1 | obj-lb-playbook.lb-playbook-duplicate.r.the-copy-gets-version-1 | [open](../../answers/obj-lb-playbook-lb-playbook-duplicate.md) |
| obj-lb-playbook.lb-playbook-restore-version (Restore an older version's clauses into the draft) | obj-lb-playbook-version.l.snapshot-clauses | keep | every version row stays as it is; a clause removed since that version comes back under its old key | obj-lb-playbook-version.r.a-version-never-changes | [open](../../answers/obj-lb-playbook-lb-playbook-restore-version.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Published kind on Playbook history rows (`kind.playbook-history.published`) | obj-lb-playbook-version.lb-playbook-publish | [open](../../answers/obj-lb-playbook-version-lb-playbook-publish.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: who may open a version is obj-lb-playbook.c.may-see on the playbook's page, and no other test
is shared by two rules here.

## 9. Always-true rules

#### obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate · A version is saved only when a playbook is published or copied
**The system shall** write a version only when a playbook is published, and as version 1 when a playbook is copied; an edit by the agent, an edit on the sheet, and bringing the agent's playbook in change the draft and write no version.

```rule
id: obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-version-when-made]
examples: [obj-lb-playbook-version.x.an-agent-edit-makes-no-version]
proofs: []
sources:
  - pm:answers.md "a version is saved only on publish and on duplicate; an agent edit, and bringing the agent's playbook in, change the draft and make no version"
  - live:playbook.publish.v3.ts "Snapshots the clause rows into a new OBJ_lb_playbook_version row"
  - live:playbook.duplicate.v2.ts "and records a version 1 snapshot."
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "It writes no version: a version is what a publish takes (LB-209)."
```

The live code saved on the tenant already does this. **What runs for the import is not known**: v3
is saved, v2 is deployed, and v2 is not in the repo. The saved v1 wrote a version 1
(be:docs/automations/lb-playbook-import-from-eb.md "with its clause rows and a version snapshot").
This is f.playbook-import-deployed-version-unknown.

```example
id: obj-lb-playbook-version.x.an-agent-edit-makes-no-version
rules: [obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate]
case: no-version
states: []
given:
  - "Vendor MSA" is published as v2
when: Ana asks the agent to soften the liability clause, and its playbook is brought in
then:
  - the draft's liability clause has the new wording
  - "Vendor MSA" still has two version rows, v1 and v2
proof: none
```

#### obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version · Anyone who may see a playbook may open each of its versions, to read only
**The system shall** let anyone who may see a playbook (obj-lb-playbook.c.may-see) open each of its older versions, read only.

```rule
id: obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version
ears: ubiquitous
uses: [obj-lb-playbook.c.may-see]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-02.playbook-versions-and-history
questions: [q.obj-lb-playbook-version-who-opens-old]
examples: [obj-lb-playbook-version.x.a-viewer-reads-v1]
proofs: []
sources:
  - pm:answers.md "every version, as today: anyone who may see a playbook may open each of its older versions, read only"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const switcher = versions.length >= 2 && !open.published && (!full || !owner)"
```

Today the owner opens them from Versions in the title menu, and anyone else from the version switcher
once there are two. The link page shows the published version only. Nobody types on an older version
(canvas.set-version.r.an-older-version-is-read-only).

```example
id: obj-lb-playbook-version.x.a-viewer-reads-v1
rules: [obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version]
case: who-may
states: []
given:
  - "Vendor MSA" is published to the workspace as v3
  - Ben may see it and does not own it
when: Ben opens "Vendor MSA" and picks v1 in the version switcher
then:
  - Ben reads v1's clauses, with no field he can type in
proof: none
```

#### obj-lb-playbook-version.r.a-version-never-changes · A version row is written once and never changed
**The system shall** never change a version row after it is written; restoring a version writes the playbook's clause rows and leaves every version row as it was, and only a real delete of the playbook removes its versions.

```rule
id: obj-lb-playbook-version.r.a-version-never-changes
ears: ubiquitous
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.x.restore-leaves-v2-alone]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "and leaves version and published_version untouched."
  - be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its version rows"
```

```example
id: obj-lb-playbook-version.x.restore-leaves-v2-alone
rules: [obj-lb-playbook-version.r.a-version-never-changes]
case: restore
states: []
given:
  - "Vendor MSA" has v1 and v2
when: Ana restores v1 into the draft
then:
  - the draft's clauses read as v1
  - the v1 and v2 rows are unchanged, and no v3 is written
proof: none
```

#### obj-lb-playbook-version.r.numbers-are-unique-per-playbook · Two versions of one playbook never share a number
**The system shall** keep each version number once per playbook, with a unique index; when a publish finds its number already taken, it reads the numbers again and writes the next free one.

```rule
id: obj-lb-playbook-version.r.numbers-are-unique-per-playbook
ears: ubiquitous
uses: []
cases: [same-time]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.x.two-publishes-at-once]
proofs: []
sources:
  - be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "playbook_number_unique"
  - live:playbook.publish.v3.ts "Read the version numbers again"
  - live:playbook.publish.v3.ts "Pick the next free number"
```

The second try is made once. If it clashes too, the publish fails. This path has never been seen to
run.

```example
id: obj-lb-playbook-version.x.two-publishes-at-once
rules: [obj-lb-playbook-version.r.numbers-are-unique-per-playbook]
case: same-time
states: []
given:
  - "Vendor MSA" has v1
when: two publishes of "Vendor MSA" run at the same moment
then:
  - one writes v2 and the other writes v3
  - no two rows of "Vendor MSA" hold the same number
proof: none
```

#### obj-lb-playbook-version.r.the-author-is-the-platform-stamp · A version's author is the platform user whose run wrote it
**The system shall** take a version's author from the platform's stamp of who ran the write; it shall write no member key, and in place of a name it shall write only the fixed words "Unknown user" in `by_label`, which the store requires.

```rule
id: obj-lb-playbook-version.r.the-author-is-the-platform-stamp
ears: ubiquitous
uses: []
cases: []
states: []
status: today
decision: dec.2026-10-31.playbook-owner-is-the-signed-in-user
questions: []
examples: [obj-lb-playbook-version.x.ana-publishes-v2]
proofs: []
sources:
  - fe:data/playbooks.ts "The platform user whose run wrote this version — its author. Stamped by the platform."
  - live:playbook.publish.v3.ts "Unknown user"
```

`by_label` is still written, as "Unknown user", because the store requires it. It goes with
obj-lb-playbook.r.old-member-fields-go-after-the-move.

```example
id: obj-lb-playbook-version.x.ana-publishes-v2
rules: [obj-lb-playbook-version.r.the-author-is-the-platform-stamp]
case: author
states: []
given:
  - Ana owns "Vendor MSA", which has v1
when: Ana publishes it
then:
  - the v2 row's author is Ana's platform user id
  - the Versions list shows Ana as the author of v2
proof: none
```

#### obj-lb-playbook-version.r.the-snapshot-holds-the-playbook-as-it-read · A snapshot holds the name, the description and every clause as they read then
**When** a version is written, **the system shall** store in its snapshot the playbook's name and description and every clause in sheet order, with its id, section, both orders and each wording field that is not blank; an older version opens from this snapshot, and one that cannot be read says so.

```rule
id: obj-lb-playbook-version.r.the-snapshot-holds-the-playbook-as-it-read
ears: event
uses: []
cases: [bad-input]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.x.a-broken-snapshot]
proofs: []
sources:
  - live:playbook.publish.v3.ts "snapshot = JsonOutput.toJson([name: pbName.toString(), description: pbDescription.toString(), clauses: snapClauses])"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Couldn't open this version"
```

A playbook with no clauses publishes too, as an empty snapshot. The PM decided publish refuses a
clause with no Starting Position; that is the publish page's rule.

```example
id: obj-lb-playbook-version.x.a-broken-snapshot
rules: [obj-lb-playbook-version.r.the-snapshot-holds-the-playbook-as-it-read]
case: bad-input
states: []
given:
  - the v1 row of "Vendor MSA" holds a snapshot that is not valid JSON
when: Ana picks v1 in Versions
then:
  - a message says "Couldn't open this version"
  - the sheet stays on the version that was open
proof: none
```

#### obj-lb-playbook-version.r.the-versions-list-reads-up-to-100 · A playbook's versions are read in one read of up to 100, oldest first
**The system shall** read a playbook's versions with the playbook, in one read of up to 100, oldest first, so v1 is the first in the list.

```rule
id: obj-lb-playbook-version.r.the-versions-list-reads-up-to-100
ears: ubiquitous
uses: []
cases: [loads-in-pieces, figures]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-version.x.three-versions-in-order]
proofs: []
sources:
  - fe:data/playbooks.ts "export const VERSIONS_LIMIT = 100"
  - fe:data/playbooks.ts "A playbook's history, oldest first — v1 is index 0, as the version menu reads it."
```

Past 100 versions the newest ones are not read and nothing says so.

```example
id: obj-lb-playbook-version.x.three-versions-in-order
rules: [obj-lb-playbook-version.r.the-versions-list-reads-up-to-100]
case: figures
states: []
given:
  - "Vendor MSA" has v1, v2 and v3
when: Ana opens Versions in the title menu
then:
  - the list reads v1, v2, v3, with v3 marked as the one on screen
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: a version is written by publish, the domain row below, and as version 1 by obj-lb-playbook.lb-playbook-duplicate, whose page sits on the playbook because it makes a playbook | live:playbook.duplicate.v2.ts "Record the starting version" |
| update | n/a: a version is never changed (obj-lb-playbook-version.r.a-version-never-changes) | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "and leaves version and published_version untouched." |
| delete | n/a: a version is deleted only with its playbook, by obj-lb-playbook.lb-playbook-archive-delete | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its version rows" |
| archive | n/a: a version has no archived state; archiving puts away the playbook, not its versions | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "One saved version of a playbook (v1, v2 ...)" |
| restore | n/a: restoring a version writes the playbook's clause rows, not a version; it is obj-lb-playbook.lb-playbook-restore-version | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "upserts the snapshot's clause rows" |
| move | n/a: a version belongs to one playbook for good | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "<playbook>-v<n>, e.g. saas-v4." |
| copy | n/a: a version is never copied; a playbook copy writes a new version 1 | live:playbook.duplicate.v2.ts "Record the starting version" |
| merge | n/a: versions are never merged | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_10.json "One saved version of a playbook (v1, v2 ...)" |
| publish | obj-lb-playbook-version.lb-playbook-publish | live:playbook.publish.v3.ts "Publishes a playbook." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook-version.history.published | obj-lb-playbook-version.lb-playbook-publish | one playbook history row per publish (decided), of kind kind.playbook-history.published from kinds-playbook-history.md: the person's platform user id, the playbook, the version and the time. It is kept in OBJ_lb_playbook_history (dec.2026-11-30.playbook-history-rows-live-in-their-own-object), written right after the playbook is set live | obj-lb-playbook-version.f.author · obj-lb-playbook-version.f.number · obj-lb-playbook-version.f.created-at · obj-lb-playbook-version.f.playbook | no: the row keeps ids only, never a name or an email, so a screen that shows it shows the plain deleted state for anything gone (conv.deleted-link.r.a-deleted-link-reads-as-deleted) | for ever, ids only: when a person is erased their id stays, and the screen shows Deleted user (pm:answers.md "forever, ids only: playbook history rows are kept as long as the app runs") | pm:answers.md "each publish writes one history row with the person's id, the version and the time, and copies no names or emails" · be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Write one published history row of ids (LB-1361)" |

A copy writes version 1 and no history row. The version row itself copies `by_label`, which is marked
personal, but it holds "Unknown user" and is not a history row. The gap is
f.playbook-publish-writes-no-history-and-allows-empty.

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| obj-lb-playbook-version.keep.with-the-playbook | A version is kept as long as its playbook. Archiving the playbook keeps every version. A real delete of the playbook erases every version with it. Nothing removes a version on a timer. The two personal fields are old: `by` holds a member key that nothing writes now, and `by_label` holds "Unknown user" on every new row. Both go with obj-lb-playbook.r.old-member-fields-go-after-the-move, and a real delete of the playbook erases them with the row | n/a: no duty in part-0-front/goals-duties-cost.md names playbook versions | pm:answers.md "a real delete erases the playbook, its clause rows and its version rows" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its version rows" |

## 13. Conflicts
None: the doubt about which import runs is a findings row, f.playbook-import-deployed-version-unknown,
and the PM's answer decides the rule either way.

## 14. Open questions

```question
id: q.obj-lb-playbook-version-when-made
blocks: [obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate]
ask: When is a playbook version saved?
options: [only on publish and on duplicate; also each time the agent saves its playbook, as the enterprise chat does; also when the agent's playbook is brought in]
recommended: only on publish and on duplicate
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "a version is saved only on publish and on duplicate; an agent edit, and bringing the agent's playbook in, change the draft and make no version". dec.2026-11-02.playbook-versions-and-history carries it
```

```question
id: q.obj-lb-playbook-version-who-opens-old
blocks: [obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version]
ask: May people a playbook is shared with open its older versions, or only the published one?
options: [every version, as today, read only; the published version only; the owner alone opens older versions]
recommended: every version, as today, read only
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "every version, as today: anyone who may see a playbook may open each of its older versions, read only". dec.2026-11-02.playbook-versions-and-history carries it
```
