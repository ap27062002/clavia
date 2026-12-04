---
id: legal-review-column
kind: thing
title: Review table column (a question)
part: part-10-review-tables
features: [feat.review-table-columns]
stored_as: planned, legal_review_column, one row per column of a table (dec.2026-12-03.review-tables-are-stored-as-their-own-objects)
parent: none
held_by: [legal-review-template]
runs: no
status: draft
old_ids: []
---

# Review table column (a question)

## 1. What it is
One question Clavia asks of every document in a table. A column has a name, a prompt (what Clavia
should find), an answer type, and for a Single select or a Multi-select its options, each with a colour. A prompt may
mention other columns of the same table with @; for each row Clavia then uses the mentioned column's
answer from that row, with the document (legal-review-column.r.row-clavia-uses-mentioned-column-answer).
Columns are made by people or by Clavia through the chat (legal-review-column.r.made-by-people-or-by-clavia),
and every column is read from the documents: there are no calculated columns and no columns copied
from the Repository. One order of columns holds for everyone.

A column may first be a preview, read only for the first 5 documents in the table's current order,
until it is run on the rest or discarded (section 3). A review-table template keeps the same shape
of a column (name, prompt with its mentions, answer type, options with their colours) in its own
columns (legal-review-template.f.columns), so this page is held by legal-review-template. **Nothing
of it is built**: its rules come from the request (`decided`) or wait on a question (`unknown`), and its
action pages are all `ours: no-code-yet`.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-column.f.table | table | planned `tableId` | id | yes | no | legal-review-column.l.table | the table the column is in. Written once by the action that adds the column, and never changed: a column never moves to another table | pm:request-2026-11-30-review-tables.md "A prompt can mention other columns of the same table with **@** (15.7)." |
| legal-review-column.f.name | Column name | planned `name` | text | yes | no | n/a: words, not an id | the column's name, in its header (in full on hover) and in every mention of it. Unique in its table. Left blank in the card, it is made from the prompt (up to three words, question words left out) or "Untitled column". Set when the column is added; changed by legal-review-column.rename (started by legal-review-column.edit or legal-review-column.change-from-chat), which renames every mention of it too | pm:request-2026-11-30-review-tables.md "It has a **name**, a **prompt** (what Clavia should find) and an **answer type** (2.4)." · pm:request-2026-11-30-review-tables.md "Renaming a mentioned column renames the mention." |
| legal-review-column.f.prompt | Prompt | planned `prompt` | text | yes | no | n/a: words; the mentions in it are held in legal-review-column.f.mentions | what Clavia should find in every document, with the @mentions of other columns. Required: an empty prompt keeps focus in it. Set when the column is added; changed by legal-review-column.edit, legal-review-column.preview-again and legal-review-column.change-from-chat; a changed prompt starts a re-run reading | pm:request-2026-11-30-review-tables.md "Required. Typing **@** lists the table's columns (15.7)." |
| legal-review-column.f.answer-type | Answer type | planned `answerType` | choice: free-text, pick-one, pick-many, yes-no, date, number, currency | yes | no | n/a: a choice, not an id | what an answer holds and how it is edited, one of the seven types of kinds-legal-review-answer-type.md (kind.legal-review-answer-type): Free text, Single select, Multi-select, Yes / No, Date, Number and Currency (dec.2026-12-02.seven-answer-types-with-yes-no). Yes / No is a type of its own; Clause text is no longer a type. Set when the column is added; changed by legal-review-column.edit and legal-review-column.preview-again; a changed type starts a re-run reading | pm:request-2026-12-02-review-tables-new-design.md "**Answer types:** Free text, Single select, Multi-select, Yes / No, Date, Number and Currency." · pm:request-2026-12-02-review-tables-new-design.md "Yes / No is added; this reverses the earlier" · pm:request-2026-12-02-review-tables-new-design.md "Clause text goes." |
| legal-review-column.f.options | Options | planned `options` | json | no | no | n/a: keys are label and colour; a colour is one value of kind.legal-review-option-colour, and no key names a record | a Single select's or Multi-select's options, in order, each with its colour, one of the 12 of kinds-legal-review-option-colour.md; each new option takes the next of the 12 in order (grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate), and the square beside it (Change colour) picks another (dec.2026-12-02.twelve-option-colours); empty for every other type. A repeat is ignored; a Single select or Multi-select needs at least one option. Set when the column is added; changed by legal-review-column.edit (options and colours) and legal-review-column.preview-again. Answers show as chips in their option's colour, and these columns sort in the order of their options | pm:request-2026-11-30-review-tables.md "A Pick list also has its **options**." · pm:request-2026-12-02-review-tables-new-design.md "Each new option takes the next of 12 colours, in order: grey, blue, green, amber, red, purple, teal, sky, rose, olive, brown, slate." · pm:request-2026-12-02-review-tables-new-design.md "The answer shows as a chip in its colour." |
| legal-review-column.f.position | place | planned `position` | number | yes | no | n/a: a number, not an id | the column's place left to right, the same for everyone. A new column goes at the end; moved by legal-review-column.move (dragging its header, or the chat); there is no Move left or Move right (dec.2026-12-02.columns-move-only-by-dragging) | pm:request-2026-11-30-review-tables.md "The order is the same for everyone." · pm:request-2026-12-02-review-tables-new-design.md "Move left and Move right (columns move by dragging their header);" |
| legal-review-column.f.preview | Preview | planned `preview` | bool | yes | no | n/a: a yes or no, not an id | true while the column is a preview, read for the first 5 documents only and tagged Preview in its header (legal-review-column.s.preview). Set true by legal-review-column.preview; set false by legal-review-column.run-preview; a preview column that is discarded is gone (legal-review-column.discard-preview) | pm:request-2026-11-30-review-tables.md "**Preview** adds the column now, tagged **Preview**, moves the table to it, and reads **only the first 5 documents in the table's current order**" |
| legal-review-column.f.mentions | mentions | planned `mentionedColumns` | list | no | no | n/a: each item is a column id of the same table; the ids are the link legal-review-column.l.mentions | the columns the prompt mentions with @, shown in the prompt by their names (legal-review-column.r.a-mention-uses-the-same-rows-answer). Written with the prompt, by every action that writes it; never itself or a column that mentions it (legal-review-column.c.may-mention). A mentioned column that is removed leaves plain text in the prompt and leaves this list (legal-review-column.remove.r.a-mention-becomes-plain-text); Undo of the remove puts the mention back (legal-review-column.remove.r.undo-puts-the-column-back), and a column added later under the same name is not mentioned | pm:request-2026-11-30-review-tables.md "Picking one inserts its name as a mention." |
| legal-review-column.f.made-by | made by | planned `madeBy` | choice: person, clavia | yes | no | n/a: a choice, not an id | whether a person made the column (the column card, Add columns › With AI or Manually, or From a template) or Clavia did through the chat (the first columns, a column asked for, a suggestion, an offer card). Set once when the column is added. Kept for the record: no screen shows it and no rule reads it in this version (the PM's answer to q.legal-review-column-who-reads-made-by-and-from-template) | pm:request-2026-11-30-review-tables.md "Columns are made by people (15.3, 15.4) or by Clavia through the chat (B3, B6)." |
| legal-review-column.f.from-template | from template | planned `fromTemplateId` | id | no | no | legal-review-column.l.from-template | the review-table template the column was added from, as one of its fields picked at the start or in Add columns › From a template (legal-review-column.add-from-templates). Set once. No screen shows it; the template picker reads it, so a field of that template already in the table says Already in the table and is not added again, even after the column is renamed (legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice) | pm:request-2026-11-30-review-tables.md "a column already in the table is not added twice." · pm:request-2026-12-02-review-tables-new-design.md "In a table, a field already in the table says" |

## 3. States
The stage is stored in `preview`. While a column is read, its header shows a reading mark: that is the
reading's state (legal-review-reading.s.running), not the column's.

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-review-column.s.preview | Preview | read for the first 5 documents in the table's current order only; the other rows show "···" | `preview = true` | legal-review-column.preview (from the column card or Preview on 5 in the Add columns dialog) | legal-review-column.run-preview, to On every document; legal-review-column.discard-preview (Discard, ×, or Delete column on its menu); legal-review-table.delete. A duplicate copies it as an ordinary column, On every document, read for every row (legal-review-table.duplicate.r.what-is-copied-and-what-is-not) | no | pm:request-2026-11-30-review-tables.md "After a preview the footer reads **Preview**" |
| legal-review-column.s.on-every-document | On every document | asked of every document in the table | `preview = false` | legal-review-column.add, legal-review-column.add-several, legal-review-column.add-from-templates, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question; legal-review-column.run-preview, from Preview; legal-review-table.duplicate (the copy's columns) | legal-review-column.remove; legal-review-table.delete | no | pm:request-2026-11-30-review-tables.md "**Add** adds the column at the end and reads every document." |

## 4. Part-way states
None: a column holds nobody part way through anything.

## 5. Part-way things that reach it
None: the column pages answer this link by link instead. Waiting and Reading (legal-review-reading.s.waiting, legal-review-reading.s.running) are the reading's own part-way states and hold no person; the ripple row of each column action on legal-review-reading.l.columns says what that action does to them.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-review-column.l.table | legal-review-table | `tableId` | one | nothing | id only | cascade legal-review-table.delete.r.delete-name-deletes-table-answers-comments | keep legal-review-table.archive.r.keeps-answers-comments-history-sharing | n/a: tables are never merged | copy legal-review-table.duplicate.r.what-is-copied-and-what-is-not | pm:request-2026-11-30-review-tables.md "Makes a new Active table with the same documents, columns and instructions, **read again from the start**." |
| legal-review-column.l.mentions | legal-review-column | `mentionedColumns[]` | many | write check | legal-review-column.f.name | clear legal-review-column.remove.r.a-mention-becomes-plain-text | n/a: a column has no archive | n/a: columns are never merged | copy legal-review-table.duplicate.r.what-is-copied-and-what-is-not | pm:request-2026-11-30-review-tables.md "uses this column in its prompt. Its answers stay as they are, and the mention becomes plain text." · pm:request-2026-12-02-review-tables-new-design.md "They no longer ask first." |
| legal-review-column.l.from-template | legal-review-template | `fromTemplateId` | one | nothing | id only | n/a: a review-table template has no delete in this version | n/a: a review-table template has no archive | n/a: templates are never merged | copy legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | pm:request-2026-11-30-review-tables.md "There is no page to rename, delete or share templates in this version (31)." |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Add one column with + Add column, and read every document for it](../../answers/legal-review-column-add.md), [Add a new table's first columns, from the request or the question card](../../answers/legal-review-column-add-first-columns.md), [Ask for a new table's first columns with the question card](../../answers/legal-review-column-add-first-columns-from-the-card.md), [Add a new table's first columns when the request says what to find](../../answers/legal-review-column-add-first-columns-from-the-request.md), [Add columns asked for by name in the table's chat](../../answers/legal-review-column-add-from-chat.md), [Add the fields picked from a review-table template to a table](../../answers/legal-review-column-add-from-templates.md), [Add several columns at once from the Add columns dialog](../../answers/legal-review-column-add-several.md), [Rename, move, remove or change a column by asking the chat](../../answers/legal-review-column-change-from-chat.md), [Discard a preview column, or every preview column](../../answers/legal-review-column-discard-preview.md), [Edit a column's prompt, type or options, and re-run it](../../answers/legal-review-column-edit.md), [Draft columns from a description with Add columns › With AI](../../answers/legal-review-column-generate-drafts.md), [Move a column to another place in the table](../../answers/legal-review-column-move.md), [Offer a column for a typed question, and add it on Add column](../../answers/legal-review-column-offer-from-a-question.md), [Preview a new column on the first 5 documents](../../answers/legal-review-column-preview.md), [Change a preview column and read the same 5 documents again](../../answers/legal-review-column-preview-again.md), [Delete a column and its answers, with Undo](../../answers/legal-review-column-remove.md), [Rename a column, and every mention of it](../../answers/legal-review-column-rename.md), [Run a preview column on the rest of the documents](../../answers/legal-review-column-run-preview.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-review-answer.l.column | [legal-review-answer](../legal-review-answer/00-about.md) | id only | cascade legal-review-column.remove.r.goes-at-once-with-undo | n/a: a column has no archive of its own; archiving the table keeps its answers (legal-review-table.archive.r.keeps-answers-comments-history-sharing) | n/a: columns are never merged |
| legal-review-column.l.mentions | [legal-review-column](00-about.md) | legal-review-column.f.name | clear legal-review-column.remove.r.a-mention-becomes-plain-text | n/a: a column has no archive | n/a: columns are never merged |
| legal-review-reading.l.columns | [legal-review-reading](../legal-review-reading/00-about.md) | id only | clear legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | n/a: a column has no archive of its own | n/a: columns are never merged |
| legal-review-view.l.filter-columns | [legal-review-view](../legal-review-view/00-about.md) | legal-review-column.f.answer-type | clear legal-review-view.r.a-removed-column-leaves-every-view | n/a: a column has no archive | n/a: columns are never merged |
| legal-review-view.l.hidden-columns | [legal-review-view](../legal-review-view/00-about.md) | id only | clear legal-review-view.r.a-removed-column-leaves-every-view | n/a: a column has no archive | n/a: columns are never merged |
| legal-review-view.l.sort-column | [legal-review-view](../legal-review-view/00-about.md) | legal-review-column.f.answer-type | clear legal-review-view.r.a-removed-column-leaves-every-view | n/a: a column has no archive | n/a: columns are never merged |
| legal-review-view.l.width-columns | [legal-review-view](../legal-review-view/00-about.md) | id only | clear legal-review-view.r.a-removed-column-leaves-every-view | n/a: a column has no archive | n/a: columns are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-review-reading). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-review-table.archive (Archive a review table) | legal-review-column.l.table | keep | Archive keeps everything in the table | legal-review-table.archive.r.keeps-answers-comments-history-sharing | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-column.l.table | cascade | Delete table deletes the table, its answers, comments and history for everyone | legal-review-table.delete.r.delete-name-deletes-table-answers-comments | [open](../../answers/legal-review-table-delete.md) |
| legal-review-answer.read (Read a document and write its answer) | legal-review-answer.l.column | keep | the column gains this row's answer; its header shows the reading's progress (legal-review-reading.start.r.a-filling-column-shows-its-progress) | legal-review-answer.read.r.a-reading-writes-one-answer-per-cell | [open](../../answers/legal-review-answer-read.md) |
| legal-review-reading.read-the-rest (Read the other N after a reading was stopped) | legal-review-reading.l.columns | keep | the stopped reading's columns are read for the rest; no column changes | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | [open](../../answers/legal-review-reading-read-the-rest.md) |
| legal-review-reading.rerun-after-an-instruction (Re-run the columns a new or changed instruction affects) | legal-review-reading.l.columns | keep | the columns' name, prompt, type and options stay as they are | legal-review-reading.rerun-after-an-instruction.r.re-run-n-columns-reads-them-again | [open](../../answers/legal-review-reading-rerun-after-an-instruction.md) |
| legal-review-reading.rerun-from-chat (Ask Clavia in the table's chat to re-run a column, a row or one answer) | legal-review-reading.l.columns | keep | the column's name, prompt, type and options stay as they are | legal-review-reading.rerun-from-chat.r.the-confirm-card-then-the-reading | [open](../../answers/legal-review-reading-rerun-from-chat.md) |
| legal-review-reading.rerun (Re-run a column, a row or the ticked rows of a review table) | legal-review-reading.l.columns | keep | the column's name, prompt, type and options stay as they are | legal-review-reading.rerun.r.rerun-column-reads-every-answer-of-the-column | [open](../../answers/legal-review-reading-rerun.md) |
| legal-review-reading.start (A reading of a review table starts, waits its turn, shows its progress and ends) | legal-review-reading.l.columns | keep | the columns read keep their name, prompt, type and place; only their answers are written | legal-review-reading.start.r.makes-a-reading-for-what-started-it | [open](../../answers/legal-review-reading-start.md) |
| legal-review-reading.update-changed-files (Read again the changed files of a review table's watched folders, on Sync) | legal-review-reading.l.columns | keep | every column is read for those rows; no column changes | legal-review-reading.update-changed-files.r.reads-the-changed-files-again-as-a-rerun | [open](../../answers/legal-review-reading-update-changed-files.md) |
| legal-review-table.archive (Archive a review table) | legal-review-column.l.table | keep | every column stays, read only | legal-review-table.archive.r.keeps-answers-comments-history-sharing | [open](../../answers/legal-review-table-archive.md) |
| legal-review-table.delete (Delete a review table for good) | legal-review-column.l.table | cascade | every column goes with the table, with its answers | legal-review-table.delete.r.delete-name-deletes-table-answers-comments | [open](../../answers/legal-review-table-delete.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-column.l.from-template | copy | each copied column keeps the template it came from | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-column.l.mentions | copy | each mention is copied, pointing at the copy's own column | legal-review-table.duplicate.r.the-copy-points-at-its-own-columns | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-column.l.table | copy | each column becomes a column of the copy, in the same order | legal-review-table.duplicate.r.what-is-copied-and-what-is-not | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-view.l.filter-columns | clear | a filter on a column of the original is not carried; the copy shows every row | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-table.duplicate (Duplicate a review table) | legal-review-view.l.sort-column | clear | a sort on a column of the original is not carried; the copy shows the table's own order | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults | [open](../../answers/legal-review-table-duplicate.md) |
| legal-review-view.change-from-chat (Sort, filter, hide or show a review table's columns by asking Clavia) | legal-review-view.l.filter-columns | keep | the columns are not changed; the asker's view stores the ones its rule uses | legal-review-view.change-from-chat.r.filter-value-show-only-ones-days | [open](../../answers/legal-review-view-change-from-chat.md) |
| legal-review-view.change-from-chat (Sort, filter, hide or show a review table's columns by asking Clavia) | legal-review-view.l.hidden-columns | keep | the column and its answers are not changed; the asker's view lists it as hidden or not | legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers | [open](../../answers/legal-review-view-change-from-chat.md) |
| legal-review-view.change-from-chat (Sort, filter, hide or show a review table's columns by asking Clavia) | legal-review-view.l.sort-column | keep | the column is not changed; the asker's view stores it as their sort | legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest | [open](../../answers/legal-review-view-change-from-chat.md) |
| legal-review-view.filter (Filter a review table's rows, for yourself) | legal-review-view.l.filter-columns | keep | the columns are not changed; the person's view stores the ids of the columns its rules use | legal-review-view.filter.r.drops-unfinished-rules-applies-rest-closes | [open](../../answers/legal-review-view-filter.md) |
| legal-review-view.hide-column (Hide a column of a review table, for yourself) | legal-review-view.l.hidden-columns | keep | the column and its answers are not changed; the person's view stores its id as hidden | legal-review-view.hide-column.r.hidden-for-this-person-only | [open](../../answers/legal-review-view-hide-column.md) |
| legal-review-view.resize-column (Resize a column of a review table, for yourself) | legal-review-view.l.width-columns | keep | the column is not changed; the person's view stores its width under the column's id | legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person | [open](../../answers/legal-review-view-resize-column.md) |
| legal-review-view.show-column (Show a hidden column of a review table again) | legal-review-view.l.hidden-columns | keep | the column is not changed; the person's view no longer lists it as hidden | legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all | [open](../../answers/legal-review-view-show-column.md) |
| legal-review-view.sort (Sort a review table by a column, for yourself) | legal-review-view.l.sort-column | keep | the column is not changed; the person's view stores its id as their sort, until they sort another way or clear it | legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu | [open](../../answers/legal-review-view-sort.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the action Make a review table from documents sent in the chat (`legal-review-table.start-from-sent-documents`) | legal-review-column.add-first-columns | [open](../../answers/legal-review-column-add-first-columns.md) |
| the action Search the Repository and put what is found in a review table (`legal-review-table.start-from-a-search`) | legal-review-column.add-first-columns | [open](../../answers/legal-review-column-add-first-columns.md) |
| the action Start a review table from one or more templates (`legal-review-table.start-from-a-template`) | legal-review-column.add-first-columns | [open](../../answers/legal-review-column-add-first-columns.md) |
| the Adds (a column asked for by name, a suggestion clicked, the first request's columns): at once, with Undo, which removes it with its answers kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.adds`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed kind on Which columns a topic or question needs (`kind.review-column-topic.anything-else`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Assignment, transferring the contract → Assignment (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.assignment`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Renewing automatically → Auto-renews (Yes / No) kind on Which columns a topic or question needs (`kind.review-column-topic.auto-renews`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Change of control, acquisition, merger → Change of control (Single select: Consent needed / Notice only / Not addressed) kind on Which columns a topic or question needs (`kind.review-column-topic.change-of-control`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each kind on Which columns a topic or question needs (`kind.review-column-topic.data-protection-topics`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the End date, when the term ends → End date (Date) kind on Which columns a topic or question needs (`kind.review-column-topic.end-date`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Fees, value, spend → Annual value (Currency) kind on Which columns a topic or question needs (`kind.review-column-topic.fees-value-spend`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Governing law, jurisdiction, what law governs → Governing law (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.governing-law`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) kind on Which columns a topic or question needs (`kind.review-column-topic.insurance-audit-service-levels`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for kind on Which columns a topic or question needs (`kind.review-column-topic.liability-caps`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Our side (buyer or seller) → Our side (Single select: Buyer / Seller) kind on Which columns a topic or question needs (`kind.review-column-topic.our-side`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the The counterparty, the parties → Counterparty, Parties (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.parties`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Payment, invoices → Payment terms (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.payment`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) kind on Which columns a topic or question needs (`kind.review-column-topic.renewal-notice-deadlines`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Signed by both → Signed by both (Yes / No) kind on Which columns a topic or question needs (`kind.review-column-topic.signed-by-both`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Start date, initial term → Start date (Date), Initial term (Number) kind on Which columns a topic or question needs (`kind.review-column-topic.start-date-initial-term`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the A summary of each document → Summary (Free text: one line, short or full, from the words) kind on Which columns a topic or question needs (`kind.review-column-topic.summary`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Single select: Us only / Either party / Neither) kind on Which columns a topic or question needs (`kind.review-column-topic.termination`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the What should I look for in these documents? — first columns when the request is unclear; 1 to 3 suggestions, Something else, Skip; can skip kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.what-should-i-look-for`) | legal-review-column.add-first-columns-from-the-card | [open](../../answers/legal-review-column-add-first-columns-from-the-card.md) |
| the Adds (a column asked for by name, a suggestion clicked, the first request's columns): at once, with Undo, which removes it with its answers kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.adds`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed kind on Which columns a topic or question needs (`kind.review-column-topic.anything-else`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Assignment, transferring the contract → Assignment (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.assignment`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Renewing automatically → Auto-renews (Yes / No) kind on Which columns a topic or question needs (`kind.review-column-topic.auto-renews`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Change of control, acquisition, merger → Change of control (Single select: Consent needed / Notice only / Not addressed) kind on Which columns a topic or question needs (`kind.review-column-topic.change-of-control`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each kind on Which columns a topic or question needs (`kind.review-column-topic.data-protection-topics`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the End date, when the term ends → End date (Date) kind on Which columns a topic or question needs (`kind.review-column-topic.end-date`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Fees, value, spend → Annual value (Currency) kind on Which columns a topic or question needs (`kind.review-column-topic.fees-value-spend`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Governing law, jurisdiction, what law governs → Governing law (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.governing-law`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) kind on Which columns a topic or question needs (`kind.review-column-topic.insurance-audit-service-levels`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for kind on Which columns a topic or question needs (`kind.review-column-topic.liability-caps`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Our side (buyer or seller) → Our side (Single select: Buyer / Seller) kind on Which columns a topic or question needs (`kind.review-column-topic.our-side`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the The counterparty, the parties → Counterparty, Parties (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.parties`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Payment, invoices → Payment terms (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.payment`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) kind on Which columns a topic or question needs (`kind.review-column-topic.renewal-notice-deadlines`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Signed by both → Signed by both (Yes / No) kind on Which columns a topic or question needs (`kind.review-column-topic.signed-by-both`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Start date, initial term → Start date (Date), Initial term (Number) kind on Which columns a topic or question needs (`kind.review-column-topic.start-date-initial-term`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the A summary of each document → Summary (Free text: one line, short or full, from the words) kind on Which columns a topic or question needs (`kind.review-column-topic.summary`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Single select: Us only / Either party / Neither) kind on Which columns a topic or question needs (`kind.review-column-topic.termination`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Adding columns… / Added columns: <names> · N columns kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.added-columns`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the action Make a review table from documents sent in the chat (`legal-review-table.start-from-sent-documents`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the action Put the documents a search found in a review table, from the question card (`legal-review-table.start-from-found-documents`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the action Start a review table from one or more templates (`legal-review-table.start-from-a-template`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the action Make a review table from a question, from the Start in chat page (`legal-review-table.start-from-a-question`) | legal-review-column.add-first-columns-from-the-request | [open](../../answers/legal-review-column-add-first-columns-from-the-request.md) |
| the Adds (a column asked for by name, a suggestion clicked, the first request's columns): at once, with Undo, which removes it with its answers kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.adds`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed kind on Which columns a topic or question needs (`kind.review-column-topic.anything-else`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Assignment, transferring the contract → Assignment (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.assignment`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Renewing automatically → Auto-renews (Yes / No) kind on Which columns a topic or question needs (`kind.review-column-topic.auto-renews`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Change of control, acquisition, merger → Change of control (Single select: Consent needed / Notice only / Not addressed) kind on Which columns a topic or question needs (`kind.review-column-topic.change-of-control`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each kind on Which columns a topic or question needs (`kind.review-column-topic.data-protection-topics`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the End date, when the term ends → End date (Date) kind on Which columns a topic or question needs (`kind.review-column-topic.end-date`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Fees, value, spend → Annual value (Currency) kind on Which columns a topic or question needs (`kind.review-column-topic.fees-value-spend`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Governing law, jurisdiction, what law governs → Governing law (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.governing-law`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) kind on Which columns a topic or question needs (`kind.review-column-topic.insurance-audit-service-levels`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for kind on Which columns a topic or question needs (`kind.review-column-topic.liability-caps`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Our side (buyer or seller) → Our side (Single select: Buyer / Seller) kind on Which columns a topic or question needs (`kind.review-column-topic.our-side`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the The counterparty, the parties → Counterparty, Parties (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.parties`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Payment, invoices → Payment terms (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.payment`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) kind on Which columns a topic or question needs (`kind.review-column-topic.renewal-notice-deadlines`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Signed by both → Signed by both (Yes / No) kind on Which columns a topic or question needs (`kind.review-column-topic.signed-by-both`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Start date, initial term → Start date (Date), Initial term (Number) kind on Which columns a topic or question needs (`kind.review-column-topic.start-date-initial-term`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the A summary of each document → Summary (Free text: one line, short or full, from the words) kind on Which columns a topic or question needs (`kind.review-column-topic.summary`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Single select: Us only / Either party / Neither) kind on Which columns a topic or question needs (`kind.review-column-topic.termination`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.column-change`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Added a column: <name> kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.added-a-column`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the Adding columns… / Added columns: <names> · N columns kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.added-columns`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the action Press a follow-up under a reply, which sends it as your own message about its own output (`chat-turn.press-a-suggestion`) | legal-review-column.add-from-chat | [open](../../answers/legal-review-column-add-from-chat.md) |
| the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.column-change`) | legal-review-column.add-from-templates | [open](../../answers/legal-review-column-add-from-templates.md) |
| the action Start a review table from one or more templates (`legal-review-table.start-from-a-template`) | legal-review-column.add-from-templates | [open](../../answers/legal-review-column-add-from-templates.md) |
| the Changes answers (bulk edit, re-run, re-run after an instruction, changing a column's prompt or type): the confirm card first, then Undo where it can be undone (bulk edit) kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.changes-answers`) | legal-review-column.change-from-chat | [open](../../answers/legal-review-column-change-from-chat.md) |
| the Removes (a column, rows): the confirm card first, then Undo kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.removes`) | legal-review-column.change-from-chat | [open](../../answers/legal-review-column-change-from-chat.md) |
| the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run, and before drafts to more than 5 counterparties (That’s N drafts. … Go ahead?); Change N answers / Remove / Assign / Re-run / Write N drafts (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.confirm-card`) | legal-review-column.change-from-chat | [open](../../answers/legal-review-column-change-from-chat.md) |
| the 6. Column changes: add, rename, remove, move, re-run (and renaming the table) kind on What Clavia does with each kind of message beside a table (`kind.review-table-message.column-change`) | legal-review-column.change-from-chat | [open](../../answers/legal-review-column-change-from-chat.md) |
| the Clause text (removed: no longer a type; dec.2026-12-02.seven-answer-types-with-yes-no) — held the clause's own words, as written kind on Answer types of a review-table column (`kind.legal-review-answer-type.clause-text`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Currency — holds an amount and its currency (USD 2,000,000), or a rule in words when the document gives one (12 months of fees); edited as typed text; filtered with the Currency conditions, within one currency; sorted as amounts within one currency, rules in words after amounts kind on Answer types of a review-table column (`kind.legal-review-answer-type.currency`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Date — holds one date, written 30 Jun 2027 (D Mon YYYY); edited with the native date picker or as typed text; filtered as a date; sorted as dates kind on Answer types of a review-table column (`kind.legal-review-answer-type.date`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Free text — holds a short answer in words; edited as text; filtered as text; sorted A–Z, upper and lower case the same kind on Answer types of a review-table column (`kind.legal-review-answer-type.free-text`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Number — holds a number with its unit (60 days, 3 years, 12); edited as typed text; filtered as a number, periods in days; sorted as amounts, periods in days kind on Answer types of a review-table column (`kind.legal-review-answer-type.number`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Multi-select (was Pick list (many)) — holds one or more of the column's options, each a chip in its option's colour; edited as a list of the options with ticks; filtered as a pick, Is matching when the answer includes the option; sorted in the order of the options kind on Answer types of a review-table column (`kind.legal-review-answer-type.pick-many`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Single select (was Pick list (one)) — holds one of the column's options, shown as a chip in its option's colour; edited as a list of the options; filtered as a pick; sorted in the order of the options kind on Answer types of a review-table column (`kind.legal-review-answer-type.pick-one`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Yes / No — holds Yes or No, shown as a Yes or No chip; edited by picking Yes or No; filtered as a pick with Is and Is not; sorted Yes before No, empty answers last; Not found and Not applicable as for every type kind on Answer types of a review-table column (`kind.legal-review-answer-type.yes-no`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Amber (4 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.amber`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Blue (2 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.blue`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Brown (11 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.brown`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Green (3 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.green`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Grey (1 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.grey`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Olive (10 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.olive`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Purple (6 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.purple`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Red (5 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.red`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Rose (9 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.rose`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Sky (8 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.sky`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Slate (12 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.slate`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Teal (7 of 12) kind on Colours of a Single select or Multi-select option (`kind.legal-review-option-colour.teal`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the action Rename, move, remove or change a column by asking the chat (`legal-review-column.change-from-chat`) | legal-review-column.edit | [open](../../answers/legal-review-column-edit.md) |
| the Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed kind on Which columns a topic or question needs (`kind.review-column-topic.anything-else`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Assignment, transferring the contract → Assignment (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.assignment`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Renewing automatically → Auto-renews (Yes / No) kind on Which columns a topic or question needs (`kind.review-column-topic.auto-renews`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Change of control, acquisition, merger → Change of control (Single select: Consent needed / Notice only / Not addressed) kind on Which columns a topic or question needs (`kind.review-column-topic.change-of-control`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each kind on Which columns a topic or question needs (`kind.review-column-topic.data-protection-topics`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the End date, when the term ends → End date (Date) kind on Which columns a topic or question needs (`kind.review-column-topic.end-date`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Fees, value, spend → Annual value (Currency) kind on Which columns a topic or question needs (`kind.review-column-topic.fees-value-spend`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Governing law, jurisdiction, what law governs → Governing law (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.governing-law`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) kind on Which columns a topic or question needs (`kind.review-column-topic.insurance-audit-service-levels`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for kind on Which columns a topic or question needs (`kind.review-column-topic.liability-caps`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Our side (buyer or seller) → Our side (Single select: Buyer / Seller) kind on Which columns a topic or question needs (`kind.review-column-topic.our-side`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the The counterparty, the parties → Counterparty, Parties (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.parties`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Payment, invoices → Payment terms (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.payment`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) kind on Which columns a topic or question needs (`kind.review-column-topic.renewal-notice-deadlines`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Signed by both → Signed by both (Yes / No) kind on Which columns a topic or question needs (`kind.review-column-topic.signed-by-both`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Start date, initial term → Start date (Date), Initial term (Number) kind on Which columns a topic or question needs (`kind.review-column-topic.start-date-initial-term`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the A summary of each document → Summary (Free text: one line, short or full, from the words) kind on Which columns a topic or question needs (`kind.review-column-topic.summary`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Single select: Us only / Either party / Neither) kind on Which columns a topic or question needs (`kind.review-column-topic.termination`) | legal-review-column.generate-drafts | [open](../../answers/legal-review-column-generate-drafts.md) |
| the action Rename, move, remove or change a column by asking the chat (`legal-review-column.change-from-chat`) | legal-review-column.move | [open](../../answers/legal-review-column-move.md) |
| the Adds, from a typed question (a column the table lacks): the offer card first kind on How a change by chat is done, at once with Undo or after a confirm card (`kind.review-chat-change.adds-from-a-typed-question`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Anything else → one new Free text column: a short name from the question (up to three words, question words left out), and the question as its prompt; the offer card shows both, and they can be changed kind on Which columns a topic or question needs (`kind.review-column-topic.anything-else`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Assignment, transferring the contract → Assignment (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.assignment`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Renewing automatically → Auto-renews (Yes / No) kind on Which columns a topic or question needs (`kind.review-column-topic.auto-renews`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Change of control, acquisition, merger → Change of control (Single select: Consent needed / Notice only / Not addressed) kind on Which columns a topic or question needs (`kind.review-column-topic.change-of-control`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Sub-processors, breach notice, data location, deletion on exit, international transfers → one Free text column each kind on Which columns a topic or question needs (`kind.review-column-topic.data-protection-topics`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the End date, when the term ends → End date (Date) kind on Which columns a topic or question needs (`kind.review-column-topic.end-date`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Fees, value, spend → Annual value (Currency) kind on Which columns a topic or question needs (`kind.review-column-topic.fees-value-spend`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Governing law, jurisdiction, what law governs → Governing law (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.governing-law`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Insurance, audit, service levels → Insurance, Audit rights, Service levels (Free text, one each) kind on Which columns a topic or question needs (`kind.review-column-topic.insurance-audit-service-levels`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Liability, caps → Liability cap (Free text), and Cap amount (Currency) when an amount is asked for kind on Which columns a topic or question needs (`kind.review-column-topic.liability-caps`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Our side (buyer or seller) → Our side (Single select: Buyer / Seller) kind on Which columns a topic or question needs (`kind.review-column-topic.our-side`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the The counterparty, the parties → Counterparty, Parties (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.parties`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Payment, invoices → Payment terms (Free text) kind on Which columns a topic or question needs (`kind.review-column-topic.payment`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Renewal, notice, deadlines, expiry → Renewal date (Date), Notice period (Number), Notice deadline (Date, prompt The last day we can give notice to stop it renewing: @Renewal date minus @Notice period) kind on Which columns a topic or question needs (`kind.review-column-topic.renewal-notice-deadlines`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Signed by both → Signed by both (Yes / No) kind on Which columns a topic or question needs (`kind.review-column-topic.signed-by-both`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Start date, initial term → Start date (Date), Initial term (Number) kind on Which columns a topic or question needs (`kind.review-column-topic.start-date-initial-term`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the A summary of each document → Summary (Free text: one line, short or full, from the words) kind on Which columns a topic or question needs (`kind.review-column-topic.summary`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Ending early, termination, exit, walking away → Termination rights (Free text), Exit without cause (Single select: Us only / Either party / Neither) kind on Which columns a topic or question needs (`kind.review-column-topic.termination`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Add a <name> column? (the offer card) — a typed question needs a column the table doesn't have; Add column (Recommended), Not now; the column's name and prompt are shown and can be changed; needed, fixed kind on Every question card Clavia asks with in Review tables (`kind.review-table-card.add-a-column`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Added a column: <name> kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.added-a-column`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the Reading every document for it now. kind on The Thoughts steps of a review-table turn, and their wording (`kind.review-thoughts-step.reading-every-document`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the action Answer a question from the table's answers, citing cells (`legal-review-chat.answer-from-the-table`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the action Summarise a document or compare documents beside a table (`legal-review-chat.summarise-and-compare`) | legal-review-column.offer-from-a-question | [open](../../answers/legal-review-column-offer-from-a-question.md) |
| the action Rename, move, remove or change a column by asking the chat (`legal-review-column.change-from-chat`) | legal-review-column.remove | [open](../../answers/legal-review-column-remove.md) |
| the action Edit a column's prompt, type or options, and re-run it (`legal-review-column.edit`) | legal-review-column.rename | [open](../../answers/legal-review-column-rename.md) |
| the action Rename, move, remove or change a column by asking the chat (`legal-review-column.change-from-chat`) | legal-review-column.rename | [open](../../answers/legal-review-column-rename.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-review-column.c.may-mention | may mention that column | the other column is in the same table, is not this column, and does not mention this column, directly or through the columns it mentions. A prompt that breaks it is refused with "A column can’t use itself, or a column that uses it." | pm:request-2026-11-30-review-tables.md "A column can’t use itself, or a column that uses it." |

## 9. Always-true rules

### What a column is

#### legal-review-column.r.made-by-people-or-by-clavia · Columns are made by people or by Clavia
**The system shall** let columns be made by people, with + Add column or any of the toolbar's three ways to add columns, or by Clavia through the table's chat, and shall keep which made each.

```rule
id: legal-review-column.r.made-by-people-or-by-clavia
ears: ubiquitous
uses: [legal-review-column.f.made-by]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.x.one-of-each]
sources:
  - pm:request-2026-11-30-review-tables.md "Columns are made by people (15.3, 15.4) or by Clavia through the chat (B3, B6)."
```

```example
id: legal-review-column.x.one-of-each
rules: [legal-review-column.r.made-by-people-or-by-clavia]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace adds Governing law in the column card; Clavia adds Notice period after Grace asks the chat for it
when: both columns are in the table
then:
  - Governing law is kept as made by a person
  - Notice period is kept as made by Clavia
proof: none
```

### The header

#### legal-review-column.r.the-header-opens-the-column-menu · The whole header opens the column's menu
**When** a column's header is clicked, **the system shall** open the column's menu, the whole header being one button whose hover shows the column's full name; a click on a header never sorts.

```rule
id: legal-review-column.r.the-header-opens-the-column-menu
ears: event
uses: [legal-review-column.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.x.click-opens-the-menu]
sources:
  - pm:request-2026-11-30-review-tables.md "The whole header is a button that opens the column's menu (15.2). Its hover shows the full name."
  - pm:request-2026-11-30-review-tables.md "clicking a header never sorts"
```

```example
id: legal-review-column.x.click-opens-the-menu
rules: [legal-review-column.r.the-header-opens-the-column-menu]
case: n/a: an always-true rule, not a case
states: []
given:
  - the column is named "Liability cap and exclusions" and is cut in its header
when: Grace clicks the header
then:
  - the column menu opens
  - the rows are not sorted
  - hovering the header shows "Liability cap and exclusions"
proof: none
```

#### legal-review-column.r.shows-type-icon-hover-type-name · The header shows the type's icon, the name and its marks
**The system shall** show in a column's header the type's icon (hover: the type's name), the name, and, when they apply, the sort direction, "Filtered", "Preview" and a reading mark while the column is read.

```rule
id: legal-review-column.r.shows-type-icon-hover-type-name
ears: ubiquitous
uses: [legal-review-column.f.answer-type, legal-review-column.f.preview, legal-review-column.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.x.a-date-column-in-preview]
sources:
  - pm:request-2026-11-30-review-tables.md "It shows the type's icon (hover: the type's name), the name, and these marks when they apply: the sort direction,"
  - pm:request-2026-11-30-review-tables.md "and a reading mark while the column is being read."
```

```example
id: legal-review-column.x.a-date-column-in-preview
rules: [legal-review-column.r.shows-type-icon-hover-type-name]
case: n/a: an always-true rule, not a case
states: []
given:
  - Renewal date is a Date column in preview, sorted by Grace, and being read
when: Grace looks at its header
then:
  - it shows the Date icon (hover: "Date"), "Renewal date", the sort direction, "Preview" and the reading mark
proof: none
```

#### legal-review-column.r.the-column-menu-keys · The column menu's keys
**While** a column menu is open, **the system shall** move through its items with ↑ and ↓ and close it on Escape.

```rule
id: legal-review-column.r.the-column-menu-keys
ears: state
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.x.escape-closes-it]
sources:
  - pm:request-2026-11-30-review-tables.md "↑ and ↓ move through the items; Escape closes it."
```

```example
id: legal-review-column.x.escape-closes-it
rules: [legal-review-column.r.the-column-menu-keys]
case: keyboard
states: []
given:
  - Grace has a column menu open
when: she presses ↓ twice, then Escape
then:
  - the focus moved down two items
  - the menu closes and nothing is picked
proof: none
```

### @mentions

#### legal-review-column.r.typing-prompt-5-clavia-writes-lists · Typing @ in a prompt lists the table's columns
**When** @ is typed in a prompt, in the column card, Add columns › With AI or Manually, Edit question, or a prompt Clavia writes, **the system shall** list the table's columns, and picking one inserts its name as a mention.

```rule
id: legal-review-column.r.typing-prompt-5-clavia-writes-lists
ears: event
uses: [legal-review-column.f.prompt, legal-review-column.f.mentions]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.x.at-renewal]
sources:
  - pm:request-2026-11-30-review-tables.md "Typing **@** in a prompt (in 15.3, 15.4, 15.5, or when Clavia writes one) lists the table's columns. Picking one inserts its name as a mention."
  - pm:request-2026-12-02-review-tables-new-design.md "@ mentions of a column inside a question."
```

```example
id: legal-review-column.x.at-renewal
rules: [legal-review-column.r.typing-prompt-5-clavia-writes-lists]
case: n/a: an always-true rule, not a case
states: []
given:
  - the table has the columns Renewal date and Notice period
when: Grace types "The last day to give notice: @" in a new column's prompt and picks Renewal date
then:
  - the list showed Renewal date and Notice period
  - the prompt now holds the mention @Renewal date
proof: none
```

#### legal-review-column.r.a-mention-uses-the-same-rows-answer · A mention shows as the column's name and stands for that column
**The system shall** show a mention in a prompt as the mentioned column's name, and keep it as that column, so that renaming the column renames the mention and removing it turns the mention to plain text.

```rule
id: legal-review-column.r.a-mention-uses-the-same-rows-answer
ears: ubiquitous
uses: [legal-review-column.f.mentions, legal-review-column.l.mentions, legal-review-column.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.x.renamed-mention]
sources:
  - pm:request-2026-11-30-review-tables.md "mention shown as the column name"
  - pm:request-2026-11-30-review-tables.md "Renaming a mentioned column renames the mention."
```

```example
id: legal-review-column.x.renamed-mention
rules: [legal-review-column.r.a-mention-uses-the-same-rows-answer]
case: n/a: an always-true rule, not a case
states: []
given:
  - Notice deadline's prompt mentions @Renewal date
when: Grace renames Renewal date to End date
then:
  - Notice deadline's prompt now reads @End date
proof: none
```

#### legal-review-column.r.row-clavia-uses-mentioned-column-answer · For each row, Clavia uses the mentioned answer from that row
**When** Clavia reads a column whose prompt mentions other columns, **the system shall** have it use, for each row, the mentioned column's answer from that same row, together with the document.

```rule
id: legal-review-column.r.row-clavia-uses-mentioned-column-answer
ears: event
uses: [legal-review-column.f.mentions]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.x.the-deadline-of-row-3]
sources:
  - pm:request-2026-11-30-review-tables.md "For each row, Clavia uses the mentioned column's answer **from that row**, together with the document."
```

```example
id: legal-review-column.x.the-deadline-of-row-3
rules: [legal-review-column.r.row-clavia-uses-mentioned-column-answer]
case: n/a: an always-true rule, not a case
states: []
given:
  - Notice deadline's prompt is "The last day to give notice: @Renewal date minus @Notice period."; row 3 reads Renewal date 30 Jun 2027 and Notice period 60 days
when: Clavia reads Notice deadline for row 3
then:
  - it uses 30 Jun 2027 and 60 days from row 3, with row 3's document
  - row 3's answer reads 1 May 2027
proof: none
```

#### legal-review-column.r.column-read-after-columns-mentions-column · A column is read after the columns it mentions, and never mentions itself
**If** a prompt would mention its own column or a column that mentions it (legal-review-column.c.may-mention), **the system shall** refuse it with "A column can’t use itself, or a column that uses it."; otherwise a column is read after the columns it mentions.

```rule
id: legal-review-column.r.column-read-after-columns-mentions-column
ears: unwanted
uses: [legal-review-column.c.may-mention, legal-review-column.f.mentions]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.x.a-loop-is-refused]
sources:
  - pm:request-2026-11-30-review-tables.md "A column is read **after** the columns it mentions."
  - pm:request-2026-11-30-review-tables.md "A column can't mention itself, or a column that mentions it:"
```

```example
id: legal-review-column.x.a-loop-is-refused
rules: [legal-review-column.r.column-read-after-columns-mentions-column]
case: bad-input
states: []
given:
  - Notice deadline mentions @Renewal date
when: Grace edits Renewal date's prompt to mention @Notice deadline
then:
  - the save is refused with "A column can’t use itself, or a column that uses it."
  - both prompts stay as they were
proof: none
```

## 10. Actions
None of these actions is built (`ours: no-code-yet`); the request decides each. Sorting, filtering,
hiding and resizing a column change only the person's own view (legal-review-view). Undo after
Delete column calls the remove action again to bring the column and its answers back (legal-review-table.r.undo-stays-10-seconds).

| verb | action | source |
|---|---|---|
| create | legal-review-column.add | pm:request-2026-11-30-review-tables.md "**Add** adds the column at the end and reads every document." |
| create | legal-review-column.preview | pm:request-2026-11-30-review-tables.md "**Preview** adds the column now, tagged **Preview**, moves the table to it" |
| create | legal-review-column.add-several | pm:request-2026-11-30-review-tables.md "**Add N columns** adds them and reads every document." |
| create | legal-review-column.add-from-templates | pm:request-2026-12-02-review-tables-new-design.md "**Templates are picked field by field**, in both places: New review table › Start from a template, and Add columns › From a template." |
| add the first columns the request asks for | legal-review-column.add-first-columns-from-the-request | pm:request-2026-11-30-review-tables.md "Columns are made by people (15.3, 15.4) or by Clavia through the chat (B3, B6)." |
| create | legal-review-column.add-first-columns-from-the-card | pm:request-2026-11-30-review-tables.md "Columns are made by people (15.3, 15.4) or by Clavia through the chat (B3, B6)." |
| create | legal-review-column.add-from-chat | pm:request-2026-11-30-review-tables.md "### B6.6 Column changes by chat" |
| create | legal-review-column.offer-from-a-question | pm:request-2026-11-30-review-tables.md "G2 Typed question needing a missing column → offer card" |
| update | legal-review-column.run-preview | pm:request-2026-11-30-review-tables.md "**Run** (keep the 5 answers and read the rest)" |
| update | legal-review-column.preview-again | pm:request-2026-11-30-review-tables.md "**Edit column** on a preview column opens the card with **Cancel** and **Preview again**" |
| update | legal-review-column.edit | pm:request-2026-11-30-review-tables.md "The column's menu › **Edit column** opens the same card as + Add column, titled" |
| update | legal-review-column.rename | pm:request-2026-11-30-review-tables.md "Renaming a mentioned column renames the mention." |
| update | legal-review-column.move | pm:request-2026-11-30-review-tables.md "drag a header to another place. The order is the same for everyone." |
| update | legal-review-column.change-from-chat | pm:request-2026-11-30-review-tables.md "### B6.6 Column changes by chat" |
| delete | legal-review-column.remove | pm:request-2026-12-02-review-tables-new-design.md "Remove from table (one row or the ticked rows) and Delete column happen at once, with an Undo message that stays 10 seconds." |
| delete | legal-review-column.discard-preview | pm:request-2026-11-30-review-tables.md "Discard removes every preview column:" |
| archive | n/a: a column has no archive; it is read only while its table is archived | pm:request-2026-11-30-review-tables.md "No — read only for them too" |
| restore | n/a: Undo after a remove is a second call to the remove action, not a restore | pm:request-2026-11-30-review-tables.md "Messages with Undo stay 10 seconds" |
| move | n/a: a column never moves to another table; its place among the table's columns is legal-review-column.move, an update | pm:request-2026-11-30-review-tables.md "The order is the same for everyone." |
| copy | legal-review-table.duplicate | pm:request-2026-11-30-review-tables.md "Makes a new Active table with the same documents, columns and instructions, **read again from the start**." |
| merge | n/a: columns are never merged; Generate may draft one like a column already in the table, and the person decides in the list | pm:request-2026-11-30-review-tables.md "It adds what it finds **even when the table already has such a column**, so the person decides in the list." |
| draft columns | legal-review-column.generate-drafts | pm:request-2026-11-30-review-tables.md "Clavia drafts columns from the words (B10) and adds them to the list tagged **Clavia**:" |

## 11. History rule
A column keeps no history of its own. What a column change does to its answers (a re-run, a mention's
answer marked Needs review) is written in each answer's History (legal-review-answer.history.*).

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-review-column.history.none | n/a: no action of this thing writes a history row about the column itself | none: no history, audit, activity or log row is written about the column, its prompt, type or options; the lines on its answers are legal-review-answer's | n/a: no history row is written, so no field is copied into one | n/a: no history row is written, so there is no copied name to read back | n/a: nothing is kept; see the keep rule below | pm:request-2026-11-30-review-tables.md "An answer keeps a **History** of every reading, change and review act, with Restore (20.3)." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-review-column.keep.until-removed | A column is kept until it is deleted (legal-review-column.remove, Delete column, at once with Undo for 10 seconds), discarded while in preview (legal-review-column.discard-preview) or its table is deleted. A remove takes the column and its answers, verified ones included; the documents are not changed. A column holds no personal field | n/a: no duty on the goals page names a review table column | pm:request-2026-11-30-review-tables.md "This removes the column and its N answers from this table, verified ones included. The documents are not changed." |

## 13. Conflicts
None: no two sources disagree on a column. The decisions log's D4 (a re-run skips verified answers)
is older than the description's re-run, which reads them too and makes them wait for Accept or Reject;
the description is the later word and wins, and that re-run lives on legal-review-answer.reread.

## 14. Open questions

```question
id: q.legal-review-column-who-reads-made-by-and-from-template
blocks: [legal-review-column.f.made-by, legal-review-column.f.from-template]
ask: Nothing on the table screen shows who made a column or which template it came from. Keep these two fields, and who reads them?
options: [keep both: made by for the record, from template so Add template does not add a template's column twice after it is renamed; neither is shown | keep from template only | drop both, and tell a template's column already in the table by its name]
recommended: keep both: made by for the record, from template so Add template does not add a template's column twice after it is renamed; neither is shown
default_if_no_answer: keep both: made by for the record, from template so Add template does not add a template's column twice after it is renamed; neither is shown
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Keep both, hidden (Rec.)": Hitansh Chandra, 2026-11-30, answering this question in chat; the recommended option: keep both: made by for the record, from template so Add template does not add a template's column twice after it is renamed; neither is shown, carried into legal-review-column.f.made-by, legal-review-column.f.from-template, legal-review-column.add-from-templates.r.their-columns-are-added-and-read-not-twice
```

```question
id: q.legal-review-column-a-preview-column-in-a-duplicate
blocks: [legal-review-column.s.preview]
ask: A table is duplicated while one of its columns is still in preview. What does the copy hold?
options: [the column, as an ordinary column read for every document, since the copy is read again from the start | the column, still in preview on the copy's first 5 documents | not the preview column]
recommended: the column, as an ordinary column read for every document, since the copy is read again from the start
default_if_no_answer: the column, as an ordinary column read for every document, since the copy is read again from the start
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Keep the old rule": Hitansh Chandra, 2026-11-30, his answer for group 10 of the open-question groups, given for every question of the group (owner rule: a template carries only the questions, the columns with their prompts, types and options; a duplicate keeps the old rule, the documents, columns and instructions read fresh, nothing of the review); for this question it means a duplicate keeps the old rule, the documents, columns and instructions read fresh: the preview column is copied as an ordinary column read for every document (the recommended option), carried into legal-review-table.duplicate.r.what-is-copied-and-what-is-not, legal-review-column.s.preview
```
