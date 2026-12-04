---
id: legal-review-reading
kind: thing
title: Review table reading
part: part-10-review-tables
features: [feat.review-table-reading]
stored_as: "planned: legal_review_reading, one record per reading of a table (dec.2026-12-03.review-tables-are-stored-as-their-own-objects)"
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Review table reading

## 1. What it is
One run of Clavia reading cells of one review table: the columns and rows it was started for, read cell by cell.
Every add, preview, run and re-run starts one (legal-review-reading.start, from the actions its kinds list names,
kinds-legal-review-reading). One reading runs at a time per table and the others wait; everyone on the table sees
its progress; a person may stop it, which keeps what was read, and read the rest later. For each cell it writes the
answer by legal-review-answer.read (no answer yet) or legal-review-answer.reread (the cell has one). How Clavia reads
one answer is conv.review-reading. Nothing of it is built.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-reading.f.table | table | planned `reading_table` | id | yes | no | legal-review-reading.l.table | the table it reads. Written once by legal-review-reading.start | pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table." |
| legal-review-reading.f.kind | kind | planned `reading_kind` | choice: new-column, new-rows, preview, run-preview, preview-again, rerun-column, rerun-row, rerun-rows, rerun-answer, rerun-after-an-instruction, update-changed-files, better-copy, duplicate, read-the-rest | yes | no | n/a: a kind (kinds-legal-review-reading), not an id | what started it, which decides whether it is a first reading or a re-run and which box it ends with. Written once by legal-review-reading.start | pm:request-2026-11-30-review-tables.md "**What a re-run is.** Clavia reads again." |
| legal-review-reading.f.columns | columns | planned `reading_columns` | json | yes | no | legal-review-reading.l.columns | the columns it reads, in the order they must be read (a column after the columns it mentions). Written once by legal-review-reading.start | pm:request-2026-11-30-review-tables.md "A column is read **after** the columns it mentions." |
| legal-review-reading.f.rows | rows | planned `reading_rows` | json | yes | no | legal-review-reading.l.rows | the rows it reads: every row, the first 5 in the table's order for a preview, the rows picked, or the rows not yet read after a Stop. Written once by legal-review-reading.start | pm:request-2026-11-30-review-tables.md "the first 5 documents in the table's current order" |
| legal-review-reading.f.state | state | planned `reading_state` | choice: waiting, running, stopped, done | yes | no | n/a: a choice, not an id | the four states of section 3. Written by legal-review-reading.start and legal-review-reading.stop | pm:request-2026-11-30-review-tables.md "One reading runs at a time per table; others wait (" |
| legal-review-reading.f.started-by | started by | planned `reading_started_by` | id | yes | yes | legal-review-reading.l.started-by | the person whose act started it, or the person whose act started the action that did. Written once by legal-review-reading.start. Marked personal: it names a person. What it lets them do is legal-review-reading.r.who-started-it-has-no-hold-on-it | pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table." |
| legal-review-reading.f.read | read | planned `reading_read` | number | yes | no | n/a: a count, not an id | how many it has read so far, the N of Reading N of M. What it counts is legal-review-reading.r.progress-counts-documents. Written as the reading goes, by legal-review-reading.start | pm:request-2026-11-30-review-tables.md "Reading N of M" |
| legal-review-reading.f.total | total | planned `reading_total` | number | yes | no | n/a: a count, not an id | how many it has to read, the M of Reading N of M. Written once by legal-review-reading.start | pm:request-2026-11-30-review-tables.md "Reading N of M" |
| legal-review-reading.f.changed | changed | planned `reading_changed` | number | no | no | n/a: a count, not an id | for a re-run, how many answers read differently, the N changed of its box. Written by legal-review-reading.start as legal-review-answer.reread reports each outcome | pm:request-2026-11-30-review-tables.md "Re-ran <column, document or N rows>" |
| legal-review-reading.f.to-choose | to choose | planned `reading_to_choose` | number | no | no | n/a: a count, not an id | for a re-run, how many verified or hand-edited answers read differently and wait for Accept or Reject, the N to choose of its box. Written with legal-review-reading.f.changed | pm:request-2026-11-30-review-tables.md "Re-run found a different answer" |
| legal-review-reading.f.reread-verified | re-read the verified answers too | planned `reading_reread_verified` | bool | yes | no | n/a: true or false, not an id | true when the person ticked Re-read the N verified answers too in Edit column, or said re-read the verified ones too: then verified answers are replaced outright by the new reading, Not yet verified, and do not wait. Written once by legal-review-reading.start; read by legal-review-answer.reread | pm:request-2026-11-30-review-tables.md "Ticked: verified answers are read again and **replaced** outright by the new reading, Not yet verified." |

## 3. States
The two states a reading ends in are here; Waiting and Reading, while its cells are still to be read, are its
part-way states in section 4.

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-review-reading.s.stopped | Stopped | a person pressed Stop, or the table was archived; what was read is kept, and the row reads Stopped after N of M with Read the other N | `state = stopped` | legal-review-reading.stop, from Reading or from Waiting (legal-review-reading.stop.r.a-waiting-reading-is-dropped); legal-review-table.archive, from either (legal-review-reading.r.archiving-the-table-stops-its-readings) | n/a: a stopped reading stays stopped; Read the other N starts a new reading (legal-review-reading.read-the-rest) | yes | pm:request-2026-11-30-review-tables.md "Stopped after N of M" |
| legal-review-reading.s.done | Done | every cell it was started for is read; the chat's message turns to the past tense | `state = done` | legal-review-reading.start, from Reading, when the last cell is read | n/a: a finished reading is never run again; a re-run is a new reading | yes | pm:request-2026-11-30-review-tables.md "Done: the message turns to the past tense." |

## 4. Part-way states
A reading moves on by itself, and while it waits or runs, the cells it has still to read are part way: a row or
a column that is changed or removed then reaches them. Each row, column and table action says what it does to a
waiting or running reading in its ripple row on legal-review-reading.l.rows, .l.columns or .l.table, so those pages
keep no reach row for it. It holds no person part way through anything.

| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| legal-review-reading.s.waiting | Waiting | `state = waiting`, with the cells of legal-review-reading.f.columns and legal-review-reading.f.rows still to read | legal-review-reading.start, when another reading of the same table runs (legal-review-reading.c.another-runs-on-the-table); no person enters it | legal-review-reading.start, when the reading before it ends; legal-review-reading.stop, which drops it before it reads anything (legal-review-reading.stop.r.a-waiting-reading-is-dropped); legal-review-table.archive (legal-review-reading.r.archiving-the-table-stops-its-readings) | pm:request-2026-11-30-review-tables.md "Waiting for the current reading to finish" |
| legal-review-reading.s.running | Reading | `state = running`, with legal-review-reading.f.read of legal-review-reading.f.total read | legal-review-reading.start, from Waiting or at once when no other reading of the table runs; no person enters it | legal-review-reading.start, when the last cell is read; legal-review-reading.stop | pm:request-2026-11-30-review-tables.md "While a column or row is read, its cells show as being read; clicking one says" |

## 5. Part-way things that reach it
None: no part-way state of another thing is reached by a reading's actions; a reading only writes answers, through
legal-review-answer.read and legal-review-answer.reread.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-reading.l.table | legal-review-table | planned table id on the reading | one | nothing | id only | cascade legal-review-table.delete.r.what-else-goes-with-the-table | clear legal-review-reading.r.archiving-the-table-stops-its-readings | n/a: tables are never merged | n/a: a reading is never copied; a duplicated table starts a reading of its own (legal-review-table.duplicate.r.what-is-copied-and-what-is-not) | pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table." |
| legal-review-reading.l.columns | legal-review-column | planned `columns[]` column ids | many | nothing | id only | clear legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | n/a: a column has no archive of its own | n/a: columns are never merged | n/a: a reading is never copied | pm:request-2026-11-30-review-tables.md "A column is read **after** the columns it mentions." |
| legal-review-reading.l.rows | legal-review-row | planned `rows[]` row ids | many | nothing | id only | clear legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | n/a: a row has no archive of its own | n/a: rows are never merged | n/a: a reading is never copied | pm:request-2026-11-30-review-tables.md "the first 5 documents in the table's current order" |
| legal-review-reading.l.started-by | n/a: a platform user of the tenant, which is not a record of this app and has no page (dec.2026-11-02.no-member-records) | planned starter's user id | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a reading is never copied | pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table." |

Its two JSON lists hold column and row ids, each path with a link row above; a reading is its own object (dec.2026-12-03.review-tables-are-stored-as-their-own-objects).

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Read the other N after a reading was stopped](../../answers/legal-review-reading-read-the-rest.md), [Re-run a column, a row or the ticked rows of a review table](../../answers/legal-review-reading-rerun.md), [Re-run the columns a new or changed instruction affects](../../answers/legal-review-reading-rerun-after-an-instruction.md), [Ask Clavia in the table's chat to re-run a column, a row or one answer](../../answers/legal-review-reading-rerun-from-chat.md), [A reading of a review table starts, waits its turn, shows its progress and ends](../../answers/legal-review-reading-start.md), [Stop a reading of a review table, keeping what was read](../../answers/legal-review-reading-stop.md), [Read again the changed files of a review table's watched folders, on Sync](../../answers/legal-review-reading-update-changed-files.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-reading.l.columns | clear | A removed column or row leaves the reading | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.remove (Delete a column and its answers, with Undo) | legal-review-reading.l.columns | clear | A removed column or row leaves the reading | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | [open](../../answers/legal-review-column-remove.md) |
| legal-review-row.remove (Remove documents from a review table) | legal-review-reading.l.rows | clear | A removed column or row leaves the reading | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | [open](../../answers/legal-review-row-remove.md) |
| legal-review-row.remove-from-chat (Remove documents from a review table by asking Clavia in its chat) | legal-review-reading.l.rows | clear | A removed column or row leaves the reading | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | [open](../../answers/legal-review-row-remove-from-chat.md) |
| legal-review-table.archive (Archive a review table) | legal-review-reading.l.table | clear | Archiving a table stops its readings | legal-review-reading.r.archiving-the-table-stops-its-readings | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-reading.l.table | cascade | What else goes with a deleted table | legal-review-table.delete.r.what-else-goes-with-the-table | [open](../../answers/legal-review-table-delete.md) |
| legal-review-column.add-first-columns-from-the-card (Ask for a new table's first columns with the question card) | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| legal-review-column.add-first-columns-from-the-request (Add a new table's first columns when the request says what to find) | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| legal-review-column.add-from-chat (Add columns asked for by name in the table's chat) | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | [open](../../answers/legal-review-column-add-from-chat.md) |
| legal-review-column.add-from-templates (Add the fields picked from a review-table template to a table) | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | [open](../../answers/legal-review-column-add-from-templates.md) |
| legal-review-column.add-several (Add several columns at once from the Add columns dialog) | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | [open](../../answers/legal-review-column-add-several.md) |
| legal-review-column.add (Add one column with + Add column, and read every document for it) | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | [open](../../answers/legal-review-column-add.md) |
| legal-review-column.discard-preview (Discard a preview column, or every preview column) | legal-review-reading.l.columns | clear | while the preview's own reading still has the column's 5 rows to read, Discard, × and Remove are all off (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu); any other reading that still has the column to read drops its cells, its total drops, and the rest goes on | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | [open](../../answers/legal-review-column-discard-preview.md) |
| legal-review-column.edit (Edit a column's prompt, type or options, and re-run it) | legal-review-reading.l.columns | keep | a reading that still runs on the column: it goes on to its end with the prompt it started with; the re-run of the edit then waits its turn | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs | [open](../../answers/legal-review-column-edit.md) |
| legal-review-column.move (Move a column to another place in the table) | legal-review-reading.l.columns | keep | a reading that still runs on the column: it goes on to its end; the move changes only the header | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs | [open](../../answers/legal-review-column-move.md) |
| legal-review-column.offer-from-a-question (Offer a column for a typed question, and add it on Add column) | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| legal-review-column.preview-again (Change a preview column and read the same 5 documents again) | legal-review-reading.l.columns | keep | a reading that still runs on the column: it goes on to its end with the prompt it started with; the new preview read then waits its turn | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs | [open](../../answers/legal-review-column-preview-again.md) |
| legal-review-column.preview (Preview a new column on the first 5 documents) | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | [open](../../answers/legal-review-column-preview.md) |
| legal-review-column.remove (Delete a column and its answers, with Undo) | legal-review-reading.l.columns | clear | a reading that waits or runs with the column still to read drops the column's cells, its total drops, and the rest goes on | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | [open](../../answers/legal-review-column-remove.md) |
| legal-review-column.rename (Rename a column, and every mention of it) | legal-review-reading.l.columns | keep | a reading that still runs on the column: it goes on to its end; the rename changes only the header | legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs | [open](../../answers/legal-review-column-rename.md) |
| legal-review-column.run-preview (Run a preview column on the rest of the documents) | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | [open](../../answers/legal-review-column-run-preview.md) |
| legal-review-row.add-as-rows (Make rows of the documents added to a review table, and read them) | legal-review-reading.l.rows | keep | a reading already running or waiting keeps its own rows; the new rows are read by a reading of their own, which waits behind it | legal-review-row.add-as-rows.r.every-existing-column-read-new-rows | [open](../../answers/legal-review-row-add-as-rows.md) |
| legal-review-row.add-from-a-folder-service (Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox) | legal-review-reading.l.rows | keep | a reading already running or waiting keeps its own rows; the new rows get a reading of their own, which waits behind it | legal-review-row.add-as-rows.r.every-existing-column-read-new-rows | [open](../../answers/legal-review-row-add-from-a-folder-service.md) |
| legal-review-row.add-from-chat (Add documents to a review table by asking Clavia in its chat) | legal-review-reading.l.rows | keep | a reading already running or waiting keeps its own rows; the new rows get a reading of their own, which waits behind it | legal-review-row.add-as-rows.r.every-existing-column-read-new-rows | [open](../../answers/legal-review-row-add-from-chat.md) |
| legal-review-row.add-from-watched-folders (Add the new files of a table's watched folders, and read them) | legal-review-reading.l.rows | keep | a reading already running or waiting keeps its own rows; the new rows get a reading of their own, which waits behind it | legal-review-row.add-from-watched-folders.r.adds-the-new-files-and-reads-every-column | [open](../../answers/legal-review-row-add-from-watched-folders.md) |
| legal-review-row.assign-from-chat (Assign or unassign review table rows by asking Clavia in its chat) | legal-review-reading.l.rows | keep | a reading running or waiting over the rows goes on | legal-review-row.assign-from-chat.r.assign-on-the-card-assigns-as-the-menu-does | [open](../../answers/legal-review-row-assign-from-chat.md) |
| legal-review-row.assign (Assign review table rows to a person to review) | legal-review-reading.l.rows | keep | a reading running or waiting over the rows goes on; its answers land on rows that now have their new assignee | legal-review-row.assign.r.row-assignee-time-can-anyone-table | [open](../../answers/legal-review-row-assign.md) |
| legal-review-row.remove-from-chat (Remove documents from a review table by asking Clavia in its chat) | legal-review-reading.l.rows | clear | a reading running or waiting over the removed rows leaves their cells out, its total drops, and it goes on with the rest | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | [open](../../answers/legal-review-row-remove-from-chat.md) |
| legal-review-row.remove (Remove documents from a review table) | legal-review-reading.l.rows | clear | a reading running or waiting over the row leaves its cells out, its total drops, and it goes on with the rest | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | [open](../../answers/legal-review-row-remove.md) |
| legal-review-row.tell-the-assignee (Tell a person they have been given review table rows) | legal-review-reading.l.rows | keep | a reading over the rows goes on; the notice does not wait for it | legal-review-row.tell-the-assignee.r.in-the-app-at-once-in-the-digest-and-by-email | [open](../../answers/legal-review-row-tell-the-assignee.md) |
| legal-review-row.unassign (Take review table rows back from the person they are assigned to) | legal-review-reading.l.rows | keep | a reading running or waiting over the rows goes on | legal-review-row.unassign.r.their-edits-verifications-and-comments-stay | [open](../../answers/legal-review-row-unassign.md) |
| legal-review-row.upload-a-better-copy (Upload a better copy of a review table document Clavia could not read) | legal-review-reading.l.rows | keep | a reading already running or waiting goes on; the row's new reading waits behind it | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | [open](../../answers/legal-review-row-upload-a-better-copy.md) |
| legal-review-table.archive (Archive a review table) | legal-review-reading.l.table | clear | a reading running or waiting on the table stops as a Stop does, keeping what was read; a waiting one never runs | legal-review-reading.r.archiving-the-table-stops-its-readings | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-reading.l.table | cascade | a reading running or waiting on the table stops and goes with it | legal-review-table.delete.r.what-else-goes-with-the-table | [open](../../answers/legal-review-table-delete.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Changes answers (bulk edit, re-run, re-run after an instruction, changing a column's prompt or type): the confirm card first, then Undo where it can be undone (bulk edit) kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.changes-answers`) | legal-review-reading.rerun-after-an-instruction | [open](../../answers/legal-review-reading-rerun-after-an-instruction.md) |
| the Re-run the columns this affects? — after an instruction is saved or changed; Re-run N columns (Recommended), Not now; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.rerun-the-columns-this-affects`) | legal-review-reading.rerun-after-an-instruction | [open](../../answers/legal-review-reading-rerun-after-an-instruction.md) |
| the action Save a standing instruction for a table, from its chat (`legal-review-instruction.save`) | legal-review-reading.rerun-after-an-instruction | [open](../../answers/legal-review-reading-rerun-after-an-instruction.md) |
| the action Change one of a table's instructions, from its chat (`legal-review-instruction.change`) | legal-review-reading.rerun-after-an-instruction | [open](../../answers/legal-review-reading-rerun-after-an-instruction.md) |
| the Changes answers (bulk edit, re-run, re-run after an instruction, changing a column's prompt or type): the confirm card first, then Undo where it can be undone (bulk edit) kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.changes-answers`) | legal-review-reading.rerun-from-chat | [open](../../answers/legal-review-reading-rerun-from-chat.md) |
| the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.confirm-card`) | legal-review-reading.rerun-from-chat | [open](../../answers/legal-review-reading-rerun-from-chat.md) |
| the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.column-change`) | legal-review-reading.rerun-from-chat | [open](../../answers/legal-review-reading-rerun-from-chat.md) |
| the A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy kind on Kinds of reading of a review table (`kind.legal-review-reading.better-copy`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate kind on Kinds of reading of a review table (`kind.legal-review-reading.duplicate`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates kind on Kinds of reading of a review table (`kind.legal-review-reading.new-column`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint, Google Drive, OneDrive, Dropbox or the computer, Sync on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat kind on Kinds of reading of a review table (`kind.legal-review-reading.new-rows`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several kind on Kinds of reading of a review table (`kind.legal-review-reading.preview`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again kind on Kinds of reading of a review table (`kind.legal-review-reading.preview-again`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest kind on Kinds of reading of a review table (`kind.legal-review-reading.read-the-rest`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction kind on Kinds of reading of a review table (`kind.legal-review-reading.rerun-after-an-instruction`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one kind on Kinds of reading of a review table (`kind.legal-review-reading.rerun-answer`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the A re-run of a column: Run again, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit kind on Kinds of reading of a review table (`kind.legal-review-reading.rerun-column`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat kind on Kinds of reading of a review table (`kind.legal-review-reading.rerun-row`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun kind on Kinds of reading of a review table (`kind.legal-review-reading.rerun-rows`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview kind on Kinds of reading of a review table (`kind.legal-review-reading.run-preview`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the Sync on changed files: the changed files of a watched folder are read again for every column, as a re-run, verified answers kept; ends with Updated N files; started by legal-review-reading.update-changed-files kind on Kinds of reading of a review table (`kind.legal-review-reading.update-changed-files`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the Following N table instructions. (the last step of every reading once the table has an instruction) kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.following-n-instructions`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Add one column with + Add column, and read every document for it (`legal-review-column.add`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Add several columns at once from the Add columns dialog (`legal-review-column.add-several`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Preview a new column on the first 5 documents (`legal-review-column.preview`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Run a preview column on the rest of the documents (`legal-review-column.run-preview`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Change a preview column and read the same 5 documents again (`legal-review-column.preview-again`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Add a new table's first columns when the request says what to find (`legal-review-column.add-first-columns-from-the-request`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Ask for a new table's first columns with the question card (`legal-review-column.add-first-columns-from-the-card`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Add columns asked for by name in the table's chat (`legal-review-column.add-from-chat`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Offer a column for a typed question, and add it on Add column (`legal-review-column.offer-from-a-question`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Add the fields picked from a review-table template to a table (`legal-review-column.add-from-templates`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Edit a column's prompt, type or options, and re-run it (`legal-review-column.edit`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Tick signed documents in Add from Repository to add to a review table (`legal-review-row.add-from-the-repository`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Add files or a folder to a review table from SharePoint, Google Drive, OneDrive or Dropbox (`legal-review-row.add-from-a-folder-service`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Add the new files of a table's watched folders, and read them (`legal-review-row.add-from-watched-folders`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Add documents to a review table by asking Clavia in its chat (`legal-review-row.add-from-chat`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Upload a better copy of a review table document Clavia could not read (`legal-review-row.upload-a-better-copy`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Duplicate a review table (`legal-review-table.duplicate`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Re-run a column, a row or the ticked rows of a review table (`legal-review-reading.rerun`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Ask Clavia in the table's chat to re-run a column, a row or one answer (`legal-review-reading.rerun-from-chat`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Re-run the columns a new or changed instruction affects (`legal-review-reading.rerun-after-an-instruction`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Read again the changed files of a review table's watched folders, on Sync (`legal-review-reading.update-changed-files`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Read the other N after a reading was stopped (`legal-review-reading.read-the-rest`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |
| the action Re-run one answer (`legal-review-answer.rerun-one`) | legal-review-reading.start | [open](../../answers/legal-review-reading-start.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-review-reading.c.another-runs-on-the-table | another reading runs on the table | another reading of the same table is Reading (legal-review-reading.s.running). A new reading then waits; when it is false, a new reading runs at once | pm:request-2026-11-30-review-tables.md "One reading runs at a time per table; others wait (" |

## 9. Always-true rules

#### legal-review-reading.r.what-a-reading-reads · A reading reads cells of one table
**The system shall** make each reading read the cells of one table that its columns and rows name, column by column in the order of legal-review-reading.f.columns, writing each cell by legal-review-answer.read when it has no answer and by legal-review-answer.reread when it has one.

```rule
id: legal-review-reading.r.what-a-reading-reads
ears: ubiquitous
uses: [legal-review-reading.f.columns, legal-review-reading.f.rows, legal-review-reading.f.kind]
cases: []
states: [legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.x.notice-deadline-is-read]
sources:
  - pm:request-2026-11-30-review-tables.md "For each cell, Clavia reads **the whole file** of that row: the body, schedules, annexes, and anything else in it. It reads **only that file** (one row per file, A2.2)."
  - pm:request-2026-11-30-review-tables.md "**What a re-run is.** Clavia reads again. A new reading only ever comes from a re-run: a changed prompt, type or options, **Re-run column**, **Re-run row** (16.2), **Re-run** on the selection bar, **Re-run** on one answer (18.1), **Update** on changed files (13.5), or a re-run accepted after an instruction changes (B9.2)."
```
#### legal-review-reading.r.progress-counts-documents · Reading N of M counts documents
**The system shall** count a reading's progress, Reading N of M and Stopped after N of M, in documents: M is the rows it reads and N the rows whose every column it has read.

```rule
id: legal-review-reading.r.progress-counts-documents
ears: ubiquitous
uses: [legal-review-reading.f.read, legal-review-reading.f.total]
cases: [figures]
states: [legal-review-reading.s.running, legal-review-reading.s.stopped]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.x.notice-deadline-is-read]
sources:
  - pm:request-2026-11-30-review-tables.md "Reading N of M"
  - pm:request-2026-11-30-review-tables.md "Reading stopped after N of M."
  - pm:request-2026-11-30-review-tables.md "Documents (Rec.)"
```
#### legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs · A column changed while it is read: the reading finishes, then the re-run
**When** a column is edited, renamed or moved while a reading of it still runs (it is being filled in, or a preview's 5 rows are read), **the system shall** let that reading go on to its end with the prompt it started with; the re-run an edit starts then waits its turn and reads the column again; a rename or a move changes only the header.

```rule
id: legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs
ears: event
uses: [legal-review-reading.l.columns, legal-review-column.f.prompt, legal-review-column.f.name, legal-review-column.f.position]
cases: [in-progress]
states: [legal-review-reading.s.running]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.x.grace-edits-fees-while-it-is-read]
sources:
  - pm:request-2026-11-30-review-tables.md "Finish, then re-run (Rec.)"
```

```example
id: legal-review-reading.x.grace-edits-fees-while-it-is-read
rules: [legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs]
case: in-progress
states: [legal-review-reading.s.running]
given:
  - the Fees column is being filled in, Reading 40 of 120
when: Grace edits its prompt and presses Save and re-run
then:
  - the running reading goes on to 120 with the old prompt
  - then the re-run starts and reads Fees again for every row with the new prompt
  - read back: Grace reloads the table once both end; every Fees answer follows the new prompt
proof: none
```

#### legal-review-reading.r.who-started-it-has-no-hold-on-it · Who started a reading has no hold on it
**The system shall** show a reading's progress to everyone on the table, whoever started it, and give the person who started it no right over it beyond their role on the table: anyone who may run that reading (the owner, Edit and Legal Admins) may stop it, whoever started it (legal-review-reading.stop.r.who-may-stop).

```rule
id: legal-review-reading.r.who-started-it-has-no-hold-on-it
ears: ubiquitous
uses: [legal-review-reading.f.started-by, legal-review-table.c.may-see]
cases: [who-may]
states: [legal-review-reading.s.running]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.x.notice-deadline-is-read]
sources:
  - pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table."
  - pm:request-2026-11-30-review-tables.md "Only what the role allows (Rec.)"
```

This is the who-may rule of legal-review-reading.f.started-by.
```example
id: legal-review-reading.x.notice-deadline-is-read
rules: [legal-review-reading.r.what-a-reading-reads, legal-review-reading.r.progress-counts-documents, legal-review-reading.r.who-started-it-has-no-hold-on-it]
case: figures
states: [legal-review-reading.s.running]
given:
  - Supplier renewals has 59 agreements and a Renewal date column with answers
  - Matt adds Notice deadline, whose prompt mentions @Renewal date and @Notice period, a column not yet in the table, so Clavia adds Notice period first
when: the reading runs and Grace, who did not start it, opens the table
then:
  - the reading reads Notice period, then Notice deadline, for each of the 59 files, each cell by legal-review-answer.read
  - Grace sees Reading 12 of 59 with the bar, as Matt does
proof: none
```
#### legal-review-reading.r.archiving-the-table-stops-its-readings · Archiving a table stops its readings
**When** a table is archived while a reading of it runs or waits, **the system shall** stop that reading as a Stop does, keeping every answer it has written, and a waiting reading never runs; its row reads Stopped after N of M.

```rule
id: legal-review-reading.r.archiving-the-table-stops-its-readings
ears: event
uses: [legal-review-reading.l.table, legal-review-reading.f.state, legal-review-table.f.status]
cases: [archived, in-progress]
states: [legal-review-reading.s.running, legal-review-reading.s.waiting, legal-review-reading.s.stopped]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.x.grace-archives-while-it-reads]
sources:
  - pm:request-2026-11-30-review-tables.md "Stop keeps what was read: "
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

An archived table is read only (legal-review-table.c.is-read-only), so nothing reads it until it is restored; Read
the other N after Restore starts a new reading of the rest (legal-review-reading.read-the-rest).

```example
id: legal-review-reading.x.grace-archives-while-it-reads
rules: [legal-review-reading.r.archiving-the-table-stops-its-readings]
case: archived
states: [legal-review-reading.s.running, legal-review-reading.s.waiting]
given:
  - Supplier renewals reads Notice deadline, Reading 20 of 59, and a re-run of Fees waits behind it
when: Grace archives the table
then:
  - the reading stops with 20 documents read and their answers kept; its row reads Stopped after 20 of 59
  - the Fees re-run never runs
  - read back: Grace restores the table and reloads it; the 20 answers are there and the other 39 Notice deadline cells are empty
proof: none
```

#### legal-review-reading.r.a-removed-column-or-row-leaves-the-reading · A removed column or row leaves the reading
**When** a column or a row whose cells a running or waiting reading has not finished is removed, **the system shall** take those cells out of the reading, so its total drops, and let the reading go on with the rest; it never writes an answer to a removed column or row.

```rule
id: legal-review-reading.r.a-removed-column-or-row-leaves-the-reading
ears: event
uses: [legal-review-reading.l.columns, legal-review-reading.l.rows, legal-review-reading.f.total]
cases: [deleted-link, in-progress]
states: [legal-review-reading.s.running, legal-review-reading.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-reading.x.matt-removes-two-rows-while-read]
sources:
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

```example
id: legal-review-reading.x.matt-removes-two-rows-while-read
rules: [legal-review-reading.r.a-removed-column-or-row-leaves-the-reading]
case: deleted-link
states: [legal-review-reading.s.running]
given:
  - Supplier renewals reads Notice deadline, Reading 10 of 59
when: Matt removes 2 rows the reading has not reached
then:
  - the row reads Reading 10 of 57, and the reading goes on to the end
  - no answer is written to the 2 removed rows
  - read back: Matt reloads the table when the reading is done; it ends Done with 57 documents read
proof: none
```

## 10. Actions
The seven reading pages are rt-reading-writer's in wave 2; the code has none of them, so each says `ours: no-code-yet`.

| verb | action | source |
|---|---|---|
| create | legal-review-reading.start | pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table." |
| create | legal-review-reading.rerun | pm:request-2026-11-30-review-tables.md "**Column, row or rows:** read in the background, then one box in the toolbar: " |
| create | legal-review-reading.rerun-from-chat | pm:request-2026-11-30-review-tables.md "By chat as B6.6 (Re-run), always after the confirm card." |
| create | legal-review-reading.rerun-after-an-instruction | pm:request-2026-11-30-review-tables.md "They apply to columns added or re-run afterwards. Clavia offers to re-run the columns they affect." |
| create | legal-review-reading.update-changed-files | pm:request-2026-12-02-review-tables-new-design.md "adds the new files from the folders the table uses, and reads the changed ones again. Verified answers are kept." |
| create | legal-review-reading.read-the-rest | pm:request-2026-11-30-review-tables.md "with **Read the other N**." |
| update | legal-review-reading.stop | pm:request-2026-11-30-review-tables.md "The chat shows the reading with **Stop** (B6.12). Stop keeps what was read: " |
| delete | n/a: a reading is never deleted by a person; Stop ends it and keeps what was read | pm:request-2026-11-30-review-tables.md "The chat shows the reading with **Stop** (B6.12). Stop keeps what was read: " |
| archive | n/a: a reading has no archive | pm:request-2026-11-30-review-tables.md "A reading started by one person shows its progress to everyone on the table." |
| restore | n/a: nothing archives a reading, so nothing restores it; Read the other N starts a new one | pm:request-2026-11-30-review-tables.md "with **Read the other N**." |
| move | n/a: a reading belongs to its one table | pm:request-2026-11-30-review-tables.md "One reading runs at a time per table; others wait (" |
| copy | n/a: a reading is never copied; a duplicated table starts its own | pm:request-2026-11-30-review-tables.md "Makes a new Active table with the same documents, columns and instructions, **read again from the start**." |
| merge | n/a: readings are never merged; a second one waits its turn | pm:request-2026-11-30-review-tables.md "One reading runs at a time per table; others wait (" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-reading.history.none | n/a: a reading writes no history row of its own; each cell it reads writes the answer's History line (legal-review-answer.history.events: found <value> in <clause>, re-ran it) | n/a: that line is the answer's history row, on its page | n/a: no history row of this thing is written, so no field is copied into one | n/a: no history row exists | n/a: no history row exists | pm:request-2026-11-30-review-tables.md "found <value> in <clause>" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-reading.keep.how-long | How long a finished or stopped reading is kept, and when its one personal field (legal-review-reading.f.started-by) is erased, is open: q.legal-review-reading-how-long-kept. The answers it wrote stay with their cells whatever happens to the reading | n/a: no duty on the goals page names a review table | pm:request-2026-11-30-review-tables.md "Stop keeps what was read: " |

## 13. Conflicts
None: the request and the decisions log agree on readings.

## 14. Open questions

```question
id: q.legal-review-reading-what-n-of-m-counts
blocks: [legal-review-reading.r.progress-counts-documents]
ask: Reading N of M and Stopped after N of M: does N of M count documents (rows) or cells (rows times columns)?
options: [documents: M is the rows it reads, and a document counts once every column of it is read (recommended) | cells: M is rows times columns]
recommended: documents: M is the rows it reads, and a document counts once every column of it is read
default_if_no_answer: documents: M is the rows it reads, and a document counts once every column of it is read
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Documents (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; N of M counts documents: M is the rows a reading reads, and a document counts once every column of it is read, carried into legal-review-reading.r.progress-counts-documents
```

The request's own words count documents (Added the <A> column. Reading stopped after N of M. with Read the other N), but a reading of several columns is not spelled out.
```question
id: q.legal-review-reading-when-the-table-is-archived
blocks: [legal-review-reading.l.table]
ask: A table is archived while a reading of it runs or waits. What happens to the reading?
options: [it stops, and what was read is kept, as a Stop; a waiting one never runs (recommended) | it runs to the end; the table is read only for people, not for Clavia]
recommended: it stops, and what was read is kept, as a Stop; a waiting one never runs
default_if_no_answer: it stops, and what was read is kept, as a Stop; a waiting one never runs
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: it stops, and what was read is kept, as a Stop; a waiting one never runs, carried into legal-review-reading.l.table, and legal-review-reading.r.archiving-the-table-stops-its-readings
```
```question
id: q.legal-review-reading-a-column-or-row-goes-while-read
blocks: [legal-review-reading.l.columns, legal-review-reading.l.rows]
ask: A column or a row a reading has not finished is removed while the reading runs. What happens to the reading?
options: [the removed cells leave the reading and its total drops; the rest goes on (recommended) | the reading stops, keeping what was read]
recommended: the removed cells leave the reading and its total drops; the rest goes on
default_if_no_answer: the removed cells leave the reading and its total drops; the rest goes on
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: the removed cells leave the reading and its total drops; the rest goes on, carried into legal-review-reading.l.columns, legal-review-reading.l.rows, and legal-review-reading.r.a-removed-column-or-row-leaves-the-reading
```
```question
id: q.legal-review-reading-how-long-kept
blocks: [legal-review-reading.keep.how-long]
ask: How long is a finished or stopped reading kept, with who started it?
options: [until the table is deleted: it is erased with the table (recommended) | only until the next reading of the table ends, then erased]
recommended: until the table is deleted: it is erased with the table
default_if_no_answer: until the table is deleted: it is erased with the table
door: two-way
level: edge
who: [engineering]
seen: pm:request-2026-11-30-review-tables.md "Dev team to decide"
status: open
answer: none
```
