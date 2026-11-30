---
id: book.answer-legal-review-column-add-from-templates
kind: generated
title: What happens when someone does this: Add a review-table template's columns to a table
status: generated
---

# What happens when: Add a review-table template's columns to a table

Action `legal-review-column.add-from-templates`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-column/add-from-templates.md](../part-10-review-tables/legal-review-column/add-from-templates.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Add N templates, off with none ticked" on Template picker: Review table templates, or Add template (ours: the picker's footer, right, when it opened from the table's Add template); the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table; the action Start a review table from one or more templates.
- **Where the code starts it:** `screen.review-template-picker.add`, `kind.review-table-message.column-change`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 5 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-column.l.mentions → keep; legal-review-reading.l.columns → keep; legal-review-table.l.templates-used → keep; legal-review-view.l.filter-columns → keep; legal-review-view.l.sort-column → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The toolbar's **Add template** opens the template picker in the table, the same picker that New Review
Table › Start from a template opens (legal-review-template.r.one-picker-in-two-places). The person ticks
one or more templates they may see (legal-review-template.r.which-templates-a-person-sees) and presses
**Add N templates**: each template's columns, with their prompts, @mentions, answer types and options
with their colours, are added at the end of the table and read for every document; a column already in
the table is not added twice. When a table is started from a template, the same action adds the
templates' columns first (legal-review-table.start-from-a-template), and a template named in the table's chat is
added the same way (legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added). Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-column/add-from-templates.md](../part-10-review-tables/legal-review-column/add-from-templates.md))

## 2. Rules it follows

#### legal-review-column.add-from-templates.r.who-adds-a-template · Who may add a template in the table
**The system shall** show **Add template** in the toolbar only to the owner, Edit people and Legal Admins while the table is not read only (legal-review-table.c.may-change-columns), and refuse on the server a template add from anyone else.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.add-from-templates.x.lena-has-no-add-template: Given Lena has Review on Supplier renewals. When Lena looks at the toolbar, and sends a template add straight to the server. Then she sees no Add template; the add is refused, and no column is added.
- Example legal-review-column.add-from-templates.x.grace-adds-nda-renewals: Given Supplier renewals (54 rows) has Renewal date; Grace's template NDA renewals has Renewal date, Notice period and Notice deadline (prompt mentions @Renewal date and @Notice period). When Grace presses Add template, ticks NDA renewals and presses Add 1 templates. Then Notice period and Notice deadline are added after the table's last column and read for all 54 rows; Renewal date is not added twice; Notice deadline's prompt mentions the table's Renewal date and the new Notice period; the message reads "Added “NDA renewals”"; read back: Grace opens Add template again; NDA renewals shows Added and cannot be ticked.

#### legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice · A template's columns are added and read, never twice
**When** a person presses **Add N templates**, **the system shall** add each ticked template's columns after the table's last column, in the template's order and with its prompts, mentions, answer types and options with their colours, leave out a column whose name the table already has, start one reading of the added columns for every row, record each template in the table's templates used, and show legal-review-column.add-from-templates.t.added.
- Status: decided; open: q.legal-review-column-who-reads-made-by-and-from-template, q.legal-review-column-a-templates-instructions-in-the-table.
- Example legal-review-column.add-from-templates.x.grace-adds-nda-renewals: Given Supplier renewals (54 rows) has Renewal date; Grace's template NDA renewals has Renewal date, Notice period and Notice deadline (prompt mentions @Renewal date and @Notice period). When Grace presses Add template, ticks NDA renewals and presses Add 1 templates. Then Notice period and Notice deadline are added after the table's last column and read for all 54 rows; Renewal date is not added twice; Notice deadline's prompt mentions the table's Renewal date and the new Notice period; the message reads "Added “NDA renewals”"; read back: Grace opens Add template again; NDA renewals shows Added and cannot be ticked.

#### legal-review-column.add-from-templates.r.at-the-start-the-templates-come-first · At the start, the templates' columns come first
**When** a table is started from a template, or a template is named in the words ("use my NDA renewal template"), **the system shall** add the templates' columns first and read them, and add the request's own columns after them without repeating a column (legal-review-column.add-first-columns-from-the-request.r.a-column-already-in-the-table-is-used).
- Status: decided.
- Example legal-review-column.add-from-templates.x.started-from-nda-renewals: Given Grace starts from the template NDA renewals (Renewal date, Notice period, Notice deadline) with 12 NDAs and the words "and which law governs them". When she sends from the Create page. Then Renewal date, Notice period and Notice deadline are added first and read, then Governing law after them; read back: Grace reopens the table; its columns read Renewal date, Notice period, Notice deadline, Governing law, with no column twice.

#### legal-review-column.add-from-templates.r.a-template-already-used-shows-added · A template already used in the table shows Added
**While** a template is in the table's templates used, **the system shall** show it in the table's picker as "Added", with no tick box and the hover "Already added to this table"; **Add N templates** stays off while nothing is ticked.
- Status: decided.
- Example legal-review-column.add-from-templates.x.nda-renewals-is-added: Given NDA renewals was added to Supplier renewals last week. When Matt opens Add template and tries to tick NDA renewals. Then it shows Added with no tick box, and its hover reads "Already added to this table"; with nothing ticked, Add N templates is off.
- Example legal-review-column.add-from-templates.x.grace-adds-nda-renewals: Given Supplier renewals (54 rows) has Renewal date; Grace's template NDA renewals has Renewal date, Notice period and Notice deadline (prompt mentions @Renewal date and @Notice period). When Grace presses Add template, ticks NDA renewals and presses Add 1 templates. Then Notice period and Notice deadline are added after the table's last column and read for all 54 rows; Renewal date is not added twice; Notice deadline's prompt mentions the table's Renewal date and the new Notice period; the message reads "Added “NDA renewals”"; read back: Grace opens Add template again; NDA renewals shows Added and cannot be ticked.
- Example legal-review-column.add-from-templates.x.the-template-is-already-added: Given Grace added "NDA renewals" to "Supplier renewals" yesterday; Add template shows it as Added, with the hover "Already added to this table". When she sends "use my NDA renewal template" in the table's chat. Then no column is added again; what Clavia says waits on q.legal-review-table-template-named-not-found.

#### legal-review-column.add-from-templates.r.a-template-named-in-the-chat-is-added · Naming a template in the table's chat works as picking it
**When** a person names one of their templates in the table's chat ("use my NDA renewal template"), **the system shall** read the message as a column change (kind.review-table-message.column-change, the column-changes row of the order in conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins), add that template's columns as Add template does (legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice), and use only a template the person may see (legal-review-template.c.may-see); for a Review person it adds nothing and says legal-review-column.add-from-chat.t.not-allowed, as for any column asked for (legal-review-column.add-from-chat.r.only-who-may-change-columns), and on an archived table it changes nothing and answers as conv.review-table-chat.r.archived-owner-legal-admins-clavia-still says.
- Status: decided; open: q.legal-review-table-template-named-not-found.
- Uses the test [legal-review-template.c.may-see](../part-10-review-tables/legal-review-template/00-about.md) (may see this template): the person is on the Legal side, and they own it (legal-review-template.f.owner) or it is available to all Legal (legal-review-template.f.all-legal)
- Uses the test [legal-review-table.c.may-change-columns](../part-10-review-tables/legal-review-table/00-about.md) (may add, edit, re-run, reorder and remove columns, and set instructions): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View
- Example legal-review-column.add-from-templates.x.use-my-nda-renewal-template-in-the-chat: Given "Supplier renewals" is open beside its chat; Grace has Edit and owns the template "NDA renewals". When she sends "use my NDA renewal template". Then the template's columns are added and read, as Add template adds them, with "Added “NDA renewals”"; read back: Grace reopens the table; the template's columns are there and Add template shows it as Added.
- Example legal-review-column.add-from-templates.x.someone-elses-template: Given Matt saved "MSA deep dive" for himself only; it is not available to all Legal. When Grace sends "use Matt's MSA deep dive template" in her table's chat. Then no column is added from it, because Grace may not see it; what Clavia says waits on q.legal-review-table-template-named-not-found.
- Example legal-review-column.add-from-templates.x.lena-names-a-template: Given Lena has Review on "Supplier renewals"; Grace owns the table and the template "NDA renewals" is available to all Legal. When Lena sends "use the NDA renewal template" in the table's chat. Then no column is added; Clavia says "Only people who can edit this table can change its columns. Grace or someone with Edit can.".
- Example legal-review-column.add-from-templates.x.the-template-is-already-added: Given Grace added "NDA renewals" to "Supplier renewals" yesterday; Add template shows it as Added, with the hover "Already added to this table". When she sends "use my NDA renewal template" in the table's chat. Then no column is added again; what Clavia says waits on q.legal-review-table-template-named-not-found.

## 3. What happens to linked things

### Links this action changes

- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **keep**. The table's columns that the template's prompts mention are not changed; the new columns hold their ids and are read after them.
  - Rule [legal-review-column.r.column-read-after-columns-mentions-column](../part-10-review-tables/legal-review-column/00-about.md) (decided): **If** a prompt would mention its own column or a column that mentions it (legal-review-column.c.may-mention), **the system shall** refuse it with "A column can’t use itself, or a column that uses it."; otherwise a column is read after the columns it mentions.
- **legal-review-reading.l.columns** (legal-review-reading → legal-review-column): **keep**. A reading that waits or runs goes on; the reading this action starts for the column waits its turn.
  - Rule [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) (decided): **While** another reading of the same table runs (legal-review-reading.c.another-runs-on-the-table), **when** a reading starts, **the system shall** make it wait, and say Waiting for the current reading to finish where its reading row would be; a reading of another table runs at once.
- **legal-review-table.l.templates-used** (legal-review-table → legal-review-template): **keep**. The template itself is not changed; the table now names it, so its picker shows it as Added.
  - Rule [legal-review-column.add-from-templates.r.a-template-already-used-shows-added](../part-10-review-tables/legal-review-column/add-from-templates.md) · A template already used in the table shows Added (its words are above).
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

- legal-review-reading.l.columns: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-column.add-from-templates.r.a-template-already-used-shows-added](../part-10-review-tables/legal-review-column/add-from-templates.md) · A template already used in the table shows Added (decided).
- **call-fails**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **copy**: n/a, the action copies a template's columns into the table, and the template is not changed; a column is not copied on its own.
- **deleted-link**: [legal-review-template.r.which-templates-a-person-sees](../part-10-review-tables/legal-review-template/00-about.md) · A person sees their own templates and those made available to all Legal (decided).
- **empty-input**: [legal-review-column.add-from-templates.r.a-template-already-used-shows-added](../part-10-review-tables/legal-review-column/add-from-templates.md) · A template already used in the table shows Added (decided).
- **lands-where**: [legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice](../part-10-review-tables/legal-review-column/add-from-templates.md) · A template's columns are added and read, never twice (decided; open: q.legal-review-column-who-reads-made-by-and-from-template, q.legal-review-column-a-templates-instructions-in-the-table).
- **locked**: [legal-review-column.add-from-templates.r.who-adds-a-template](../part-10-review-tables/legal-review-column/add-from-templates.md) · Who may add a template in the table (decided).
- **lost-answer**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **numeric-range**: [q.legal-review-column-several-past-100](../part-10-review-tables/legal-review-column/add-several.md). Open question: A table has 97 columns and the person adds 5 at once (Add N columns, Preview on 5, a template, the chat). What happens?
- **outside**: n/a, the add saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open).
- **part-done**: [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md). Open question: A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see?
- **read-cap**: n/a, the picker lists only the person's own templates and those made available to all Legal (legal-review-template.r.which-templates-a-person-sees); how many it lists before a search is q.legal-review-column-how-many-templates-the-picker-lists.
- **same-time**: [q.legal-review-column-one-template-added-twice-at-once](../part-10-review-tables/legal-review-column/add-from-templates.md). Open question: Grace and Matt add the same template to one table at the same moment. What happens?
- **server-check**: [legal-review-column.add-from-templates.r.who-adds-a-template](../part-10-review-tables/legal-review-column/add-from-templates.md) · Who may add a template in the table (decided).
- **time**: n/a, the columns are added when Add N templates is pressed; nothing waits on a clock.
- **who-may**: [legal-review-column.add-from-templates.r.who-adds-a-template](../part-10-review-tables/legal-review-column/add-from-templates.md) · Who may add a template in the table (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-review-column.r.column-read-after-columns-mentions-column](../part-10-review-tables/legal-review-column/00-about.md) · A column is read after the columns it mentions, and never mentions itself (decided).
- [legal-review-reading.start.r.one-reading-at-a-time-per-table](../part-10-review-tables/legal-review-reading/start.md) · A second reading of the same table waits (decided).
- [legal-review-view.r.settings-kept-per-person-per-table](../part-10-review-tables/legal-review-view/00-about.md) · Settings are kept per person per table (decided).
- [legal-review-template.r.which-templates-a-person-sees](../part-10-review-tables/legal-review-template/00-about.md) · A person sees their own templates and those made available to all Legal (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-lost-or-half-saved-change](../part-10-review-tables/legal-review-column/add.md) (two-way door, open): A column add or change saves the column, moves the table's Last updated and starts a reading. If one of these fails, or the answer is lost while the save may still land, what does the person see? If no answer: the column and Last updated save together or not at all; the reading starts only once the save has landed; on a lost answer the card or dialog stays open with its words, the screen looks for the column for 10 seconds, and a second press in that time adds nothing.
- [q.legal-review-column-a-templates-instructions-in-the-table](../part-10-review-tables/legal-review-column/add-from-templates.md) (two-way door, open): A template keeps instructions as well as columns. When it is added in a table (Add template), do its instructions join the table's? If no answer: yes: each instruction the table does not already have is added after the table's own, and the chat says so.
- [q.legal-review-column-how-many-templates-the-picker-lists](../part-10-review-tables/legal-review-column/add-from-templates.md) (two-way door, open): How many templates does the picker list before the person searches? If no answer: all the person may see, newest first, loaded in pages of 50 as they scroll.
- [q.legal-review-column-one-template-added-twice-at-once](../part-10-review-tables/legal-review-column/add-from-templates.md) (two-way door, open): Grace and Matt add the same template to one table at the same moment. What happens? If no answer: the first add lands; the second adds nothing, since every column is already in the table, and the template is recorded once.
- [q.legal-review-column-several-past-100](../part-10-review-tables/legal-review-column/add-several.md) (two-way door, open): A table has 97 columns and the person adds 5 at once (Add N columns, Preview on 5, a template, the chat). What happens? If no answer: nothing is added and the column limit message shows, so the person picks which to leave out.
- [q.legal-review-column-who-reads-made-by-and-from-template](../part-10-review-tables/legal-review-column/00-about.md) (two-way door, open): Nothing on the table screen shows who made a column or which template it came from. Keep these two fields, and who reads them? If no answer: keep both: made by for the record, from template so Add template does not add a template's column twice after it is renamed; neither is shown.
- [q.legal-review-table-template-named-not-found](../part-10-review-tables/legal-review-column/add-from-templates.md) (two-way door, open): A person names a template in the table's chat that matches none of the templates they may see, one they may not see, or one already added to this table. What does Clavia say? If no answer: it says it couldn't find a template of that name among theirs and offers Add template, or, for one already added, that it is already added to this table, and goes on with the rest of the request.

See also: [the legal-review-column page](../part-10-review-tables/legal-review-column/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
