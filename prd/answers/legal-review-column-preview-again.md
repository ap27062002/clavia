---
id: book.answer-legal-review-column-preview-again
kind: generated
title: What happens when someone does this: Change a preview column and read the same 5 documents again
status: generated
---

# What happens when: Change a preview column and read the same 5 documents again

Action `legal-review-column.preview-again`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/preview-again.md](../part-10-review-tables/legal-review-column/preview-again.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Preview again" on Column card: Add column, or Edit question (ours: the card's footer, in Edit column on a column still in preview).
- **Where the code starts it:** `screen.review-column-card.preview-again`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-reading.l.columns → keep; legal-review-view.l.filter-columns → clear; legal-review-view.l.sort-column → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

After a preview, the column card's footer reads **Preview** and **Run**. Changing the prompt, the answer
type or the options and pressing **Preview** again saves the change and reads the same 5 documents again
("Updating the 5 answers…"). **Edit question** on a preview column's menu opens the same card, titled
Edit column, with **Cancel** and **Preview again** in place of Save. The column stays a preview until it
is run (legal-review-column.run-preview) or discarded (legal-review-column.discard-preview). Who may:
legal-review-table.c.may-change-columns. Nothing
of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/preview-again.md](../part-10-review-tables/legal-review-column/preview-again.md))

## 2. Rules it follows

#### legal-review-column.preview-again.r.preview-reads-the-same-5-again · Preview again reads the same 5 documents with the change
**When** a person changes a preview column's prompt, answer type or options and presses **Preview** (or **Preview again**), **the system shall** save the change, read the same 5 rows that the preview read before, with "Updating the 5 answers…" in the card, and keep the column a preview.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.preview-again.x.grace-asks-for-the-amount: Given Liability cap is a Free text preview column read for Acme, Brightline, Cobalt, Delta and Ember. When Grace opens Edit question on its menu, changes the prompt to "What is the liability cap, as an amount?" and the type to Currency, and presses Preview again. Then the card showed Cancel and Preview again, not Save; the card reads "Updating the 5 answers…", and the same 5 rows are read again as Currency answers; read back: Grace reopens Edit question; the prompt and type are the new ones, the column is still tagged Preview, and the other 49 rows still show "···".
- Example legal-review-column.preview-again.x.nina-sees-no-preview-again: Given Liability cap is a preview column; Nina has View. When Nina opens its menu, and sends a changed prompt straight to the server. Then the menu has no Edit question; the change is refused, and the prompt is as it was.

#### legal-review-column.preview-again.r.edit-on-a-preview-column-offers-preview-again · Edit question on a preview column offers Preview again
**When** a person opens **Edit question** on a column that is still in preview, **the system shall** open the column card with **Cancel** and **Preview again** in its footer, not Save or Save and re-run.
- Status: decided.
- Example legal-review-column.preview-again.x.grace-asks-for-the-amount: Given Liability cap is a Free text preview column read for Acme, Brightline, Cobalt, Delta and Ember. When Grace opens Edit question on its menu, changes the prompt to "What is the liability cap, as an amount?" and the type to Currency, and presses Preview again. Then the card showed Cancel and Preview again, not Save; the card reads "Updating the 5 answers…", and the same 5 rows are read again as Currency answers; read back: Grace reopens Edit question; the prompt and type are the new ones, the column is still tagged Preview, and the other 49 rows still show "···".

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. A reading that still runs on the column: it goes on to its end with the prompt it started with; the new preview read then waits its turn.
  - Rule [legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs](../part-10-review-tables/legal-review-reading/00-about.md) (decided): **When** a column is edited, renamed or moved while a reading of it still runs (it is being filled in, or a preview's 5 rows are read), **the system shall** let that reading go on to its end with the prompt it started with; the re-run an edit starts then waits its turn and reads the column again; a rename or a move changes only the header.
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **clear**. A person's filter rule on the preview column when its answer type changes; a rule whose condition the new type lacks is dropped, with Filters cleared.
  - Rule [legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit](../part-10-review-tables/legal-review-view/00-about.md) (decided): **When** a column's answer type changes (by an edit, or a preview read again), **the system shall** keep each person's sort on it, now comparing as the new type, and drop from a person's view each filter rule on it whose condition the new type does not have, saying Filters cleared to that person; a rule whose condition the new type has stays.
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **keep**. A person sorted by the preview column when its answer type changes; the sort stays and compares as the new type.
  - Rule [legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit](../part-10-review-tables/legal-review-view/00-about.md) · A type change keeps the sort, and drops only the filter rules that no longer fit (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint, Google Drive, OneDrive, Dropbox or the computer, Sync on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Run again, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Sync on changed files: the changed files of a watched folder are read again for every column, as a re-run, verified answers kept; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-column.edit.r.a-mention-loop-is-refused-on-save](../part-10-review-tables/legal-review-column/edit.md) · A changed prompt that would loop is refused (decided).
- **call-fails**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, Preview again copies nothing.
- **deleted-link**: [legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins](../part-10-review-tables/legal-review-column/move.md) · Two people change the same columns at once: the later save wins (decided).
- **empty-input**: [legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list](../part-10-review-tables/legal-review-column/edit.md) · An empty prompt, or a Single select or Multi-select with no options (decided).
- **outside**: n/a, the change saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: n/a, Preview again reads the same 5 rows of one table, never a list that pages.
- **same-time**: [legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins](../part-10-review-tables/legal-review-column/move.md) · Two people change the same columns at once: the later save wins (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, the change takes effect when pressed; nothing waits on a clock.
- **who-may**: [legal-review-column.preview-again.r.preview-reads-the-same-5-again](../part-10-review-tables/legal-review-column/preview-again.md) · Preview again reads the same 5 documents with the change (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-reading.r.a-column-changed-while-read-finishes-then-re-runs](../part-10-review-tables/legal-review-reading/00-about.md) · A column changed while it is read: the reading finishes, then the re-run (decided).
- [legal-review-view.r.a-type-change-keeps-the-sort-and-drops-filters-that-no-longer-fit](../part-10-review-tables/legal-review-view/00-about.md) · A type change keeps the sort, and drops only the filter rules that no longer fit (decided).
- [legal-review-column.edit.r.a-mention-loop-is-refused-on-save](../part-10-review-tables/legal-review-column/edit.md) · A changed prompt that would loop is refused (decided).
- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins](../part-10-review-tables/legal-review-column/move.md) · Two people change the same columns at once: the later save wins (decided).
- [legal-review-column.edit.r.empty-prompt-keeps-focus-pick-list](../part-10-review-tables/legal-review-column/edit.md) · An empty prompt, or a Single select or Multi-select with no options (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-column-the-same-5-after-a-sort](../part-10-review-tables/legal-review-column/preview-again.md) (two-way door, answered): A person sorts the table differently after a preview, then presses Preview again. Which 5 rows are read? If no answer: the same 5 rows the preview read, wherever they now sit, so the answers compare.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
