---
id: book.answer-legal-review-column-remove
kind: generated
title: What happens when someone does this: Remove a column and its answers, after asking
status: generated
---

# What happens when: Remove a column and its answers, after asking

Action `legal-review-column.remove`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/remove.md](../part-10-review-tables/legal-review-column/remove.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Remove column, under Remove <name>?" on Remove column dialog (ours: the dialog's footer, last); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the action Rename, move, remove or change a column by asking the chat.
- **Where the code starts it:** `screen.review-remove-column-dialog.remove`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 15 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-answer.l.column → cascade; legal-review-column.l.mentions → clear; legal-review-reading.l.columns → unknown; legal-review-view.l.filter-columns → unknown; legal-review-view.l.hidden-columns → unknown; legal-review-view.l.sort-column → unknown; legal-review-view.l.width-columns → unknown; legal-review-answer.l.column → cascade; legal-review-column.l.mentions → clear; legal-review-reading.l.columns → unknown; legal-review-view.l.filter-columns → unknown; legal-review-view.l.hidden-columns → unknown; legal-review-view.l.sort-column → unknown; legal-review-view.l.width-columns → unknown. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

**Remove** on a column's menu, for the owner, Edit people and Legal Admins, opens a dialog that says what
goes: the column and all its answers in this table, verified ones included; the documents are not
changed. When other columns mention it, the dialog names them: their answers stay, and the mention
becomes plain text. **Remove column** removes it, and the message "<name> removed." comes with Undo for
10 seconds, which puts the column back with its answers. Asked in the chat, Clavia asks with a confirm
card first (legal-review-column.change-from-chat). Remove on a column still in preview takes the preview
instead (legal-review-column.discard-preview). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/remove.md](../part-10-review-tables/legal-review-column/remove.md))

## 2. Rules it follows

#### legal-review-column.remove.r.asks-first-and-says-what-goes · Remove asks first and says what goes
**When** the owner, an Edit person or a Legal Admin picks **Remove** on a column's menu, **the system shall** ask legal-review-column.remove.t.remove-ask, with **Cancel** and **Remove column**; Cancel changes nothing, and Remove column takes the column and all its answers, verified ones included, out of the table, leaves the documents as they are, and shows legal-review-column.remove.t.removed.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.remove.x.grace-removes-audit-rights: Given Audit rights has 54 answers, 9 of them verified; no column mentions it. When Grace picks Remove on its menu, presses Cancel, picks Remove again and presses Remove column. Then the ask read "Remove Audit rights?" and "This removes the column and its 54 answers from this table, verified ones included. The documents are not changed."; Cancel left the column as it was; the column and its 54 answers go, and the message reads "Audit rights removed." with Undo; read back: Matt reloads the table after 10 seconds; there is no Audit rights column, and the 54 documents open as before.
- Example legal-review-column.remove.x.lena-has-no-remove: Given Lena has Review on Supplier renewals. When Lena opens Audit rights' menu, and sends a remove straight to the server. Then the menu has no Remove; the remove is refused, and the column stays with its answers.

#### legal-review-column.remove.r.a-mention-becomes-plain-text · A mention of a removed column becomes plain text
**When** a column that other columns mention is removed, **the system shall** add to the ask legal-review-column.remove.t.mention-note for each of them, and on Remove column turn each mention into the column's name as plain text, leaving those columns' answers as they are, with no re-run.
- Status: decided.
- Example legal-review-column.remove.x.removing-notice-period: Given Notice deadline's prompt is "The last day to give notice: @Renewal date minus @Notice period."; its 54 answers are read. When Grace removes Notice period. Then the ask added "Notice deadline uses this column in its prompt. Its answers stay as they are, and the mention becomes plain text."; Notice deadline's prompt reads "@Renewal date minus Notice period", with Notice period as plain words, and its 54 answers are not read again; read back: Grace opens Edit column on Notice deadline; it mentions only Renewal date.

#### legal-review-column.remove.r.undo-puts-the-column-back · Undo puts the column back with its answers
**When** a person presses **Undo** on legal-review-column.remove.t.removed within its 10 seconds (legal-review-table.r.undo-stays-10-seconds), **the system shall** put the column back in its place with all its answers as they were, their review states, history and comments with them.
- Status: decided; open: q.legal-review-column-undo-and-the-mentions.
- Example legal-review-column.remove.x.grace-undoes: Given Grace has just removed Audit rights, whose 9 verified answers had comments. When she presses Undo 4 seconds later. Then Audit rights is back in its place with its 54 answers, the 9 still verified, with their comments and history; read back: Matt reloads the table; Audit rights is there as it was.

## 3. What happens to linked things

### Links this action changes

- **legal-review-answer.l.column** (legal-review-answer → legal-review-column): **cascade**. Every answer of the column goes with it, verified ones included, with their comments and history; Undo puts them back.
  - Rule [legal-review-column.remove.r.asks-first-and-says-what-goes](../part-10-review-tables/legal-review-column/remove.md) · Remove asks first and says what goes (its words are above).
- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **clear**. Each column that mentions the removed one keeps its name as plain text; its answers stay.
  - Rule [legal-review-column.remove.r.a-mention-becomes-plain-text](../part-10-review-tables/legal-review-column/remove.md) · A mention of a removed column becomes plain text (its words are above).
- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **unknown**. A reading that waits or runs with the column still to read.
  - Not decided: [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md). Open question: A column or a row a reading has not finished is removed while the reading runs. What happens to the reading?
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **unknown**. A person's filter rule on the removed column.
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **legal-review-view.l.hidden-columns** (legal-review-view → legal-review-column): **unknown**. A person who hid the removed column, and their count of hidden columns.
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **unknown**. A person sorted by the removed column.
  - Not decided: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **legal-review-view.l.width-columns** (legal-review-view → legal-review-column): **unknown**. A width a person kept for the removed column.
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
- **confirm-first**: [legal-review-column.remove.r.asks-first-and-says-what-goes](../part-10-review-tables/legal-review-column/remove.md) · Remove asks first and says what goes (decided).
- **copy**: n/a, a remove copies nothing; a template saved earlier keeps its own copy of the column.
- **deleted-link**: [legal-review-column.remove.r.a-mention-becomes-plain-text](../part-10-review-tables/legal-review-column/remove.md) · A mention of a removed column becomes plain text (decided).
- **empty-input**: n/a, a remove takes no input; it acts on the column whose menu was opened.
- **numeric-range**: [legal-review-column.remove.r.undo-puts-the-column-back](../part-10-review-tables/legal-review-column/remove.md) · Undo puts the column back with its answers (decided; open: q.legal-review-column-undo-and-the-mentions).
- **outside**: n/a, a remove changes only the table and sends nothing out.
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: n/a, a remove reads one column's answers and the table's other columns, at most 10,000 rows (legal-review-table.r.at-most-10000-documents).
- **same-time**: [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md). Open question: Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens?
- **server-check**: [legal-review-column.remove.r.asks-first-and-says-what-goes](../part-10-review-tables/legal-review-column/remove.md) · Remove asks first and says what goes (decided).
- **time**: [legal-review-column.remove.r.undo-puts-the-column-back](../part-10-review-tables/legal-review-column/remove.md) · Undo puts the column back with its answers (decided; open: q.legal-review-column-undo-and-the-mentions).
- **who-may**: [legal-review-column.remove.r.asks-first-and-says-what-goes](../part-10-review-tables/legal-review-column/remove.md) · Remove asks first and says what goes (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-column-undo-and-the-mentions](../part-10-review-tables/legal-review-column/remove.md) (two-way door, open): A removed column was mentioned by other columns, whose mentions turned to plain text. Does Undo turn them back into mentions? If no answer: yes: Undo puts the prompts back as they were, mentions included.
- [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md) (two-way door, open): A column or a row a reading has not finished is removed while the reading runs. What happens to the reading? If no answer: the removed cells leave the reading and its total drops; the rest goes on.
- [q.legal-review-table-two-people-change-columns](../part-10-review-tables/legal-review-column/move.md) (two-way door, open): Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens? If no answer: the later save wins, and the other sees the change live; a change sent for a column already removed is refused and the person sees the table as it now is.
- [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? If no answer: the column leaves every view: its width and hidden mark go, a sort on it is cleared back to the table's own order, and filter rules on it are dropped.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
