---
id: legal-review-row.add-from-a-folder-service
kind: action
thing: legal-review-row
verb: create
title: Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox
feature: feat.review-table-documents.scope.pickers
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-add-files-menu.sharepoint, screen.review-add-files-menu.google-drive, screen.review-add-files-menu.onedrive, screen.review-add-files-menu.dropbox]
started_by: []
touches: [legal-review-row.l.table, legal-review-row.l.watched-folder, legal-review-watched-folder.l.table, legal-review-reading.l.rows]
writes_fields: [legal-review-row.f.table, legal-review-row.f.name, legal-review-row.f.file, legal-review-row.f.file-kind, legal-review-row.f.source, legal-review-row.f.watched-folder, legal-review-row.f.folder-item, legal-review-row.f.file-version, legal-review-row.f.position, legal-review-watched-folder.f.table, legal-review-watched-folder.f.provider, legal-review-watched-folder.f.folder, legal-review-watched-folder.f.watching]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column]
ours: no-code-yet
status: draft
old_ids: [legal-review-row.add-from-a-folder-service.r.only-what-the-connection-may-read -> legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read]
---

# Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-add-from-a-folder-service.md](../../answers/legal-review-row-add-from-a-folder-service.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin picks SharePoint, Google Drive, OneDrive or Dropbox under Add files
(OneDrive and Dropbox since dec.2026-12-02.add-files-has-seven-ways). Each opens the provider's own picker
(actor.sharepoint-picker, actor.google-drive-picker, actor.onedrive-picker, actor.dropbox-picker), through the
company's one connection (dec.2026-11-12.one-company-connection; for OneDrive and Dropbox,
dec.2026-12-01.the-drives-are-the-organizations-connections). Picked files become rows at the end
of the table, as any add does (legal-review-row.add-as-rows). A picked folder adds every PDF, DOC and DOCX in
it, and the table then watches the folder, from any of the four (legal-review-watched-folder; OneDrive and Dropbox
since dec.2026-12-02.onedrive-and-dropbox-folders-are-watched). With no company connection each of the four items shows, off, reading Connect … in Settings, and
each picker shows only what the person may read themselves, signed in to the provider's picker (dec.2026-12-02.onedrive-and-dropbox-show-only-what-the-person-may-read). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker · SharePoint, Google Drive, OneDrive and Dropbox each open their own picker
**When** a person who may add documents picks SharePoint, Google Drive, OneDrive or Dropbox under Add files, **the system shall** open that provider's own picker through the company's connection, where files, a folder, or both may be picked, and make a row of each picked PDF, DOC and DOCX at the end of the table, after which the add goes on as legal-review-row.add-as-rows.r.every-existing-column-read-new-rows says.

```rule
id: legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-row.f.name, legal-review-row.f.source, legal-review-row.f.folder-item, legal-review-row.f.file-version, legal-review-row.f.position, legal-review-row.f.assignee, legal-review-row.f.unreadable, actor.sharepoint-picker, actor.google-drive-picker, actor.onedrive-picker, actor.dropbox-picker]
cases: [outside]
states: []
status: decided
decision: dec.2026-12-02.add-files-has-seven-ways
questions: []
examples: [legal-review-row.add-from-a-folder-service.x.matt-picks-two-files, legal-review-row.add-from-a-folder-service.x.priya-picks-from-dropbox]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker."
  - pm:request-2026-11-30-review-tables.md "each in its own native picker, through the company's connection."
```

Each new row starts with no assignee and not marked Unreadable
(legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified); only PDF, DOC and DOCX become rows
(legal-review-row.add-as-rows.r.only-pdf-doc-and-docx); the add says legal-review-row.add-as-rows.t.added-n-documents
and then legal-review-row.add-as-rows.t.rows-added-and-read.

#### legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick · Only the owner, Edit and Legal Admins pick from SharePoint, Google Drive, OneDrive or Dropbox
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to add from SharePoint, Google Drive, OneDrive or Dropbox, or the table is archived, **then the system shall** offer them no such item and refuse the call on the server.

```rule
id: legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick
ears: unwanted
uses: [legal-review-table.c.may-change-documents, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.add-from-a-folder-service.x.nina-sees-no-menu, legal-review-row.add-from-a-folder-service.x.matt-picks-two-files]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit and Legal Admin. **Add files** opens a menu: **Upload files**, **Repository**, **SharePoint**, **Google Drive**."
  - pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker."
```

#### legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched · A picked folder adds every PDF, DOC and DOCX in it, and is watched
**When** a person picks a folder in the SharePoint, Google Drive, OneDrive or Dropbox picker, **the system shall** add every PDF, DOC and DOCX file in it as a row, and save the folder as one of the table's watched folders (legal-review-watched-folder.r.the-table-remembers-the-folders), watching while the table is Active.

```rule
id: legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched
ears: event
uses: [legal-review-row.f.watched-folder, legal-review-row.f.folder-item, legal-review-watched-folder.f.table, legal-review-watched-folder.f.provider, legal-review-watched-folder.f.folder, legal-review-watched-folder.f.watching]
cases: [outside]
states: [legal-review-watched-folder.s.watching]
status: decided
decision: dec.2026-12-02.onedrive-and-dropbox-folders-are-watched
questions: []
examples: [legal-review-row.add-from-a-folder-service.x.grace-picks-the-renewals-folder]
sources:
  - pm:request-2026-11-30-review-tables.md "A **folder** can be picked as well as files; picking a folder adds every PDF, DOC and DOCX in it and **watches** it (13.5)."
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
```

Files picked one by one are not watched (legal-review-watched-folder.r.hand-picked-files-uploads-computer-documents). A folder
picked in OneDrive or Dropbox adds its files the same way and is watched too (legal-review-watched-folder.r.onedrive-and-dropbox-folders).

#### legal-review-row.add-from-a-folder-service.r.a-folders-other-files-are-left-out · A folder's other files are left out, and the person is told
**When** a picked folder also holds files that are not PDF, DOC or DOCX, **the system shall** leave them out and say how many were left out, as on Home; and when the folder holds no PDF, DOC or DOCX file at all, say No PDF, DOC or DOCX files in this folder. and add and watch nothing.

```rule
id: legal-review-row.add-from-a-folder-service.r.a-folders-other-files-are-left-out
ears: event
uses: [legal-review-row.f.file-kind]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-a-folder-service.x.grace-picks-the-renewals-folder]
sources:
  - pm:request-2026-11-30-review-tables.md "picking a folder adds every PDF, DOC and DOCX in it"
  - pm:request-2026-11-30-review-tables.md "Same as Home (Rec.)"
```

#### legal-review-row.add-from-a-folder-service.r.what-a-folder-holds · Which files of a folder are its files
**When** a folder is picked in any of the four pickers, **the system shall** take as its files only the files directly in it, not those in its subfolders.

```rule
id: legal-review-row.add-from-a-folder-service.r.what-a-folder-holds
ears: event
uses: [legal-review-watched-folder.f.folder, legal-review-row.f.folder-item]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-a-folder-service.x.grace-picks-the-renewals-folder]
sources:
  - pm:request-2026-11-30-review-tables.md "picking a folder adds every PDF, DOC and DOCX in it"
  - pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)"
  - pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one."
```

#### legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off · With no company connection, the item shows off
**While** the company has no SharePoint (or Google Drive) connection, **the system shall** show that item under Add files and on the Create page's + menu, off, reading "Connect SharePoint in Settings" (or "Connect Google Drive in Settings"), with a hover saying the platform team connects it until Settings can, and refuse such an add on the server.

```rule
id: legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off
ears: state
uses: [dec.2026-11-12.one-company-connection]
cases: [outside, server-check]
states: []
status: decided
decision: dec.2026-11-30.an-unconnected-folder-source-shows-off
questions: []
examples: [legal-review-row.add-from-a-folder-service.x.no-google-drive-yet, legal-review-row.add-from-a-folder-service.x.matt-picks-two-files]
sources:
  - pm:request-2026-11-30-review-tables.md "Show off, platform connects (Recommended)"
  - pm:request-2026-11-30-review-tables.md "the item shows, off; its hover says the platform team connects it until Settings can"
  - pm:request-2026-11-30-review-tables.md "Without a company connection the item reads"
```

The request's own line had the hover say a Legal Admin connects it; the plan check (Q6) chose the platform
team, since no Settings screen connects SharePoint or Google Drive yet (dec.2026-11-12.one-company-connection),
and kept the request's label: Hitansh Chandra picked "The item shows, off, with the request's words; its hover
says the platform team connects it until Settings can" (dec.2026-11-30.an-unconnected-folder-source-shows-off).
The label stays until Settings can connect the source.

#### legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read · The picker shows only what the person may read there
**The system shall** offer in the provider's picker only the files and folders the person may read themselves in SharePoint or Google Drive, signed in to the provider's picker, never all the company connection may read, and send the provider only the ids of what was picked.

```rule
id: legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read
ears: ubiquitous
uses: [legal-review-row.f.folder-item, legal-review-watched-folder.f.folder]
cases: [outside-value, outside-must-not-hold]
states: []
level: edge
status: decided
decision: dec.2026-11-30.the-picker-shows-only-the-persons-own-files
questions: []
examples: [legal-review-row.add-from-a-folder-service.x.matt-picks-two-files]
sources:
  - pm:request-2026-11-30-review-tables.md "Only their own (Rec.)"
  - pm:request-2026-11-30-review-tables.md "each in its own native picker, through the company's connection."
```

The PM's answer to q.legal-review-row-folder-service-whose-access is that the picker
shows only what the person may read in SharePoint or Google Drive, signed in to the provider's picker, never everything
the company connection may read; nothing of the table (its rows, answers or people) is sent
to the provider.

#### legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none · A fetch that fails part way adds none
**If** fetching the picked files fails part way (the provider refuses a file, times out or never answers), **then the system shall** add no row and save no watched folder, and say the files could not be fetched, so trying again makes no copies. While the files are being fetched, Add files is off and the grid says it is fetching N files, N being the files picked.

```rule
id: legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none
ears: unwanted
uses: [legal-review-row.f.folder-item, legal-review-watched-folder.f.folder]
cases: [part-done, call-fails, lost-answer, input-while-busy]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-review-row-folder-fetch-fails-part-way]
examples: [legal-review-row.add-from-a-folder-service.x.drive-times-out]
sources:
  - pm:request-2026-11-30-review-tables.md "each in its own native picker, through the company's connection."
  - pm:answers.md "nothing: no row and no watched folder until every file is fetched; while fetching, Add files is off and the grid says it is fetching N files"
```

#### legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-without-a-connection · OneDrive or Dropbox with no company connection
**While** the company has no OneDrive (or Dropbox) connection, **the system shall** show that item under Add files off, reading Connect OneDrive in Settings (or Connect Dropbox in Settings), as SharePoint and Google Drive do (legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off), and refuse such an add on the server.

```rule
id: legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-without-a-connection
ears: state
uses: [dec.2026-12-01.the-drives-are-the-organizations-connections]
cases: [outside, server-check]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-a-folder-service.x.no-dropbox-yet]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker."
  - pm:request-2026-12-02-review-tables-new-design.md "shown off, reading Connect … in Settings."
```

#### legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-show-whose-files · The OneDrive and Dropbox pickers show only what the person may read
**The system shall** offer in the OneDrive and Dropbox pickers only the files and folders the person may read themselves, signed in to the provider's own picker, as the SharePoint and Google Drive pickers do (dec.2026-11-30.the-picker-shows-only-the-persons-own-files), and send the provider only the ids of what was picked.

```rule
id: legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-show-whose-files
ears: ubiquitous
uses: [legal-review-row.f.folder-item, dec.2026-11-30.the-picker-shows-only-the-persons-own-files]
cases: [outside-value, outside-must-not-hold]
states: []
level: main
status: decided
decision: dec.2026-12-02.onedrive-and-dropbox-show-only-what-the-person-may-read
questions: []
examples: [legal-review-row.add-from-a-folder-service.x.priya-picks-from-dropbox]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker."
  - pm:request-2026-12-02-review-tables-new-design.md "only what the person may read themselves, signed in to the provider's picker, as SharePoint and Google Drive."
```

## 3. Examples

```example
id: legal-review-row.add-from-a-folder-service.x.matt-picks-two-files
rules: [legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker, legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick, legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read, legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off]
case: happy path
states: []
given:
  - the company has a SharePoint connection; Matt has Edit on "Supplier renewals", 20 rows
when: Matt picks Add files › SharePoint and, in SharePoint's own picker, picks "Kestrel MSA.pdf" and "Kestrel SOW.docx"
then:
  - rows 21 and 22 are made, with no assignee; neither is watched
  - every column is read for them only, and "2 rows added and read." shows at the end
  - read back: Grace opens the table and sees rows 21 and 22 with their answers
proof: none
```

```example
id: legal-review-row.add-from-a-folder-service.x.nina-sees-no-menu
rules: [legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick]
case: who-may
states: []
given:
  - Nina has Review on "Supplier renewals"
when: she looks at the toolbar, and a SharePoint add is sent in her name
then:
  - she sees no Add files and no SharePoint item
  - the server refuses the call and no row is made
  - read back: Grace reopens the table and it has the rows it had
proof: none
```

```example
id: legal-review-row.add-from-a-folder-service.x.grace-picks-the-renewals-folder
rules: [legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched, legal-review-row.add-from-a-folder-service.r.a-folders-other-files-are-left-out, legal-review-row.add-from-a-folder-service.r.what-a-folder-holds]
case: outside
states: [legal-review-watched-folder.s.watching]
given:
  - Google Drive is connected; the folder "Commercial / Renewals 2027" holds 12 PDFs, 3 DOCX, 2 spreadsheets and a subfolder "Old" with 4 PDFs
when: Grace picks Add files › Google Drive and picks the folder
then:
  - 15 rows are made; the spreadsheets and the subfolder's files are not added, and Grace is told 2 files were left out
  - the table now watches "Commercial / Renewals 2027"
  - read back: next morning a new PDF is put in the folder, and Grace's list shows "1 new" beside the table's name
proof: none
```

```example
id: legal-review-row.add-from-a-folder-service.x.no-google-drive-yet
rules: [legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off]
case: outside
states: []
given:
  - the company has a SharePoint connection and no Google Drive connection
when: Matt opens Add files
then:
  - SharePoint is on; Google Drive shows, off, reading "Connect Google Drive in Settings", and its hover says the platform team connects it until Settings can
  - a Google Drive add sent in his name is refused on the server
  - read back: the table has no new row when Matt reopens it
proof: none
```

```example
id: legal-review-row.add-from-a-folder-service.x.drive-times-out
rules: [legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none]
case: call-fails
states: []
given:
  - Grace picks a Google Drive folder of 40 files
when: Google Drive stops answering after 30 files are fetched
then:
  - no row is made and no folder is watched; Grace is told the files could not be fetched
  - read back: Grace reopens the table and it has the rows it had, and no "N new" mark
proof: none
```

```example
id: legal-review-row.add-from-a-folder-service.x.priya-picks-from-dropbox
rules: [legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker, legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-show-whose-files]
case: outside
states: []
given:
  - the company has a Dropbox connection; Priya has Edit on "Supplier renewals", 22 rows
when: Priya picks Add files › Dropbox and, in Dropbox's own picker, picks "Vale NDA.pdf"
then:
  - row 23 is made with no assignee, and every column is read for it only
  - read back: Grace opens the list and the table's Source column now names Dropbox after the ways used before it
proof: none
```

```example
id: legal-review-row.add-from-a-folder-service.x.no-dropbox-yet
rules: [legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-without-a-connection]
case: outside
states: []
given:
  - the company has no Dropbox connection
when: Matt opens Add files
then:
  - Dropbox shows, off, reading Connect Dropbox in Settings
  - a Dropbox add sent in his name is refused on the server
  - read back: the table has no new row when Matt reopens it
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.add-from-a-folder-service~legal-review-row.l.table | legal-review-row.l.table | keep | the table gains rows at its end; its other rows, columns and people stay | legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker | decided | see legal-review-row.add-from-a-folder-service.r.picks-through-the-providers-own-picker |
| legal-review-row.add-from-a-folder-service~legal-review-row.l.watched-folder | legal-review-row.l.watched-folder | keep | each row from a picked folder points at that folder's watched-folder record, made with it | legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched | decided | see legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched |
| legal-review-row.add-from-a-folder-service~legal-review-watched-folder.l.table | legal-review-watched-folder.l.table | keep | the table gains a watched folder; what is in SharePoint, Google Drive, OneDrive or Dropbox is not changed | legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched | decided | see legal-review-row.add-from-a-folder-service.r.a-folder-adds-every-pdf-doc-and-docx-and-is-watched |
| legal-review-row.add-from-a-folder-service~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | a reading already running or waiting keeps its own rows; the new rows get a reading of their own, which waits behind it | legal-review-row.add-as-rows.r.every-existing-column-read-new-rows | decided | see legal-review-row.add-as-rows.r.every-existing-column-read-new-rows |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.add-from-a-folder-service~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | assigned rows stay their people's; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | decided | see legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.add-from-a-folder-service.k.same-time | same-time | legal-review-watched-folder.r.a-folder-picked-again-is-watched-once |
| legal-review-row.add-from-a-folder-service.k.copy | copy | n/a: a row is copied only by legal-review-table.duplicate; its watched folder goes with it (legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders) |
| legal-review-row.add-from-a-folder-service.k.outside | outside | legal-review-row.add-from-a-folder-service.x.grace-picks-the-renewals-folder |
| legal-review-row.add-from-a-folder-service.k.outside-value | outside-value | legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read |
| legal-review-row.add-from-a-folder-service.k.outside-must-not-hold | outside-must-not-hold | legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read |
| legal-review-row.add-from-a-folder-service.k.who-may | who-may | legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick |
| legal-review-row.add-from-a-folder-service.k.server-check | server-check | legal-review-row.add-from-a-folder-service.r.only-the-owner-edit-and-legal-admins-pick |
| legal-review-row.add-from-a-folder-service.k.time | time | n/a: the files are fetched when picked; the folder is watched from then on, while the table is Active (legal-review-watched-folder.r.archived-tables-stop-watching) |
| legal-review-row.add-from-a-folder-service.k.part-done | part-done | legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none |
| legal-review-row.add-from-a-folder-service.k.call-fails | call-fails | legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none |
| legal-review-row.add-from-a-folder-service.k.input-while-busy | input-while-busy | legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none |
| legal-review-row.add-from-a-folder-service.k.empty-input | empty-input | legal-review-row.add-from-a-folder-service.r.a-folders-other-files-are-left-out |
| legal-review-row.add-from-a-folder-service.k.bad-input | bad-input | legal-review-row.add-from-a-folder-service.r.a-folders-other-files-are-left-out |
| legal-review-row.add-from-a-folder-service.k.too-many | too-many | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-a-folder-service.k.numeric-range | numeric-range | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-a-folder-service.k.deleted-link | deleted-link | legal-review-watched-folder.r.a-gone-folder-changes-nothing |
| legal-review-row.add-from-a-folder-service.k.read-cap | read-cap | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-a-folder-service.k.lands-where | lands-where | legal-review-row.add-as-rows.r.documents-become-rows-end-table |
| legal-review-row.add-from-a-folder-service.k.lost-answer | lost-answer | legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.add-from-a-folder-service.t.connect-in-settings | screen.review-add-files-menu.sharepoint | Connect SharePoint in Settings (or Connect Google Drive in Settings), off | the item stays off; no Settings screen connects SharePoint or Google Drive yet, so the platform team connects them (dec.2026-11-12.one-company-connection), and the label stays, as the plan check chose, until Settings can (dec.2026-11-30.an-unconnected-folder-source-shows-off) | legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off | n/a: no code yet |
| legal-review-row.add-from-a-folder-service.t.the-platform-team-connects-it | screen.review-add-files-menu.google-drive | the hover over the off item, saying the platform team connects it until Settings can | the item stays off until the platform team connects the company's account; nothing a person in the app can press turns it on | legal-review-row.add-from-a-folder-service.r.without-a-company-connection-the-item-is-off | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-folder-other-files
blocks: [legal-review-row.add-from-a-folder-service.r.a-folders-other-files-are-left-out]
ask: A picked folder holds files that are not PDF, DOC or DOCX (or none at all that are). What is the person told?
options: [the others are left out and Clavia says how many, as on Home; a folder with none says No PDF, DOC or DOCX files in this folder. and adds and watches nothing | the others are left out with no word]
recommended: the others are left out and Clavia says how many, as on Home; a folder with none says No PDF, DOC or DOCX files in this folder. and adds and watches nothing
default_if_no_answer: the others are left out and Clavia says how many, as on Home; a folder with none says No PDF, DOC or DOCX files in this folder. and adds and watches nothing
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same as Home (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 14 of the open-question groups, given for every question of the group (owner rule: the PDF, DOC and DOCX files are taken and the rest left out and counted, in the N weren't added words; when none can be a row nothing is made and Clavia asks for PDF, DOC or DOCX; other types never count as new in a folder); for this question it means the recommended option: the others are left out and Clavia says how many, as on Home; a folder with none says No PDF, DOC or DOCX files in this folder. and adds and watches nothing, carried into legal-review-row.add-from-a-folder-service.r.a-folders-other-files-are-left-out
```

```question
id: q.legal-review-row-folder-subfolders
blocks: [legal-review-row.add-from-a-folder-service.r.what-a-folder-holds]
ask: A picked folder has subfolders. Are their files added and watched too?
options: [no: only the files directly in the folder | yes: the folder and every subfolder]
recommended: no: only the files directly in the folder
default_if_no_answer: no: only the files directly in the folder
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 9 of the open-question groups, given for every question of the group (owner rule: a watched folder counts only what could become a row, the PDF, DOC and DOCX files directly in it, once each; the table remembers each file's row through removal, return and pauses, and catches up once on Restore; a gone folder changes nothing already in the table); for this question it means the recommended option: no: only the files directly in the folder, carried into legal-review-row.add-from-a-folder-service.r.what-a-folder-holds
```

```question
id: q.legal-review-row-folder-service-whose-access
blocks: [legal-review-row.add-from-a-folder-service.r.only-what-the-person-may-read]
ask: The pickers work through the company's one connection. Does a person see every file the company connection may read, or only the files they may read themselves in SharePoint or Google Drive?
options: [only what the person may read themselves, signed in to the provider's picker | everything the company connection may read]
recommended: only what the person may read themselves, signed in to the provider's picker
default_if_no_answer: wait
door: one-way
level: main
who: [engineering, product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Only their own (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; a person sees only the files they may read themselves, signed in to the provider's picker. Carried by dec.2026-11-30.the-picker-shows-only-the-persons-own-files
```

```question
id: q.legal-review-row-folder-fetch-fails-part-way
blocks: [legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none]
ask: Fetching picked SharePoint or Google Drive files fails part way, or its answer is lost. What does the table keep, and what does the screen show while the files come?
options: [nothing: no row and no watched folder until every file is fetched; while fetching, Add files is off and the grid says it is fetching N files | the rows fetched so far are kept and the rest are named as not fetched]
recommended: nothing: no row and no watched folder until every file is fetched; while fetching, Add files is off and the grid says it is fetching N files
default_if_no_answer: nothing: no row and no watched folder until every file is fetched; while fetching, Add files is off and the grid says it is fetching N files
door: two-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-12-03, for the PM team in chat - pm:answers.md "nothing: no row and no watched folder until every file is fetched; while fetching, Add files is off and the grid says it is fetching N files". Carried into legal-review-row.add-from-a-folder-service.r.a-fetch-that-fails-adds-none. Sync's own fetch of new files is not what it asked: q.legal-review-row-sync-fetch-fails-part-way
```

```question
id: q.legal-review-row-onedrive-and-dropbox-folders-watched
blocks: [legal-review-watched-folder.r.onedrive-and-dropbox-folders, legal-review-watched-folder.f.provider]
ask: Add files now offers OneDrive and Dropbox, each with its own picker, and a folder can be picked there as in SharePoint and Google Drive. The 30 Nov request watched SharePoint and Google Drive folders only. Is a OneDrive or Dropbox folder watched the same way, so Sync brings in its new and changed files?
options: [yes: a picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one, the provider joins the stored choice, and the folder watcher listens to both services | no: OneDrive and Dropbox files and folders are added once and never watched]
recommended: yes: a picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one, the provider joins the stored choice, and the folder watcher listens to both services
default_if_no_answer: wait
door: one-way
level: main
who: [product, engineering]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "yes. A picked OneDrive or Dropbox folder is watched like a SharePoint or Google Drive one.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, a one-way door decided as dec.2026-12-02.onedrive-and-dropbox-folders-are-watched, carried into legal-review-watched-folder.r.onedrive-and-dropbox-folders, legal-review-watched-folder.r.only-outside-service-folders-are-watched and legal-review-watched-folder.f.provider
```

```question
id: q.legal-review-row-onedrive-and-dropbox-without-a-connection
blocks: [legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-without-a-connection]
ask: OneDrive and Dropbox are the organization's connections (dec.2026-12-01.the-drives-are-the-organizations-connections). When the company has none for one of them, what does Add files show for it?
options: [as SharePoint and Google Drive: the item shows, off, reading Connect OneDrive in Settings (or Connect Dropbox in Settings), with the hover that the platform team connects it | the item is not shown at all until connected]
recommended: as SharePoint and Google Drive: the item shows, off, reading Connect OneDrive in Settings (or Connect Dropbox in Settings), with the hover that the platform team connects it
default_if_no_answer: as SharePoint and Google Drive: the item shows, off, reading Connect OneDrive in Settings (or Connect Dropbox in Settings), with the hover that the platform team connects it
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "shown off, reading Connect … in Settings.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-without-a-connection
```

```question
id: q.legal-review-row-onedrive-and-dropbox-whose-files
blocks: [legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-show-whose-files]
ask: In SharePoint and Google Drive the picker shows only what the person may read themselves (dec.2026-11-30.the-picker-shows-only-the-persons-own-files). The chat's OneDrive and Dropbox go through the organization's account (dec.2026-12-01.the-drives-are-the-organizations-connections). Whose files do the OneDrive and Dropbox pickers of Add files show?
options: [only what the person may read themselves, signed in to the provider's picker, as SharePoint and Google Drive | everything the organization's account may read, as in the chat]
recommended: only what the person may read themselves, signed in to the provider's picker, as SharePoint and Google Drive
default_if_no_answer: wait
door: one-way
level: main
who: [product, engineering]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "only what the person may read themselves, signed in to the provider's picker, as SharePoint and Google Drive.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, a one-way door decided as dec.2026-12-02.onedrive-and-dropbox-show-only-what-the-person-may-read, carried into legal-review-row.add-from-a-folder-service.r.onedrive-and-dropbox-show-whose-files
```
