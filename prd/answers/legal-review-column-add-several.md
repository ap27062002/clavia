---
id: book.answer-legal-review-column-add-several
kind: generated
title: What happens when someone does this: Add several columns at once from the Add columns dialog
status: generated
---

# What happens when: Add several columns at once from the Add columns dialog

Action `legal-review-column.add-several`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/add-several.md](../part-10-review-tables/legal-review-column/add-several.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Add N columns, off with none in the list" on Add columns dialog: With AI, or Manually (ours: the dialog's footer, last).
- **Where the code starts it:** `screen.review-add-columns-dialog.add-n-columns`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 4 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-column.l.mentions → keep; legal-review-reading.l.columns → keep; legal-review-view.l.filter-columns → keep; legal-review-view.l.sort-column → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The toolbar's **Add columns** is a menu: **With AI** · **Manually** · **From a template**
(dec.2026-12-02.review-tables-follow-the-new-design). With AI and Manually open the dialog "Add columns" over one
list: With AI at Clavia's box, which drafts columns from a description (legal-review-column.generate-drafts), and
Manually at the person's own column form, which adds one column at a time to the list. From a template opens the
template picker (legal-review-column.add-from-templates). The dialog has no tabs; it is one dialog, and the menu item only picks
which part shows first; the person moves between Clavia's box and the form in it. The list, **Columns to add (N)**, shows each column with
its tag, prompt and type, to edit in place or remove. **Add N columns** adds them all at the end of the
table and reads every document for them; **Preview on 5** adds them as preview columns instead
(legal-review-column.preview). Closing with columns in the list asks first. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/add-several.md](../part-10-review-tables/legal-review-column/add-several.md))

## 2. Rules it follows

#### legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns · Who may open Add columns
**The system shall** show the toolbar's **Add columns** menu (With AI, Manually, From a template) only to the owner, Edit people and Legal Admins while the table is not read only (legal-review-table.c.may-change-columns), open from With AI or Manually the dialog titled "Add columns" with the line "Each column is a question Clavia asks of every document.", and refuse on the server an add from anyone else.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.add-several.x.nina-has-no-add-columns: Given Nina has View on Supplier renewals. When Nina looks at the toolbar, and sends an add of two columns straight to the server. Then she sees no Add columns; the add is refused, and the table's columns are as they were.
- Example legal-review-column.add-several.x.matt-adds-four: Given Supplier renewals (54 rows) has Renewal date and Notice period; Matt has Edit. When Matt picks Add columns › With AI and generates Liability cap, Governing law and Termination rights, then writes Audit rights himself in the column form with the prompt "Does the agreement give us audit rights?" and presses Add to list, then Add 4 columns. Then after Add to list the message read "Added “Audit rights” to the list", and the list showed four rows, three tagged Clavia and one You; the dialog closes, the four columns follow Notice period in the list's order, and the chat shows "Reading 1 of 54" with Stop; read back: Grace opens the table later; it has six columns, the four new ones read for all 54 rows.

#### legal-review-column.add-several.r.write-it-yourself-adds-to-the-list · Manually adds one column to the list
**When** a person fills in the column form of the Add columns dialog (shown first by Add columns › Manually; one dialog with Clavia's box, which With AI shows first) (Column name and Answer type side by side, Options for a Single select or Multi-select, starting with none, and a Prompt where @ lists the table's columns) and presses **Add to list**, **the system shall** add that column to the list tagged You and show legal-review-column.add-several.t.added-to-the-list; **Add to list** stays off until there is a prompt.
- Status: decided.
- Example legal-review-column.add-several.x.matt-adds-four: Given Supplier renewals (54 rows) has Renewal date and Notice period; Matt has Edit. When Matt picks Add columns › With AI and generates Liability cap, Governing law and Termination rights, then writes Audit rights himself in the column form with the prompt "Does the agreement give us audit rights?" and presses Add to list, then Add 4 columns. Then after Add to list the message read "Added “Audit rights” to the list", and the list showed four rows, three tagged Clavia and one You; the dialog closes, the four columns follow Notice period in the list's order, and the chat shows "Reading 1 of 54" with Stop; read back: Grace opens the table later; it has six columns, the four new ones read for all 54 rows.

#### legal-review-column.add-several.r.the-list-rows · One row per column in Columns to add
**The system shall** show under **Columns to add (N)** one row per column of the list, with its type, its name, its tag (Clavia or You), its whole prompt and options, its answer type, **Edit** (a pencil that opens the name, type, options and prompt in place, closed with **Done**) and **Remove**.
- Status: decided.
- Example legal-review-column.add-several.x.matt-adds-four: Given Supplier renewals (54 rows) has Renewal date and Notice period; Matt has Edit. When Matt picks Add columns › With AI and generates Liability cap, Governing law and Termination rights, then writes Audit rights himself in the column form with the prompt "Does the agreement give us audit rights?" and presses Add to list, then Add 4 columns. Then after Add to list the message read "Added “Audit rights” to the list", and the list showed four rows, three tagged Clavia and one You; the dialog closes, the four columns follow Notice period in the list's order, and the chat shows "Reading 1 of 54" with Stop; read back: Grace opens the table later; it has six columns, the four new ones read for all 54 rows.

#### legal-review-column.add-several.r.names-must-unique-table-list-already · Names are unique in the table and in the list
**If** a column written into the list, or renamed there, has the name of a column of the table or of another column of the list, **then the system shall** keep it out of the list, or keep its old name, and say legal-review-column.add.t.name-taken or legal-review-column.add-several.t.name-in-the-list; a draft from Generate keeps its name all the same, for the person to rename, and while a draft in the list still has the name of a column of the table, Add N columns and Preview on 5 add nothing and that row of the list shows legal-review-column.add.t.name-taken until it is renamed or removed.
- Status: decided.
- Example legal-review-column.add-several.x.notice-period-twice: Given Supplier renewals has a Notice period column; Matt's list holds Exit date, written by him. When Matt writes Notice period and presses Add to list, then writes Exit date again and presses Add to list. Then the first is refused with "Notice period is already a column in this table. Give this one another name."; the second is refused with "Exit date is already in this list. Give this one another name."; the list still holds only Exit date.
- Example legal-review-column.add-several.x.matt-adds-four: Given Supplier renewals (54 rows) has Renewal date and Notice period; Matt has Edit. When Matt picks Add columns › With AI and generates Liability cap, Governing law and Termination rights, then writes Audit rights himself in the column form with the prompt "Does the agreement give us audit rights?" and presses Add to list, then Add 4 columns. Then after Add to list the message read "Added “Audit rights” to the list", and the list showed four rows, three tagged Clavia and one You; the dialog closes, the four columns follow Notice period in the list's order, and the chat shows "Reading 1 of 54" with Stop; read back: Grace opens the table later; it has six columns, the four new ones read for all 54 rows.
- Example legal-review-column.add-several.x.a-governing-law-draft-not-renamed: Given Supplier renewals has a Governing law column; Matt generated Governing law and Payment terms, both tagged Clavia in the list. When Matt presses Add 2 columns without renaming Governing law, then renames it Governing law (Clavia) and presses Add 2 columns again. Then the first press adds nothing; the Governing law row reads "Governing law is already a column in this table. Give this one another name."; the second press adds both columns and reads every document; read back: Matt reopens the table; it has Governing law and Governing law (Clavia), and Payment terms once.

#### legal-review-column.add-several.r.add-n-columns-adds-and-reads-every-document · Add N columns adds the list and reads every document
**When** a person presses **Add N columns**, **the system shall** add every column of the list after the table's last column, in the list's order (past 100 columns, only those that fit, legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added), close the dialog, and start one reading of them for every row, shown in the chat with Stop; the button is off while the list is empty.
- Status: decided.
- Example legal-review-column.add-several.x.matt-adds-four: Given Supplier renewals (54 rows) has Renewal date and Notice period; Matt has Edit. When Matt picks Add columns › With AI and generates Liability cap, Governing law and Termination rights, then writes Audit rights himself in the column form with the prompt "Does the agreement give us audit rights?" and presses Add to list, then Add 4 columns. Then after Add to list the message read "Added “Audit rights” to the list", and the list showed four rows, three tagged Clavia and one You; the dialog closes, the four columns follow Notice period in the list's order, and the chat shows "Reading 1 of 54" with Stop; read back: Grace opens the table later; it has six columns, the four new ones read for all 54 rows.

#### legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added · Past 100 columns, the columns that fit are added and the rest are said
**If** the columns a person adds at once (Add N columns, Preview on 5, Add columns in the template picker, or several asked for in the chat) would take the table past 100 columns, columns still in preview counted with the rest, **then the system shall** add, in the order asked, only as many as fit under 100, read them as any added column is read, leave out the rest, and say legal-review-column.add-several.t.some-left-out (in the chat: legal-review-column.add-several.t.some-left-out-in-the-chat); when none fits, it adds nothing and shows the request's column-limit line (legal-review-column.add.t.column-limit, legal-review-column.add-from-chat.t.column-limit).
- Status: decided.
- Example legal-review-column.add-several.x.five-columns-at-97: Given Supplier renewals has 97 columns; Matt has Edit and has five columns in the Add columns list, Liability cap first and Audit rights last. When Matt presses Add 5 columns. Then Liability cap, Governing law and Termination rights are added after the last column and read for every row; the other 2 are not added, and the message reads "A table can have up to 100 columns. Added 3; 2 were left out."; read back: Matt reopens the table; it has 100 columns, and the 2 left out are not among them.

#### legal-review-column.add-several.r.closing-with-columns-in-the-list-asks · Closing with columns in the list asks first
**If** a person closes the dialog, with Cancel, × or Escape, while its list holds columns, **then the system shall** ask legal-review-column.add-several.t.discard-ask with **Keep editing** and **Discard**; Keep editing goes back to the dialog as it was, and Discard closes it and adds nothing.
- Status: decided.
- Example legal-review-column.add-several.x.matt-closes-with-two: Given Matt's list holds two columns. When he presses Cancel, then Keep editing, then Cancel again and Discard. Then the ask read "Discard the 2 columns you set up?"; Keep editing left the dialog and its list as they were; Discard closed the dialog and no column was added; read back: Matt reopens Add columns; its list is empty.

## 3. What happens to linked things

### Links this action changes

- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **keep**. The columns the new prompts mention, in the table or in the same list, are not changed; each new column is read after the ones it mentions.
  - Rule [legal-review-column.r.column-read-after-columns-mentions-column](../part-10-review-tables/legal-review-column/00-about.md) (decided): **If** a prompt would mention its own column or a column that mentions it (legal-review-column.c.may-mention), **the system shall** refuse it with "A column can’t use itself, or a column that uses it."; otherwise a column is read after the columns it mentions.
- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. A reading that waits or runs goes on; the reading this action starts for the column waits its turn.
  - Rule [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) (decided): **While** another reading of the same table runs (legal-review-reading.c.another-runs-on-the-table), **when** a reading starts, **the system shall** make it wait, and say Waiting for the current reading to finish where its reading row would be; a reading of another table runs at once.
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **keep**. No filter names a column before it is added, so every view's filters stay as they were.
  - Rule [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) (decided): **The system shall** keep wrap, column widths (the Name column's too), hidden columns, sort and filters per person per table, and a change to any of them shall change only that person's view, never what anyone else sees.
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **keep**. No sort names a column before it is added, so every view's sort stays as it was.
  - Rule [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint, Google Drive, OneDrive, Dropbox or the computer, Sync on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Run again, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Sync on changed files: the changed files of a watched folder are read again for every column, as a re-run, verified answers kept; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-column.add-several.r.names-must-unique-table-list-already](../part-10-review-tables/legal-review-column/add-several.md) · Names are unique in the table and in the list (decided).
- **call-fails**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **confirm-first**: [legal-review-column.add-several.r.closing-with-columns-in-the-list-asks](../part-10-review-tables/legal-review-column/add-several.md) · Closing with columns in the list asks first (decided).
- **copy**: n/a, a column is copied only with its table (legal-review-table.duplicate) or kept in a template (legal-review-template.create).
- **deleted-link**: [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- **empty-input**: [legal-review-column.add-several.r.add-n-columns-adds-and-reads-every-document](../part-10-review-tables/legal-review-column/add-several.md) · Add N columns adds the list and reads every document (decided).
- **lands-where**: [legal-review-column.add-several.r.add-n-columns-adds-and-reads-every-document](../part-10-review-tables/legal-review-column/add-several.md) · Add N columns adds the list and reads every document (decided).
- **locked**: [legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns](../part-10-review-tables/legal-review-column/add-several.md) · Who may open Add columns (decided).
- **lost-answer**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **numeric-range**: [legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added](../part-10-review-tables/legal-review-column/add-several.md) · Past 100 columns, the columns that fit are added and the rest are said (decided).
- **outside**: n/a, the add saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: n/a, the add reads one table and its columns, at most 100 (legal-review-table.r.at-most-100-columns).
- **same-time**: [legal-review-column.add.x.governing-law-twice](../part-10-review-tables/legal-review-column/add.md). Given Supplier renewals has a Governing law column; Grace and Matt each have the card open with the name Governing law. When Matt presses Add, and a moment later Grace presses Add. Then Matt's column is added; Grace's card stays open with her prompt, and the message reads "Governing law is already a column in this table. Give this one another name.".
- **server-check**: [legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns](../part-10-review-tables/legal-review-column/add-several.md) · Who may open Add columns (decided).
- **time**: n/a, the columns are added on Add N columns; the dialog keeps its list with no time limit while it is open.
- **who-may**: [legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns](../part-10-review-tables/legal-review-column/add-several.md) · Who may open Add columns (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-column.r.column-read-after-columns-mentions-column](../part-10-review-tables/legal-review-column/00-about.md) · A column is read after the columns it mentions, and never mentions itself (decided).
- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (decided).
- [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-draft-named-as-a-table-column](../part-10-review-tables/legal-review-column/add-several.md) (two-way door, answered): A Generate draft keeps the name of a column the table already has (Governing law), and the person presses Add N columns or Preview on 5 without renaming it. What happens? If no answer: nothing is added; that row of the list shows the name-taken message until it is renamed or removed.
- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-column-several-past-100](../part-10-review-tables/legal-review-column/add-several.md) (two-way door, answered): A table has 97 columns and the person adds 5 at once (Add N columns, Preview on 5, a template, the chat). What happens? If no answer: nothing is added and the column limit message shows, so the person picks which to leave out.
- [q.legal-review-column-with-ai-and-manually-in-one-dialog](../part-10-review-tables/legal-review-column/add-several.md) (two-way door, answered): Add columns is now a menu, With AI · Manually · From a template, where the dialog had two tabs over one list. Once the dialog is open from With AI or Manually, can the person also use the other way in the same dialog, over the same list? If no answer: yes: the dialog keeps Clavia's box and the column form over one list, and the menu item only chooses which shows first.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
