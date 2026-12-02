---
id: book.answer-legal-review-column-add-from-templates
kind: generated
title: What happens when someone does this: Add the fields picked from a review-table template to a table
status: generated
---

# What happens when: Add the fields picked from a review-table template to a table

Action `legal-review-column.add-from-templates`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/add-from-templates.md](../part-10-review-tables/legal-review-column/add-from-templates.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Add columns, off with no field ticked" on Template picker: Review table templates, or From a template (ours: the picker's footer, right, when it opened from Add columns › From a template); the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table; the action Start a review table from one or more templates.
- **Where the code starts it:** `screen.review-template-picker.add-columns`, `kind.review-table-message.column-change`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 5 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-column.l.mentions → keep; legal-review-reading.l.columns → keep; legal-review-table.l.templates-used → keep; legal-review-view.l.filter-columns → keep; legal-review-view.l.sort-column → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The toolbar's **Add columns › From a template** opens the template picker in the table, the same picker that
New review table › Start from a template opens (legal-review-template.r.one-picker-in-two-places). Templates are
picked field by field (dec.2026-12-02.templates-are-picked-field-by-field): the person opens one of the templates
they may see (legal-review-template.r.which-templates-a-person-sees) on the left, ticks the fields they want on the
right, each shown with its answer type, or Select all, and presses **Add columns**. Each ticked field is added as a
column at the end of the table, with its prompt, @mentions, answer type and options with their colours, and read for
every document. A field already in the table says "Already in the table" and is not added twice. When a table is
started from a template, the same action adds the picked fields first (legal-review-table.start-from-a-template), and a
template named in the table's chat is added the same way, all its fields
(legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added). There is no separate Add template
button. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/add-from-templates.md](../part-10-review-tables/legal-review-column/add-from-templates.md))

## 2. Rules it follows

#### legal-review-column.add-from-templates.r.who-adds-a-template · Who may add a template in the table
**The system shall** show **Add columns › From a template** in the toolbar only to the owner, Edit people and Legal Admins while the table is not read only (legal-review-table.c.may-change-columns), and refuse on the server a template add from anyone else.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.add-from-templates.x.lena-has-no-add-template: Given Lena has Review on Supplier renewals. When Lena looks at the toolbar, and sends a template add straight to the server. Then she sees no Add columns, so no From a template; the add is refused, and no column is added.
- Example legal-review-column.add-from-templates.x.grace-adds-nda-renewals: Given Supplier renewals (54 rows) has Renewal date; Grace's template NDA renewals has Renewal date (Date), Notice period (Number) and Notice deadline (Date, prompt mentions @Renewal date and @Notice period). When Grace picks Add columns › From a template, opens NDA renewals on the left, presses Select all and presses Add columns. Then on the right Renewal date said "Already in the table" with no tick box; Select all ticked the other two, and the count read "2 of 3 fields selected"; Notice period and Notice deadline are added after the table's last column and read for all 54 rows; Renewal date is not added twice; Notice deadline's prompt mentions the table's Renewal date and the new Notice period; the message reads "Added “NDA renewals”"; read back: Grace opens the picker again and opens NDA renewals; all three fields say Already in the table and cannot be ticked.

#### legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice · The ticked fields are added and read, never twice
**When** a person presses **Add columns** in the template picker, **the system shall** add each ticked field, of every template with ticks, template by template, as a column after the table's last column, in the template's order and with its prompt, mentions, answer type and options with their colours, leave out a field whose name the table already has, and one the table already holds from that template under any name (legal-review-column.f.from-template), add no instruction (a template holds none), start one reading of the added columns for every row, record each template in the table's templates used, turn a picked field's @mention of a field that was not picked (and that the table does not hold) into plain text, and show legal-review-column.add-from-templates.t.added.
- Status: decided.
- Example legal-review-column.add-from-templates.x.grace-adds-nda-renewals: Given Supplier renewals (54 rows) has Renewal date; Grace's template NDA renewals has Renewal date (Date), Notice period (Number) and Notice deadline (Date, prompt mentions @Renewal date and @Notice period). When Grace picks Add columns › From a template, opens NDA renewals on the left, presses Select all and presses Add columns. Then on the right Renewal date said "Already in the table" with no tick box; Select all ticked the other two, and the count read "2 of 3 fields selected"; Notice period and Notice deadline are added after the table's last column and read for all 54 rows; Renewal date is not added twice; Notice deadline's prompt mentions the table's Renewal date and the new Notice period; the message reads "Added “NDA renewals”"; read back: Grace opens the picker again and opens NDA renewals; all three fields say Already in the table and cannot be ticked.

#### legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first · At the start, the templates' columns come first
**When** a table is started from a template, or a template is named in the words ("use my NDA renewal template"), **the system shall** add the templates' columns first and read them, and add the request's own columns after them without repeating a column (legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used).
- Status: decided.
- Example legal-review-column.add-from-templates.x.started-from-nda-renewals: Given Grace starts from the template NDA renewals, ticking all three of its fields (Renewal date, Notice period, Notice deadline), with 12 NDAs and the words "and which law governs them". When she sends from the Create page. Then Renewal date, Notice period and Notice deadline are added first and read, then Governing law after them; read back: Grace reopens the table; its columns read Renewal date, Notice period, Notice deadline, Governing law, with no column twice.

#### legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so · A field already in the table says Already in the table
**While** the template picker is open in a table, **the system shall** show each field of the open template that the table already has (by name, or from that template under any name) as legal-review-column.add-from-templates.t.already-in-the-table, with no tick box, leave it out of Select all, count the ticked fields in "N of M fields selected", and keep **Add columns** off while no field is ticked.
- Status: decided.
- Example legal-review-column.add-from-templates.x.nda-renewals-is-added: Given every field of NDA renewals was added to Supplier renewals last week. When Matt opens Add columns › From a template, opens NDA renewals and tries to tick its fields. Then each field says "Already in the table" with no tick box, and the count reads "0 of 3 fields selected"; with nothing ticked, Add columns is off.
- Example legal-review-column.add-from-templates.x.grace-adds-nda-renewals: Given Supplier renewals (54 rows) has Renewal date; Grace's template NDA renewals has Renewal date (Date), Notice period (Number) and Notice deadline (Date, prompt mentions @Renewal date and @Notice period). When Grace picks Add columns › From a template, opens NDA renewals on the left, presses Select all and presses Add columns. Then on the right Renewal date said "Already in the table" with no tick box; Select all ticked the other two, and the count read "2 of 3 fields selected"; Notice period and Notice deadline are added after the table's last column and read for all 54 rows; Renewal date is not added twice; Notice deadline's prompt mentions the table's Renewal date and the new Notice period; the message reads "Added “NDA renewals”"; read back: Grace opens the picker again and opens NDA renewals; all three fields say Already in the table and cannot be ticked.

#### legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added · Naming a template in the table's chat works as picking it
**When** a person names one of their templates in the table's chat ("use my NDA renewal template"), **the system shall** read the message as a column change (kind.review-table-message.column-change, the column-changes row of the order in conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins), add all that template's fields as Add columns in the picker does (legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice), and use only a template the person may see (legal-review-template.c.may-see); for a Review person it adds nothing and says legal-review-column.add-from-chat.t.not-allowed, as for any column asked for (legal-review-column.add-from-chat.r.only-who-may-change-columns), and on an archived table it changes nothing and answers as conv.review-table-chat.r.archived-owner-legal-admins-clavia-still says; a name that matches no template the person may see adds nothing and says legal-review-column.add-from-templates.t.template-not-found, and a template whose fields are all already in the table says legal-review-column.add-from-templates.t.already-in-the-table-in-the-chat, and Clavia goes on with the rest of the message.
- Status: decided.
- Uses the test [legal-review-template.c.may-see](../part-10-review-tables/legal-review-template/00-about.md) (may see this template): the person is on the Legal side, and they own it (legal-review-template.f.owner) or it is available to all Legal (legal-review-template.f.all-legal)
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.add-from-templates.x.use-my-nda-renewal-template-in-the-chat: Given "Supplier renewals" is open beside its chat; Grace has Edit and owns the template "NDA renewals". When she sends "use my NDA renewal template". Then all the template's fields are added as columns and read, as Add columns in the picker adds them, with "Added “NDA renewals”"; read back: Grace reopens Add columns › From a template and opens NDA renewals; each field says Already in the table.
- Example legal-review-column.add-from-templates.x.someone-elses-template: Given Matt saved "MSA deep dive" for himself only; it is not available to all Legal. When Grace sends "use Matt's MSA deep dive template" in her table's chat. Then no column is added from it, because Grace may not see it; Clavia says I couldn’t find a template called “MSA deep dive” among yours. Use Add columns › From a template to pick one..
- Example legal-review-column.add-from-templates.x.lena-names-a-template: Given Lena has Review on "Supplier renewals"; Grace owns the table and the template "NDA renewals" is available to all Legal. When Lena sends "use the NDA renewal template" in the table's chat. Then no column is added; Clavia says "Only people who can edit this table can change its columns. Grace or someone with Edit can.".
- Example legal-review-column.add-from-templates.x.the-template-is-already-added: Given Grace added every field of "NDA renewals" to "Supplier renewals" yesterday; in the picker each of its fields says Already in the table. When she sends "use my NDA renewal template" in the table's chat. Then no column is added again; Clavia says “NDA renewals” is already added to this table..

## 3. What happens to linked things

### Links this action changes

- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **keep**. The table's columns that the template's prompts mention are not changed; the new columns hold their ids and are read after them.
  - Rule [legal-review-column.r.column-read-after-columns-mentions-column](../part-10-review-tables/legal-review-column/00-about.md) (decided): **If** a prompt would mention its own column or a column that mentions it (legal-review-column.c.may-mention), **the system shall** refuse it with "A column can’t use itself, or a column that uses it."; otherwise a column is read after the columns it mentions.
- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. A reading that waits or runs goes on; the reading this action starts for the column waits its turn.
  - Rule [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) (decided): **While** another reading of the same table runs (legal-review-reading.c.another-runs-on-the-table), **when** a reading starts, **the system shall** make it wait, and say Waiting for the current reading to finish where its reading row would be; a reading of another table runs at once.
- **legal-review-table.l.templates-used** (legal-review-table → legal-review-template): **keep**. The template itself is not changed; the table now names it, and its fields added say Already in the table in the picker.
  - Rule [legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so](../part-10-review-tables/legal-review-column/add-from-templates.md) · A field already in the table says Already in the table (its words are above).
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **keep**. No filter names a column before it is added, so every view's filters stay as they were.
  - Rule [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) (decided): **The system shall** keep wrap, column widths (the Name column's too), hidden columns, sort and filters per person per table, and a change to any of them shall change only that person's view, never what anyone else sees.
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **keep**. No sort names a column before it is added, so every view's sort stays as it was.
  - Rule [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 6. Column changes: add, rename, remove, move, re-run (and renaming the table) (kind.review-table-message.column-change): the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.column-change](../part-10-review-tables/kinds-review-table-message.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint, Google Drive, OneDrive, Dropbox or the computer, Sync on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Run again, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Sync on changed files: the changed files of a watched folder are read again for every column, as a re-run, verified answers kept; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so](../part-10-review-tables/legal-review-column/add-from-templates.md) · A field already in the table says Already in the table (decided).
- **call-fails**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **copy**: n/a, the action copies a template's columns into the table, and the template is not changed; a column is not copied on its own.
- **deleted-link**: [legal-review-template.r.which-templates-a-person-sees](../part-10-review-tables/legal-review-template/00-about.md) · A person sees their own templates and those made available to all Legal (decided).
- **empty-input**: [legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so](../part-10-review-tables/legal-review-column/add-from-templates.md) · A field already in the table says Already in the table (decided).
- **lands-where**: [legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice](../part-10-review-tables/legal-review-column/add-from-templates.md) · The ticked fields are added and read, never twice (decided).
- **locked**: [legal-review-column.add-from-templates.r.who-adds-a-template](../part-10-review-tables/legal-review-column/add-from-templates.md) · Who may add a template in the table (decided).
- **lost-answer**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **numeric-range**: [legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added](../part-10-review-tables/legal-review-column/add-several.md) · Past 100 columns, the columns that fit are added and the rest are said (decided).
- **outside**: n/a, the add saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: [legal-review-template.r.the-picker-lists-the-first-50-newest-first](../part-10-review-tables/legal-review-template/00-about.md) · The picker lists the first 50 templates, newest first; search reaches the rest (decided).
- **same-time**: [q.legal-review-column-one-template-added-twice-at-once](../part-10-review-tables/legal-review-column/add-from-templates.md). Open question: Grace and Matt add the same template to one table at the same moment. What happens?
- **server-check**: [legal-review-column.add-from-templates.r.who-adds-a-template](../part-10-review-tables/legal-review-column/add-from-templates.md) · Who may add a template in the table (decided).
- **time**: n/a, the columns are added when Add columns is pressed; nothing waits on a clock.
- **who-may**: [legal-review-column.add-from-templates.r.who-adds-a-template](../part-10-review-tables/legal-review-column/add-from-templates.md) · Who may add a template in the table (decided).

## 8. Where the screen says something else

- screen.review-template-picker.add-columns shows: Added “<name>” / Added N templates. What really happens: the ticked fields not already in the table are added as columns and read (rule [legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice](../part-10-review-tables/legal-review-column/add-from-templates.md)).
- screen.review-template-picker.field-tick shows: Already in the table. What really happens: the field has no tick box and is not added again; Select all leaves it out (rule [legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so](../part-10-review-tables/legal-review-column/add-from-templates.md)).
- screen.review-template-picker.select-all shows: N of M fields selected. What really happens: counts the ticked fields of the open template (rule [legal-review-column.add-from-templates.r.a-field-already-in-the-table-says-so](../part-10-review-tables/legal-review-column/add-from-templates.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-column.r.column-read-after-columns-mentions-column](../part-10-review-tables/legal-review-column/00-about.md) · A column is read after the columns it mentions, and never mentions itself (decided).
- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (decided).
- [legal-review-template.r.which-templates-a-person-sees](../part-10-review-tables/legal-review-template/00-about.md) · A person sees their own templates and those made available to all Legal (decided).
- [legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added](../part-10-review-tables/legal-review-column/add-several.md) · Past 100 columns, the columns that fit are added and the rest are said (decided).
- [legal-review-template.r.the-picker-lists-the-first-50-newest-first](../part-10-review-tables/legal-review-template/00-about.md) · The picker lists the first 50 templates, newest first; search reaches the rest (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-column-a-templates-instructions-in-the-table](../part-10-review-tables/legal-review-column/add-from-templates.md) (two-way door, answered): A template keeps instructions as well as columns. When it is added in a table (Add template), do its instructions join the table's? If no answer: yes: each instruction the table does not already have is added after the table's own, and the chat says so.
- [q.legal-review-column-how-many-templates-the-picker-lists](../part-10-review-tables/legal-review-column/add-from-templates.md) (two-way door, answered): How many templates does the picker list before the person searches? If no answer: all the person may see, newest first, loaded in pages of 50 as they scroll.
- [q.legal-review-column-one-template-added-twice-at-once](../part-10-review-tables/legal-review-column/add-from-templates.md) (two-way door, open): Grace and Matt add the same template to one table at the same moment. What happens? If no answer: the first add lands; the second adds nothing, since every column is already in the table, and the template is recorded once.
- [q.legal-review-table-template-named-not-found](../part-10-review-tables/legal-review-column/add-from-templates.md) (two-way door, answered): A person names a template in the table's chat that matches none of the templates they may see, one they may not see, or one already added to this table. What does Clavia say? If no answer: it says it couldn't find a template of that name among theirs and offers Add template, or, for one already added, that it is already added to this table, and goes on with the rest of the request.
- [q.legal-review-template-a-picked-field-mentions-one-not-picked](../part-10-review-tables/legal-review-column/add-from-templates.md) (two-way door, answered): A field picked from a template mentions another field of it with @ (Notice deadline mentions @Notice period), and that field is neither picked nor in the table. What does the added column's prompt hold? If no answer: the mention becomes plain text, as when a mentioned column is deleted, and the column is added.
- [q.legal-review-template-fields-from-several-templates](../part-10-review-tables/legal-review-column/add-from-templates.md) (two-way door, answered): The template picker now picks fields of the open template. Can a person tick fields in one template, open another and tick more, and add them all with one Add columns? If no answer: yes: ticks are kept per template while another is opened; Add columns adds every ticked field, template by template in the order they appear on the left; "N of M fields selected" counts the open template.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
