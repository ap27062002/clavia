---
id: legal-review-column.add-several
kind: action
thing: legal-review-column
verb: create
title: Add several columns at once from the Add columns dialog
feature: feat.review-table-columns.scope.add-columns-dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-add-columns-dialog.add-n-columns]
started_by: []
touches: [legal-review-column.l.mentions, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.mentions, legal-review-column.f.made-by, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Add several columns at once from the Add columns dialog

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-add-several.md](../../answers/legal-review-column-add-several.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns · Who may open Add columns
**The system shall** show the toolbar's **Add columns** menu (With AI, Manually, From a template) only to the owner, Edit people and Legal Admins while the table is not read only (legal-review-table.c.may-change-columns), open from With AI or Manually the dialog titled "Add columns" with the line "Each column is a question Clavia asks of every document.", and refuse on the server an add from anyone else.

```rule
id: legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns
ears: ubiquitous
uses: [legal-review-table.c.may-change-columns, legal-review-table.r.the-server-checks-every-action]
cases: [who-may, server-check, locked]
states: [legal-review-table.s.active, legal-review-table.s.archived]
level: edge
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-column.add-several.x.nina-has-no-add-columns, legal-review-column.add-several.x.matt-adds-four]
sources:
  - pm:request-2026-11-30-review-tables.md "Toolbar **Add columns**, for owner, Edit and Legal Admin. Title "
  - pm:request-2026-11-30-review-tables.md "Each column is a question Clavia asks of every document."
  - pm:request-2026-12-02-review-tables-new-design.md "Toolbar: Filter, Add files, Add columns (a menu: With AI"
```

#### legal-review-column.add-several.r.write-it-yourself-adds-to-the-list · Manually adds one column to the list
**When** a person fills in the column form of the Add columns dialog (shown first by Add columns › Manually; one dialog with Clavia's box, which With AI shows first) (Column name and Answer type side by side, Options for a Single select or Multi-select, starting with none, and a Prompt where @ lists the table's columns) and presses **Add to list**, **the system shall** add that column to the list tagged You and show legal-review-column.add-several.t.added-to-the-list; **Add to list** stays off until there is a prompt.

```rule
id: legal-review-column.add-several.r.write-it-yourself-adds-to-the-list
ears: event
uses: [legal-review-column.add.r.a-new-select-starts-with-no-options, legal-review-column.r.typing-prompt-5-clavia-writes-lists, legal-review-column.add-several.t.added-to-the-list]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-column.add-several.x.matt-adds-four]
sources:
  - pm:request-2026-11-30-review-tables.md "**Column name** and **Answer type** side by side, **Options** for a Pick list"
  - pm:request-2026-11-30-review-tables.md "with @), and **Add to list** (off until there is a prompt): "
  - pm:request-2026-12-02-review-tables-new-design.md "Toolbar: Filter, Add files, Add columns (a menu: With AI"
  - pm:request-2026-12-02-review-tables-new-design.md "yes, one dialog. The menu item only picks which part shows first."
```

A name left blank is made from the prompt as the card makes it
(legal-review-column.add.r.a-blank-name-is-made-from-the-prompt).

#### legal-review-column.add-several.r.the-list-rows · One row per column in Columns to add
**The system shall** show under **Columns to add (N)** one row per column of the list, with its type, its name, its tag (Clavia or You), its whole prompt and options, its answer type, **Edit** (a pencil that opens the name, type, options and prompt in place, closed with **Done**) and **Remove**.

```rule
id: legal-review-column.add-several.r.the-list-rows
ears: ubiquitous
uses: [legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-several.x.matt-adds-four]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Columns to add (N):** one row per column: its type, name, tag (**Clavia** or **You**), its whole prompt (and options), the answer type, **Edit** (pencil: name, type, options and prompt open in place; **Done** closes them) and **Remove**."
```

#### legal-review-column.add-several.r.names-must-unique-table-list-already · Names are unique in the table and in the list
**If** a column written into the list, or renamed there, has the name of a column of the table or of another column of the list, **then the system shall** keep it out of the list, or keep its old name, and say legal-review-column.add.t.name-taken or legal-review-column.add-several.t.name-in-the-list; a draft from Generate keeps its name all the same, for the person to rename, and while a draft in the list still has the name of a column of the table, Add N columns and Preview on 5 add nothing and that row of the list shows legal-review-column.add.t.name-taken until it is renamed or removed.

```rule
id: legal-review-column.add-several.r.names-must-unique-table-list-already
ears: unwanted
uses: [legal-review-column.f.name, legal-review-column.add.t.name-taken, legal-review-column.add-several.t.name-in-the-list, legal-review-column.generate-drafts.r.adds-even-when-the-table-has-such-a-column]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-several.x.notice-period-twice, legal-review-column.add-several.x.matt-adds-four, legal-review-column.add-several.x.a-governing-law-draft-not-renamed]
sources:
  - pm:request-2026-11-30-review-tables.md "- Names must be unique in the table and in the list: "
  - pm:request-2026-11-30-review-tables.md "is already in this list. Give this one another name."
  - pm:request-2026-11-30-review-tables.md "(Generate's own drafts are the exception above; each keeps its name, and the person can rename it.)"
  - pm:request-2026-11-30-review-tables.md "Blocked until renamed (Rec.)"
```

A Generate draft that still has a table column's name blocks Add N columns and Preview on 5 until it is renamed or
removed: the PM's answer to q.legal-review-column-a-draft-named-as-a-table-column. Nothing of the list is added
meanwhile, so the person never gets half the list.

#### legal-review-column.add-several.r.add-n-columns-adds-and-reads-every-document · Add N columns adds the list and reads every document
**When** a person presses **Add N columns**, **the system shall** add every column of the list after the table's last column, in the list's order (past 100 columns, only those that fit, legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added), close the dialog, and start one reading of them for every row, shown in the chat with Stop; the button is off while the list is empty.

```rule
id: legal-review-column.add-several.r.add-n-columns-adds-and-reads-every-document
ears: event
uses: [legal-review-column.f.position, legal-review-column.f.made-by, legal-review-column.f.preview, legal-review-reading.start, legal-review-reading.start.r.the-reading-row-with-stop]
cases: [lands-where, empty-input]
states: [legal-review-column.s.on-every-document]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-several.x.matt-adds-four]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Add N columns** adds them and reads every document. The chat shows the reading (B6.12)."
  - pm:request-2026-11-30-review-tables.md "and **Add N columns** (off with none in the list)."
  - pm:request-2026-11-30-review-tables.md "Do what fits"
```

Each added column is kept as made by a person, the Generate drafts too, since the person chose them in
the list. A list that would take the table past 100 columns adds what fits
(legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added).

#### legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added · Past 100 columns, the columns that fit are added and the rest are said
**If** the columns a person adds at once (Add N columns, Preview on 5, Add columns in the template picker, or several asked for in the chat) would take the table past 100 columns, columns still in preview counted with the rest, **then the system shall** add, in the order asked, only as many as fit under 100, read them as any added column is read, leave out the rest, and say legal-review-column.add-several.t.some-left-out (in the chat: legal-review-column.add-several.t.some-left-out-in-the-chat); when none fits, it adds nothing and shows the request's column-limit line (legal-review-column.add.t.column-limit, legal-review-column.add-from-chat.t.column-limit).

```rule
id: legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added
ears: unwanted
uses: [legal-review-table.r.at-most-100-columns, legal-review-column.f.position, legal-review-reading.start, legal-review-column.add-several.t.some-left-out, legal-review-column.add-several.t.some-left-out-in-the-chat, legal-review-column.add.t.column-limit]
cases: [numeric-range]
states: [legal-review-column.s.on-every-document]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-several.x.five-columns-at-97]
sources:
  - pm:request-2026-11-30-review-tables.md "A table can have up to 100 columns. Remove one first."
  - pm:request-2026-11-30-review-tables.md "Do what fits"
  - pm:request-2026-11-30-review-tables.md "Yes, they count (Rec.)"
```

It answers q.legal-review-column-several-past-100 (group 7): past a limit, do as much as fits and say what was left out. The two messages are our words
after the request's column-limit line, as group 1's answer lets the book write them. Which columns are left out
is the last ones in the order asked: the list's order, the template's order, or the order the chat names them.
A column still in preview counts toward the limit like any other column. That is the PM's answer to
q.legal-review-column-do-preview-columns-count.

#### legal-review-column.add-several.r.closing-with-columns-in-the-list-asks · Closing with columns in the list asks first
**If** a person closes the dialog, with Cancel, × or Escape, while its list holds columns, **then the system shall** ask legal-review-column.add-several.t.discard-ask with **Keep editing** and **Discard**; Keep editing goes back to the dialog as it was, and Discard closes it and adds nothing.

```rule
id: legal-review-column.add-several.r.closing-with-columns-in-the-list-asks
ears: unwanted
uses: [legal-review-column.add-several.t.discard-ask]
cases: [confirm-first]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.add-several.x.matt-closes-with-two]
sources:
  - pm:request-2026-11-30-review-tables.md "- Closing with columns in the list asks: "
  - pm:request-2026-11-30-review-tables.md "Discard the N columns you set up?"
```

## 3. Examples

```example
id: legal-review-column.add-several.x.matt-adds-four
rules: [legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns, legal-review-column.add-several.r.write-it-yourself-adds-to-the-list, legal-review-column.add-several.r.the-list-rows, legal-review-column.add-several.r.names-must-unique-table-list-already, legal-review-column.add-several.r.add-n-columns-adds-and-reads-every-document]
case: happy path
states: [legal-review-column.s.on-every-document]
given:
  - Supplier renewals (54 rows) has Renewal date and Notice period; Matt has Edit
when: Matt picks Add columns › With AI and generates Liability cap, Governing law and Termination rights, then writes Audit rights himself in the column form with the prompt "Does the agreement give us audit rights?" and presses Add to list, then Add 4 columns
then:
  - after Add to list the message read "Added “Audit rights” to the list", and the list showed four rows, three tagged Clavia and one You
  - the dialog closes, the four columns follow Notice period in the list's order, and the chat shows "Reading 1 of 54" with Stop
  - read back: Grace opens the table later; it has six columns, the four new ones read for all 54 rows
proof: none
```

```example
id: legal-review-column.add-several.x.five-columns-at-97
rules: [legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added]
case: numeric-range
states: [legal-review-column.s.on-every-document]
given:
  - Supplier renewals has 97 columns; Matt has Edit and has five columns in the Add columns list, Liability cap first and Audit rights last
when: Matt presses Add 5 columns
then:
  - Liability cap, Governing law and Termination rights are added after the last column and read for every row
  - the other 2 are not added, and the message reads "A table can have up to 100 columns. Added 3; 2 were left out."
  - read back: Matt reopens the table; it has 100 columns, and the 2 left out are not among them
proof: none
```

```example
id: legal-review-column.add-several.x.nina-has-no-add-columns
rules: [legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns]
case: who-may
states: [legal-review-table.s.active]
given:
  - Nina has View on Supplier renewals
when: Nina looks at the toolbar, and sends an add of two columns straight to the server
then:
  - she sees no Add columns
  - the add is refused, and the table's columns are as they were
proof: none
```

```example
id: legal-review-column.add-several.x.notice-period-twice
rules: [legal-review-column.add-several.r.names-must-unique-table-list-already]
case: bad-input
states: []
given:
  - Supplier renewals has a Notice period column; Matt's list holds Exit date, written by him
when: Matt writes Notice period and presses Add to list, then writes Exit date again and presses Add to list
then:
  - the first is refused with "Notice period is already a column in this table. Give this one another name."
  - the second is refused with "Exit date is already in this list. Give this one another name."
  - the list still holds only Exit date
proof: none
```

```example
id: legal-review-column.add-several.x.a-governing-law-draft-not-renamed
rules: [legal-review-column.add-several.r.names-must-unique-table-list-already]
case: bad-input
states: []
given:
  - Supplier renewals has a Governing law column; Matt generated Governing law and Payment terms, both tagged Clavia in the list
when: Matt presses Add 2 columns without renaming Governing law, then renames it Governing law (Clavia) and presses Add 2 columns again
then:
  - the first press adds nothing; the Governing law row reads "Governing law is already a column in this table. Give this one another name."
  - the second press adds both columns and reads every document
  - read back: Matt reopens the table; it has Governing law and Governing law (Clavia), and Payment terms once
proof: none
```

```example
id: legal-review-column.add-several.x.matt-closes-with-two
rules: [legal-review-column.add-several.r.closing-with-columns-in-the-list-asks]
case: confirm-first
states: []
given:
  - Matt's list holds two columns
when: he presses Cancel, then Keep editing, then Cancel again and Discard
then:
  - the ask read "Discard the 2 columns you set up?"; Keep editing left the dialog and its list as they were
  - Discard closed the dialog and no column was added
  - read back: Matt reopens Add columns; its list is empty
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.add-several~legal-review-column.l.mentions | legal-review-column.l.mentions | keep | the columns the new prompts mention, in the table or in the same list, are not changed; each new column is read after the ones it mentions | legal-review-column.r.column-read-after-columns-mentions-column | decided | see legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.add-several~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | no sort names a column before it is added, so every view's sort stays as it was | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-several~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | no filter names a column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.add-several~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | decided | see legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.add-several.k.same-time | same-time | legal-review-column.add.x.governing-law-twice |
| legal-review-column.add-several.k.copy | copy | n/a: a column is copied only with its table (legal-review-table.duplicate) or kept in a template (legal-review-template.create) |
| legal-review-column.add-several.k.outside | outside | n/a: the add saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.add-several.k.who-may | who-may | legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns |
| legal-review-column.add-several.k.server-check | server-check | legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns |
| legal-review-column.add-several.k.locked | locked | legal-review-column.add-several.r.owner-edit-legal-admin-open-add-columns |
| legal-review-column.add-several.k.time | time | n/a: the columns are added on Add N columns; the dialog keeps its list with no time limit while it is open |
| legal-review-column.add-several.k.empty-input | empty-input | legal-review-column.add-several.r.add-n-columns-adds-and-reads-every-document |
| legal-review-column.add-several.k.bad-input | bad-input | legal-review-column.add-several.r.names-must-unique-table-list-already |
| legal-review-column.add-several.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-column.add-several.k.read-cap | read-cap | n/a: the add reads one table and its columns, at most 100 (legal-review-table.r.at-most-100-columns) |
| legal-review-column.add-several.k.numeric-range | numeric-range | legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added |
| legal-review-column.add-several.k.lands-where | lands-where | legal-review-column.add-several.r.add-n-columns-adds-and-reads-every-document |
| legal-review-column.add-several.k.confirm-first | confirm-first | legal-review-column.add-several.r.closing-with-columns-in-the-list-asks |
| legal-review-column.add-several.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.add-several.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.add-several.k.lost-answer | lost-answer | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.add-several.t.added-to-the-list | screen.review-add-columns-dialog.add-to-list | Added “<name>” to the list | the column is in the dialog's list only; nothing is in the table until Add N columns or Preview on 5 | legal-review-column.add-several.r.write-it-yourself-adds-to-the-list | yes |
| legal-review-column.add-several.t.name-in-the-list | screen.review-add-columns-dialog.add-to-list | <X> is already in this list. Give this one another name. | the column is kept out of the list, or keeps its old name, and its words stay for the person to change | legal-review-column.add-several.r.names-must-unique-table-list-already | yes |
| legal-review-column.add-several.t.some-left-out | screen.review-add-columns-dialog.add-n-columns | A table can have up to 100 columns. Added <N>; <M> were left out. | the first N columns, in the order asked, are added and read; the other M are not added (the same words after Add template and Preview on 5) | legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added | yes |
| legal-review-column.add-several.t.some-left-out-in-the-chat | screen.bot-turn | This table can have up to 100 columns, so I added <N> and left out <names>. | the first N columns the chat asked for are added and read; the named ones are not added | legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added | yes |
| legal-review-column.add-several.t.discard-ask | screen.review-add-columns-dialog.discard-discard | Discard the column you set up? / Discard the N columns you set up? — Keep editing · Discard | Discard closes the dialog and adds nothing; Keep editing goes back to it as it was (screen.review-add-columns-dialog.discard-keep-editing) | legal-review-column.add-several.r.closing-with-columns-in-the-list-asks | yes |

## 8. Open questions

```question
id: q.legal-review-column-several-past-100
blocks: [legal-review-column.add-several.r.add-n-columns-adds-and-reads-every-document, legal-review-column.add-several.k.numeric-range]
ask: A table has 97 columns and the person adds 5 at once (Add N columns, Preview on 5, a template, the chat). What happens?
options: [nothing is added and the column limit message shows, so the person picks which to leave out (recommended) | the first 3 are added and the message says the other 2 were left out]
recommended: nothing is added and the column limit message shows, so the person picks which to leave out
default_if_no_answer: nothing is added and the column limit message shows, so the person picks which to leave out
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Do what fits": Hitansh Chandra, 2026-11-30, his answer for group 7 of the open-question groups, given for every question of the group (owner rule: past a limit, do as much as fits within it and say what was left out, never refuse the whole step; a long list shows the first part and says how many more; a control with nothing to act on is off with its reason on hover); for this question it means do what fits: the columns that fit under 100 are added in the order asked (3 at 97) and read, and the message says how many were left out (2) and why; nothing past 100 is added (the second option), carried into legal-review-column.add-several.r.add-n-columns-adds-and-reads-every-document, legal-review-column.add-several.k.numeric-range, legal-review-column.add-several.r.past-100-the-columns-that-fit-are-added (new), legal-review-column.add-from-templates.k.numeric-range
```

```question
id: q.legal-review-column-a-draft-named-as-a-table-column
blocks: [legal-review-column.add-several.r.names-must-unique-table-list-already]
ask: A Generate draft keeps the name of a column the table already has (Governing law), and the person presses Add N columns or Preview on 5 without renaming it. What happens?
options: [nothing is added; that row of the list shows the name-taken message until it is renamed or removed (recommended) | the draft is added with a number, Governing law (2)]
recommended: nothing is added; that row of the list shows the name-taken message until it is renamed or removed
default_if_no_answer: nothing is added; that row of the list shows the name-taken message until it is renamed or removed
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Blocked until renamed (Rec.)": Hitansh Chandra, 2026-11-30, answering this question in chat; the recommended option: nothing is added; that row of the list shows the name-taken message until it is renamed or removed, carried into legal-review-column.add-several.r.names-must-unique-table-list-already
```

```question
id: q.legal-review-column-with-ai-and-manually-in-one-dialog
blocks: [legal-review-column.add-several.r.write-it-yourself-adds-to-the-list]
ask: Add columns is now a menu, With AI · Manually · From a template, where the dialog had two tabs over one list. Once the dialog is open from With AI or Manually, can the person also use the other way in the same dialog, over the same list?
options: [yes: the dialog keeps Clavia's box and the column form over one list, and the menu item only chooses which shows first | no: With AI shows only Clavia's box and Manually only the column form; to use the other the person closes and opens Add columns again]
recommended: yes: the dialog keeps Clavia's box and the column form over one list, and the menu item only chooses which shows first
default_if_no_answer: yes: the dialog keeps Clavia's box and the column form over one list, and the menu item only chooses which shows first
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "yes, one dialog. The menu item only picks which part shows first.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-column.add-several.r.write-it-yourself-adds-to-the-list
```
