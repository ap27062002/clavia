---
id: book.answer-legal-review-reading-rerun
kind: generated
title: What happens when someone does this: Re-run a column, a row or the ticked rows of a review table
status: generated
---

# What happens when: Re-run a column, a row or the ticked rows of a review table

Action `legal-review-reading.rerun`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-reading/rerun.md](../part-10-review-tables/legal-review-reading/rerun.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Re-run column" on Column menu (ours: the column menu, second, before the divider); "Re-run" on Selection bar (ours: the selection bar, after Assign); "Re-run row" on The review table (ours: the row ⋯ menu, third).
- **Where the code starts it:** `screen.review-column-menu.rerun-column`, `screen.review-table.row-rerun`, `screen.review-selection-bar.rerun`.
- **Its own rules:** 7 (6 decided, 1 unknown).
- **Linked things it reaches:** 4 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-reading.l.columns → keep; legal-review-reading.l.rows → keep; legal-review-reading.l.started-by → keep; legal-review-reading.l.table → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, Edit people and Legal Admins have Clavia read part of a table again from the table itself: Re-run
column in a column's menu reads that column for every document, Re-run row in a row's ⋯ reads every column of
that document, and Re-run on the selection bar reads every column of the ticked rows. Each starts a re-run
reading (legal-review-reading.start, kind rerun-column, rerun-row or rerun-rows) that reads in the background and
ends with one box in the toolbar. Each answer's outcome (the same, updated, or a different reading that waits
for Accept or Reject) is legal-review-answer.reread's. Re-running one answer from its card is
legal-review-answer.rerun-one, and a re-run asked in the chat is legal-review-reading.rerun-from-chat. Nothing of
it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-reading/rerun.md](../part-10-review-tables/legal-review-reading/rerun.md))

## 2. Rules it follows

#### legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column · Re-run column reads the column again for every document
**When** a person who may change columns presses Re-run column in a column's menu, **the system shall** start a re-run reading of that column for every row of the table, verified and hand-edited answers included, each answer ending with its outcome.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-reading.rerun.x.grace-reruns-liability-cap: Given Supplier renewals has 54 agreements; Liability cap has 40 answers Not yet verified, 12 verified and 2 edited by hand; Grace, the owner, has changed nothing; the re-run reads 3 unverified answers differently and 1 verified one differently. When Grace opens Liability cap's menu and presses Re-run column. Then one reading of kind rerun-column reads Liability cap for all 54, verified and edited answers included; the 3 unverified answers take the new reading, marked Needs review; the verified one stays as it is and waits for Accept or Reject; the toolbar box reads Re-ran Liability cap · 4 changed · 1 to choose, with Show changed and Dismiss; Show changed shows the 4 rows, Showing 4 re-run rows with Show all; Show all brings back the 54; Dismiss closes the box; read back: Grace reopens the card of the verified answer; it still holds the old value with Re-run found a different answer, Accept and Reject under it.

#### legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row · Re-run row reads every column of one document again
**When** a person who may change documents presses Re-run row in a row's ⋯, **the system shall** start a re-run reading of every column of the table for that row, with each answer's outcome and the toolbar box.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-reading.rerun.x.matt-reruns-the-brightline-row: Given Matt has Edit on Supplier renewals, which has 7 columns; nothing in the Brightline MSA reads differently. When Matt opens the Brightline row's ⋯ and presses Re-run row. Then one reading of kind rerun-row reads the 7 columns of Brightline; the toolbar box reads Re-ran Brightline MSA · no changes, with Show changed and Dismiss; read back: Grace opens Brightline's Liability cap card; its History ends with re-ran it: same answer.

#### legal-review-reading.rerun.r.rerun-reads-the-ticked-rows · Re-run on the selection bar reads the ticked rows again
**When** a person who may change documents ticks rows and presses Re-run on the selection bar, **the system shall** start a re-run reading of every column for the ticked rows, and only those, with each answer's outcome and the toolbar box.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-reading.rerun.x.matt-reruns-four-ticked-rows: Given Matt ticks 4 rows of Supplier renewals; one of them, the Orbit letter, is Unreadable; a filter hides the other 50. When Matt presses Re-run on the selection bar. Then one reading of kind rerun-rows reads every column of the 3 readable ticked rows; the Orbit letter's cells stay Unreadable; the box reads Re-ran 3 rows with its counts; read back: Matt clears the filter; no row outside the 4 ticked ones shows an outcome line.

#### legal-review-reading.rerun.r.column-row-or-rows-end-with-one-box · A column, row or rows re-run ends with one box in the toolbar
**When** a re-run of a column, a row or rows is Done, **the system shall** show one box in the toolbar, Re-ran <column, document or N rows> · N changed · N to choose, or Re-ran <column, document or N rows> · no changes, with Show changed and Dismiss, and no message of its own for each answer.
- Status: decided.
- Example legal-review-reading.rerun.x.grace-reruns-liability-cap: Given Supplier renewals has 54 agreements; Liability cap has 40 answers Not yet verified, 12 verified and 2 edited by hand; Grace, the owner, has changed nothing; the re-run reads 3 unverified answers differently and 1 verified one differently. When Grace opens Liability cap's menu and presses Re-run column. Then one reading of kind rerun-column reads Liability cap for all 54, verified and edited answers included; the 3 unverified answers take the new reading, marked Needs review; the verified one stays as it is and waits for Accept or Reject; the toolbar box reads Re-ran Liability cap · 4 changed · 1 to choose, with Show changed and Dismiss; Show changed shows the 4 rows, Showing 4 re-run rows with Show all; Show all brings back the 54; Dismiss closes the box; read back: Grace reopens the card of the verified answer; it still holds the old value with Re-run found a different answer, Accept and Reject under it.
- Example legal-review-reading.rerun.x.matt-reruns-the-brightline-row: Given Matt has Edit on Supplier renewals, which has 7 columns; nothing in the Brightline MSA reads differently. When Matt opens the Brightline row's ⋯ and presses Re-run row. Then one reading of kind rerun-row reads the 7 columns of Brightline; the toolbar box reads Re-ran Brightline MSA · no changes, with Show changed and Dismiss; read back: Grace opens Brightline's Liability cap card; its History ends with re-ran it: same answer.

#### legal-review-reading.rerun.r.show-changed-shows-only-the-changed-rows · Show changed and Dismiss
**When** a person presses Show changed in the re-run box, **the system shall** show only the rows with an answer that read differently, Showing N re-run rows with Show all; and on Dismiss, close the box; neither changes an answer.
- Status: decided.
- Example legal-review-reading.rerun.x.grace-reruns-liability-cap: Given Supplier renewals has 54 agreements; Liability cap has 40 answers Not yet verified, 12 verified and 2 edited by hand; Grace, the owner, has changed nothing; the re-run reads 3 unverified answers differently and 1 verified one differently. When Grace opens Liability cap's menu and presses Re-run column. Then one reading of kind rerun-column reads Liability cap for all 54, verified and edited answers included; the 3 unverified answers take the new reading, marked Needs review; the verified one stays as it is and waits for Accept or Reject; the toolbar box reads Re-ran Liability cap · 4 changed · 1 to choose, with Show changed and Dismiss; Show changed shows the 4 rows, Showing 4 re-run rows with Show all; Show all brings back the 54; Dismiss closes the box; read back: Grace reopens the card of the verified answer; it still holds the old value with Re-run found a different answer, Accept and Reject under it.

#### legal-review-reading.rerun.r.only-owner-edit-and-legal-admin · Only the owner, Edit people and Legal Admins re-run a column or rows
**If** a Review or View person, or anyone while the table is archived, tries to re-run a column, a row or ticked rows, **then the system shall** show them no Re-run column, Re-run row or Re-run on the selection bar, and refuse the call on the server, reading nothing.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-reading.rerun.x.lena-cannot-rerun-a-column: Given Lena has Review on Supplier renewals, with the Pylon rows assigned to her; Sam has View. When Lena opens Liability cap's menu, and a re-run call for the column is sent to the server in her name; Sam ticks no row, as View can't tick. Then Lena's column menu has no Re-run column and her row ⋯ has no Re-run row; the call is refused and nothing is read; Sam sees no Re-run anywhere; read back: Grace opens the table; no re-run box is in the toolbar and no reading ran.
- Example legal-review-reading.rerun.x.matt-reruns-the-brightline-row: Given Matt has Edit on Supplier renewals, which has 7 columns; nothing in the Brightline MSA reads differently. When Matt opens the Brightline row's ⋯ and presses Re-run row. Then one reading of kind rerun-row reads the 7 columns of Brightline; the toolbar box reads Re-ran Brightline MSA · no changes, with Show changed and Dismiss; read back: Grace opens Brightline's Liability cap card; its History ends with re-ran it: same answer.

#### legal-review-reading.rerun.r.unreadable-rows-are-left-out · A re-run leaves unreadable rows out
**While** a row of the re-run is Unreadable, **the system shall** leave its cells out of the re-run, keep them Unreadable, and count it in neither the reading's total nor the box.
- Status: unknown; open: q.legal-review-reading-rerun-an-unreadable-row.
- Example legal-review-reading.rerun.x.matt-reruns-four-ticked-rows: Given Matt ticks 4 rows of Supplier renewals; one of them, the Orbit letter, is Unreadable; a filter hides the other 50. When Matt presses Re-run on the selection bar. Then one reading of kind rerun-rows reads every column of the 3 readable ticked rows; the Orbit letter's cells stay Unreadable; the box reads Re-ran 3 rows with its counts; read back: Matt clears the filter; no row outside the 4 ticked ones shows an outcome line.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. The column's name, prompt, type and options stay as they are.
  - Rule [legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column](../part-10-review-tables/legal-review-reading/rerun.md) · Re-run column reads the column again for every document (its words are above).
- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. The rows keep their file, name and assignee.
  - Rule [legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row](../part-10-review-tables/legal-review-reading/rerun.md) · Re-run row reads every column of one document again (its words are above).
- **legal-review-reading.l.started-by** (legal-review-reading → n/a: a platform user of the tenant, which is not a record of this app and has no page (dec.2026-11-02.no-member-records)): **keep**. The person's user is not touched; the reading keeps their id.
  - Rule [legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column](../part-10-review-tables/legal-review-reading/rerun.md) · Re-run column reads the column again for every document (its words are above).
- **legal-review-reading.l.table** (legal-review-reading → legal-review-table): **keep**. The table itself is not changed; its answers change only by each answer's outcome (legal-review-answer.reread).
  - Rule [legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column](../part-10-review-tables/legal-review-reading/rerun.md) · Re-run column reads the column again for every document (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-review-reading.start.r.a-cell-that-fails-is-tried-again](../part-10-review-tables/legal-review-reading/start.md) · A cell whose read fails is tried again, then left as it was (unknown; open: q.legal-review-reading-a-cell-fails).
- **copy**: n/a, a re-run reading is never copied; a duplicated table reads its own answers from the start.
- **deleted-link**: [legal-review-reading.rerun.r.unreadable-rows-are-left-out](../part-10-review-tables/legal-review-reading/rerun.md) · A re-run leaves unreadable rows out (unknown; open: q.legal-review-reading-rerun-an-unreadable-row).
- **empty-input**: n/a, the column, the row or the ticked rows are the input, and Re-run shows only once there is one; the selection bar shows only while rows are ticked.
- **input-while-busy**: [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- **lands-where**: n/a, the re-run reading is filed on the table it was pressed on; nobody picks another.
- **lost-answer**: n/a, the press answers at once with the reading row or Waiting; if that answer is lost, the reading row and then the box still show live for everyone on the table (legal-review-reading.start.r.everyone-on-the-table-sees-a-reading), so the person sees it ran; a second press only reads the same answers again.
- **numeric-range**: [legal-review-reading.start.r.a-reading-with-nothing-to-read](../part-10-review-tables/legal-review-reading/start.md) · A reading with no cells to read (unknown; open: q.legal-review-reading-nothing-to-read).
- **outside**: [legal-review-reading.start.r.each-cell-is-read-by-the-model](../part-10-review-tables/legal-review-reading/start.md) · Each cell is read by the model, within a cost the book does not yet set (unknown; open: q.legal-review-reading-model-and-cost).
- **outside-must-not-hold**: [conv.review-reading.r.reads-only-that-file](../conventions/review-reading.md) · A cell is answered from its own row's file alone (decided).
- **outside-value**: [conv.review-reading.r.follows-column-prompt-answer-type-options](../conventions/review-reading.md) · Clavia follows the column, the instructions and the mentioned answers (decided).
- **part-done**: [legal-review-reading.start.r.a-cell-that-fails-is-tried-again](../part-10-review-tables/legal-review-reading/start.md) · A cell whose read fails is tried again, then left as it was (unknown; open: q.legal-review-reading-a-cell-fails).
- **read-cap**: n/a, it reads every row of a column, or every column of the rows, up to a table's 10,000 documents and 100 columns (feat.review-table-documents.scope.limits); no page size stops it short.
- **same-time**: [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- **server-check**: [legal-review-reading.rerun.r.only-owner-edit-and-legal-admin](../part-10-review-tables/legal-review-reading/rerun.md) · Only the owner, Edit people and Legal Admins re-run a column or rows (decided).
- **time**: n/a, a re-run reads when it is pressed, or waits its turn behind a running reading (legal-review-reading.start.r.reading-runs-time-per-table-others); no date or timer changes it.
- **who-may**: [legal-review-reading.rerun.r.only-owner-edit-and-legal-admin](../part-10-review-tables/legal-review-reading/rerun.md) · Only the owner, Edit people and Legal Admins re-run a column or rows (decided).

## 8. Where the screen says something else

- screen.review-table.rerun-box-show-changed shows: Re-ran <column, document or N rows> · N changed · N to choose. What really happens: how many answers of this re-run read differently, and how many of those are verified or edited by hand and wait for Accept or Reject; the rest of the answers are as they were (rule [legal-review-reading.rerun.r.column-row-or-rows-end-with-one-box](../part-10-review-tables/legal-review-reading/rerun.md)).
- screen.review-table.rerun-box-dismiss shows: Re-ran <column, document or N rows> · no changes. What really happens: every answer of the re-run read the same and kept its state (rule [legal-review-reading.rerun.r.column-row-or-rows-end-with-one-box](../part-10-review-tables/legal-review-reading/rerun.md)).
- screen.review-table.show-all-rerun-rows shows: Showing N re-run rows. What really happens: the grid shows only the rows with an answer that read differently; nothing is filtered for anyone else (rule [legal-review-reading.rerun.r.show-changed-shows-only-the-changed-rows](../part-10-review-tables/legal-review-reading/rerun.md)).
- screen.review-column-menu.rerun-column shows: Re-run column. What really happens: reads this column again for every document, verified and edited answers too; those that read differently wait for Accept or Reject (rule [legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column](../part-10-review-tables/legal-review-reading/rerun.md)).
- screen.review-table.row-rerun shows: Re-run row. What really happens: reads every column of this document again (rule [legal-review-reading.rerun.r.rerun-row-reads-every-column-for-the-row](../part-10-review-tables/legal-review-reading/rerun.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-reading.start.r.a-cell-that-fails-is-tried-again](../part-10-review-tables/legal-review-reading/start.md) · A cell whose read fails is tried again, then left as it was (unknown; open: q.legal-review-reading-a-cell-fails).
- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [legal-review-reading.start.r.everyone-on-the-table-sees-a-reading](../part-10-review-tables/legal-review-reading/start.md) · Everyone with the table open sees the reading live (decided).
- [legal-review-reading.start.r.a-reading-with-nothing-to-read](../part-10-review-tables/legal-review-reading/start.md) · A reading with no cells to read (unknown; open: q.legal-review-reading-nothing-to-read).
- [legal-review-reading.start.r.each-cell-is-read-by-the-model](../part-10-review-tables/legal-review-reading/start.md) · Each cell is read by the model, within a cost the book does not yet set (unknown; open: q.legal-review-reading-model-and-cost).
- [conv.review-reading.r.reads-only-that-file](../conventions/review-reading.md) · A cell is answered from its own row's file alone (decided).
- [conv.review-reading.r.follows-column-prompt-answer-type-options](../conventions/review-reading.md) · Clavia follows the column, the instructions and the mentioned answers (decided).
- [legal-review-reading.start.r.reading-runs-time-per-table-others](../part-10-review-tables/legal-review-reading/start.md) · The next waiting reading runs when the running one ends (unknown; open: q.legal-review-reading-waiting-order).

## 10. Open questions on the way

- [q.legal-review-reading-model-and-cost](../part-10-review-tables/legal-review-reading/start.md) (one-way door, open): Which model reads a review table's cells, and what may one reading cost at most? A table may hold 10,000 documents and 100 columns. If no answer: wait.
- [q.legal-review-reading-a-cell-fails](../part-10-review-tables/legal-review-reading/start.md) (two-way door, open): The model's read of one cell fails or times out during a reading. What happens to that cell and the reading? If no answer: the cell is tried once more; if it fails again it is left as it was, the reading goes on, and the reading row says how many cells could not be read.
- [q.legal-review-reading-nothing-to-read](../part-10-review-tables/legal-review-reading/start.md) (two-way door, open): An add or a re-run would read no cell (a column added to a table with no rows). Is a reading made? If no answer: no reading is made and no reading row shows.
- [q.legal-review-reading-rerun-an-unreadable-row](../part-10-review-tables/legal-review-reading/rerun.md) (two-way door, open): A column or row re-run reaches an Unreadable row. Is its file tried again? If no answer: no: unreadable rows are left out and stay Unreadable; Upload a better copy is the way to read them.
- [q.legal-review-reading-waiting-order](../part-10-review-tables/legal-review-reading/start.md) (two-way door, open): Two or more readings wait on one table. In what order do they run when the running one ends? If no answer: in the order they were started.

See also: [the legal-review-reading page](../part-10-review-tables/legal-review-reading/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
