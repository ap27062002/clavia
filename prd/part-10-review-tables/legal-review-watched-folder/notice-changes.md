---
id: legal-review-watched-folder.notice-changes
kind: action
thing: legal-review-watched-folder
verb: update
title: Notice new, changed and removed files in a watched folder
feature: feat.review-table-documents.scope.watched-folders
who_may: [actor.folder-watcher]
started_from: [actor.folder-watcher]
started_by: [legal-review-table.restore]
touches: [legal-review-row.l.watched-folder]
writes_fields: [legal-review-watched-folder.f.new-files, legal-review-watched-folder.f.changed-files, legal-review-row.f.no-longer-in-the-folder]
writes_history: []
edits_kinds: []
reads: [legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Notice new, changed and removed files in a watched folder

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-watched-folder-notice-changes.md](../../answers/legal-review-watched-folder-notice-changes.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The folder watcher (actor.folder-watcher) reports what changes in the SharePoint, Google Drive, OneDrive and Dropbox folders
of Active tables (legal-review-watched-folder.r.while-table-active-sharepoint-google-drive). A new PDF, DOC or DOCX file
counts towards "N new"; a file of another type never counts (legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type). A new version of a file already in the table counts towards "M changed". A file
no longer in the folder keeps its row, which reads "No longer in the folder", with its answers kept. Nothing enters or changes the table by
itself: the counts wait for Sync on the table's toolbar, whose one press runs legal-review-row.add-from-watched-folders and
legal-review-reading.update-changed-files (dec.2026-12-02.sync-replaces-the-watched-folder-bar). The list keeps the "N new"
mark beside the table's name, and no changed mark (legal-review-table.r.the-changed-mark-on-the-list). On Restore, files that arrived while the table was archived
count as new. How the changes are noticed is legal-review-watched-folder.notice-changes.r.how-changes-are-noticed. Nothing of it is
built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new · A new file counts towards N new
**When** a PDF, DOC or DOCX file that is not a row of the table arrives in a watched folder, **the system shall** add it to the folder's new files (legal-review-watched-folder.f.new-files), so it counts towards "N new" on the list and Sync N new documents on the toolbar, and make no row of it until someone presses Sync.

```rule
id: legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new
ears: event
uses: [legal-review-watched-folder.f.new-files, legal-review-watched-folder.r.nothing-enters-by-itself, legal-review-row.add-from-watched-folders]
cases: []
states: [legal-review-watched-folder.s.watching]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.notice-changes.x.three-new-files]
sources:
  - pm:request-2026-11-30-review-tables.md "**New file** in the folder: counts towards"
  - pm:request-2026-11-30-review-tables.md "Nothing is added or changed by itself."
```

Only PDF, DOC and DOCX files become rows (legal-review-row.add-as-rows.r.only-pdf-doc-and-docx), so this rule names
only them. A new file of another type is legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type.

#### legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type · A new file that is not a PDF, DOC or DOCX
**When** a file that is not a PDF, DOC or DOCX arrives in a watched folder, **the system shall** leave it out of the folder's new files (legal-review-watched-folder.f.new-files), so it does not count towards "N new" and Sync never makes a row of it.

```rule
id: legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type
ears: event
uses: [legal-review-watched-folder.f.new-files, legal-review-row.add-from-watched-folders]
cases: [bad-input]
states: [legal-review-watched-folder.s.watching]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.notice-changes.x.a-png-lands-in-the-folder]
sources:
  - pm:request-2026-11-30-review-tables.md "when Clavia makes a table only PDF, DOC and DOCX become rows"
  - pm:request-2026-11-30-review-tables.md "Same as Home (Rec.)"
```

Group 14's answer settles it (q.legal-review-watched-folder-a-new-file-of-another-type): as on Home, only PDF, DOC and DOCX files are taken, and other
types never count as new in a folder. The plan check's Q3 settles which files become rows.

#### legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed · A new version of a file in the table counts towards M changed
**When** a new version of a file that is already a row arrives in a watched folder, **the system shall** add it to the folder's changed files (legal-review-watched-folder.f.changed-files), so it counts towards "M changed", and leave the row and its answers as they are until someone presses Sync.

```rule
id: legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed
ears: event
uses: [legal-review-watched-folder.f.changed-files, legal-review-row.f.folder-item, legal-review-row.f.file-version, legal-review-reading.update-changed-files]
cases: []
states: [legal-review-watched-folder.s.watching]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.notice-changes.x.one-changed-file]
sources:
  - pm:request-2026-11-30-review-tables.md "**Changed file** (a new version of a file already in the table): counts towards"
```

A file in the table twice (A13.6) is one changed file for each of its rows.

#### legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row · A removed file keeps its row and answers, marked No longer in the folder
**When** a file that is a row is no longer in its watched folder, **the system shall** keep the row and all its answers, and mark it No longer in the folder (legal-review-row.f.no-longer-in-the-folder), which shows under its name; it takes it out of the new and changed counts.

```rule
id: legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row
ears: event
uses: [legal-review-row.f.no-longer-in-the-folder, legal-review-watched-folder.f.changed-files, legal-review-row.r.under-name-applies-no-longer-folder]
cases: [deleted-link]
states: [legal-review-watched-folder.s.watching]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.notice-changes.x.a-file-removed]
sources:
  - pm:request-2026-11-30-review-tables.md "**Removed file** (no longer in the folder): its row stays, and its name shows"
  - pm:request-2026-11-30-review-tables.md "Its answers are kept."
  - pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)"
```

A new file that leaves the folder before it was added drops out of "N new", as it is no longer there to
add. A removed file put back is its row again (legal-review-watched-folder.notice-changes.r.a-removed-file-put-back-is-its-row-again).

#### legal-review-watched-folder.notice-changes.r.a-removed-file-put-back-is-its-row-again · A removed file put back is its row again
**When** a file whose row reads No longer in the folder is put back in its watched folder, **the system shall** take the mark away so the row is the file's row again, and count the file towards "M changed" when it comes back as a newer version.

```rule
id: legal-review-watched-folder.notice-changes.r.a-removed-file-put-back-is-its-row-again
ears: event
uses: [legal-review-row.f.no-longer-in-the-folder, legal-review-watched-folder.f.changed-files]
cases: [file-back]
states: [legal-review-watched-folder.s.watching]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.notice-changes.x.beta-nda-put-back]
sources:
  - pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)"
```

```example
id: legal-review-watched-folder.notice-changes.x.beta-nda-put-back
rules: [legal-review-watched-folder.notice-changes.r.a-removed-file-put-back-is-its-row-again]
case: file-back
states: [legal-review-watched-folder.s.watching]
given:
  - Beta NDA.pdf was taken out of Renewals 2027; its row reads No longer in the folder
when: someone puts a newer version of Beta NDA.pdf back in Renewals 2027
then:
  - the row no longer reads No longer in the folder
  - the file counts towards "1 changed", not "1 new"
  - read back: Grace reloads the table; the row shows no mark, and the Kestrel row waits to be read again on Sync
proof: none
```

#### legal-review-watched-folder.notice-changes.r.only-while-watching · Only a watched folder is noticed, and only by the watcher
**While** a folder is Paused (its table is Archived), **the system shall** notice nothing in it; on Restore it shall count every file that arrived meanwhile as new (legal-review-watched-folder.r.archived-tables-stop-watching), and no person or other caller may change the counts.

```rule
id: legal-review-watched-folder.notice-changes.r.only-while-watching
ears: state
uses: [legal-review-watched-folder.f.watching, legal-review-watched-folder.f.new-files, legal-review-watched-folder.f.changed-files, legal-review-table.restore]
cases: [who-may, time]
states: [legal-review-watched-folder.s.paused, legal-review-watched-folder.s.watching]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.notice-changes.x.files-while-archived, legal-review-watched-folder.notice-changes.x.three-new-files]
sources:
  - pm:request-2026-11-30-review-tables.md "Archived tables stop watching; Restore starts again, and any files that arrived meanwhile show as new."
  - pm:request-2026-11-30-review-tables.md "There is no list of watched folders and no Stop watching."
```

A file that arrived and was changed again while the table was archived counts once, as new. Only the
counts change; there is no control that stops a folder being watched
(legal-review-watched-folder.r.no-list-watched-folders-show-manage). What Restore does with a row's file that got a
new version, or was removed from the folder, while the table was archived is
legal-review-watched-folder.notice-changes.r.changes-while-paused-on-restore.

#### legal-review-watched-folder.notice-changes.r.changes-while-paused-on-restore · Changed and removed files on Restore
**When** a table is restored and, while it was Archived, a row's file got a new version in a watched folder or was removed from it, **the system shall** check each folder once on Restore and count a changed file towards M changed (legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed) and mark a removed one No longer in the folder (legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row), as while watching.

```rule
id: legal-review-watched-folder.notice-changes.r.changes-while-paused-on-restore
ears: event
uses: [legal-review-table.restore, legal-review-watched-folder.f.changed-files, legal-review-row.f.no-longer-in-the-folder]
cases: [time, in-progress]
states: [legal-review-watched-folder.s.paused, legal-review-watched-folder.s.watching]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-watched-folder.notice-changes.x.changed-and-removed-while-archived]
sources:
  - pm:request-2026-11-30-review-tables.md "Archived tables stop watching; Restore starts again, and any files that arrived meanwhile show as new."
  - pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)"
```

Group 9's answer settles it (q.legal-review-watched-folder-changes-while-paused): the table remembers each file's row through pauses and catches up
once on Restore. The request names only new files on Restore.

#### legal-review-watched-folder.notice-changes.r.how-changes-are-noticed · How the changes reach the app
**When** SharePoint, Google Drive, OneDrive or Dropbox reports a change in a watched folder through the company connection, **the system shall** take it as the change notice only once it is checked as coming from that connection, count a change seen twice once, and check each watched folder once a day to catch any change a notice missed.

```rule
id: legal-review-watched-folder.notice-changes.r.how-changes-are-noticed
ears: event
uses: [legal-review-watched-folder.f.folder, legal-review-watched-folder.f.provider]
cases: [same-time, server-check, part-done, call-fails]
states: [legal-review-watched-folder.s.watching]
status: decided
decision: dec.2026-12-03.watched-folders-are-noticed-by-the-providers-change-notices
questions: [q.legal-review-watched-folder-how-noticed]
examples: [legal-review-watched-folder.notice-changes.x.a-missed-notice]
remembers: each new or changed file already counted for the folder, in legal-review-watched-folder.f.new-files and legal-review-watched-folder.f.changed-files, until Sync adds or reads it, or the file is removed
sources:
  - pm:request-2026-11-30-review-tables.md "New files, changed files and removed files in a watched folder are noticed and shown"
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
  - pm:answers.md "the provider's change notices through the company connection, checked as coming from that connection, with a daily check of each folder as a backstop; a change seen twice counts once"
```

Hitansh Chandra took the recommended option on 2026-12-03, for the PM team
(dec.2026-12-03.watched-folders-are-noticed-by-the-providers-change-notices); the request says only that changes
are noticed, through the company's one connection (dec.2026-11-12.one-company-connection). A notice that does not
check out as coming from that connection is ignored, and the daily check finds any real change it was about.

## 3. Examples

```example
id: legal-review-watched-folder.notice-changes.x.three-new-files
rules: [legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new, legal-review-watched-folder.notice-changes.r.only-while-watching]
case: happy path
states: [legal-review-watched-folder.s.watching]
given:
  - "Supplier renewals" is Active and watches the Google Drive folder Renewals 2027, whose 12 PDFs are its rows
when: 3 new PDFs land in the folder
then:
  - the table still has 12 rows
  - read back: Grace (Edit) reloads Review Tables; the row shows "3 new"; she opens the table and Sync reads Sync 3 new documents
proof: none
```

```example
id: legal-review-watched-folder.notice-changes.x.a-png-lands-in-the-folder
rules: [legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type]
case: bad-input
states: [legal-review-watched-folder.s.watching]
given:
  - "Supplier renewals" is Active and watches the Google Drive folder Renewals 2027, whose 12 PDFs are its rows
when: 3 new PDFs and 1 new .png land in the folder
then:
  - the row shows "3 new", and Sync makes 3 rows; the .png is not counted
  - read back: Grace reloads Review Tables and the row shows "3 new"
proof: none
```

```example
id: legal-review-watched-folder.notice-changes.x.one-changed-file
rules: [legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed]
case: happy path
states: [legal-review-watched-folder.s.watching]
given:
  - the row "Brightline MSA.pdf" came from Renewals 2027; its answers are verified
when: a new version of Brightline MSA.pdf is saved in the folder
then:
  - the row and its verified answers do not change
  - read back: Grace reloads the table; the changed file waits to be read again on Sync
proof: none
```

```example
id: legal-review-watched-folder.notice-changes.x.a-file-removed
rules: [legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row]
case: deleted-link
states: [legal-review-watched-folder.s.watching]
given:
  - the row "Kestrel SOW.pdf" came from Renewals 2027 and has 3 answers
when: Kestrel SOW.pdf is deleted from the folder
then:
  - the row stays with its 3 answers
  - read back: Grace reloads the table; the row's name shows "No longer in the folder" under it
proof: none
```

```example
id: legal-review-watched-folder.notice-changes.x.files-while-archived
rules: [legal-review-watched-folder.notice-changes.r.only-while-watching]
case: time
states: [legal-review-watched-folder.s.paused, legal-review-watched-folder.s.watching]
given:
  - "Supplier renewals" is Archived, so Renewals 2027 is Paused
when: 2 new PDFs land in the folder, and a week later Matt restores the table
then:
  - while archived, no mark shows and nothing is counted
  - read back: after the restore, Matt reloads the list; the row shows "2 new"
proof: none
```

```example
id: legal-review-watched-folder.notice-changes.x.changed-and-removed-while-archived
rules: [legal-review-watched-folder.notice-changes.r.changes-while-paused-on-restore]
case: time
states: [legal-review-watched-folder.s.paused, legal-review-watched-folder.s.watching]
given:
  - "NDA review" watches a SharePoint folder and is Archived
  - while it is archived, Acme NDA.pdf, a row, gets a new version in the folder, and Beta NDA.pdf, another row, is removed from it
when: Matt restores the table
then:
  - the table is Active and the folder is watched again
  - one file counts as changed and waits for Sync, and Beta NDA.pdf's name shows No longer in the folder
  - read back: Matt reloads Review Tables; "NDA review" is on the list as Active, and both rows are still in it with their answers
proof: none
```

```example
id: legal-review-watched-folder.notice-changes.x.a-missed-notice
rules: [legal-review-watched-folder.notice-changes.r.how-changes-are-noticed]
case: part-done
states: [legal-review-watched-folder.s.watching]
given:
  - Google Drive's notice for a new file in Renewals 2027 never reaches the app
when: the daily check of the folder runs
then:
  - the file is counted towards "1 new"
  - read back: Grace reloads the list the next morning; the row shows "1 new"
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-watched-folder.notice-changes~legal-review-row.l.watched-folder | legal-review-row.l.watched-folder | keep | a row whose file left the folder keeps its link to the folder and its answers, marked No longer in the folder | legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row | decided | see legal-review-watched-folder.notice-changes.r.a-removed-file-keeps-its-row |

## 5. People part way through
None: a watched folder has no part-way state and none reaches it; noticing a change moves nobody on, as
nothing enters the table until a person presses a button.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-watched-folder.notice-changes.k.same-time | same-time | legal-review-watched-folder.notice-changes.r.how-changes-are-noticed |
| legal-review-watched-folder.notice-changes.k.copy | copy | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-watched-folder.notice-changes.k.outside | outside | n/a: it only reads SharePoint or Google Drive through the company connection and changes nothing there; it sends nobody a notice |
| legal-review-watched-folder.notice-changes.k.who-may | who-may | legal-review-watched-folder.notice-changes.r.only-while-watching |
| legal-review-watched-folder.notice-changes.k.server-check | server-check | legal-review-watched-folder.notice-changes.r.how-changes-are-noticed |
| legal-review-watched-folder.notice-changes.k.time | time | legal-review-watched-folder.notice-changes.x.files-while-archived |
| legal-review-watched-folder.notice-changes.k.empty-input | empty-input | legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type |
| legal-review-watched-folder.notice-changes.k.deleted-link | deleted-link | legal-review-watched-folder.r.a-gone-folder-changes-nothing |
| legal-review-watched-folder.notice-changes.k.part-done | part-done | legal-review-watched-folder.notice-changes.r.how-changes-are-noticed |
| legal-review-watched-folder.notice-changes.k.call-fails | call-fails | legal-review-watched-folder.notice-changes.r.how-changes-are-noticed |
| legal-review-watched-folder.notice-changes.k.read-cap | read-cap | n/a: it reads only the rows of the one table that came from this folder, at most 10,000 (legal-review-table.r.at-most-10000-documents), to tell a new file from a changed one |
| legal-review-watched-folder.notice-changes.k.file-back | file-back | legal-review-watched-folder.notice-changes.r.a-removed-file-put-back-is-its-row-again |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-watched-folder.notice-changes.t.n-new | screen.review-tables-list.row-mark-new | N new | N counts the files in the table's watched folders that are not rows yet, shown to the owner, Edit and Legal Admins only; pressing it opens the table, whose Sync (screen.review-table.sync) adds them | legal-review-watched-folder.notice-changes.r.a-new-file-counts-towards-n-new | n/a: no code yet |
| legal-review-watched-folder.notice-changes.t.m-changed | screen.review-table.sync | Sync N changed documents, when only changed files wait; M changed is part of what Sync reads otherwise | M counts the rows whose file has a newer version in its folder; the answers have not changed yet; Sync reads them again; the list shows no changed mark (legal-review-table.r.the-changed-mark-on-the-list) | legal-review-watched-folder.notice-changes.r.a-changed-file-counts-towards-m-changed | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-watched-folder-changes-while-paused
blocks: [legal-review-watched-folder.notice-changes.r.changes-while-paused-on-restore]
ask: While a table is archived its folders are not watched. On Restore the request says only that files that arrived meanwhile show as new. What about a row's file that got a new version, or was removed from the folder, in that time?
options: [on Restore each folder is checked once, and changed and removed files are counted and marked as while watching (recommended) | only new files are shown; changes and removals made while archived are not noticed until the file changes again]
recommended: on Restore each folder is checked once, and changed and removed files are counted and marked as while watching
default_if_no_answer: on Restore each folder is checked once, and changed and removed files are counted and marked as while watching
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 9 of the open-question groups, given for every question of the group (owner rule: a watched folder counts only what could become a row, the PDF, DOC and DOCX files directly in it, once each; the table remembers each file's row through removal, return and pauses, and catches up once on Restore; a gone folder changes nothing already in the table); for this question it means the recommended option: on Restore each folder is checked once, and changed and removed files are counted and marked as while watching, carried into legal-review-watched-folder.notice-changes.r.changes-while-paused-on-restore
```

```question
id: q.legal-review-watched-folder-how-noticed
blocks: [legal-review-watched-folder.notice-changes.r.how-changes-are-noticed]
ask: How are new, changed and removed files in a watched SharePoint or Google Drive folder noticed, and how is a notice told apart from a forged one?
options: [the provider's change notices through the company connection, checked as coming from that connection, with a daily check of each folder as a backstop; a change seen twice counts once (recommended) | a check of each watched folder every hour, with no notices | a check only when someone opens the table or the list]
recommended: the provider's change notices through the company connection, checked as coming from that connection, with a daily check of each folder as a backstop; a change seen twice counts once
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-12-03, for the PM team in chat - pm:answers.md "the provider's change notices through the company connection, checked as coming from that connection, with a daily check of each folder as a backstop; a change seen twice counts once". Carried by dec.2026-12-03.watched-folders-are-noticed-by-the-providers-change-notices
```

```question
id: q.legal-review-watched-folder-a-new-file-of-another-type
blocks: [legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type]
ask: A new file that is not a PDF, DOC or DOCX (an image, a spreadsheet) lands in a watched folder. Does it count towards "N new"?
options: [no: only PDF, DOC and DOCX count, as only they become rows (recommended) | yes, and Add and read them (now Sync) says how many it left out]
recommended: no: only PDF, DOC and DOCX count, as only they become rows
default_if_no_answer: no: only PDF, DOC and DOCX count, as only they become rows
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same as Home (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 14 of the open-question groups, given for every question of the group (owner rule: the PDF, DOC and DOCX files are taken and the rest left out and counted, in the N weren't added words; when none can be a row nothing is made and Clavia asks for PDF, DOC or DOCX; other types never count as new in a folder); for this question it means the recommended option: no: only PDF, DOC and DOCX count, as only they become rows, carried into legal-review-watched-folder.notice-changes.r.a-new-file-of-another-type
```

