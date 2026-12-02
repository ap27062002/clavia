---
id: book.answer-legal-review-column-remove
kind: generated
title: What happens when someone does this: Delete a column and its answers, with Undo
status: generated
---

# What happens when: Delete a column and its answers, with Undo

Action `legal-review-column.remove`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/remove.md](../part-10-review-tables/legal-review-column/remove.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Delete column, on a column not in preview; it deletes the column at once, with Undo" on Column menu (ours: the column menu, last); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the action Rename, move, remove or change a column by asking the chat.
- **Where the code starts it:** `screen.review-column-menu.remove`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 15 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-answer.l.column → cascade; legal-review-column.l.mentions → clear; legal-review-reading.l.columns → clear; legal-review-view.l.filter-columns → clear; legal-review-view.l.hidden-columns → clear; legal-review-view.l.sort-column → clear; legal-review-view.l.width-columns → clear; legal-review-answer.l.column → cascade; legal-review-column.l.mentions → clear; legal-review-reading.l.columns → clear; legal-review-view.l.filter-columns → clear; legal-review-view.l.hidden-columns → clear; legal-review-view.l.sort-column → clear; legal-review-view.l.width-columns → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

**Delete column** on a column's menu, for the owner, Edit people and Legal Admins, takes the column and
all its answers in this table out at once, verified ones included; the documents are not changed. It no
longer asks first (dec.2026-12-02.rows-and-columns-go-at-once-with-undo). The message "<name> removed."
comes with Undo for 10 seconds, which puts the column back with its answers. When other columns mention it,
the mention becomes plain text, and Undo turns it back. Asked in the chat, Clavia still asks with a confirm
card first (legal-review-column.change-from-chat). Delete column on a column still in preview takes the preview
instead (legal-review-column.discard-preview). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/remove.md](../part-10-review-tables/legal-review-column/remove.md))

## 2. Rules it follows

#### legal-review-column.remove.r.goes-at-once-with-undo · Delete column on the column menu takes the column out at once, with Undo
**When** the owner, an Edit person or a Legal Admin picks **Delete column** on a column's menu, **the system shall** at once, without asking, take the column and all its answers, verified ones included, out of the table, leave the documents as they are, and show legal-review-column.remove.t.removed with Undo for 10 seconds.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.remove.x.grace-removes-audit-rights: Given Audit rights has 54 answers, 9 of them verified; no column mentions it. When Grace picks Delete column on its menu. Then no ask shows; the column and its 54 answers go at once, and the message reads "Audit rights removed." with Undo; read back: Matt reloads the table after 10 seconds; there is no Audit rights column, and the 54 documents open as before.
- Example legal-review-column.remove.x.lena-has-no-remove: Given Lena has Review on Supplier renewals. When Lena opens Audit rights' menu, and sends a remove straight to the server. Then the menu has no Delete column; the remove is refused, and the column stays with its answers.

#### legal-review-column.remove.r.a-mention-becomes-plain-text · A mention of a deleted column becomes plain text
**When** a column that other columns mention is deleted, **the system shall** turn each mention of it into the column's name as plain text, leaving those columns' answers as they are, with no re-run.
- Status: decided.
- Example legal-review-column.remove.x.removing-notice-period: Given Notice deadline's prompt is "The last day to give notice: @Renewal date minus @Notice period."; its 54 answers are read. When Grace picks Delete column on Notice period. Then no ask shows; Notice period goes at once; Notice deadline's prompt reads "@Renewal date minus Notice period", with Notice period as plain words, and its 54 answers are not read again; read back: Grace opens Edit question on Notice deadline; it mentions only Renewal date.

#### legal-review-column.remove.r.undo-puts-the-column-back · Undo puts the column back with its answers
**When** a person presses **Undo** on legal-review-column.remove.t.removed within its 10 seconds (legal-review-table.r.undo-stays-10-seconds), **the system shall** put the column back in its place with all its answers as they were, their review states, history and comments with them, and turn the plain text that the remove left in other columns' prompts back into mentions of it; a column removed and later added again under the same name is a new column, and that plain text stays plain.
- Status: decided.
- Example legal-review-column.remove.x.grace-undoes: Given Grace has just removed Audit rights, whose 9 verified answers had comments; the prompt of Audit scope mentioned @Audit rights and now reads Audit rights as plain text. When she presses Undo 4 seconds later. Then Audit rights is back in its place with its 54 answers, the 9 still verified, with their comments and history; Audit scope's prompt mentions @Audit rights again; had she instead added a new Audit rights column a minute later, Audit scope's prompt would keep the plain text; read back: Matt reloads the table; Audit rights is there as it was.

## 3. What happens to linked things

### Links this action changes

- **legal-review-answer.l.column** (legal-review-answer → legal-review-column): **cascade**. Every answer of the column goes with it, verified ones included, with their comments and history; Undo puts them back.
  - Rule [legal-review-column.remove.r.goes-at-once-with-undo](../part-10-review-tables/legal-review-column/remove.md) · Delete column on the column menu takes the column out at once, with Undo (its words are above).
- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **clear**. Each column that mentions the removed one keeps its name as plain text; its answers stay.
  - Rule [legal-review-column.remove.r.a-mention-becomes-plain-text](../part-10-review-tables/legal-review-column/remove.md) · A mention of a deleted column becomes plain text (its words are above).
- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **clear**. A reading that waits or runs with the column still to read drops the column's cells, its total drops, and the rest goes on.
  - Rule [legal-review-reading.r.a-removed-column-or-row-leaves-the-reading](../part-10-review-tables/legal-review-reading/00-about.md) (decided): **When** a column or a row whose cells a running or waiting reading has not finished is removed, **the system shall** take those cells out of the reading, so its total drops, and let the reading go on with the rest; it never writes an answer to a removed column or row.
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **clear**. A person's filter rule on the removed column.
  - Rule [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) (decided): **When** a column is removed, or a preview column discarded, **the system shall** take it out of every person's view of the table: its width and hidden mark go, a sort on it is cleared back to the table's own order, and each filter rule on it is dropped.
- **legal-review-view.l.hidden-columns** (legal-review-view → legal-review-column): **clear**. A person who hid the removed column, and their count of hidden columns.
  - Rule [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (its words are above).
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **clear**. A person sorted by the removed column.
  - Rule [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (its words are above).
- **legal-review-view.l.width-columns** (legal-review-view → legal-review-column): **clear**. A width a person kept for the removed column.
  - Rule [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (its words are above).

### Things that point at this legal-review-column, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-review-answer.l.column** (legal-review-answer stores it at planned column id on the answer): **cascade**. Home: [legal-review-answer.l.column](../part-10-review-tables/legal-review-answer/00-about.md).
  - Rule [legal-review-column.remove.r.goes-at-once-with-undo](../part-10-review-tables/legal-review-column/remove.md) · Delete column on the column menu takes the column out at once, with Undo (its words are above).
  - **legal-review-comment.l.answer** (legal-review-comment stores it at planned answer id on the thread): n/a, an answer is never deleted on its own; it goes with its row or column, and its threads go with it (legal-review-answer.keep.with-its-row-and-column).
- **legal-review-column.l.mentions** (legal-review-column stores it at `mentionedColumns[]`): **clear**. Home: [legal-review-column.l.mentions](../part-10-review-tables/legal-review-column/00-about.md).
  - Rule [legal-review-column.remove.r.a-mention-becomes-plain-text](../part-10-review-tables/legal-review-column/remove.md) · A mention of a deleted column becomes plain text (its words are above).
- **legal-review-reading.l.columns** (legal-review-reading stores it at planned `columns[]` column ids): **clear**. Home: [legal-review-reading.l.columns](../part-10-review-tables/legal-review-reading/00-about.md).
  - Rule [legal-review-reading.r.a-removed-column-or-row-leaves-the-reading](../part-10-review-tables/legal-review-reading/00-about.md) · A removed column or row leaves the reading (its words are above).
- **legal-review-view.l.filter-columns** (legal-review-view stores it at `filters[].field`): **clear**. Home: [legal-review-view.l.filter-columns](../part-10-review-tables/legal-review-view/00-about.md).
  - Rule [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (its words are above).
- **legal-review-view.l.hidden-columns** (legal-review-view stores it at `hiddenColumns[]`): **clear**. Home: [legal-review-view.l.hidden-columns](../part-10-review-tables/legal-review-view/00-about.md).
  - Rule [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (its words are above).
- **legal-review-view.l.sort-column** (legal-review-view stores it at `sort.column`): **clear**. Home: [legal-review-view.l.sort-column](../part-10-review-tables/legal-review-view/00-about.md).
  - Rule [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (its words are above).
- **legal-review-view.l.width-columns** (legal-review-view stores it at `widths` keys): **clear**. Home: [legal-review-view.l.width-columns](../part-10-review-tables/legal-review-view/00-about.md).
  - Rule [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (its words are above).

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
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **confirm-first**: n/a, Delete column no longer asks first (dec.2026-12-02.rows-and-columns-go-at-once-with-undo); Undo stays 10 seconds (legal-review-column.remove.r.undo-puts-the-column-back).
- **copy**: n/a, a remove copies nothing; a template saved earlier keeps its own copy of the column.
- **deleted-link**: [legal-review-column.remove.r.a-mention-becomes-plain-text](../part-10-review-tables/legal-review-column/remove.md) · A mention of a deleted column becomes plain text (decided).
- **empty-input**: n/a, a delete takes no input; it acts on the column whose menu was opened.
- **numeric-range**: [legal-review-column.remove.r.undo-puts-the-column-back](../part-10-review-tables/legal-review-column/remove.md) · Undo puts the column back with its answers (decided).
- **outside**: n/a, a remove changes only the table and sends nothing out.
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: n/a, a remove reads one column's answers and the table's other columns, at most 10,000 rows (legal-review-table.r.at-most-10000-documents).
- **same-time**: [legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins](../part-10-review-tables/legal-review-column/move.md) · Two people change the same columns at once: the later save wins (decided).
- **server-check**: [legal-review-column.remove.r.goes-at-once-with-undo](../part-10-review-tables/legal-review-column/remove.md) · Delete column on the column menu takes the column out at once, with Undo (decided).
- **time**: [legal-review-column.remove.r.undo-puts-the-column-back](../part-10-review-tables/legal-review-column/remove.md) · Undo puts the column back with its answers (decided).
- **who-may**: [legal-review-column.remove.r.goes-at-once-with-undo](../part-10-review-tables/legal-review-column/remove.md) · Delete column on the column menu takes the column out at once, with Undo (decided).

## 8. Where the screen says something else

- screen.review-column-menu.remove shows: <name> removed. + Undo. What really happens: the column and its answers went at once; Undo (screen.review-toast.undo) within 10 seconds puts the column back with its answers (rule [legal-review-column.remove.r.goes-at-once-with-undo](../part-10-review-tables/legal-review-column/remove.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-reading.r.a-removed-column-or-row-leaves-the-reading](../part-10-review-tables/legal-review-reading/00-about.md) · A removed column or row leaves the reading (decided).
- [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (decided).
- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins](../part-10-review-tables/legal-review-column/move.md) · Two people change the same columns at once: the later save wins (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-column-undo-and-the-mentions](../part-10-review-tables/legal-review-column/remove.md) (two-way door, answered): A removed column was mentioned by other columns, whose mentions turned to plain text. Does Undo turn them back into mentions? If no answer: yes: Undo puts the prompts back as they were, mentions included.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
