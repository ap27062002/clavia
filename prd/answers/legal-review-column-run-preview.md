---
id: book.answer-legal-review-column-run-preview
kind: generated
title: What happens when someone does this: Run a preview column on the rest of the documents
status: generated
---

# What happens when: Run a preview column on the rest of the documents

Action `legal-review-column.run-preview`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/run-preview.md](../part-10-review-tables/legal-review-column/run-preview.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Run, after a preview" on Column card: Add column, or Edit column (ours: the card's footer, after a preview, in Preview's place beside Preview); "Run all, in N columns in preview · Discard · Run all" on The review table (ours: the toolbar's box, after Discard); "Run (Read the other N documents for <name>)" on The review table (ours: under each preview column, after the last previewed row).
- **Where the code starts it:** `screen.review-column-card.run`, `screen.review-table.run-under-preview`, `screen.review-table.preview-box-run-all`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-reading.l.columns → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A preview column (legal-review-column.preview) is run on the rest of the table from three places:
**Run** in the column card's footer after a preview, the **Run** button under the preview column after
its last previewed row, or **Run all** in the toolbar's preview box, which runs every preview column of
the table. Run keeps the 5 answers already read, takes the Preview tag off, and reads the other rows; the
column then fills in as any new column does. Who may: legal-review-table.c.may-change-columns. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/run-preview.md](../part-10-review-tables/legal-review-column/run-preview.md))

## 2. Rules it follows

#### legal-review-column.run-preview.r.run-keeps-the-5-and-reads-the-rest · Run keeps the 5 answers and reads the other rows
**When** a person presses **Run** for a preview column, in its card or under the column, **the system shall** keep the answers of the 5 rows already read, take the Preview tag off so the column is on every document, start a reading of the column for every other row, show the progress in its header, and when that reading ends show legal-review-column.add.t.filled-in.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.run-preview.x.grace-runs-cap-amount: Given Cap amount is a preview column of Supplier renewals (54 rows), read for its first 5 rows. When Grace hovers the Run button under it, then presses it. Then the hover read "Read the other 49 documents for Cap amount"; the Preview tag goes, the 5 answers stay as they were, and the header shows "5 of 54" rising as the other 49 are read; when the last is read the message reads "Cap amount is filled in for every document."; read back: Grace reloads the table; Cap amount has 54 answers and no Preview tag, and the toolbar has no preview box.
- Example legal-review-column.run-preview.x.lena-has-no-run: Given Cap amount is a preview column; Lena has Review. When Lena looks under Cap amount and at the toolbar, and sends a run straight to the server. Then she sees no Run button and no preview box, only the "···" cells; her run is refused, and Cap amount stays a preview.

#### legal-review-column.run-preview.r.a-run-button-under-each-preview-column · A Run button under each preview column
**While** a column is in preview, **the system shall** show a **Run** button under it, after the last previewed row, whose hover reads "Read the other N documents for <name>", N being the rows not yet read.
- Status: decided.
- Example legal-review-column.run-preview.x.grace-runs-cap-amount: Given Cap amount is a preview column of Supplier renewals (54 rows), read for its first 5 rows. When Grace hovers the Run button under it, then presses it. Then the hover read "Read the other 49 documents for Cap amount"; the Preview tag goes, the 5 answers stay as they were, and the header shows "5 of 54" rising as the other 49 are read; when the last is read the message reads "Cap amount is filled in for every document."; read back: Grace reloads the table; Cap amount has 54 answers and no Preview tag, and the toolbar has no preview box.

#### legal-review-column.run-preview.r.run-all-reads-the-rest-for-each · Run all runs every preview column
**When** a person presses **Run all** in the toolbar's preview box, **the system shall** run every preview column of the table as Run does for one (legal-review-column.run-preview.r.run-keeps-the-5-and-reads-the-rest), in one reading, and take the box away.
- Status: decided.
- Example legal-review-column.run-preview.x.matt-runs-all-three: Given the toolbar box reads "3 columns in preview · Discard · Run all". When Matt presses Run all. Then the box goes, the three columns lose their Preview tag, and one reading reads the other rows for all three; read back: Grace opens the table later; the three columns are filled in for every document.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. A reading that waits or runs goes on; the reading this action starts for the column waits its turn.
  - Rule [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) (decided): **While** another reading of the same table runs (legal-review-reading.c.another-runs-on-the-table), **when** a reading starts, **the system shall** make it wait, and say Waiting for the current reading to finish where its reading row would be; a reading of another table runs at once.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, a run copies nothing.
- **deleted-link**: [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md). Open question: Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens?
- **empty-input**: n/a, Run takes no input; it acts on the preview column it sits under, or on every preview column for Run all.
- **outside**: n/a, a run saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: n/a, a run reads one table's rows, at most 10,000 (legal-review-table.r.at-most-10000-documents), and never a list that pages.
- **same-time**: [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md). Open question: Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens?
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, Run takes effect when pressed; nothing waits on a clock.
- **who-may**: [legal-review-column.run-preview.r.run-keeps-the-5-and-reads-the-rest](../part-10-review-tables/legal-review-column/run-preview.md) · Run keeps the 5 answers and reads the other rows (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md) (two-way door, open): Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens? If no answer: the later save wins, and the other sees the change live; a change sent for a column already removed is refused and the person sees the table as it now is.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
