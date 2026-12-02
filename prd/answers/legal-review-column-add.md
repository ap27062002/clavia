---
id: book.answer-legal-review-column-add
kind: generated
title: What happens when someone does this: Add one column with + Add column, and read every document for it
status: generated
---

# What happens when: Add one column with + Add column, and read every document for it

Action `legal-review-column.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/add.md](../part-10-review-tables/legal-review-column/add.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Add, off until there is a prompt" on Column card: Add column, or Edit question (ours: the card's footer, after Preview, in Add column).
- **Where the code starts it:** `screen.review-column-card.add`.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 4 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-column.l.mentions → keep; legal-review-reading.l.columns → keep; legal-review-view.l.filter-columns → keep; legal-review-view.l.sort-column → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin presses **+ Add column** after the last column. The column
card opens at the right of the table, titled "Add column", with a name, an answer type (Free text, Single select,
Multi-select, Yes / No, Date, Number or Currency), the options of a Single select or Multi-select, and a prompt. **Add** puts the column at the end of the table and starts a reading of every
document for it (legal-review-reading.start); when the reading ends the message says the column is
filled in. The card's other button, **Preview**, is legal-review-column.preview; × closes the card and
adds nothing. Edit question opens the same card (legal-review-column.edit). Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/add.md](../part-10-review-tables/legal-review-column/add.md))

## 2. Rules it follows

#### legal-review-column.add.r.owner-edit-legal-admin-add-column · Who may add a column from the card
**The system shall** show **+ Add column** after the last column only to the owner, Edit people and Legal Admins while the table is not read only (legal-review-table.c.may-change-columns), open the column card at the right of the table without covering the last column, and refuse on the server an add sent by anyone else.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-column.add.x.lena-has-no-add-column: Given Lena has Review on Supplier renewals; Grace owns it and archives a second table, Old NDAs. When Lena looks after the last column, and sends an add straight to the server; Grace opens Old NDAs. Then Lena sees no + Add column, and her add is refused; Old NDAs shows no + Add column to Grace either, since it is read only.
- Example legal-review-column.add.x.matt-adds-governing-law: Given Supplier renewals (Active) has 54 rows and the columns Renewal date and Notice period; Matt has Edit. When Matt presses + Add column, types the name Governing law, keeps Free text, types the prompt "Which law governs the agreement?" and presses Add. Then Governing law is the third column, its header shows "12 of 54" as it fills in, and the chat shows the reading with Stop; when the last row is read the message reads "Governing law is filled in for every document."; read back: Grace opens the table later; Governing law is the last column with 54 answers, Not yet verified.

#### legal-review-column.add.r.add-adds-at-the-end-and-reads-every-document · Add puts the column at the end and reads every document
**When** a person presses **Add** in the column card, **the system shall** save the column after the table's last column, as made by a person and on every document, start a reading of that column for every row of the table, and when the reading ends show legal-review-column.add.t.filled-in.
- Status: decided.
- Example legal-review-column.add.x.matt-adds-governing-law: Given Supplier renewals (Active) has 54 rows and the columns Renewal date and Notice period; Matt has Edit. When Matt presses + Add column, types the name Governing law, keeps Free text, types the prompt "Which law governs the agreement?" and presses Add. Then Governing law is the third column, its header shows "12 of 54" as it fills in, and the chat shows the reading with Stop; when the last row is read the message reads "Governing law is filled in for every document."; read back: Grace opens the table later; Governing law is the last column with 54 answers, Not yet verified.

#### legal-review-column.add.r.the-prompt-is-required · The prompt is required
**If** the prompt is empty, **then the system shall** keep **Add** and **Preview** off, so no column is added without a prompt; the prompt box shows the hint "e.g. What is the liability cap, and what does it not cover?" and Clavia's quill, whose hover says Clavia asks this of every document.
- Status: decided.
- Example legal-review-column.add.x.no-prompt-no-add: Given Matt opens the column card and types only the name Audit rights. When he looks at the footer. Then Add and Preview are off; no column is added.
- Example legal-review-column.add.x.matt-adds-governing-law: Given Supplier renewals (Active) has 54 rows and the columns Renewal date and Notice period; Matt has Edit. When Matt presses + Add column, types the name Governing law, keeps Free text, types the prompt "Which law governs the agreement?" and presses Add. Then Governing law is the third column, its header shows "12 of 54" as it fills in, and the chat shows the reading with Stop; when the last row is read the message reads "Governing law is filled in for every document."; read back: Grace opens the table later; Governing law is the last column with 54 answers, Not yet verified.

#### legal-review-column.add.r.a-blank-name-is-made-from-the-prompt · A blank name is made from the prompt
**When** a column is added with its name left blank, **the system shall** name it from the prompt, in up to three words with the question words left out, or "Untitled column" when no such words are left.
- Status: decided.
- Example legal-review-column.add.x.a-name-from-the-prompt: Given Matt leaves the name blank. When he adds a column with the prompt "What is the liability cap?", and later one with the prompt "What is it?". Then the first column is named Liability cap; the second is named Untitled column; read back: Matt reloads the table; both headers read as named.

#### legal-review-column.add.r.a-name-already-in-the-table-is-refused · A name the table already has is refused
**If** the name, typed or made from the prompt, is already a column's name in the table (names compare without capitals, without spaces at either end and with doubled spaces inside taken as one), **then the system shall** add no column, keep the card open with what was typed, and show legal-review-column.add.t.name-taken.
- Status: decided.
- Example legal-review-column.add.x.governing-law-twice: Given Supplier renewals has a Governing law column; Grace and Matt each have the card open with the name Governing law. When Matt presses Add, and a moment later Grace presses Add. Then Matt's column is added; Grace's card stays open with her prompt, and the message reads "Governing law is already a column in this table. Give this one another name.".
- Example legal-review-column.add.x.matt-adds-governing-law: Given Supplier renewals (Active) has 54 rows and the columns Renewal date and Notice period; Matt has Edit. When Matt presses + Add column, types the name Governing law, keeps Free text, types the prompt "Which law governs the agreement?" and presses Add. Then Governing law is the third column, its header shows "12 of 54" as it fills in, and the chat shows the reading with Stop; when the last row is read the message reads "Governing law is filled in for every document."; read back: Grace opens the table later; Governing law is the last column with 54 answers, Not yet verified.

#### legal-review-column.add.r.at-100-columns-it-is-refused · A 101st column is refused
**If** Add or Preview is pressed in the column card of a table that is full (legal-review-table.r.at-most-100-columns), columns still in preview counted with the rest, **then the system shall** keep the card open with what was typed and show legal-review-column.add.t.column-limit.
- Status: decided.
- Example legal-review-column.add.x.the-101st-column: Given Supplier renewals has 100 columns. When Grace presses Add in the column card. Then no column is added; the message reads "A table can have up to 100 columns. Remove one first.".
- Example legal-review-column.add.x.matt-adds-governing-law: Given Supplier renewals (Active) has 54 rows and the columns Renewal date and Notice period; Matt has Edit. When Matt presses + Add column, types the name Governing law, keeps Free text, types the prompt "Which law governs the agreement?" and presses Add. Then Governing law is the third column, its header shows "12 of 54" as it fills in, and the chat shows the reading with Stop; when the last row is read the message reads "Governing law is filled in for every document."; read back: Grace opens the table later; Governing law is the last column with 54 answers, Not yet verified.

#### legal-review-column.add.r.a-new-select-starts-with-no-options · A new Single select or Multi-select starts with no options
**When** the answer type in the card is set to Single select or Multi-select, **the system shall** start it with no options (a yes-or-no question uses the Yes / No type), add an option typed and ended with Enter, take one off with its ×, and ignore an option typed a second time.
- Status: decided.
- Example legal-review-column.add.x.an-auto-renews-pick-list: Given Matt opens the column card for a column Auto-renews. When he picks Single select, which starts with no options, types Yes, No and Unclear, each ended with Enter, types Yes again and presses Enter, then presses the square beside Unclear (Change colour) and picks Purple. Then the options read Yes, No, Unclear; the second Yes was ignored; Yes is Grey and No is Blue; Unclear took Green, the third colour, and is now Purple; read back: after Add, Matt reopens Edit question; the options and colours are as he left them, and the cells show Yes, No or Unclear as chips in those colours.

#### legal-review-column.add.r.each-option-has-a-colour · Each option takes the next of 12 colours, and Change colour picks another
**The system shall** give each new option of a Single select or Multi-select the next of the 12 colours of kind.legal-review-option-colour, in order (grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate), starting the order again at grey with the 13th, show a square beside each option (Change colour) that opens the 12 to pick another, and show the column's answers as chips in their option's colour.
- Status: decided.
- Example legal-review-column.add.x.an-auto-renews-pick-list: Given Matt opens the column card for a column Auto-renews. When he picks Single select, which starts with no options, types Yes, No and Unclear, each ended with Enter, types Yes again and presses Enter, then presses the square beside Unclear (Change colour) and picks Purple. Then the options read Yes, No, Unclear; the second Yes was ignored; Yes is Grey and No is Blue; Unclear took Green, the third colour, and is now Purple; read back: after Add, Matt reopens Edit question; the options and colours are as he left them, and the cells show Yes, No or Unclear as chips in those colours.

#### legal-review-column.add.r.a-mention-loop-is-refused · A prompt that mentions its own column is refused
**If** the prompt mentions a column the new column may not mention (legal-review-column.c.may-mention), **then the system shall** add no column and show legal-review-column.add.t.mention-loop.
- Status: decided.
- Uses the test [legal-review-column.c.may-mention](../part-10-review-tables/legal-review-column/00-about.md) (may mention that column): the other column is in the same table, is not this column, and does not mention this column, directly or through the columns it mentions. A prompt that breaks it is refused with "A column can’t use itself, or a column that uses it."
- Example legal-review-column.add.x.a-new-column-cannot-loop: Given Matt names a new column Notice deadline. When he picks @Notice deadline from the @ list in its own prompt and presses Add. Then no column is added, and the message reads "A column can’t use itself, or a column that uses it.".

## 3. What happens to linked things

### Links this action changes

- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **keep**. The columns the new prompt mentions are not changed; the new column holds their ids and is read after them.
  - Rule [legal-review-column.r.column-read-after-columns-mentions-column](../part-10-review-tables/legal-review-column/00-about.md) (decided): **If** a prompt would mention its own column or a column that mentions it (legal-review-column.c.may-mention), **the system shall** refuse it with "A column can’t use itself, or a column that uses it."; otherwise a column is read after the columns it mentions.
- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. A reading that waits or runs goes on; the reading this action starts for the column waits its turn.
  - Rule [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) (decided): **While** another reading of the same table runs (legal-review-reading.c.another-runs-on-the-table), **when** a reading starts, **the system shall** make it wait, and say Waiting for the current reading to finish where its reading row would be; a reading of another table runs at once.
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **keep**. No person's filter names a column before it is added, so every view's filters stay as they were.
  - Rule [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) (decided): **The system shall** keep wrap, column widths (the Name column's too), hidden columns, sort and filters per person per table, and a change to any of them shall change only that person's view, never what anyone else sees.
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **keep**. No person's sort names a column before it is added, so every view's sort stays as it was.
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

- **bad-input**: [legal-review-column.add.r.a-name-already-in-the-table-is-refused](../part-10-review-tables/legal-review-column/add.md) · A name the table already has is refused (decided).
- **call-fails**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **copy**: n/a, a column is copied only with its table (legal-review-table.duplicate) or kept in a template (legal-review-template.create); Add copies nothing.
- **deleted-link**: [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- **empty-input**: [legal-review-column.add.r.the-prompt-is-required](../part-10-review-tables/legal-review-column/add.md) · The prompt is required (decided).
- **lands-where**: [legal-review-column.add.r.add-adds-at-the-end-and-reads-every-document](../part-10-review-tables/legal-review-column/add.md) · Add puts the column at the end and reads every document (decided).
- **locked**: [legal-review-column.add.r.owner-edit-legal-admin-add-column](../part-10-review-tables/legal-review-column/add.md) · Who may add a column from the card (decided).
- **lost-answer**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **numeric-range**: [legal-review-column.add.r.at-100-columns-it-is-refused](../part-10-review-tables/legal-review-column/add.md) · A 101st column is refused (decided).
- **outside**: n/a, Add saves inside the app and sends nothing to anyone; the reading it starts asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: n/a, Add reads one table and its columns, at most 100 (legal-review-table.r.at-most-100-columns), never a list that pages.
- **same-time**: [legal-review-column.add.x.governing-law-twice](../part-10-review-tables/legal-review-column/add.md). Given Supplier renewals has a Governing law column; Grace and Matt each have the card open with the name Governing law. When Matt presses Add, and a moment later Grace presses Add. Then Matt's column is added; Grace's card stays open with her prompt, and the message reads "Governing law is already a column in this table. Give this one another name.".
- **server-check**: [legal-review-column.add.r.owner-edit-legal-admin-add-column](../part-10-review-tables/legal-review-column/add.md) · Who may add a column from the card (decided).
- **time**: n/a, the column is added on Add; nothing waits on a clock, and the message with no Undo stays as every message does (legal-review-table.r.messages-appear-as-in-intake).
- **who-may**: [legal-review-column.add.r.owner-edit-legal-admin-add-column](../part-10-review-tables/legal-review-column/add.md) · Who may add a column from the card (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-column.r.column-read-after-columns-mentions-column](../part-10-review-tables/legal-review-column/00-about.md) · A column is read after the columns it mentions, and never mentions itself (decided).
- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (decided).
- [legal-review-table.r.losing-access-closes-the-table-with-its-message](../part-10-review-tables/legal-review-table/00-about.md) · Losing access closes the table with its message (decided).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).
- [legal-review-table.r.messages-appear-as-in-intake](../part-10-review-tables/legal-review-table/00-about.md) · Messages appear as in Intake (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-column-do-preview-columns-count](../part-10-review-tables/legal-review-column/add.md) (two-way door, answered): Do columns still in preview count toward a table's 100 columns? If no answer: yes: a preview column is a column of the table until it is discarded.
- [q.legal-review-column-how-names-are-compared](../part-10-review-tables/legal-review-column/add.md) (two-way door, answered): Two column names that differ only in capitals or spaces (Governing law, governing  Law): one name or two? If no answer: one name: capitals and spaces at the ends and doubled inside are ignored when names are compared.
- [q.legal-review-column-select-options-start-with-yes-and-no](../part-10-review-tables/legal-review-column/add.md) (two-way door, answered): The 30 Nov request started a Pick list's options with Yes and No, because there was no Yes/No type. The 2 Dec request adds Yes / No as its own type. Does a new Single select or Multi-select still start with the options Yes and No? If no answer: no: it starts with no options, and a yes-or-no question uses the Yes / No type.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
