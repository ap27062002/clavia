---
id: legal-review-row.remove
kind: action
thing: legal-review-row
verb: delete
title: Remove documents from a review table
feature: feat.review-table-documents.scope.remove-rows
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-remove-rows-dialog.remove]
started_by: []
touches: [legal-review-answer.l.row, legal-review-reading.l.rows, legal-review-row.l.table, legal-review-row.l.repository-document, legal-review-row.l.watched-folder, legal-review-row.l.assignee]
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Remove documents from a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-remove.md](../../answers/legal-review-row-remove.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin removes one row from its ⋯ (Remove from table), or the
ticked rows from the selection bar. The screen asks first. On **Remove** the rows leave the table
with their answers, and those answers' comments and history; the documents themselves stay where they
came from (the Repository, SharePoint, Google Drive or the person's computer). A message with Undo
follows for 10 seconds. The same remove is asked for in the chat by legal-review-row.remove-from-chat.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from · Remove from table asks first; the row and its answers leave, the document stays
**When** a person who may remove documents picks Remove from table on a row's ⋯, **the system shall** ask legal-review-row.remove.t.remove-this-document with Cancel and Remove, and on Remove take the row and its answers (with their comments and history) out of the table for everyone, leave the document where it came from, and say legal-review-row.remove.t.removed-from-the-table with Undo.

```rule
id: legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-answer.f.row, legal-review-row.f.repository-document, legal-review-row.f.watched-folder]
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.remove.x.grace-removes-the-gale-nda, legal-review-row.remove.x.nina-loses-a-row]
sources:
  - pm:request-2026-11-30-review-tables.md "Remove this document from the table?"
  - pm:request-2026-11-30-review-tables.md "and its N answers leave this table. The document stays where it came from."
  - pm:request-2026-11-30-review-tables.md "Removed from the table."
```

Cancel leaves the row as it was. The row's assignee loses it with the rest; their counts go down.
An unreadable row is removed the same way (legal-review-row.r.an-unreadable-row-is-never-dropped).

#### legal-review-row.remove.r.several-rows-ask-first · Removing ticked rows asks first, with the count
**When** a person who may remove documents picks Remove from table on the selection bar, **the system shall** ask legal-review-row.remove.t.remove-n-documents with Remove, and on Remove take every ticked row and its answers out, leave the documents where they came from, clear the selection, and say legal-review-row.remove.t.n-documents-removed with Undo.

```rule
id: legal-review-row.remove.r.several-rows-ask-first
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-answer.f.row]
cases: [confirm-first]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.remove.x.matt-removes-four]
sources:
  - pm:request-2026-11-30-review-tables.md "Remove N documents from the table?"
  - pm:request-2026-11-30-review-tables.md "Their answers leave this table. The documents stay where they came from."
  - pm:request-2026-11-30-review-tables.md "N documents removed."
```

#### legal-review-row.remove.r.only-the-owner-edit-and-legal-admins-remove · Only the owner, Edit and Legal Admins remove documents
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to remove a row, or the table is archived, **then the system shall** show them no Remove from table, on the row's ⋯ or the selection bar, and refuse the call on the server.

```rule
id: legal-review-row.remove.r.only-the-owner-edit-and-legal-admins-remove
ears: unwanted
uses: [legal-review-table.c.may-change-documents, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.remove.x.nina-cannot-remove, legal-review-row.remove.x.grace-removes-the-gale-nda]
sources:
  - pm:request-2026-11-30-review-tables.md "(divider) **Remove from table** — owner, Edit, Legal Admin:"
  - pm:request-2026-11-30-review-tables.md "and the server checks every action."
```

#### legal-review-row.remove.r.undo-puts-the-rows-back · Undo puts the rows back as they were
**When** the person presses Undo on a remove's message within its 10 seconds, **the system shall** put the rows back at their places, with their answers, review states, comments, history and assignee, as they were before the remove (legal-review-table.r.undo-stays-10-seconds).

```rule
id: legal-review-row.remove.r.undo-puts-the-rows-back
ears: event
uses: [legal-review-row.f.position, legal-review-row.f.assignee, legal-review-row.f.unreadable, legal-review-answer.f.review-state, legal-review-table.r.undo-stays-10-seconds]
cases: [time]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.remove.x.matt-removes-four]
sources:
  - pm:request-2026-11-30-review-tables.md "with Undo."
  - pm:request-2026-11-30-review-tables.md "Messages with Undo stay 10 seconds"
```

After the 10 seconds the remove stands. Where the table's own copy of an outside file goes then is
q.legal-review-row-file-store (legal-review-row.keep.until-removed).

#### legal-review-row.remove.r.a-removed-watched-file-is-not-new-again · A file removed from the table is not counted as new in its folder
**While** a removed row's file is still in its watched folder, **the system shall** not count it towards N new; only a new version of it counts towards M changed.

```rule
id: legal-review-row.remove.r.a-removed-watched-file-is-not-new-again
ears: state
uses: [legal-review-row.f.folder-item, legal-review-watched-folder.f.new-files, legal-review-watched-folder.f.changed-files]
cases: []
states: [legal-review-watched-folder.s.watching]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.remove.x.a-folder-file-is-removed]
sources:
  - pm:request-2026-11-30-review-tables.md "**New file** in the folder: counts towards **"
  - pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)"
```

#### legal-review-row.remove.r.a-row-removed-while-someone-works-on-it · A row removed while someone has it open
**When** a row is removed while another person has one of its answers open, is editing it, or removes it too, **the system shall** remove it once, close their card or edit with the row gone, and refuse their later save or remove of it.

```rule
id: legal-review-row.remove.r.a-row-removed-while-someone-works-on-it
ears: event
uses: [legal-review-answer.f.row, legal-review-table.r.changes-by-others-show-live]
cases: [same-time, changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.remove.x.nina-is-editing]
sources:
  - pm:request-2026-11-30-review-tables.md "Changes by others — answers read, edited, verified, flagged; comments; columns and documents added or removed; assignments; sharing — show **live**, without reloading."
  - pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)"
```

## 3. Examples

```example
id: legal-review-row.remove.x.grace-removes-the-gale-nda
rules: [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from, legal-review-row.remove.r.only-the-owner-edit-and-legal-admins-remove]
case: happy path
states: []
given:
  - "Supplier renewals" has a row "Gale NDA.pdf" from the Repository, with 7 answers and one comment thread
when: Grace picks ⋯ › Remove from table on it, reads "Remove this document from the table?" and "Gale NDA.pdf and its 7 answers leave this table. The document stays where it came from.", and picks Remove
then:
  - the row, its 7 answers and the thread are gone from the table; "Removed from the table." shows with Undo
  - read back: Matt reopens the table and there is no Gale NDA.pdf row; the Repository still holds Gale NDA.pdf
proof: none
```

```example
id: legal-review-row.remove.x.matt-removes-four
rules: [legal-review-row.remove.r.several-rows-ask-first, legal-review-row.remove.r.undo-puts-the-rows-back]
case: time
states: [legal-review-row.s.assigned]
given:
  - Matt has Edit; he ticks 4 rows, one of them assigned to Nina with 2 Verified answers
when: he picks Remove from table on the selection bar and Remove, then presses Undo within 10 seconds
then:
  - the dialog read "Remove 4 documents from the table?" and "Their answers leave this table. The documents stay where they came from."
  - "4 documents removed." showed with Undo; after Undo the 4 rows are back in their places
  - Nina's row is hers again, with its 2 Verified answers
  - read back: Grace reopens the table and has every row, and Nina's progress line still counts that row
proof: none
```

```example
id: legal-review-row.remove.x.nina-cannot-remove
rules: [legal-review-row.remove.r.only-the-owner-edit-and-legal-admins-remove]
case: who-may
states: []
given:
  - Nina has Review on "Supplier renewals" with row 2 assigned to her
when: she opens row 2's ⋯ and ticks it, and a remove is sent in her name
then:
  - her ⋯ and selection bar have no Remove from table
  - the server refuses the call and the row stays
  - read back: Grace reopens the table and row 2 is there
proof: none
```

```example
id: legal-review-row.remove.x.nina-loses-a-row
rules: [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from]
case: in-progress
states: [legal-review-row.s.assigned]
given:
  - rows 2 and 5 are assigned to Nina
when: Grace removes row 5 and lets the 10 seconds pass
then:
  - Nina's grid has no row 5, live, and N assigned to you reads 1
  - read back: Nina reopens the table and has only row 2 to review
proof: none
```

```example
id: legal-review-row.remove.x.a-folder-file-is-removed
rules: [legal-review-row.remove.r.a-removed-watched-file-is-not-new-again]
case: n/a: a watched file removed from the table
states: [legal-review-watched-folder.s.watching]
given:
  - row "Ridge SOW.pdf" came from the watched SharePoint folder "Legal / SOWs"
when: Grace removes the row, and the next day the folder is checked again
then:
  - "Ridge SOW.pdf" is still in the folder and does not count as new
  - read back: Grace's list shows no "1 new" beside the table
proof: none
```

```example
id: legal-review-row.remove.x.nina-is-editing
rules: [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it]
case: same-time
states: []
given:
  - Nina is editing the Notice period of row 2 in its card
when: Grace removes row 2
then:
  - Nina's card closes, the row is gone from her grid, and her save is refused
  - read back: Nina reopens the table and there is no row 2
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.remove~legal-review-answer.l.row | legal-review-answer.l.row | cascade | every answer of the row goes with it, with its comments and history; Undo within 10 seconds puts them back | legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from | decided | see legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from |
| legal-review-row.remove~legal-review-reading.l.rows | legal-review-reading.l.rows | clear | a reading running or waiting over the row leaves its cells out, its total drops, and it goes on with the rest | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | decided | pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)" |
| legal-review-row.remove~legal-review-row.l.table | legal-review-row.l.table | keep | the table stays, with its other rows and its columns; its Last updated moves | legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from | decided | see legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from |
| legal-review-row.remove~legal-review-row.l.repository-document | legal-review-row.l.repository-document | keep | the Repository document stays in the Repository, untouched | legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from | decided | see legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from |
| legal-review-row.remove~legal-review-row.l.watched-folder | legal-review-row.l.watched-folder | keep | the watched folder and its file stay; the folder is still watched; the file does not count as new again, only a new version of it counts, as M changed (legal-review-row.remove.r.a-removed-watched-file-is-not-new-again) | legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from | decided | see legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from |
| legal-review-row.remove~legal-review-row.l.assignee | legal-review-row.l.assignee | keep | the assignee's user record is not touched; they no longer have the row to review | legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from | decided | see legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.remove~legal-review-row.s.assigned | legal-review-row.s.assigned | clear | the assignee no longer has the row: it leaves their grid and their counts live; Undo gives it back to them | legal-review-row.remove.r.undo-puts-the-rows-back | decided | see legal-review-row.remove.r.undo-puts-the-rows-back |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.remove.k.same-time | same-time | legal-review-row.remove.r.a-row-removed-while-someone-works-on-it |
| legal-review-row.remove.k.copy | copy | n/a: a removed row is gone and cannot be copied; a duplicate made before the remove keeps its own copy of the row |
| legal-review-row.remove.k.outside | outside | n/a: nothing is sent out; the documents stay where they came from and are not touched |
| legal-review-row.remove.k.who-may | who-may | legal-review-row.remove.r.only-the-owner-edit-and-legal-admins-remove |
| legal-review-row.remove.k.server-check | server-check | legal-review-row.remove.r.only-the-owner-edit-and-legal-admins-remove |
| legal-review-row.remove.k.time | time | legal-review-row.remove.r.undo-puts-the-rows-back |
| legal-review-row.remove.k.changed-while-open | changed-while-open | legal-review-row.remove.r.a-row-removed-while-someone-works-on-it |
| legal-review-row.remove.k.input-while-busy | input-while-busy | n/a: the remove sends nothing out (its outside case is n/a), and the dialog closes on Remove |
| legal-review-row.remove.k.empty-input | empty-input | n/a: Remove from table acts on its row or on the ticked rows; the selection bar shows only while a row is ticked |
| legal-review-row.remove.k.deleted-link | deleted-link | legal-review-row.remove.r.a-row-removed-while-someone-works-on-it |
| legal-review-row.remove.k.read-cap | read-cap | n/a: it reads only the table the rows are in, to check who may remove them |
| legal-review-row.remove.k.confirm-first | confirm-first | legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.remove.t.remove-this-document | screen.review-remove-rows-dialog.remove | Remove this document from the table? <name> and its N answers leave this table. The document stays where it came from. Cancel · Remove | the row, its N answers and their comments and history leave the table for everyone; the document is not touched in the Repository, SharePoint, Google Drive or on the computer | legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from | n/a: no code yet |
| legal-review-row.remove.t.removed-from-the-table | screen.review-remove-rows-dialog.remove | Removed from the table. Undo | the row is gone; Undo (screen.review-toast.undo) within 10 seconds puts it back with its answers | legal-review-row.remove.r.undo-puts-the-rows-back | n/a: no code yet |
| legal-review-row.remove.t.remove-n-documents | screen.review-remove-rows-dialog.remove | Remove N documents from the table? Their answers leave this table. The documents stay where they came from. Remove | every ticked row and its answers leave the table; the documents are not touched | legal-review-row.remove.r.several-rows-ask-first | n/a: no code yet |
| legal-review-row.remove.t.n-documents-removed | screen.review-remove-rows-dialog.remove | N documents removed. Undo | the ticked rows are gone and the selection is cleared; Undo (screen.review-toast.undo) within 10 seconds puts them back | legal-review-row.remove.r.undo-puts-the-rows-back | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-a-removed-watched-file
blocks: [legal-review-row.remove.r.a-removed-watched-file-is-not-new-again]
ask: A row that came from a watched folder is removed from the table, and its file is still in the folder. Does the file then count as N new?
options: [no: the table remembers it was removed; only a new version of it counts, as M changed | yes: it counts as new until added again or taken out of the folder]
recommended: no: the table remembers it was removed; only a new version of it counts, as M changed
default_if_no_answer: no: the table remembers it was removed; only a new version of it counts, as M changed
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Count rows-to-be, remember (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 9 of the open-question groups, given for every question of the group (owner rule: a watched folder counts only what could become a row, the PDF, DOC and DOCX files directly in it, once each; the table remembers each file's row through removal, return and pauses, and catches up once on Restore; a gone folder changes nothing already in the table); for this question it means the recommended option: no: the table remembers it was removed; only a new version of it counts, as M changed, carried into legal-review-row.remove.r.a-removed-watched-file-is-not-new-again
```

```question
id: q.legal-review-row-removed-while-open
blocks: [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it]
ask: A row is removed while someone else has one of its answers open or is editing it, or removes it too. What do they see?
options: [their card or edit closes as the row goes, live, and their later save or remove is refused with no copy made | their edit saves first and then the row goes]
recommended: their card or edit closes as the row goes, live, and their later save or remove is refused with no copy made
default_if_no_answer: their card or edit closes as the row goes, live, and their later save or remove is refused with no copy made
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Re-check on landing (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 2 of the open-question groups, given for every question of the group (owner rule: when an act, card, reading or add lands after its target changed or went, it is checked again: it acts on what is still as the person saw it, leaves out what is gone or changed and says how many, lets the rest go on, and never writes to something gone; an open card or edit closes live as its thing goes); for this question it means the recommended option: their card or edit closes as the row goes, live, and their later save or remove is refused with no copy made, carried into legal-review-row.remove.r.a-row-removed-while-someone-works-on-it
```
