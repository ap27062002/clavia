---
id: legal-review-table.restore
kind: action
thing: legal-review-table
verb: restore
title: Restore an archived review table
feature: feat.review-table-lifecycle.scope.restore
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-tables-list.row-restore, screen.review-table.archived-restore]
started_by: []
undoes: legal-review-table.archive
touches: [legal-review-table.l.people, legal-review-watched-folder.l.table]
writes_fields: [legal-review-table.f.status, legal-review-watched-folder.f.watching]
writes_history: []
edits_kinds: []
reads: [legal-review-watched-folder]
ours: no-code-yet
status: draft
old_ids: []
---

# Restore an archived review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-restore.md](../../answers/legal-review-table-restore.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner of an Archived table, or a Legal Admin, restores it from its row ⋯ on the Review Tables list, or
with Restore on the archived note in the table. The table is Active again: everyone on it gets their role
back and it returns to their list. Its watched folders are watched again, and files that arrived in them
while it was archived show as new (legal-review-watched-folder.notice-changes). "<name> is restored."
shows, with no Undo. Undo of an archive calls this action too. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.restore.r.list-row-archived-note-restore-table · Who restores, and from where
**The system shall** offer Restore in the row ⋯ of an Archived table and on its archived note only to its owner and Legal Admins, and accept a restore only from them.

```rule
id: legal-review-table.restore.r.list-row-archived-note-restore-table
ears: ubiquitous
uses: [legal-review-table.c.may-archive-and-delete, legal-review-table.f.owner]
cases: [who-may]
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.restore.x.matt-restores-old-ndas, legal-review-table.restore.x.only-the-owner-and-admins-see-it]
sources:
  - pm:request-2026-11-30-review-tables.md "From the list's row ⋯, or the archived note's **Restore** in the table. Owner and Legal Admins only."
  - pm:request-2026-12-02-review-tables-new-design.md "Archive and Restore are in the list's row ⋯ menu, for the owner and Legal Admins."
  - pm:request-2026-12-02-review-tables-new-design.md "the Archived · read only band with Restore;"
```

Only the owner and Legal Admins see an Archived table at all
(legal-review-table.archive.r.read-only-owner-legal-admins-only), and the server refuses a restore from
anyone else (legal-review-table.r.the-server-checks-every-action). Clavia never restores a table
(conv.review-table-chat.r.share-change-roles-export-save-template).

#### legal-review-table.restore.r.table-active-again-everyone-gets-role · Restore makes it Active, gives every role back and watches its folders again
**When** the owner or a Legal Admin restores an Archived table, **the system shall** set it Active, put it back on the list of everyone on it with the role they had, through their people entry or General access, watch each of its folders again (legal-review-watched-folder.f.watching set true), count the files that arrived meanwhile as new (legal-review-watched-folder.notice-changes), and show legal-review-table.restore.t.restored with no Undo.

```rule
id: legal-review-table.restore.r.table-active-again-everyone-gets-role
ears: event
uses: [legal-review-table.f.status, legal-review-table.f.people, legal-review-table.f.general-access, legal-review-table.f.owner, legal-review-watched-folder.f.watching, legal-review-watched-folder.f.new-files]
cases: []
states: [legal-review-table.s.archived, legal-review-table.s.active, legal-review-watched-folder.s.paused, legal-review-watched-folder.s.watching, legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.restore.x.matt-restores-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "The table is Active again; everyone gets their role back and it returns to their list. Watched folders are watched again; files that arrived meanwhile show as new."
```

#### legal-review-table.restore.r.only-an-archived-table-is-restored · Only an Archived table is restored
**If** a restore arrives for a table that is already Active (two people restored it at once, or a page still showed it Archived), **then the system shall** change nothing and show the table as it is now.

```rule
id: legal-review-table.restore.r.only-an-archived-table-is-restored
ears: unwanted
uses: [legal-review-table.f.status]
cases: [same-time, changed-while-open]
states: [legal-review-table.s.active]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.restore.x.restored-twice, legal-review-table.restore.x.matt-restores-old-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "**Archive** or **Restore** — owner, Legal Admin (28.3, 28.4)."
```

## 3. Examples

```example
id: legal-review-table.restore.x.matt-restores-old-ndas
rules: [legal-review-table.restore.r.list-row-archived-note-restore-table, legal-review-table.restore.r.table-active-again-everyone-gets-role, legal-review-table.restore.r.only-an-archived-table-is-restored]
case: happy path
states: [legal-review-table.s.archived, legal-review-table.s.active, legal-review-watched-folder.s.paused, legal-review-watched-folder.s.watching, legal-review-row.s.assigned]
given:
  - "Old NDAs" is Archived; it was shared with Grace (Edit) and Omar (Review, 10 rows); it watches a SharePoint folder where 3 files arrived while it was archived
when: Matt, its owner, presses Restore on the archived note
then:
  - "Old NDAs is restored." shows, with no Undo, and the archived note is gone
  - the table's toolbar shows Sync 3 new documents
  - read back: Grace and Omar reload their lists; "Old NDAs" reads Active, Grace has Edit, and Omar's 10 rows are his
proof: none
```

```example
id: legal-review-table.restore.x.only-the-owner-and-admins-see-it
rules: [legal-review-table.restore.r.list-row-archived-note-restore-table]
case: who-may
states: [legal-review-table.s.archived]
given:
  - "Old NDAs" is Archived; Grace had Edit on it
when: Grace looks for it on her list, and a restore call is sent for her straight to the server
then:
  - the table is not on her list, so no Restore shows for her
  - the call is refused, and "Old NDAs" stays Archived
proof: none
```

```example
id: legal-review-table.restore.x.restored-twice
rules: [legal-review-table.restore.r.only-an-archived-table-is-restored]
case: same-time
states: [legal-review-table.s.active]
given:
  - "Old NDAs" is Archived; Matt and Roger (Legal Admin) both have it open
when: both press Restore at once
then:
  - it is Active once; the restore that lands second changes nothing, and that person's page shows the table Active
  - read back: Matt reloads the list; "Old NDAs" reads Active
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.restore~legal-review-table.l.people | legal-review-table.l.people | keep | everyone on the table has their role again, as it was before the archive | legal-review-table.restore.r.table-active-again-everyone-gets-role | decided | see legal-review-table.restore.r.table-active-again-everyone-gets-role |
| legal-review-table.restore~legal-review-watched-folder.l.table | legal-review-watched-folder.l.table | keep | each folder is watched again, and the files that arrived meanwhile count as new | legal-review-table.restore.r.table-active-again-everyone-gets-role | decided | see legal-review-table.restore.r.table-active-again-everyone-gets-role |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.restore~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a Review person has the table on their list again with their assigned rows and their work as they left them | legal-review-table.restore.r.table-active-again-everyone-gets-role | decided | see legal-review-table.restore.r.table-active-again-everyone-gets-role |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.restore.k.same-time | same-time | legal-review-table.restore.r.only-an-archived-table-is-restored |
| legal-review-table.restore.k.copy | copy | n/a: a restore copies nothing; it changes the status of the one table |
| legal-review-table.restore.k.outside | outside | n/a: a restore sends nothing out and tells nobody; the folders are watched again, which reads SharePoint or Google Drive and changes nothing there |
| legal-review-table.restore.k.who-may | who-may | legal-review-table.restore.r.list-row-archived-note-restore-table |
| legal-review-table.restore.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-table.restore.k.read-cap | read-cap | n/a: it reads only the watched folders of the one table restored, one row per folder |
| legal-review-table.restore.k.time | time | n/a: a restore takes effect at once and its message has no Undo |
| legal-review-table.restore.k.changed-while-open | changed-while-open | legal-review-table.restore.r.only-an-archived-table-is-restored |
| legal-review-table.restore.k.empty-input | empty-input | n/a: Restore takes no input; it acts on the one table whose row ⋯ or note it is on |
| legal-review-table.restore.k.deleted-link | deleted-link | legal-review-watched-folder.r.a-gone-folder-changes-nothing |
| legal-review-table.restore.k.part-done | part-done | q.legal-review-table-status-and-folders-apart |
| legal-review-table.restore.k.call-fails | call-fails | q.legal-review-table-status-and-folders-apart |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.restore.t.restored | screen.review-tables-list.row-restore | <name> is restored. | the table is Active again for everyone on it, with their roles, and its folders are watched again; the same words follow Restore on the archived note (screen.review-table.archived-restore); no Undo | legal-review-table.restore.r.table-active-again-everyone-gets-role | n/a: no code yet |

## 8. Open questions
None of its own: a status saved apart from its folders is q.legal-review-table-status-and-folders-apart, asked once
on the page that holds it. An archive stops a reading of the table, keeping what was read
(legal-review-reading.r.archiving-the-table-stops-its-readings); Restore starts none by itself.
