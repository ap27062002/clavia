---
id: legal-review-row.add-from-watched-folders
kind: action
thing: legal-review-row
verb: create
title: Add the new files of a table's watched folders, and read them
feature: feat.review-table-documents.scope.watched-folders
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-table.watched-bar-add]
started_by: []
touches: [legal-review-row.l.table, legal-review-row.l.watched-folder, legal-review-reading.l.rows]
writes_fields: [legal-review-row.f.table, legal-review-row.f.name, legal-review-row.f.file, legal-review-row.f.file-kind, legal-review-row.f.source, legal-review-row.f.watched-folder, legal-review-row.f.folder-item, legal-review-row.f.file-version, legal-review-row.f.position, legal-review-watched-folder.f.new-files]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-watched-folder, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Add the new files of a table's watched folders, and read them

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-add-from-watched-folders.md](../../answers/legal-review-row-add-from-watched-folders.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
When files arrive in a SharePoint or Google Drive folder a table watches, the table shows "N new"
(legal-review-watched-folder.notice-changes). **Add and read them**, on the bar above the grid, is
for the owner, Edit people and Legal Admins. The new files become rows at the end of the table, every
column is read for them only, and the "N new" mark goes. Nothing is added by itself
(legal-review-watched-folder.r.nothing-enters-by-itself). Changed files are read again by **Update**
(legal-review-reading.update-changed-files), not here. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column · Add and read them adds the new files and reads every column for them
**When** a person who may add documents presses Add and read them, **the system shall** fetch every new file of the table's watched folders, make a row of each at the end of the table, start a reading of every column for those rows only, and set the folders' new-file counts to 0, so the N new mark goes.

```rule
id: legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column
ears: event
uses: [legal-review-watched-folder.f.new-files, legal-review-row.f.name, legal-review-row.f.watched-folder, legal-review-row.f.folder-item, legal-review-row.f.file-version, legal-review-row.f.position, legal-review-row.f.assignee, legal-review-row.f.unreadable, legal-review-reading.start]
cases: [outside]
states: [legal-review-watched-folder.s.watching, legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-watched-folders.x.three-new-ndas, legal-review-row.add-from-watched-folders.x.while-a-rerun-reads]
sources:
  - pm:request-2026-11-30-review-tables.md "**Add and read them** adds the new files as rows and reads every column for them (13.3)."
  - pm:request-2026-11-30-review-tables.md "B3 New documents added with one click by the owner, Edit or a Legal Admin; only the new rows are read. New rows start Not yet verified."
```

The new rows start with no assignee and their answers Not yet verified
(legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified); the messages are those of any add
(legal-review-row.add-as-rows.t.added-n-documents, legal-review-row.add-as-rows.t.rows-added-and-read). The changed-file
count is left as it is.

#### legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-the-bar · Only the owner, Edit and Legal Admins add the new files
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to add a watched folder's new files, or the table is archived, **then the system shall** show them no bar and no Add and read them, and refuse the call on the server.

```rule
id: legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-the-bar
ears: unwanted
uses: [legal-review-table.c.may-change-documents, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner, legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.add-from-watched-folders.x.nina-sees-no-bar, legal-review-row.add-from-watched-folders.x.three-new-ndas]
sources:
  - pm:request-2026-11-30-review-tables.md "The marks show on the list beside the name (7.1), and in the table as a bar above the grid, for the owner, Edit and Legal Admins only:"
```

An archived table watches nothing and shows no bar (legal-review-watched-folder.r.archived-tables-stop-watching).

#### legal-review-row.add-from-watched-folders.r.a-new-file-gone-is-left-out · A new file gone from the folder by the time of the click is left out
**If** a file counted as new has left its folder, or can no longer be read, when Add and read them is pressed, **then the system shall** add the other new files and leave that one out, with no row for it.

```rule
id: legal-review-row.add-from-watched-folders.r.a-new-file-gone-is-left-out
ears: unwanted
uses: [legal-review-watched-folder.f.new-files, legal-review-row.f.folder-item]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-watched-folders.x.one-file-was-taken-out]
sources:
  - pm:request-2026-11-30-review-tables.md "**New file** in the folder: counts towards **"
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

#### legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once · Two presses at once add each new file once
**When** two people press Add and read them at once, or one person presses twice, **the system shall** add each new file once, and tell the later press there is nothing new to add.

```rule
id: legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once
ears: event
uses: [legal-review-watched-folder.f.new-files, legal-review-row.f.folder-item]
cases: [same-time, input-while-busy]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-review-row-add-and-read-them-twice]
examples: [legal-review-row.add-from-watched-folders.x.grace-and-matt-both-press]
sources:
  - pm:request-2026-11-30-review-tables.md "Nothing is added or changed by itself."
```

## 3. Examples

```example
id: legal-review-row.add-from-watched-folders.x.three-new-ndas
rules: [legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column, legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-the-bar]
case: happy path
states: [legal-review-watched-folder.s.watching]
given:
  - "Supplier renewals" (54 rows, columns Renewal date and Notice period) watches the Google Drive folder "Commercial / Renewals 2027"
  - 3 NDAs were put in the folder and 1 file there changed; the bar reads "3 new files and 1 changed file in the folders this table uses."
when: Matt, who has Edit, presses Add and read them
then:
  - rows 55 to 57 are made and only their 6 cells are read; their answers are Not yet verified
  - the bar now reads "1 file has changed." with Update
  - read back: Grace opens the list and "Supplier renewals" shows "1 changed", no longer "3 new"
proof: none
```

```example
id: legal-review-row.add-from-watched-folders.x.nina-sees-no-bar
rules: [legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-the-bar]
case: who-may
states: [legal-review-watched-folder.s.watching]
given:
  - the folder "Commercial / Renewals 2027" has 3 new files; Nina has Review on the table
when: she opens it, and an add of the new files is sent in her name
then:
  - she sees no bar above the grid
  - the server refuses the call and no row is made
  - read back: Grace reopens the table and the bar still reads "3 new files in the folders this table uses."
proof: none
```

```example
id: legal-review-row.add-from-watched-folders.x.while-a-rerun-reads
rules: [legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column]
case: in-progress
states: [legal-review-reading.s.running, legal-review-reading.s.waiting]
given:
  - Grace's re-run of Notice period is reading; the folder has 2 new files
when: Matt presses Add and read them
then:
  - the 2 rows are made at once, shown as being read; their reading waits for the re-run to end
  - read back: once both readings end, Matt reopens the table and the 2 rows have every column filled
proof: none
```

```example
id: legal-review-row.add-from-watched-folders.x.one-file-was-taken-out
rules: [legal-review-row.add-from-watched-folders.r.a-new-file-gone-is-left-out]
case: deleted-link
states: []
given:
  - the bar says 3 new files; someone then deletes one of them from SharePoint
when: Matt presses Add and read them
then:
  - 2 rows are made; the deleted file has none
  - read back: Grace reopens the table and has the 2 new rows, and no N new mark
proof: none
```

```example
id: legal-review-row.add-from-watched-folders.x.grace-and-matt-both-press
rules: [legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once]
case: same-time
states: []
given:
  - the bar says 3 new files; Grace and Matt both have the table open
when: both press Add and read them in the same second
then:
  - 3 rows are made, not 6; the later press is told there is nothing new to add
  - read back: Nina opens the table and has 3 new rows
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.add-from-watched-folders~legal-review-row.l.table | legal-review-row.l.table | keep | the table gains rows at its end; its other rows, columns and people stay | legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column | decided | see legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column |
| legal-review-row.add-from-watched-folders~legal-review-row.l.watched-folder | legal-review-row.l.watched-folder | keep | each new row points at the folder it came from; the folder goes on being watched and its new-file count is 0 | legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column | decided | see legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column |
| legal-review-row.add-from-watched-folders~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | a reading already running or waiting keeps its own rows; the new rows get a reading of their own, which waits behind it | legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column | decided | see legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.add-from-watched-folders~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | decided | see legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.add-from-watched-folders.k.same-time | same-time | legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once |
| legal-review-row.add-from-watched-folders.k.copy | copy | n/a: the rows it makes are copied only by legal-review-table.duplicate; the copy watches the same folder and its rows keep it (legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders) |
| legal-review-row.add-from-watched-folders.k.outside | outside | legal-review-row.add-from-watched-folders.x.three-new-ndas |
| legal-review-row.add-from-watched-folders.k.outside-value | outside-value | legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read |
| legal-review-row.add-from-watched-folders.k.outside-must-not-hold | outside-must-not-hold | legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read |
| legal-review-row.add-from-watched-folders.k.who-may | who-may | legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-the-bar |
| legal-review-row.add-from-watched-folders.k.server-check | server-check | legal-review-row.add-from-watched-folders.r.only-who-may-add-documents-sees-the-bar |
| legal-review-row.add-from-watched-folders.k.time | time | legal-review-watched-folder.r.archived-tables-stop-watching |
| legal-review-row.add-from-watched-folders.k.part-done | part-done | q.legal-review-row-folder-fetch-fails-part-way |
| legal-review-row.add-from-watched-folders.k.call-fails | call-fails | q.legal-review-row-folder-fetch-fails-part-way |
| legal-review-row.add-from-watched-folders.k.input-while-busy | input-while-busy | legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once |
| legal-review-row.add-from-watched-folders.k.empty-input | empty-input | n/a: the bar and its Add and read them show only while a watched folder has new files (legal-review-watched-folder.r.the-bar-words) |
| legal-review-row.add-from-watched-folders.k.too-many | too-many | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-watched-folders.k.numeric-range | numeric-range | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-watched-folders.k.deleted-link | deleted-link | legal-review-row.add-from-watched-folders.r.a-new-file-gone-is-left-out |
| legal-review-row.add-from-watched-folders.k.read-cap | read-cap | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-watched-folders.k.lands-where | lands-where | legal-review-row.add-as-rows.r.documents-become-rows-end-table |
| legal-review-row.add-from-watched-folders.k.lost-answer | lost-answer | legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.add-from-watched-folders.t.add-and-read-them | screen.review-table.watched-bar-add | Add and read them | the new files of every watched folder of the table become rows at the end, and every column is read for them only; changed files are not read again (that is Update) | legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-a-new-file-gone-before-the-add
blocks: [legal-review-row.add-from-watched-folders.r.a-new-file-gone-is-left-out]
ask: A file counted as new leaves its watched folder (or can no longer be read) before Add and read them is pressed. What happens?
options: [the other new files are added; that one is left out with no word, and the count goes | the add stops and the bar is counted again]
recommended: the other new files are added; that one is left out with no word, and the count goes
default_if_no_answer: the other new files are added; that one is left out with no word, and the count goes
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: the other new files are added; that one is left out with no word, and the count goes, carried into legal-review-row.add-from-watched-folders.r.a-new-file-gone-is-left-out
```

```question
id: q.legal-review-row-add-and-read-them-twice
blocks: [legal-review-row.add-from-watched-folders.r.two-presses-add-each-file-once]
ask: Two people press Add and read them at once (or one presses twice before the rows show). Are the new files added once?
options: [yes: each new file is added once; the later press is told there is nothing new to add | each press adds them, so a file may get two rows]
recommended: yes: each new file is added once; the later press is told there is nothing new to add
default_if_no_answer: yes: each new file is added once; the later press is told there is nothing new to add
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```
