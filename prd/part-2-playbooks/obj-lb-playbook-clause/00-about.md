---
id: obj-lb-playbook-clause
kind: thing
title: Playbook clause
part: part-2-playbooks
features: [feat.playbooks-build]
stored_as: OBJ_lb_playbook_clause
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Playbook clause

## 1. What it is
One clause of a playbook: the topic, the position legal starts from, what it will not accept, and
the fallbacks it can give way to, in order, any number of them
(obj-lb-playbook-clause.r.any-number-of-fallbacks; today's store holds four fallback columns, the
store's limitation and not the product's). Each clause is one row in `OBJ_lb_playbook_clause`, and it
names its playbook by the playbook's key. The rows are read in sheet order: section first, then
clause.

**A section is not a record.** It is the name its clauses share in `section`, and it exists while it
has clauses (be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "A section exists while it has clauses.").
So adding, renaming, moving and deleting a section are writes to clause rows, and their actions live
on this page. The lead decided on 2026-11-02 to keep it a field, as the code stores it.

**The saved object is out of date.** The saved export stops at three fallbacks
(be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "up to three fallbacks"). The live object,
read on the tenant with the object tool on 2026-11-02, has `fallback_4` and `fallback_4_drafting`.
The app writes both on every clause, and the live automations read and write both. This page follows
the live object. Saving the new export is owed (f.playbook-live-exports-not-saved).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook-clause.f.record-id | record id | `id` | text | yes | no | n/a: the row's own record id, not a link to another record | the id the platform gives the row. Updates and deletes address the row by it | fe:data/playbooks.ts "id: string" |
| obj-lb-playbook-clause.f.clause-key | clause key | `clause_key` | text | yes | no | n/a: the row's own key, not a link to another record | the playbook's key, a dash, then the clause's own id. A version's snapshot keeps the part after the dash as the clause id. A contract review clause names a clause by this key | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "<playbook>-<clause id>, e.g. saas-liability." · fe:data/playbooks.ts "export const newClauseKey = (playbookKey: string) => `${playbookKey}-${token()}`" |
| obj-lb-playbook-clause.f.playbook | playbook | `playbook` | id | yes | no | obj-lb-playbook-clause.l.playbook | the key of the playbook the clause belongs to. It holds the playbook's KEY, never its record id | fe:data/playbooks.ts "The owning playbook's KEY, not its record id." |
| obj-lb-playbook-clause.f.section | section | `section` | text | yes | no | n/a: words, not an id | the name of the section the clause sits in. Clauses with the same name make one section. A blank name reads as "General". Unique within a playbook | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Section name; unique within a playbook." · fe:clavia/playbooks/playbookModel.ts "const section = c.section" |
| obj-lb-playbook-clause.f.section-order | section order | `section_order` | number | yes | no | n/a: a number, not an id | the place of the clause's section in the playbook, from 1. Worked out on each save (obj-lb-playbook-clause.r.order-is-worked-out-on-each-save) | fe:clavia/playbooks/playbookModel.ts "section_order: sections.indexOf(section) + 1," |
| obj-lb-playbook-clause.f.clause-order | clause order | `clause_order` | number | yes | no | n/a: a number, not an id | the place of the clause in the whole playbook, from 1 | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Order within the playbook (sheet order)." · fe:clavia/playbooks/playbookModel.ts "clause_order: i + 1," |
| obj-lb-playbook-clause.f.title | title | `title` | text | no | no | n/a: words, not an id | the clause's topic. An empty one shows as "Untitled clause" | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Shown as Untitled clause when empty." |
| obj-lb-playbook-clause.f.covers | covers | `covers` | text | no | no | n/a: words, not an id | what the clause covers. Stored and kept, but no screen shows or edits it (obj-lb-playbook-clause.r.covers-and-drafting-are-stored-not-shown) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "What the clause covers. Stored, not shown." |
| obj-lb-playbook-clause.f.starting-position | Starting Position | `starting_position` | text | no | no | n/a: words, not an id | the position legal starts from, in plain words. The PM decided publish refuses a clause with none (obj-lb-playbook-version.lb-playbook-publish) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Starting Position" · fe:clavia/playbooks/PlaybookView.tsx "'Our ideal position, in plain words.')" |
| obj-lb-playbook-clause.f.starting-drafting | Starting Position drafting | `starting_drafting` | text | no | no | n/a: words, not an id | the contract wording for the Starting Position. Stored, not shown | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Starting Position drafting" |
| obj-lb-playbook-clause.f.not-acceptable | Not acceptable | `not_acceptable` | text | no | no | n/a: words, not an id | what legal will not accept | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Not acceptable" · fe:clavia/playbooks/PlaybookView.tsx "'What we will not accept.')" |
| obj-lb-playbook-clause.f.not-acceptable-drafting | Not acceptable drafting | `not_acceptable_drafting` | text | no | no | n/a: words, not an id | the contract wording for Not acceptable. Stored, not shown | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Not acceptable drafting" |
| obj-lb-playbook-clause.f.fallback-1 | Fallback 1 | `fallback_1` | text | no | no | n/a: words, not an id | the first position legal can give way to. The columns `fallback_1` to `fallback_4` are today's store; the product puts no ceiling on fallbacks (obj-lb-playbook-clause.r.any-number-of-fallbacks) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Fallback" · fe:clavia/playbooks/PlaybookView.tsx "'What we can concede to.'," |
| obj-lb-playbook-clause.f.fallback-1-drafting | Fallback 1 drafting | `fallback_1_drafting` | text | no | no | n/a: words, not an id | the contract wording for Fallback 1. Stored, not shown | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Fallback drafting" |
| obj-lb-playbook-clause.f.fallback-2 | Fallback 2 | `fallback_2` | text | no | no | n/a: words, not an id | the second fallback. A column of today's store; the product puts no ceiling on fallbacks (obj-lb-playbook-clause.r.any-number-of-fallbacks) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Fallback 2" |
| obj-lb-playbook-clause.f.fallback-2-drafting | Fallback 2 drafting | `fallback_2_drafting` | text | no | no | n/a: words, not an id | the contract wording for Fallback 2. Stored, not shown | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Fallback 2 drafting" |
| obj-lb-playbook-clause.f.fallback-3 | Fallback 3 | `fallback_3` | text | no | no | n/a: words, not an id | the third fallback. A column of today's store; the product puts no ceiling on fallbacks (obj-lb-playbook-clause.r.any-number-of-fallbacks) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Fallback 3" |
| obj-lb-playbook-clause.f.fallback-3-drafting | Fallback 3 drafting | `fallback_3_drafting` | text | no | no | n/a: words, not an id | the contract wording for Fallback 3. Stored, not shown | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Fallback 3 drafting" |
| obj-lb-playbook-clause.f.fallback-4 | Fallback 4 | `fallback_4` | text | no | no | n/a: words, not an id | the fourth fallback, the last column of today's store — the store's limitation, not the product's, which puts no ceiling on fallbacks (obj-lb-playbook-clause.r.any-number-of-fallbacks). On the live object, not in the saved export. Today the deployed import still puts any fifth and later fallback here too, one per line, a gap (`f.import-still-folds-the-fifth-fallback`) | fe:data/playbooks.ts "'fallback_4'," · live:playbook.publish.v3.ts "'fallback_4', 'fallback_4_drafting']" |
| obj-lb-playbook-clause.f.fallback-4-drafting | Fallback 4 drafting | `fallback_4_drafting` | text | no | no | n/a: words, not an id | the contract wording for Fallback 4. On the live object, not in the saved export. Stored, not shown | fe:data/playbooks.ts "'fallback_4_drafting'," · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "'fallback_4', 'fallback_4_drafting']" |
| obj-lb-playbook-clause.f.created-time | created | `createdTime` | date | no | no | n/a: a time, not an id | when the row was made. The platform stamps it | fe:data/playbooks.ts "createdTime?: number" |
| obj-lb-playbook-clause.f.modified-time | modified | `modifiedTime` | date | no | no | n/a: a time, not an id | when the row was last saved. The platform stamps it | fe:data/playbooks.ts "modifiedTime?: number" |

**Every update replaces the whole row**, so every clause write carries every field:
fe:data/playbooks.ts "properties map, so a payload short of one of these blanks or refuses it."

## 3. States
None: a clause row has no status field. It exists or it is deleted
(be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "required"). Whether a clause can be
changed follows its playbook and which version is on screen: only the newest version is editable
(fe:clavia/playbooks/PlaybookView.tsx "const editable = vi == null").

## 4. Part-way states
None: nobody moves through a clause over time, and nothing about it runs on a clock. Where a contract
review stands on one clause is stored on part-7-contracts' review clause.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook-clause.l.playbook | obj-lb-playbook | `playbook` (the playbook's `playbook_key`) | one | nothing | id only | cascade obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | n/a: playbooks are never merged; no automation folds two into one | n/a: a clause is never copied on its own; a playbook copy writes new clause rows under new keys that name the new playbook (obj-lb-playbook.lb-playbook-duplicate) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "ENTITY_ID:OBJ_lb_playbook" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its clause rows" |

The store declares this as a reference to the playbook, but nothing stops a row that names a key no
playbook holds. The delete automation removes the clause rows itself before it removes the playbook.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Add a clause or a section to a playbook](../../answers/obj-lb-playbook-clause-add.md), [Change a clause's title, positions and fallbacks](../../answers/obj-lb-playbook-clause-edit.md), [Delete a clause or a whole section](../../answers/obj-lb-playbook-clause-remove.md), [Rename a section of a playbook](../../answers/obj-lb-playbook-clause-rename-section.md), [Move a clause or a section to a new place](../../answers/obj-lb-playbook-clause-reorder.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| obj-lb-contract-review-clause.l.playbook-clause | [obj-lb-contract-review-clause](../../part-7-contracts/obj-lb-contract-review-clause/00-about.md) | id only | keep obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too | n/a: the redline never reads it | n/a: playbook clauses are never merged |
| obj-lb-playbook-version.l.snapshot-clauses | [obj-lb-playbook-version](../obj-lb-playbook-version/00-about.md) | id only | keep obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause | n/a: a clause has no archived state | n/a: clauses are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | obj-lb-playbook-clause.l.playbook | keep | Archiving changes only the status; clauses and versions stay | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | obj-lb-playbook-clause.l.playbook | cascade | A real delete removes every clause, every version and then the playbook | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| obj-lb-playbook-version.lb-playbook-publish (Publish a playbook as a new version) | obj-lb-playbook-version.l.snapshot-clauses | copy | each clause's id and its wording are copied into the snapshot; the clause rows themselves are not changed | obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live | [open](../../answers/obj-lb-playbook-version-lb-playbook-publish.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | obj-lb-contract-review-clause.l.playbook-clause | keep | a review clause keeps the clause it cites, and its review finishes against the version it pinned | obj-lb-playbook.lb-playbook-archive-archive.r.a-review-under-way-keeps-its-version | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-archive (Archive a playbook on purpose, so reviews stop using it) | obj-lb-playbook-clause.l.playbook | keep | every clause row stays as it is | obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | obj-lb-contract-review-clause.l.playbook-clause | keep | the review clause row stays (it is part-7's record) and keeps the clause key it holds; the delete erases that clause and the version the review pinned anyway, copies no snapshot onto the review, and is not refused for it; where the review names the playbook, version or clause it reads as deleted | obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| obj-lb-playbook.lb-playbook-archive-delete (Delete a playbook, completely and without condition) | obj-lb-playbook-clause.l.playbook | cascade | every clause row of the playbook is removed, before the playbook row | obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| obj-lb-playbook.lb-playbook-duplicate (Copy a playbook (Duplicate, or Clone)) | obj-lb-playbook-clause.l.playbook | copy | each clause is written again under a key of the copy, naming the copy; the source's clauses are not touched | obj-lb-playbook.lb-playbook-duplicate.r.the-clauses-are-copied-under-new-keys | [open](../../answers/obj-lb-playbook-lb-playbook-duplicate.md) |
| obj-lb-playbook.lb-playbook-import-from-eb (Bring the agent's playbook into ours, after a chat reply) | obj-lb-contract-review-clause.l.playbook-clause | keep | The review clause keeps the removed clause's key and reads its wording from the version it pinned. The store holds that key with a foreign key, so the foreign key must let the clause row go (f.review-clause-fk-blocks-clause-delete) | obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed | [open](../../answers/obj-lb-playbook-lb-playbook-import-from-eb.md) |
| obj-lb-playbook.lb-playbook-import-from-eb (Bring the agent's playbook into ours, after a chat reply) | obj-lb-playbook-clause.l.playbook | cascade | our clause rows follow the agent's copy: new ones are written, changed ones written over, and dropped ones removed | obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed | [open](../../answers/obj-lb-playbook-lb-playbook-import-from-eb.md) |
| obj-lb-playbook.lb-playbook-restore-version (Restore an older version's clauses into the draft) | obj-lb-contract-review-clause.l.playbook-clause | keep | The review clause keeps the removed clause's key and reads its wording from the version it pinned. The store holds that key with a foreign key, so the foreign key must let the clause row go (f.review-clause-fk-blocks-clause-delete) | obj-lb-playbook.lb-playbook-restore-version.r.a-clause-a-review-cites-is-removed-too | [open](../../answers/obj-lb-playbook-lb-playbook-restore-version.md) |
| obj-lb-playbook.lb-playbook-restore-version (Restore an older version's clauses into the draft) | obj-lb-playbook-clause.l.playbook | cascade | the playbook's clause rows become the version's: written over, added, or removed | obj-lb-playbook.lb-playbook-restore-version.r.restore-writes-the-old-clauses-into-the-draft | [open](../../answers/obj-lb-playbook-lb-playbook-restore-version.md) |
| obj-lb-playbook.lb-playbook-restore-version (Restore an older version's clauses into the draft) | obj-lb-playbook-version.l.snapshot-clauses | keep | every version row stays as it is; a clause removed since that version comes back under its old key | obj-lb-playbook-version.r.a-version-never-changes | [open](../../answers/obj-lb-playbook-lb-playbook-restore-version.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: the one test clause writes share is whether the person may edit the playbook, and that is
obj-lb-playbook.c.may-edit on the playbook's page.

## 9. Always-true rules

#### obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself · Today the screens write clause rows through the edit automation, and the store's own writes stay open
**The system shall**, today, write clause rows from the screens only through `LB | playbook.edit`, which refuses anyone but the playbook's owner and an archived playbook and writes nothing then; the store's own create, change and delete of a clause row stay open on the server, so a caller who goes round the screens can still write one; the sheet sends only the words edited since its last save, so when two people change one field at once the last write wins.

```rule
id: obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself
ears: ubiquitous
uses: [obj-lb-playbook.c.may-edit]
cases: [who-may, same-time]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-clause.x.a-direct-call-changes-a-clause, obj-lb-playbook-clause.x.the-agent-and-the-sheet-change-one-clause]
proofs: []
sources:
  - fe:data/playbookActions.ts "export function usePlaybookEdit() {"
  - fe:data/playbookActions.ts "Only the owner may edit: an anonymous caller, an unknown key, anyone else, and an archived"
  - fe:clavia/playbooks/usePlaybookEditor.ts "const result = await edit(editOpInput(key, op))"
  - fe:clavia/playbooks/usePlaybookEditor.ts "Only what was edited HERE since the last save is sent: the rows can move under the"
  - fe:data/playbookAccess.ts "The screens apply `canSee` and `canEdit`; a caller who goes round the screens is not"
```

These are the checks the browser makes before it sends an edit. `LB | playbook.edit` makes them too
(obj-lb-playbook.r.every-write-checks-the-editor).
- Today the browser stops offering Add Fallback at the fourth fallback — the store's cap showing
  through, not the product's rule (obj-lb-playbook-clause.r.any-number-of-fallbacks).
- A section rename to a blank name, or to a name another section has, is refused
  (fe:clavia/playbooks/PlaybookView.tsx "if (!quiet) toast('A section with that name already exists.')").
- The Undo after a clause or section delete puts the clauses back in the sheet, and the next save
  writes them again under the same clause keys, as new rows
  (fe:clavia/playbooks/PlaybookView.tsx "action: { label: 'Undo', onClick: () => change((p) => void (p.clauses = before)) }").
- Typing is saved 700 ms after it stops (obj-lb-playbook-clause.r.typing-saves-after-700-ms).

```example
id: obj-lb-playbook-clause.x.a-direct-call-changes-a-clause
rules: [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself]
case: who-may
states: []
given:
  - Ana owns the playbook "Vendor MSA", whose clause "Liability" starts from "capped at fees paid"
  - Sam is signed in, may not edit it, and calls the server directly
when: Sam updates the clause row directly to start from "no cap"
then:
  - today the clause starts from "no cap"
  - nothing on the server stops it
proof: none
```

```example
id: obj-lb-playbook-clause.x.the-agent-and-the-sheet-change-one-clause
rules: [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself]
case: same-time
states: []
given:
  - Ana has the clause "Liability" open on the sheet
  - the agent rewrites the clause's Not acceptable line from the chat
when: Ana types a new Starting Position, and the sheet saves
then:
  - the row keeps the agent's Not acceptable line
  - the row has Ana's new Starting Position
proof: none
```

#### obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share · A section is the name its clauses share
**The system shall** treat every clause of a playbook with the same `section` as one section, keep a section only while it has a clause, read a blank name as "General", and keep section names unique within a playbook.

```rule
id: obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share
ears: ubiquitous
uses: []
cases: [empty-input, bad-input]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-clause.x.the-last-clause-takes-the-section-with-it]
proofs: []
sources:
  - be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "Section name; unique within a playbook. A section exists while it has clauses."
  - fe:clavia/playbooks/playbookModel.ts "const name = c.section"
  - fe:clavia/playbooks/PlaybookView.tsx "a section's name lives on its clauses, so renaming it renames them all"
```

```example
id: obj-lb-playbook-clause.x.the-last-clause-takes-the-section-with-it
rules: [obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share]
case: empty-input
states: []
given:
  - the section "Payment" holds one clause, "Late fees"
when: Ana deletes "Late fees"
then:
  - the sheet no longer has a section "Payment"
  - no row is left that names "Payment"
proof: none
```

#### obj-lb-playbook-clause.r.order-is-worked-out-on-each-save · The section and clause order are numbered again on every save
**When** the sheet saves, **the system shall** number each clause's section by where the section first appears and each clause by its place in the whole playbook, both from 1, so moving a section is only its clauses moving.

```rule
id: obj-lb-playbook-clause.r.order-is-worked-out-on-each-save
ears: event
uses: []
cases: []
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-clause.x.a-section-moves-up]
proofs: []
sources:
  - fe:clavia/playbooks/playbookModel.ts "section_order: sections.indexOf(section) + 1,"
  - fe:clavia/playbooks/PlaybookView.tsx "`clause_order` are numbered from it on save, so a section moved is only its"
```

Readers sort by section order, then clause order, then record id
(fe:data/playbooks.ts "{ field: 'properties.section_order', order: 'ASC' },").

```example
id: obj-lb-playbook-clause.x.a-section-moves-up
rules: [obj-lb-playbook-clause.r.order-is-worked-out-on-each-save]
case: order
states: []
given:
  - "Vendor MSA" has the sections General (2 clauses) then Payment (1 clause)
when: Ana drags Payment above General and the sheet saves
then:
  - the Payment clause has section order 1 and clause order 1
  - the two General clauses have section order 2 and clause orders 2 and 3
proof: none
```

#### obj-lb-playbook-clause.r.any-number-of-fallbacks · A clause carries any number of fallbacks, in order
**The system shall** let a clause carry any number of fallbacks, ordered Fallback 1, 2, 3 and on, with no product ceiling: the sheet offers Add Fallback however many fallbacks a clause holds, and an import writes every fallback the agent's copy holds as its own fallback, in order, folding nothing.

```rule
id: obj-lb-playbook-clause.r.any-number-of-fallbacks
ears: ubiquitous
uses: []
cases: [too-many]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-clause-any-number-of-fallbacks]
examples: [obj-lb-playbook-clause.x.six-fallbacks-come-in-whole]
proofs: []
sources:
  - pm:request-2026-11-09-any-number-of-fallbacks.md "up to four Fallbacks not, any no of fallbacks"
  - pm:answers.md "carries any number of fallbacks, in order"
```

The PM ruled on 2026-11-09 with the ceiling and its import consequence in front of her: she was
shown "up to four Fallbacks (the live object has fallback_4)" and the import rule that folded a
fifth and later fallback into Fallback 4, and ruled the other way. **Today it is not so**: the
browser stops offering Add Fallback at four
(fe:data/playbooks.ts "export const MAX_FALLBACKS = 4"), the stored clause has four fixed fallback
columns so a fifth cannot even be written, and the deployed import folds the fifth and later into
Fallback 4, one per line. The four columns are today's store, not the product; how the store
changes (a list field, more columns, whatever) is the developers' call, and the sheet must gain an
Add Fallback past the fourth, whose design is the developers' and designers'. The gaps are
f.clause-store-has-four-fallback-columns and f.import-still-folds-the-fifth-fallback in
prd-work/findings.md.

```example
id: obj-lb-playbook-clause.x.six-fallbacks-come-in-whole
rules: [obj-lb-playbook-clause.r.any-number-of-fallbacks]
case: too-many
states: []
given:
  - the agent's playbook has a clause with six fallbacks, F1 to F6
when: the agent's playbook is brought in
then:
  - the clause holds six fallbacks, F1 to F6, each its own, in order
  - the sheet shows six fallback cards and still offers Add Fallback
  - today the deployed import folds F5 and F6 into Fallback 4 and the sheet stops at four, which is the gap and not the rule
proof: none
```

#### obj-lb-playbook-clause.r.at-most-four-fallbacks · A clause holds at most four fallbacks
**The system shall** hold at most four fallbacks on a clause: the sheet stops offering Add Fallback at four, and an import that brings more than four puts the fifth and later ones into the fourth, one per line, so no wording is lost. (This was the store's four columns read as the product; the PM overruled it on 2026-11-09: obj-lb-playbook-clause.r.any-number-of-fallbacks.)

```rule
id: obj-lb-playbook-clause.r.at-most-four-fallbacks
ears: ubiquitous
uses: []
cases: [too-many]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-playbook-clause.x.six-fallbacks-come-in]
proofs: []
sources:
  - fe:data/playbooks.ts "export const MAX_FALLBACKS = 4"
  - fe:clavia/playbooks/PlaybookView.tsx "{c.fallbacks.length < MAX_FALLBACKS && ("
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Clavia holds four fallbacks. Anything beyond the fourth is appended onto"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "A clause holds at most four fallbacks (fallback_1 to fallback_4)"
```

```example
id: obj-lb-playbook-clause.x.six-fallbacks-come-in
rules: [obj-lb-playbook-clause.r.at-most-four-fallbacks]
case: too-many
states: []
given:
  - the agent's playbook has a clause with six fallbacks, F1 to F6
when: the agent's playbook is brought in
then:
  - Fallback 1 to 3 hold F1 to F3
  - Fallback 4 holds F4, F5 and F6, one per line
  - the sheet shows four fallback cards and no Add Fallback
proof: none
```

#### obj-lb-playbook-clause.r.typing-saves-after-700-ms · Typing on the sheet is saved 700 ms after it stops
**When** a person stops typing on the sheet for 700 ms, **the system shall** save what changed; if the save fails, it shall keep the typing on screen, say so in a banner, and try again on the next edit.

```rule
id: obj-lb-playbook-clause.r.typing-saves-after-700-ms
ears: event
uses: []
cases: [call-fails]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-clause.x.a-save-fails]
proofs: []
sources:
  - fe:clavia/playbooks/usePlaybookEditor.ts "const SAVE_AFTER_MS = 700"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Your changes are still on screen — edit again to retry."
```

Typing not yet saved is kept only in the page. A reload in those 700 ms loses it.

```example
id: obj-lb-playbook-clause.x.a-save-fails
rules: [obj-lb-playbook-clause.r.typing-saves-after-700-ms]
case: call-fails
states: []
given:
  - Ana's connection drops
when: Ana types a new Not acceptable line and stops
then:
  - the banner says the save failed and that her changes are still on screen
  - the new line is still on the sheet
  - her next edit saves both
proof: none
```

#### obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses · The sheet reads a playbook's clauses in one read of up to 300
**The system shall** read all of one playbook's clauses in a single read of up to 300 rows, in sheet order, and draw the whole sheet once it answers; while it waits it shows the playbook's own frame — the bar, the clause index and the sheet — in grey, shimmering, with "Opening the playbook…" on the sheet, and does not fade the frame or the drawn sheet in.

```rule
id: obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses
ears: ubiquitous
uses: []
cases: [loads-in-pieces, before-first-answer]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-clause.x.a-big-playbook-opens]
proofs: []
sources:
  - fe:data/playbooks.ts "export const CLAUSES_LIMIT = 300"
  - fe:data/playbooks.ts "A playbook's clauses, in reading order: section, then clause."
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Opening the playbook…"
  - fe:clavia/clavia.css "its frame in grey, shimmering, with the words on the sheet"
  - fe:clavia/clavia.css "the frame is there at once and stays put while one wait hands over to the next: no card"
```

Past 300 clauses the sheet shows the first 300 and says nothing. Publish and restore stop at 500 and
refuse (obj-lb-playbook-version.lb-playbook-publish.r.more-than-500-clauses-is-refused).

```example
id: obj-lb-playbook-clause.x.a-big-playbook-opens
rules: [obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses]
case: loads-in-pieces
states: []
given:
  - "Vendor MSA" has 40 clauses in 6 sections
when: Ana opens it
then:
  - the grey opening frame, with "Opening the playbook…" on its sheet, shows until the read answers
  - all 40 clauses show at once, in section order, with no fade-in
proof: none
```

#### obj-lb-playbook-clause.r.the-sheet-counts-its-clauses · The sheet's bar counts the clauses on screen, and a search counts what it finds
**The system shall** show in the sheet's bar the number of clauses of the version on screen, out of the rows read; while a search is typed, it shall keep the clauses whose section's name, title, Starting Position, Not acceptable line or one of whose fallbacks holds the words, with upper and lower case the same, mark each place the words sit, and show "<n> matches" for the words marked in the fields, "<i> of <n>" once Enter or Shift+Enter moves to one, "<found> of <all>" clauses when no field shows the words (a playbook that reads only), or "No matches" (LB-207).

```rule
id: obj-lb-playbook-clause.r.the-sheet-counts-its-clauses
ears: ubiquitous
uses: []
cases: [figures]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-clause.x.fee-finds-two]
proofs: []
sources:
  - fe:clavia/playbooks/PlaybookView.tsx "{src.clauses.length}</span>"
  - fe:clavia/playbooks/PlaybookView.tsx "const hit = (g: Group, c: Clause) => !dq || has(g.name) || has(c.topic) || has(c.preferred) || has(c.walkaway) || c.fallbacks.some((f) => has(f.text))"
  - fe:clavia/playbooks/PlaybookView.tsx "{findCount(dq, shown, src.clauses.length, finds.n, finds.cur)}"
  - fe:clavia/playbooks/findMarks.ts "return cur >= 0 ? `${cur + 1} of ${marks}` : `${marks} ${marks === 1 ? 'match' : 'matches'}`"
```

The search never looks at the drafting wording or at what a clause covers, which no screen shows.
Past 300 clauses the count is 300 and says nothing more
(obj-lb-playbook-clause.r.the-sheet-reads-up-to-300-clauses). A search finds nothing writes: it is
view only, and so is folding a clause or a section.

```example
id: obj-lb-playbook-clause.x.fee-finds-two
rules: [obj-lb-playbook-clause.r.the-sheet-counts-its-clauses]
case: figures
states: []
given:
  - "Vendor MSA" has 12 clauses; "Late fees" has "fee" in its title, and "Liability" has "fees paid" in its Starting Position
when: Ana types "FEE" in Search clauses
then:
  - the bar says 12, and the search says 2 matches, with "fee" marked in the title and in "fees paid"; Enter makes it 1 of 2
  - on a playbook that reads only, the search says 2 of 12
  - only "Late fees" and "Liability" show, each under its section
proof: none
```

#### obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved · A change another writer makes shows on the open sheet once nothing here is unsaved
**While** a playbook is open on the sheet, **when** another writer changes its clauses (the agent from the chat, a restore, another editor), **the system shall** show the change at once if nothing typed here is waiting to be saved; if something is, it shall keep what was typed on screen, save it field by field, and then read the clauses again, so the other writer's change and the typing both show.

```rule
id: obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved
ears: complex
uses: []
cases: [same-time]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook-clause.x.a-restore-lands-on-an-idle-sheet]
proofs: []
sources:
  - fe:clavia/playbooks/usePlaybookEditor.ts "} else if (dirtyRef.current || inflightRef.current > 0) {"
  - fe:clavia/playbooks/usePlaybookEditor.ts "// what moved under the draft while it was dirty now shows, merged with what was saved"
```

The sheet reads the clauses again whenever the store says they changed; it does not poll. A change
on another device shows only when this browser is told the rows changed, or at the next open.

```example
id: obj-lb-playbook-clause.x.a-restore-lands-on-an-idle-sheet
rules: [obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved]
case: changed-while-open
states: []
given:
  - Ana has "Vendor MSA" open on the sheet and has typed nothing for a minute
when: a restore of v1 rewrites its clauses
then:
  - the sheet shows v1's clauses without a reload
  - read back: closing and reopening "Vendor MSA" shows the same clauses
proof: none
```

#### obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails · A save that writes many clause rows stops at the first one that fails
**If** a save writes several clause rows (a move, a section rename, a section delete, a clause added in the middle) and one write fails, **then the system shall** keep the rows already written, leave the rest unwritten, keep the whole change on screen with the save banner, and write every unsaved row again on the next edit.

```rule
id: obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails
ears: unwanted
uses: []
cases: [part-done, call-fails]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-clause-many-row-write-fails]
examples: [obj-lb-playbook-clause.x.a-rename-stops-half-way]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks opened on 2026-11-02"
  - fe:clavia/playbooks/usePlaybookEditor.ts "savedRef.current = applyEditOp(saved, op, next)"
  - fe:clavia/playbooks/usePlaybookEditor.ts "// the draft stays dirty, so the next edit tries again"
```

Until the next edit, another person or a publish reads the half-saved rows: a section rename stopped
half way shows as two sections there, and a publish in that moment takes them into its version.

```example
id: obj-lb-playbook-clause.x.a-rename-stops-half-way
rules: [obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails]
case: part-done
states: []
given:
  - the section "Risk" of "Vendor MSA" has 3 clauses
  - the store refuses the second of the 3 writes
when: Ana renames "Risk" to "Liability" and stops typing
then:
  - the first clause is stored as "Liability", the other two still as "Risk"
  - Ana's sheet still shows all 3 under "Liability", with the save banner
  - her next edit writes the other two
proof: none
```

#### obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only · The clauses of an archived playbook cannot be changed; restore it to a draft first
**While** a playbook is archived, **the system shall** refuse every clause write on it (an edit, an add, a delete, a move, a section rename, a Restore version), skip bringing the agent's playbook in with that reason, write nothing, and say to restore it to a draft first; the sheet shows the clauses read only, with no control that writes, and says the playbook is archived; the words are the developers' to choose.

```rule
id: obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only
ears: state
uses: [obj-lb-playbook.f.status]
cases: [locked]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-clause-archived-is-read-only]
examples: [obj-lb-playbook-clause.x.an-archived-sheet-takes-no-edit]
proofs: []
sources:
  - pm:answers.md "no, read only: the clauses of an archived playbook cannot be edited, added or removed; to change it, restore it to a draft first"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const latest = owner && current === last"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "This playbook is archived. Restore it to drafts first to change it. Nothing was written."
```

**Today it is not so**: whether the sheet can be typed in depends only on who is looking and which
version is open, never on the status, so an archived playbook's clauses are edited like a draft's.
The import and Restore version do not read the status either. The PM's words cover them too: they
are ways a clause is "edited, added or removed". Their pages cite this rule.
The way back is obj-lb-playbook.lb-playbook-archive-unarchive.

```example
id: obj-lb-playbook-clause.x.an-archived-sheet-takes-no-edit
rules: [obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only]
case: locked
states: [obj-lb-playbook.s.archived]
given:
  - Ana owns "Vendor MSA", which is archived
when: Ana, or a call made round the screens, tries obj-lb-playbook-clause.edit, obj-lb-playbook-clause.add, obj-lb-playbook-clause.remove, obj-lb-playbook-clause.reorder, obj-lb-playbook-clause.rename-section or obj-lb-playbook.lb-playbook-restore-version on it, and the agent's reply in its chat starts obj-lb-playbook.lb-playbook-import-from-eb
then:
  - each is refused, the import is skipped with the reason, and no clause row changes
  - the sheet shows the clauses with no field to type in, and says the playbook is archived
proof: none
```

#### obj-lb-playbook-clause.r.covers-and-drafting-are-stored-not-shown · What a clause covers and its drafting wording are kept but never shown
**The system shall** do with `covers` and the drafting wording what q.obj-lb-playbook-clause-covers-and-drafting-hidden decides. Today they are stored and kept, copied by duplicate, publish and restore, set to blank by an import, and no screen shows or edits them.

```rule
id: obj-lb-playbook-clause.r.covers-and-drafting-are-stored-not-shown
ears: ubiquitous
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-playbook-clause-covers-and-drafting-hidden]
examples: [obj-lb-playbook-clause.x.drafting-wording-is-kept-unseen]
proofs: []
sources:
  - be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "What the clause covers. Stored, not shown."
  - be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "rec['starting_drafting'] = ''"
```

```example
id: obj-lb-playbook-clause.x.drafting-wording-is-kept-unseen
rules: [obj-lb-playbook-clause.r.covers-and-drafting-are-stored-not-shown]
case: hidden
states: []
given:
  - a seeded clause has drafting wording for its Starting Position
when: Ana opens the clause on the sheet
then:
  - the sheet shows no drafting wording
  - the stored drafting wording is unchanged after Ana edits the Starting Position
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | obj-lb-playbook-clause.add | fe:clavia/playbooks/playbookEdits.ts "return { op: 'add_clause', clauseKey: c.id, section, afterKey, fields: clauseWords(c) }" |
| update | obj-lb-playbook-clause.edit | fe:clavia/playbooks/playbookEdits.ts "if (Object.keys(fields).length) return { op: 'edit_clause', clauseKey: c.id, fields }" |
| delete | obj-lb-playbook-clause.remove | fe:clavia/playbooks/playbookEdits.ts "if (gone.length) return { op: 'remove_clauses', clauseKeys: gone }" |
| archive | n/a: a clause has no archived state; it is in its playbook or deleted | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "One clause of a playbook, in sheet order" |
| restore | n/a: a deleted clause is not restored on its own. The sheet's Undo writes it again through obj-lb-playbook-clause.add, and restoring a whole version is obj-lb-playbook.lb-playbook-restore-version | fe:clavia/playbooks/PlaybookView.tsx "action: { label: 'Undo'" |
| move | n/a: a clause cannot move to another playbook; nothing writes a new `playbook` value on an existing row. Moving it inside its playbook is obj-lb-playbook-clause.reorder | fe:clavia/playbooks/playbookModel.ts "playbook: playbookKey," |
| copy | n/a: a clause is never copied on its own; copying a playbook copies its clauses, and that is obj-lb-playbook.lb-playbook-duplicate | live:playbook.duplicate.v2.ts "Copy the clauses under the new keys" |
| merge | n/a: clauses are never merged | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "One clause of a playbook, in sheet order" |
| reorder | obj-lb-playbook-clause.reorder | fe:clavia/playbooks/PlaybookView.tsx "The clauses are written in their new order; `section_order` and" |
| rename a section | obj-lb-playbook-clause.rename-section | fe:clavia/playbooks/PlaybookView.tsx "const renameSection = (from: string, to: string, quiet = false) => {" |

Every clause change starts obj-lb-playbook.lb-playbook-on-clause-change, which stamps the playbook's
`updated_at` (be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json "OBJ_lb_playbook_clause").

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook-clause.history.none | obj-lb-playbook-clause.add, obj-lb-playbook-clause.edit, obj-lb-playbook-clause.remove, obj-lb-playbook-clause.reorder, obj-lb-playbook-clause.rename-section | none: no clause write leaves a history, audit, log or activity row. The only trace is the playbook's `updated_at`, which the clause trigger stamps. A clause's wording at a past time is kept only in a version's snapshot, which publish writes | n/a: no history row is written, so no field is copied into one | n/a: no history row is written, so there is no copied name to read back | n/a: nothing is kept; see the keep rule below | be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json "Stamps a playbook's updated_at whenever one of its clause rows is created, updated or deleted" |

No field of a clause is personal. The wording is a legal position, not a person's data.

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| obj-lb-playbook-clause.keep.with-the-playbook | A clause is kept as long as its playbook, or until a person deletes it. A real delete of the playbook erases all its clauses. Restoring a version deletes the clauses that version does not hold, and bringing the agent's playbook in deletes the clauses the agent's copy no longer holds; a clause a contract review cites goes too, and the review reads it from the version it pinned (decided, dec.2026-11-02.playbook-versions-and-history). Today restore still keeps a cited clause, a gap. Nothing removes a clause on a timer | n/a: no duty in part-0-front/goals-duties-cost.md names playbook clauses | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its clause rows" · pm:answers.md "a clause a review cites is removed from the draft, by hand, by Restore and by the agent's import alike" · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "deletes the clause rows the snapshot does not hold unless a contract review cites them" · be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Remove the clause rows the Enterprise Brain playbook no longer holds" |

## 13. Conflicts
None: the saved export and the live object disagree on the fourth fallback, but the live object was
read on the tenant on 2026-11-02 and has it, so this is an export to save, not two sources to settle.

## 14. Open questions

```question
id: q.obj-lb-playbook-clause-any-number-of-fallbacks
blocks: [obj-lb-playbook-clause.r.any-number-of-fallbacks]
ask: How many fallbacks may a playbook clause hold? The stored clause has four fixed fallback columns, the sheet stops offering Add Fallback at four, and the import folds a fifth and later fallback into Fallback 4.
options: [at most four, as the store holds today; any number, in order, with no product ceiling]
recommended: any number, in order, with no product ceiling
default_if_no_answer: at most four, as the store holds today
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: any number, in order, with no product ceiling — pm:answers.md "carries any number of fallbacks, in order". Her words, "up to four Fallbacks not, any no of fallbacks" (pm:request-2026-11-09-any-number-of-fallbacks.md), said with the digest's "up to four Fallbacks" sentence and the import's fold in front of her. The four columns are the store's limitation; how the store changes is the developers' call. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-clause-covers-and-drafting-hidden
blocks: [obj-lb-playbook-clause.r.covers-and-drafting-are-stored-not-shown, obj-lb-playbook-clause.f.covers]
ask: Each clause stores what it covers and the contract wording for each position. No screen shows or edits them, and an import sets them blank. Should they stay hidden?
options: [keep them stored and hidden, as today (recommended); show and edit them on the sheet; stop storing them]
recommended: keep them stored and hidden, as today (recommended)
default_if_no_answer: keep them stored and hidden, as today (recommended)
door: two-way
who: the PM team
status: open
answer: none
```

```question
id: q.obj-lb-playbook-clause-archived-is-read-only
blocks: [obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only]
ask: May the clauses of an archived playbook be edited, added or removed?
options: [no, read only: restore it to a draft first (recommended); yes, as today, like a draft]
recommended: no, read only: restore it to a draft first (recommended)
default_if_no_answer: no, read only: restore it to a draft first (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "no, read only: the clauses of an archived playbook cannot be edited, added or removed; to change it, restore it to a draft first". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.obj-lb-playbook-clause-many-row-write-fails
blocks: [obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails]
ask: Moving clauses, renaming a section or deleting a section writes several clause rows, one by one. When one of those writes fails, should the rows already written be put back, so others never see a half-done change?
options: [as today: keep what was written, keep the whole change on screen with the save banner, and write the rest on the next edit (recommended); write all the rows or none, in one automation run; put back the rows already written and show the playbook as it was]
recommended: as today: keep what was written, keep the whole change on screen with the save banner, and write the rest on the next edit (recommended)
default_if_no_answer: as today: keep what was written, keep the whole change on screen with the save banner, and write the rest on the next edit (recommended)
door: two-way
who: the PM team
status: answered
answer: the first option, as today — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks opened on 2026-11-02". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
