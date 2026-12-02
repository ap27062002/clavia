---
id: book.answer-legal-review-column-move
kind: generated
title: What happens when someone does this: Move a column to another place in the table
status: generated
---

# What happens when: Move a column to another place in the table

Action `legal-review-column.move`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/move.md](../part-10-review-tables/legal-review-column/move.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Move left" on Column menu (ours: the column menu, after Filter); "Move right" on Column menu (ours: the column menu, after Move left); "no words: a header dragged to another place" on The review table (ours: the grid's header row); the action Rename, move, remove or change a column by asking the chat.
- **Where the code starts it:** `screen.review-table.column-drag`, `screen.review-column-menu.move-left`, `screen.review-column-menu.move-right`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-reading.l.columns → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin drags a column's header to another place, or uses **Move
left** and **Move right** on the column's menu, the keyboard way. Asked in the chat ("move Notice
deadline after Renewal date"), Clavia moves it too (legal-review-column.change-from-chat). The order of
the columns is the table's, the same for everyone on it; widths, hidden columns and sort stay each
person's own (legal-review-view). The Name column stays first. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/move.md](../part-10-review-tables/legal-review-column/move.md))

## 2. Rules it follows

#### legal-review-column.move.r.the-order-is-the-same-for-everyone · One order of columns for everyone
**When** the owner, an Edit person or a Legal Admin moves a column, **the system shall** save its new place in the table's one order of columns, shift the columns between its old and new places by one, and show the new order to everyone on the table at once; the headers of Review and View people cannot be dragged.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.move.x.grace-drags-the-deadline: Given the columns read Renewal date, Notice period, Governing law, Notice deadline; Matt has the table open. When Grace drags Notice deadline's header to between Notice period and Governing law. Then the columns read Renewal date, Notice period, Notice deadline, Governing law, for Grace and, without a reload, for Matt; read back: Lena opens the table later; she sees the same new order.
- Example legal-review-column.move.x.lena-cannot-drag: Given Lena has Review on Supplier renewals. When Lena tries to drag a header, opens its menu, and sends a move straight to the server. Then the header does not move, the menu has no Move left or Move right, and the move is refused.

#### legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins · Two people change the same columns at once: the later save wins
**When** two people move, rename, edit, run, preview again, discard or remove the same columns a moment apart, **the system shall** save each change as it lands, so the later save wins, show the result live to both, and refuse a change sent for a column already removed, showing that person the table as it now is.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.move.x.grace-and-matt-at-once: Given Grace and Matt both have Edit on Supplier renewals and both have it open. When Grace drags Notice deadline before Renewal date while Matt, a moment later, removes Notice deadline; then Grace renames Notice deadline from the menu she had open. Then Matt's remove is the later save: Notice deadline leaves both screens live; Grace's rename is refused, and she sees the table as it now is, without Notice deadline; read back: both reload; the table has no Notice deadline column.

#### legal-review-column.move.r.move-left-and-right-from-the-menu · Move left and Move right, the keyboard way
**When** a person picks **Move left** or **Move right** on a column's menu, **the system shall** swap the column with the one beside it on that side; Move left is off on the first column after Name, and Move right on the last.
- Status: decided.
- Example legal-review-column.move.x.matt-moves-left-twice: Given the columns read Renewal date, Notice period, Governing law. When Matt opens Governing law's menu with the keyboard, picks Move left, then opens it again and picks Move left. Then the columns read Governing law, Renewal date, Notice period; on the third opening Move left is off; read back: Matt reloads the table; the order is the new one.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. A reading that still runs on the column: it goes on to its end; the move changes only the header.
  - Rule [legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs](../part-10-review-tables/legal-review-reading/00-about.md) (decided): **When** a column is edited, renamed or moved while a reading of it still runs (it is being filled in, or a preview's 5 rows are read), **the system shall** let that reading go on to its end with the prompt it started with; the re-run an edit starts then waits its turn and reads the column again; a rename or a move changes only the header.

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
- **copy**: n/a, a move copies nothing.
- **deleted-link**: [legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins](../part-10-review-tables/legal-review-column/move.md) · Two people change the same columns at once: the later save wins (decided).
- **empty-input**: n/a, a move takes no typed input; a drop back on the column's own place changes nothing.
- **numeric-range**: [legal-review-column.move.r.move-left-and-right-from-the-menu](../part-10-review-tables/legal-review-column/move.md) · Move left and Move right, the keyboard way (decided).
- **outside**: n/a, a move saves inside the app and sends nothing out.
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: n/a, a move reads one table's columns, at most 100 (legal-review-table.r.at-most-100-columns).
- **same-time**: [legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins](../part-10-review-tables/legal-review-column/move.md) · Two people change the same columns at once: the later save wins (decided).
- **server-check**: [legal-review-column.move.r.the-order-is-the-same-for-everyone](../part-10-review-tables/legal-review-column/move.md) · One order of columns for everyone (decided).
- **time**: n/a, a move takes effect when the header is dropped or the menu item picked.
- **who-may**: [legal-review-column.move.r.the-order-is-the-same-for-everyone](../part-10-review-tables/legal-review-column/move.md) · One order of columns for everyone (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs](../part-10-review-tables/legal-review-reading/00-about.md) · A column changed while it is read: the reading finishes, then the re-run (decided).
- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md) (two-way door, answered): Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens? If no answer: the later save wins, and the other sees the change live; a change sent for a column already removed is refused and the person sees the table as it now is.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
