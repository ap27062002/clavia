---
id: book.answer-legal-review-reading-read-the-rest
kind: generated
title: What happens when someone does this: Read the other N after a reading was stopped
status: generated
---

# What happens when: Read the other N after a reading was stopped

Action `legal-review-reading.read-the-rest`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-reading/read-the-rest.md](../part-10-review-tables/legal-review-reading/read-the-rest.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Read the other N, in Added the <A> column. Reading stopped after N of M." on Reading row in the table's chat (ours: the message under the row, once the reading is stopped).
- **Where the code starts it:** `screen.review-chat-reading-row.read-the-rest`.
- **Its own rules:** 4 (2 decided, 2 unknown).
- **Linked things it reaches:** 4 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-reading.l.columns → keep; legal-review-reading.l.rows → keep; legal-review-reading.l.started-by → keep; legal-review-reading.l.table → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A stopped reading keeps what it read, and its message offers Read the other N
(legal-review-reading.stop.r.the-row-becomes-stopped-after); an answer in the chat that rests on a column a
stopped reading left part read offers it too (legal-review-chat.answer-from-the-table.r.reading-stopped-answer-adds-ve-read).
Pressing it starts a new reading (legal-review-reading.start, kind read-the-rest) of the same columns for the
documents the stopped reading did not reach, as that reading would have read them. The stopped reading stays
Stopped. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-reading/read-the-rest.md](../part-10-review-tables/legal-review-reading/read-the-rest.md))

## 2. Rules it follows

#### legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left · Read the other N reads the documents the stopped reading did not reach
**When** a person who may run that reading presses Read the other N, **the system shall** start a new reading of the stopped reading's columns for the N documents it had not read, as that reading would have read them, the stopped reading itself staying Stopped.
- Status: decided.
- Example legal-review-reading.read-the-rest.x.grace-reads-the-other-39: Given Grace stopped the reading of Notice deadline at Stopped after 20 of 59; the message offers Read the other 39. When Grace, the owner, presses Read the other 39 after her call. Then a reading of kind read-the-rest reads Notice deadline for the 39 documents it had not read; the chat shows Reading N of 39 with Stop; the first 20 answers are not read again; the stopped reading still says Stopped after 20 of 59; read back: Grace reloads the table when it is Done; Notice deadline holds 59 answers.

#### legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since · Rows removed, or read again, since the Stop are left out
**When** the rest is read, **the system shall** leave out the rows and columns removed since the Stop, and the cells another reading has written since, so each is read once; N on the button counts what is left at the press.
- Status: unknown; open: q.legal-review-reading-the-rest-after-changes.
- Example legal-review-reading.read-the-rest.x.two-rows-removed-meanwhile: Given a reading of Notice deadline stopped after 20 of 59; since then Matt removed 2 of the 39 unread documents and re-ran the Pylon row. When Grace presses Read the other N. Then the button reads Read the other 36, and the reading reads 36 documents, leaving out the 2 removed and Pylon, read since; read back: after it is Done, Pylon's Notice deadline History shows one reading from Matt's re-run and none from this one.

#### legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading · Read the other N is for those who may run a reading
**If** a person who may not run that kind of reading (a Review or View person, or anyone while the table is archived) tries Read the other N, **then the system shall** show them no Read the other N and refuse the call on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-reading.read-the-rest.x.lena-sees-no-button: Given a reading of Supplier renewals stopped after 20 of 59; Lena has Review and sees the chat. When Lena reads the stopped message, and a read-the-rest call is sent to the server in her name. Then the message shows Stopped after 20 of 59 with no Read the other 39 for her; the call is refused; read back: Grace opens the chat; Read the other 39 is still offered and no reading runs.
- Example legal-review-reading.read-the-rest.x.grace-reads-the-other-39: Given Grace stopped the reading of Notice deadline at Stopped after 20 of 59; the message offers Read the other 39. When Grace, the owner, presses Read the other 39 after her call. Then a reading of kind read-the-rest reads Notice deadline for the 39 documents it had not read; the chat shows Reading N of 39 with Stop; the first 20 answers are not read again; the stopped reading still says Stopped after 20 of 59; read back: Grace reloads the table when it is Done; Notice deadline holds 59 answers.

#### legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice · A second press reads nothing twice
**If** Read the other N is pressed again for a stopped reading whose rest is already being read or read, **then the system shall** start no second reading, and the button goes once its rest is read.
- Status: unknown; open: q.legal-review-reading-the-rest-after-changes.
- Example legal-review-reading.read-the-rest.x.grace-and-matt-both-press: Given a reading stopped after 20 of 59; Grace and Matt both see Read the other 39. When both press it at the same moment. Then one reading of the 39 starts; the second press starts nothing; read back: when it is Done, each of the 39 answers' History shows one reading.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. The stopped reading's columns are read for the rest; no column changes.
  - Rule [legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left](../part-10-review-tables/legal-review-reading/read-the-rest.md) · Read the other N reads the documents the stopped reading did not reach (its words are above).
- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. The rows left unread keep their file, name and assignee and get their answers.
  - Rule [legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left](../part-10-review-tables/legal-review-reading/read-the-rest.md) · Read the other N reads the documents the stopped reading did not reach (its words are above).
- **legal-review-reading.l.started-by** (legal-review-reading → n/a: a platform user of the tenant, which is not a record of this app and has no page (dec.2026-11-02.no-member-records)): **keep**. The person's user is not touched; the new reading keeps the id of the person who pressed.
  - Rule [legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left](../part-10-review-tables/legal-review-reading/read-the-rest.md) · Read the other N reads the documents the stopped reading did not reach (its words are above).
- **legal-review-reading.l.table** (legal-review-reading → legal-review-table): **keep**. The table itself is not changed; only the cells left unread get answers.
  - Rule [legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left](../part-10-review-tables/legal-review-reading/read-the-rest.md) · Read the other N reads the documents the stopped reading did not reach (its words are above).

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
- **copy**: n/a, a reading is never copied.
- **deleted-link**: [legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since](../part-10-review-tables/legal-review-reading/read-the-rest.md) · Rows removed, or read again, since the Stop are left out (unknown; open: q.legal-review-reading-the-rest-after-changes).
- **empty-input**: [legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since](../part-10-review-tables/legal-review-reading/read-the-rest.md) · Rows removed, or read again, since the Stop are left out (unknown; open: q.legal-review-reading-the-rest-after-changes).
- **input-while-busy**: [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- **lands-where**: n/a, the new reading is filed on the stopped reading's table; nobody picks another.
- **lost-answer**: [legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice](../part-10-review-tables/legal-review-reading/read-the-rest.md) · A second press reads nothing twice (unknown; open: q.legal-review-reading-the-rest-after-changes).
- **numeric-range**: [legal-review-reading.start.r.a-reading-with-nothing-to-read](../part-10-review-tables/legal-review-reading/start.md) · A reading with no cells to read (unknown; open: q.legal-review-reading-nothing-to-read).
- **outside**: [legal-review-reading.start.r.each-cell-is-read-by-the-model](../part-10-review-tables/legal-review-reading/start.md) · Each cell is read by the model, within a cost the book does not yet set (unknown; open: q.legal-review-reading-model-and-cost).
- **outside-must-not-hold**: [conv.review-reading.r.reads-only-that-file](../conventions/review-reading.md) · A cell is answered from its own row's file alone (decided).
- **outside-value**: [conv.review-reading.r.follows-column-prompt-answer-type-options](../conventions/review-reading.md) · Clavia follows the column, the instructions and the mentioned answers (decided).
- **part-done**: [legal-review-reading.start.r.a-cell-that-fails-is-tried-again](../part-10-review-tables/legal-review-reading/start.md) · A cell whose read fails is tried again, then left as it was (unknown; open: q.legal-review-reading-a-cell-fails).
- **read-cap**: n/a, it reads every cell the stopped reading left, at most a table's 10,000 documents and 100 columns (feat.review-table-documents.scope.limits).
- **same-time**: [legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice](../part-10-review-tables/legal-review-reading/read-the-rest.md) · A second press reads nothing twice (unknown; open: q.legal-review-reading-the-rest-after-changes).
- **server-check**: [legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading](../part-10-review-tables/legal-review-reading/read-the-rest.md) · Read the other N is for those who may run a reading (decided).
- **time**: n/a, Read the other N may be pressed any time after the Stop; how long the stopped reading is kept is q.legal-review-reading-how-long-kept.
- **who-may**: [legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading](../part-10-review-tables/legal-review-reading/read-the-rest.md) · Read the other N is for those who may run a reading (decided).

## 8. Where the screen says something else

- screen.review-chat-reading-row.read-the-rest shows: Read the other N. What really happens: starts one new reading of the stopped reading's columns for the N documents it had not read; the answers already read stay as they are (rule [legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left](../part-10-review-tables/legal-review-reading/read-the-rest.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-reading.start.r.a-cell-that-fails-is-tried-again](../part-10-review-tables/legal-review-reading/start.md) · A cell whose read fails is tried again, then left as it was (unknown; open: q.legal-review-reading-a-cell-fails).
- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [legal-review-reading.start.r.a-reading-with-nothing-to-read](../part-10-review-tables/legal-review-reading/start.md) · A reading with no cells to read (unknown; open: q.legal-review-reading-nothing-to-read).
- [legal-review-reading.start.r.each-cell-is-read-by-the-model](../part-10-review-tables/legal-review-reading/start.md) · Each cell is read by the model, within a cost the book does not yet set (unknown; open: q.legal-review-reading-model-and-cost).
- [conv.review-reading.r.reads-only-that-file](../conventions/review-reading.md) · A cell is answered from its own row's file alone (decided).
- [conv.review-reading.r.follows-column-prompt-answer-type-options](../conventions/review-reading.md) · Clavia follows the column, the instructions and the mentioned answers (decided).

## 10. Open questions on the way

- [q.legal-review-reading-model-and-cost](../part-10-review-tables/legal-review-reading/start.md) (one-way door, open): Which model reads a review table's cells, and what may one reading cost at most? A table may hold 10,000 documents and 100 columns. If no answer: wait.
- [q.legal-review-reading-a-cell-fails](../part-10-review-tables/legal-review-reading/start.md) (two-way door, open): The model's read of one cell fails or times out during a reading. What happens to that cell and the reading? If no answer: the cell is tried once more; if it fails again it is left as it was, the reading goes on, and the reading row says how many cells could not be read.
- [q.legal-review-reading-how-long-kept](../part-10-review-tables/legal-review-reading/00-about.md) (two-way door, open): How long is a finished or stopped reading kept, with who started it? If no answer: until the table is deleted: it is erased with the table.
- [q.legal-review-reading-nothing-to-read](../part-10-review-tables/legal-review-reading/start.md) (two-way door, open): An add or a re-run would read no cell (a column added to a table with no rows). Is a reading made? If no answer: no reading is made and no reading row shows.
- [q.legal-review-reading-the-rest-after-changes](../part-10-review-tables/legal-review-reading/read-the-rest.md) (two-way door, open): Read the other N is pressed some time after a Stop. Rows may have been removed or read again since, and someone may press it twice. What does it read? If no answer: only the cells still unread by any reading since the Stop, rows and columns removed left out; N counts what is left; a second press starts nothing.

See also: [the legal-review-reading page](../part-10-review-tables/legal-review-reading/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
