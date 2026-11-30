---
id: book.answer-legal-review-column-discard-preview
kind: generated
title: What happens when someone does this: Discard a preview column, or every preview column
status: generated
---

# What happens when: Discard a preview column, or every preview column

Action `legal-review-column.discard-preview`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/discard-preview.md](../part-10-review-tables/legal-review-column/discard-preview.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "× Close; on a preview column it removes the preview column and its answers" on Column card: Add column, or Edit column (ours: the card's title row: Add column, or Edit column); "Remove; on a column not in preview it opens screen.review-remove-column-dialog first, and on a preview column it removes the preview at once (Removed the preview of <name>)" on Column menu (ours: the column menu, last); "Discard, in N columns in preview · Discard · Run all; off while the 5 are read" on The review table (ours: the toolbar's box, after the space, while columns are in preview).
- **Where the code starts it:** `screen.review-table.preview-box-discard`, `screen.review-column-card.close`, `screen.review-column-menu.remove`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 15 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-answer.l.column → cascade; legal-review-column.l.mentions → clear; legal-review-reading.l.columns → unknown; legal-review-view.l.filter-columns → unknown; legal-review-view.l.hidden-columns → unknown; legal-review-view.l.sort-column → unknown; legal-review-view.l.width-columns → unknown; legal-review-answer.l.column → cascade; legal-review-column.l.mentions → clear; legal-review-reading.l.columns → unknown; legal-review-view.l.filter-columns → unknown; legal-review-view.l.hidden-columns → unknown; legal-review-view.l.sort-column → unknown; legal-review-view.l.width-columns → unknown. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A preview column is taken out of the table with its answers in three ways: **Discard** in the toolbar's
preview box takes every preview column; × on the column card after a preview, and **Remove** on a
preview column's menu, take that one. The column and its 5 answers are gone; the documents are not
changed. A column that is no longer a preview is removed with legal-review-column.remove instead. Who may:
legal-review-table.c.may-change-columns. Nothing of
it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/discard-preview.md](../part-10-review-tables/legal-review-column/discard-preview.md))

## 2. Rules it follows

#### legal-review-column.discard-preview.r.discard-removes-every-preview-column · Discard takes every preview column and its answers
**When** a person presses **Discard** in the toolbar's preview box, **the system shall** take every preview column of the table out with its answers, take the box away, and show legal-review-column.discard-preview.t.discarded; **while** the 5 rows are still being read, Discard is off.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.discard-preview.x.matt-discards-three: Given the toolbar box reads "Previewing 3 columns…", then "3 columns in preview · Discard · Run all". When Matt tries Discard while the box reads Previewing, then presses it once the box changes. Then Discard was off while the 5 rows were read; the three columns and their answers go, the box goes, and the message reads "Discarded the preview"; read back: Matt reloads the table; none of the three columns is there, and the documents' other answers are as they were.
- Example legal-review-column.discard-preview.x.lena-cannot-discard: Given Cap amount is a preview column; Lena has Review. When Lena opens Cap amount's menu and sends a discard straight to the server. Then the menu has no Remove, and no preview box shows to her; the discard is refused, and Cap amount stays a preview.

#### legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu · One preview column goes from its menu or its card
**When** a person presses **Remove** on a preview column's menu, or × on the column card after a preview, **the system shall** take that preview column out with its answers, leave every other preview column as it is, and show legal-review-column.discard-preview.t.removed-the-preview.
- Status: decided.
- Example legal-review-column.discard-preview.x.grace-removes-one-preview: Given Cap amount and Governing law are preview columns. When Grace presses Remove on Cap amount's menu. Then Cap amount and its 5 answers go; Governing law stays a preview, and the box reads "1 columns in preview · Discard · Run all"; the message reads "Removed the preview of Cap amount"; read back: Grace reloads the table; only Governing law is in preview.

## 3. What happens to linked things

### Links this action changes

- **legal-review-answer.l.column** (legal-review-answer → legal-review-column): **cascade**. The 5 answers of each preview column go with it, with their history and comments, as a remove takes a column's answers.
  - Rule [legal-review-column.remove.r.asks-first-and-says-what-goes](../part-10-review-tables/legal-review-column/remove.md) (decided): **When** the owner, an Edit person or a Legal Admin picks **Remove** on a column's menu, **the system shall** ask legal-review-column.remove.t.remove-ask, with **Cancel** and **Remove column**; Cancel changes nothing, and Remove column takes the column and all its answers, verified ones included, out of the table, leaves the documents as they are, and shows legal-review-column.remove.t.removed.
- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **clear**. A column whose prompt mentions the preview column keeps the words of the mention as plain text, as a remove leaves it.
  - Rule [legal-review-column.remove.r.a-mention-becomes-plain-text](../part-10-review-tables/legal-review-column/remove.md) (decided): **When** a column that other columns mention is removed, **the system shall** add to the ask legal-review-column.remove.t.mention-note for each of them, and on Remove column turn each mention into the column's name as plain text, leaving those columns' answers as they are, with no re-run.
- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **unknown**. A reading that still has the column to read; Discard is off then, but × and Remove are not said.
  - Not decided: [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md). Open question: A column or a row a reading has not finished is removed while the reading runs. What happens to the reading?
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **unknown**. A person's filter rule on the preview column.
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **legal-review-view.l.hidden-columns** (legal-review-view → legal-review-column): **unknown**. A person who hid the preview column.
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **unknown**. A person sorted by the preview column.
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **legal-review-view.l.width-columns** (legal-review-view → legal-review-column): **unknown**. A width a person kept for the preview column.
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?

### Things that point at this legal-review-column, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-review-answer.l.column** (legal-review-answer stores it at planned column id on the answer): **cascade**. Home: [legal-review-answer.l.column](../part-10-review-tables/legal-review-answer/00-about.md).
  - Rule [legal-review-column.remove.r.asks-first-and-says-what-goes](../part-10-review-tables/legal-review-column/remove.md) · Remove asks first and says what goes (its words are above).
  - **legal-review-comment.l.answer** (legal-review-comment stores it at planned answer id on the thread): n/a, an answer is never deleted on its own; it goes with its row or column, and its threads go with it (legal-review-answer.keep.with-its-row-and-column).
- **legal-review-column.l.mentions** (legal-review-column stores it at `mentionedColumns[]`): **clear**. Home: [legal-review-column.l.mentions](../part-10-review-tables/legal-review-column/00-about.md).
  - Rule [legal-review-column.remove.r.a-mention-becomes-plain-text](../part-10-review-tables/legal-review-column/remove.md) · A mention of a removed column becomes plain text (its words are above).
- **legal-review-reading.l.columns** (legal-review-reading stores it at planned `columns[]` column ids): **unknown**. Home: [legal-review-reading.l.columns](../part-10-review-tables/legal-review-reading/00-about.md).
  - Not decided: [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md). Open question: A column or a row a reading has not finished is removed while the reading runs. What happens to the reading?
- **legal-review-view.l.filter-columns** (legal-review-view stores it at `filters[].field`): **unknown**. Home: [legal-review-view.l.filter-columns](../part-10-review-tables/legal-review-view/00-about.md).
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **legal-review-view.l.hidden-columns** (legal-review-view stores it at `hiddenColumns[]`): **unknown**. Home: [legal-review-view.l.hidden-columns](../part-10-review-tables/legal-review-view/00-about.md).
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **legal-review-view.l.sort-column** (legal-review-view stores it at `sort.column`): **unknown**. Home: [legal-review-view.l.sort-column](../part-10-review-tables/legal-review-view/00-about.md).
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **legal-review-view.l.width-columns** (legal-review-view stores it at `widths` keys): **unknown**. Home: [legal-review-view.l.width-columns](../part-10-review-tables/legal-review-view/00-about.md).
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **confirm-first**: [q.legal-review-column-a-discard-asks-first](../part-10-review-tables/legal-review-column/discard-preview.md). Open question: Does discarding a preview ask first, and does its message have Undo? The request gives Discarded the preview and Removed the preview of <name> with no ask and no Undo.
- **copy**: n/a, a discard copies nothing.
- **deleted-link**: [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md). Open question: Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens?
- **empty-input**: n/a, a discard takes no input; it acts on the preview columns it is pressed for.
- **input-while-busy**: [legal-review-column.discard-preview.r.discard-removes-every-preview-column](../part-10-review-tables/legal-review-column/discard-preview.md) · Discard takes every preview column and its answers (decided).
- **outside**: n/a, a discard changes only the table and sends nothing out.
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: n/a, a discard reads one table's preview columns, at most 100 (legal-review-table.r.at-most-100-columns).
- **same-time**: [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md). Open question: Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens?
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, the discard takes effect when pressed, and its message has no Undo.
- **who-may**: [legal-review-column.discard-preview.r.discard-removes-every-preview-column](../part-10-review-tables/legal-review-column/discard-preview.md) · Discard takes every preview column and its answers (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-column.remove.r.asks-first-and-says-what-goes](../part-10-review-tables/legal-review-column/remove.md) · Remove asks first and says what goes (decided).
- [legal-review-column.remove.r.a-mention-becomes-plain-text](../part-10-review-tables/legal-review-column/remove.md) · A mention of a removed column becomes plain text (decided).
- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-discard-asks-first](../part-10-review-tables/legal-review-column/discard-preview.md) (two-way door, open): Does discarding a preview ask first, and does its message have Undo? The request gives Discarded the preview and Removed the preview of <name> with no ask and no Undo. If no answer: no ask and no Undo: only 5 answers per column are lost, and Preview reads them again.
- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-column-discard-while-the-5-are-read](../part-10-review-tables/legal-review-column/discard-preview.md) (two-way door, open): While a preview's 5 rows are still being read, are × on the card and Remove on the column's menu off, as Discard is? If no answer: yes: every way to discard a preview is off until its 5 rows are read.
- [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md) (two-way door, open): A column or a row a reading has not finished is removed while the reading runs. What happens to the reading? If no answer: the removed cells leave the reading and its total drops; the rest goes on.
- [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md) (two-way door, open): Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens? If no answer: the later save wins, and the other sees the change live; a change sent for a column already removed is refused and the person sees the table as it now is.
- [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? If no answer: the column leaves every view: its width and hidden mark go, a sort on it is cleared back to the table's own order, and filter rules on it are dropped.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
