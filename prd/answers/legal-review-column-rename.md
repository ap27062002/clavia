---
id: book.answer-legal-review-column-rename
kind: generated
title: What happens when someone does this: Rename a column, and every mention of it
status: generated
---

# What happens when: Rename a column, and every mention of it

Action `legal-review-column.rename`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/rename.md](../part-10-review-tables/legal-review-column/rename.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Column name (for example Liability cap)" on Column card: Add column, or Edit column (ours: the card, first box; in Edit column, a changed name saved with Save renames the column); the action Edit a column's prompt, type or options, and re-run it; the action Rename, move, remove or change a column by asking the chat.
- **Where the code starts it:** `screen.review-column-card.name`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-column.l.mentions → keep; legal-review-reading.l.columns → unknown. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A column is renamed by changing its name in Edit column and pressing Save (Save and re-run when the
prompt, type or options changed too, legal-review-column.edit), or by asking Clavia in the chat
("rename Notice deadline to Exit date", legal-review-column.change-from-chat). The new name shows in the
header, and every prompt that mentions the column shows the new name, since a mention holds the column
and not its words (legal-review-column.r.a-mention-uses-the-same-rows-answer). Answers are not read again
for a rename. Who may: legal-review-table.c.may-change-columns.
Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/rename.md](../part-10-review-tables/legal-review-column/rename.md))

## 2. Rules it follows

#### legal-review-column.rename.r.renaming-renames-the-mention · A rename renames every mention
**When** a column is renamed, **the system shall** show the new name in its header and in every prompt of the table that mentions it, at once, read no answer again, and keep each mention on the same column.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.rename.x.renewal-date-becomes-end-date: Given Notice deadline's prompt is "The last day to give notice: @Renewal date minus @Notice period.". When Grace opens Edit column on Renewal date, changes the name to End date and presses Save. Then the header reads End date, and Notice deadline's prompt reads @End date minus @Notice period; no answer is read again; the message reads "Column saved"; read back: Matt opens Edit column on Notice deadline later; its prompt mentions @End date.
- Example legal-review-column.rename.x.nina-cannot-rename: Given Nina has View on Supplier renewals. When Nina sends a rename of Renewal date straight to the server. Then the rename is refused, and the header still reads Renewal date.

#### legal-review-column.rename.r.a-taken-or-empty-name · A name the table has, or no name
**If** the new name is already another column's name in the table (legal-review-column.add.r.a-name-already-in-the-table-is-refused), **then the system shall** save no rename, keep the old name and show legal-review-column.add.t.name-taken; a name left empty keeps the old one (q.legal-review-column-rename-to-nothing).
- Status: unknown; open: q.legal-review-column-rename-to-nothing.
- Example legal-review-column.rename.x.two-governing-laws: Given the table has Governing law and Law. When Grace renames Law to Governing law, then clears the name of Law and presses Save. Then the first is refused with "Governing law is already a column in this table. Give this one another name."; after the second the header still reads Law.
- Example legal-review-column.rename.x.renewal-date-becomes-end-date: Given Notice deadline's prompt is "The last day to give notice: @Renewal date minus @Notice period.". When Grace opens Edit column on Renewal date, changes the name to End date and presses Save. Then the header reads End date, and Notice deadline's prompt reads @End date minus @Notice period; no answer is read again; the message reads "Column saved"; read back: Matt opens Edit column on Notice deadline later; its prompt mentions @End date.

## 3. What happens to linked things

### Links this action changes

- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **keep**. Each column that mentions the renamed one keeps the mention, which now reads the new name; its answers are not read again.
  - Rule [legal-review-column.rename.r.renaming-renames-the-mention](../part-10-review-tables/legal-review-column/rename.md) · A rename renames every mention (its words are above).
- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **unknown**. A reading that still runs on the column goes on or not.
  - Not decided: [q.legal-review-column-changed-while-read](../part-10-review-tables/legal-review-column/edit.md). Open question: A column is edited, renamed or moved while a reading of it still runs (it is being filled in, or a preview's 5 rows are read). What happens to that reading?

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-column.rename.r.a-taken-or-empty-name](../part-10-review-tables/legal-review-column/rename.md) · A name the table has, or no name (unknown; open: q.legal-review-column-rename-to-nothing).
- **call-fails**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, a rename copies nothing.
- **deleted-link**: [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md). Open question: Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens?
- **empty-input**: [legal-review-column.rename.r.a-taken-or-empty-name](../part-10-review-tables/legal-review-column/rename.md) · A name the table has, or no name (unknown; open: q.legal-review-column-rename-to-nothing).
- **outside**: n/a, a rename saves inside the app and sends nothing out.
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: n/a, a rename reads one table's columns, at most 100 (legal-review-table.r.at-most-100-columns).
- **same-time**: [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md). Open question: Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens?
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, the rename takes effect when saved.
- **who-may**: [legal-review-column.rename.r.renaming-renames-the-mention](../part-10-review-tables/legal-review-column/rename.md) · A rename renames every mention (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-column-changed-while-read](../part-10-review-tables/legal-review-column/edit.md) (two-way door, open): A column is edited, renamed or moved while a reading of it still runs (it is being filled in, or a preview's 5 rows are read). What happens to that reading? If no answer: it goes on to its end with the prompt it started with; the re-run of an edit then waits its turn and reads the column again; a rename or a move changes only the header.
- [q.legal-review-column-rename-to-nothing](../part-10-review-tables/legal-review-column/rename.md) (two-way door, open): In Edit column, the person clears a column's name and saves. What happens? If no answer: the old name stays, as an empty table name keeps the old one.
- [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md) (two-way door, open): Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens? If no answer: the later save wins, and the other sees the change live; a change sent for a column already removed is refused and the person sees the table as it now is.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
