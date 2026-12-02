---
id: book.answer-legal-review-column-preview
kind: generated
title: What happens when someone does this: Preview a new column on the first 5 documents
status: generated
---

# What happens when: Preview a new column on the first 5 documents

Action `legal-review-column.preview`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/preview.md](../part-10-review-tables/legal-review-column/preview.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Preview on 5 (Answer the first 5 documents, then run from the table)" on Add columns dialog: With AI, or Manually (ours: the dialog's footer, second (Preview on 5 stays, though the new Add columns menu draws none: waiting for the 3 Dec 2026 design, dec.2026-12-02.review-tables-follow-the-new-design)); "Preview (Answer the first 5 documents in the table), off until there is a prompt" on Column card: Add column, or Edit question (ours: the card's footer, in Add column (Preview on 5 stays: waiting for the 3 Dec 2026 design, dec.2026-12-02.review-tables-follow-the-new-design)).
- **Where the code starts it:** `screen.review-column-card.preview`, `screen.review-add-columns-dialog.preview-on-5`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 4 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-column.l.mentions → keep; legal-review-reading.l.columns → keep; legal-review-view.l.filter-columns → keep; legal-review-view.l.sort-column → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

**Preview** in the column card, or **Preview on 5** in the Add columns dialog, adds the new column or
columns now, tagged **Preview**, moves the table to them and reads only the first 5 documents in the
table's current order. The other rows wait with "···" until the person runs the preview on the rest
(legal-review-column.run-preview), reads the same 5 again after a change
(legal-review-column.preview-again), or discards it (legal-review-column.discard-preview). Preview is
offered only in + Add column and Add columns; a column added from the chat, a suggestion or the first
request is read on every document at once. The card's checks of Add hold for Preview too: the prompt
(legal-review-column.add.r.the-prompt-is-required), the name
(legal-review-column.add.r.a-name-already-in-the-table-is-refused) and the 100 columns
(legal-review-column.add.r.at-100-columns-it-is-refused). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/preview.md](../part-10-review-tables/legal-review-column/preview.md))

## 2. Rules it follows

#### legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order · Preview adds the column tagged Preview and reads 5 documents
**When** a person presses **Preview** in the column card, **the system shall** add the column now as a preview column, tagged Preview in its header, move the table to it, read it for the first 5 rows of the table in the order the person sees (legal-review-table.r.preview-reads-the-first-5-in-the-current-order), and show legal-review-column.preview.t.previewed.
- Status: decided.
- Example legal-review-column.preview.x.grace-previews-cap-amount: Given Supplier renewals has 54 rows; Grace has it sorted by Document name, A to Z, so Acme, Brightline, Cobalt, Delta and Ember are first. When Grace types the prompt "What is the cap amount?" in the column card, picks Currency and presses Preview. Then a Cap amount column is added at the end, tagged Preview, and the table moves to it; the cells of Acme, Brightline, Cobalt, Delta and Ember are read; the other 49 show "···", hover "Not run yet"; the message reads "Cap amount previewed on 5 documents. Run it when you are happy."; read back: Grace reloads the table; Cap amount still reads Preview with 5 answers and 49 "···".

#### legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole · A table of 5 rows or fewer is read whole, and Run only takes the tag off
**While** a table has 5 rows or fewer, **when** a person previews a column, **the system shall** read it for every row, keep the column tagged Preview, and on Run read nothing more and only take the Preview tag off.
- Status: decided.
- Example legal-review-column.preview.x.a-table-of-3: Given DPA review has 3 rows; Grace has Edit. When she previews Breach notice, then presses Run. Then all 3 rows are read by the preview, and the column is tagged Preview; Run reads nothing more and takes the tag off; read back: Grace reloads; Breach notice has 3 answers and no Preview tag.

#### legal-review-column.preview.r.preview-on-5-from-the-dialog · Preview on 5 from the Add columns dialog
**When** a person presses **Preview on 5** in the Add columns dialog, **the system shall** add every column of its list as a preview column, move the table to them, close the dialog, read each for the same first 5 rows, and show legal-review-column.preview.t.n-columns-previewed.
- Status: decided.
- Example legal-review-column.preview.x.three-columns-on-5: Given Matt has Liability cap, Governing law and Termination rights in the Add columns dialog's list. When he presses Preview on 5. Then the dialog closes, the three columns are added tagged Preview, and the table moves to them; the toolbar box reads "Previewing 3 columns…" with Discard off, then "3 columns in preview · Discard · Run all"; the message reads "3 columns previewed on 5 documents. Run them when you are happy."; read back: Grace opens the table; the same three columns read Preview with the toolbar box.

#### legal-review-column.preview.r.preview-only-from-add-column-and-add-columns · Only the card and the dialog preview
**The system shall** offer a preview only in + Add column and the toolbar's Add columns; a column added from the chat, a clicked suggestion or the first request is read on every document at once, with no preview.
- Status: decided.
- Example legal-review-column.preview.x.the-chat-never-previews: Given Supplier renewals has 54 rows. When Grace writes in the chat "add a governing law column". Then Governing law is added and read for all 54 documents at once; it is never tagged Preview, and no toolbar box shows; read back: Matt reloads the table; Governing law has 54 answers and no Preview tag.

#### legal-review-column.preview.r.other-rows-show-not-run-yet · The other rows show ··· until the preview runs
**While** a column is in preview, **the system shall** show "···" in its cells outside the first 5 rows, with the hover "Not run yet".
- Status: decided.
- Example legal-review-column.preview.x.grace-previews-cap-amount: Given Supplier renewals has 54 rows; Grace has it sorted by Document name, A to Z, so Acme, Brightline, Cobalt, Delta and Ember are first. When Grace types the prompt "What is the cap amount?" in the column card, picks Currency and presses Preview. Then a Cap amount column is added at the end, tagged Preview, and the table moves to it; the cells of Acme, Brightline, Cobalt, Delta and Ember are read; the other 49 show "···", hover "Not run yet"; the message reads "Cap amount previewed on 5 documents. Run it when you are happy."; read back: Grace reloads the table; Cap amount still reads Preview with 5 answers and 49 "···".

#### legal-review-column.preview.r.while-in-preview · The toolbar's one box while columns are in preview
**While** one or more columns of the table are in preview, **the system shall** show one box in the toolbar, "N columns in preview · Discard · Run all", which reads "Previewing N columns…" while the 5 are read, with Discard off until they are.
- Status: decided.
- Example legal-review-column.preview.x.three-columns-on-5: Given Matt has Liability cap, Governing law and Termination rights in the Add columns dialog's list. When he presses Preview on 5. Then the dialog closes, the three columns are added tagged Preview, and the table moves to them; the toolbar box reads "Previewing 3 columns…" with Discard off, then "3 columns in preview · Discard · Run all"; the message reads "3 columns previewed on 5 documents. Run them when you are happy."; read back: Grace opens the table; the same three columns read Preview with the toolbar box.

## 3. What happens to linked things

### Links this action changes

- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **keep**. The columns a preview prompt mentions are not changed; the preview column is read after them on its 5 rows.
  - Rule [legal-review-column.r.column-read-after-columns-mentions-column](../part-10-review-tables/legal-review-column/00-about.md) (decided): **If** a prompt would mention its own column or a column that mentions it (legal-review-column.c.may-mention), **the system shall** refuse it with "A column can’t use itself, or a column that uses it."; otherwise a column is read after the columns it mentions.
- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. A reading that waits or runs goes on; the reading this action starts for the column waits its turn.
  - Rule [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) (decided): **While** another reading of the same table runs (legal-review-reading.c.another-runs-on-the-table), **when** a reading starts, **the system shall** make it wait, and say Waiting for the current reading to finish where its reading row would be; a reading of another table runs at once.
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **keep**. No filter names the column before it is added, so every view's filters stay as they were.
  - Rule [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) (decided): **The system shall** keep wrap, column widths (the Name column's too), hidden columns, sort and filters per person per table, and a change to any of them shall change only that person's view, never what anyone else sees.
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **keep**. No sort names the column before it is added; the person's sort decides which 5 rows are read.
  - Rule [legal-review-table.r.preview-reads-the-first-5-in-the-current-order](../part-10-review-tables/legal-review-table/00-about.md) (decided): **The system shall** read a preview column for the first 5 documents in the table's current order only (legal-review-column.preview).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint, Google Drive, OneDrive, Dropbox or the computer, Sync on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Run again, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Sync on changed files: the changed files of a watched folder are read again for every column, as a re-run, verified answers kept; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **copy**: [legal-review-table.duplicate.r.what-is-copied-and-what-is-not](../part-10-review-tables/legal-review-table/duplicate.md) · What a copy carries over (decided).
- **deleted-link**: [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- **empty-input**: [legal-review-column.add.r.the-prompt-is-required](../part-10-review-tables/legal-review-column/add.md) · The prompt is required (decided).
- **fewer-than-5-rows**: [legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole](../part-10-review-tables/legal-review-column/preview.md) · A table of 5 rows or fewer is read whole, and Run only takes the tag off (decided).
- **lands-where**: [legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order](../part-10-review-tables/legal-review-column/preview.md) · Preview adds the column tagged Preview and reads 5 documents (decided).
- **lost-answer**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **numeric-range**: [legal-review-column.add.r.at-100-columns-it-is-refused](../part-10-review-tables/legal-review-column/add.md) · A 101st column is refused (decided).
- **outside**: n/a, a preview saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: [legal-review-table.r.preview-reads-the-first-5-in-the-current-order](../part-10-review-tables/legal-review-table/00-about.md) · A preview reads the first 5 documents in the current order (decided).
- **same-time**: [legal-review-column.add.x.governing-law-twice](../part-10-review-tables/legal-review-column/add.md). Given Supplier renewals has a Governing law column; Grace and Matt each have the card open with the name Governing law. When Matt presses Add, and a moment later Grace presses Add. Then Matt's column is added; Grace's card stays open with her prompt, and the message reads "Governing law is already a column in this table. Give this one another name.".
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, a preview column waits for Run, Preview again or Discard with no time limit; nothing runs on a clock.
- **who-may**: [legal-review-column.add.r.owner-edit-legal-admin-add-column](../part-10-review-tables/legal-review-column/add.md) · Who may add a column from the card (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-column.r.column-read-after-columns-mentions-column](../part-10-review-tables/legal-review-column/00-about.md) · A column is read after the columns it mentions, and never mentions itself (decided).
- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (decided).
- [legal-review-table.r.preview-reads-the-first-5-in-the-current-order](../part-10-review-tables/legal-review-table/00-about.md) · A preview reads the first 5 documents in the current order (decided).
- [legal-review-table.duplicate.r.what-is-copied-and-what-is-not](../part-10-review-tables/legal-review-table/duplicate.md) · What a copy carries over (decided).
- [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- [legal-review-column.add.r.the-prompt-is-required](../part-10-review-tables/legal-review-column/add.md) · The prompt is required (decided).
- [legal-review-column.add.r.at-100-columns-it-is-refused](../part-10-review-tables/legal-review-column/add.md) · A 101st column is refused (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- [legal-review-column.add.r.owner-edit-legal-admin-add-column](../part-10-review-tables/legal-review-column/add.md) · Who may add a column from the card (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-column-a-preview-of-a-small-table](../part-10-review-tables/legal-review-column/preview.md) (two-way door, answered): A table has 5 rows or fewer, and a person previews a column. What happens? If no answer: the preview reads every row, the column stays tagged Preview, and Run has nothing left to read, so it only takes the tag off.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
