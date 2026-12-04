---
id: legal-review-table.duplicate
kind: action
thing: legal-review-table
verb: copy
title: Duplicate a review table
feature: feat.review-table-lifecycle.scope.duplicate
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-tables-list.row-duplicate]
started_by: []
touches: [legal-review-table.l.owner, legal-review-table.l.people, legal-review-table.l.chat, legal-review-table.l.templates-used, legal-review-row.l.table, legal-review-row.l.repository-document, legal-review-row.l.assignee, legal-review-row.l.watched-folder, legal-review-column.l.table, legal-review-column.l.mentions, legal-review-column.l.from-template, legal-review-instruction.l.table, legal-review-watched-folder.l.table, legal-review-view.l.table, legal-review-view.l.sort-column, legal-review-view.l.filter-columns]
writes_fields: [legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.status, legal-review-table.f.chat, legal-review-table.f.people, legal-review-table.f.general-access, legal-review-table.f.created-on, legal-review-table.f.last-updated, legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.mentions, legal-review-instruction.f.table, legal-review-instruction.f.number, legal-review-instruction.f.rule, legal-review-table.f.sources]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Duplicate a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-duplicate.md](../../answers/legal-review-table-duplicate.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin picks Duplicate in an Active table's row ⋯ on the Review Tables
list; an Archived table is restored first. A new Active table is made, named "<name> (copy)" and owned by the person who duplicated it, with
the same documents as rows (legal-review-row.add-as-rows), the same columns and the same instructions, and every
answer is read again from the start (legal-review-reading.start). The copy keeps the templates used and
watches the same folders; nobody's view is copied. Nothing of the review is copied: no
verification, edit, flag, comment, assignment, sharing or history. The copy opens beside a new chat
(legal-review-chat.open-a-table), and the original does not change. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.duplicate.r.list-row-owner-edit-legal-admin · Who duplicates, and what the copy starts with
**When** the owner, an Edit person or a Legal Admin picks Duplicate in an Active table's row ⋯, **the system shall** make a new Active table with the same documents, the same columns and the same instructions, and read every answer again from the start; Duplicate shows in the row ⋯ only for those people, and only on an Active table (legal-review-table.duplicate.r.an-archived-table-is-restored-first).

```rule
id: legal-review-table.duplicate.r.list-row-owner-edit-legal-admin
ears: event
uses: [legal-review-table.c.may-rename-duplicate-and-save, legal-review-table.f.status, legal-review-reading.start, legal-review-row.add-as-rows]
cases: [who-may]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.duplicate.x.grace-duplicates-supplier-renewals, legal-review-table.duplicate.x.omar-has-no-duplicate]
sources:
  - pm:request-2026-11-30-review-tables.md "From the list's row ⋯. Owner, Edit, Legal Admin. Makes a new Active table with the same documents, columns and instructions, **read again from the start**."
  - pm:request-2026-11-30-review-tables.md "**Duplicate** — owner, Edit, Legal Admin (28.2)."
  - pm:request-2026-11-30-review-tables.md "No, restore first"
```

The server refuses a duplicate from anyone else (legal-review-table.r.the-server-checks-every-action).

#### legal-review-table.duplicate.r.an-archived-table-is-restored-first · An archived table is not duplicated; it is restored first
**If** a table is Archived, **then the system shall** offer no Duplicate in its row ⋯, for its owner and Legal Admins too, and refuse on the server a duplicate of it, making no copy; to copy it, its owner or a Legal Admin restores it first (legal-review-table.restore), and then duplicates the Active table.

```rule
id: legal-review-table.duplicate.r.an-archived-table-is-restored-first
ears: unwanted
uses: [legal-review-table.f.status, legal-review-table.c.may-rename-duplicate-and-save, legal-review-table.r.the-server-checks-every-action, legal-review-table.restore]
cases: [archived, server-check]
states: [legal-review-table.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.duplicate.x.roger-restores-before-he-copies]
sources:
  - pm:request-2026-11-30-review-tables.md "No, restore first"
```

It is the PM's answer to q.legal-review-table-duplicate-an-archived-table: an archived table stays put away whole,
and a copy is made only from a table back in use.

#### legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments · Nothing of the review is copied
**When** a table is duplicated, **the system shall** copy none of its verifications, hand edits, flags, comments, assignments, sharing or history: every answer of the copy is a new reading, Not yet verified, no row of it is assigned, and its people list starts empty.

```rule
id: legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments
ears: event
uses: [legal-review-table.f.people, legal-review-row.f.assignee, legal-review-answer.f.review-state]
cases: [copy]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.duplicate.x.grace-duplicates-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "Not copied: verifications, edits, flags, comments, assignments, sharing, history."
```

#### legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns · The copy's name, owner and chat
**When** a table is duplicated, **the system shall** name the copy "<name> (copy)", make the person who duplicated it its owner, with General access restricted, open it beside a new chat, and say legal-review-table.duplicate.t.duplicated-as; the original keeps its owner, people and chat.

```rule
id: legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns
ears: event
uses: [legal-review-table.f.name, legal-review-table.f.owner, legal-review-table.f.general-access, legal-review-table.f.chat, legal-review-chat.open-a-table]
cases: [copy]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.duplicate.x.grace-duplicates-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "Named"
  - pm:request-2026-11-30-review-tables.md "the person who duplicates it owns it. It opens beside a new chat."
```

The copy's General access starts at its default because sharing is not copied
(legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments).

#### legal-review-table.duplicate.r.what-is-copied-and-what-is-not · What a copy carries over
**The system shall** carry into a copy the documents, the columns as they are set up, in the same order (a column still in preview becomes an ordinary column, read for every document), the instructions and the list of ways in (legal-review-table.f.sources), and read them fresh, with the templates used and the watched folders as legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders says; nothing that a person did in reviewing the original is carried over, and no one's view (legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults).

```rule
id: legal-review-table.duplicate.r.what-is-copied-and-what-is-not
ears: ubiquitous
uses: [legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.mentions, legal-review-instruction.f.rule, legal-review-instruction.f.number, legal-review-row.f.repository-document]
cases: [copy]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.duplicate.x.grace-duplicates-supplier-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "B8 Duplicate copies documents, columns, instructions and reads fresh; nothing of the review (verifications, edits, comments, assignments, sharing) is copied;"
  - pm:request-2026-11-30-review-tables.md "Keep the old rule"
  - pm:request-2026-12-02-review-tables-new-design.md "A duplicate copies the list."
```

A Repository row of the copy links the same Repository document; a file added from the computer,
SharePoint or Google Drive is the copy's own copy of that file, kept as the original's is, in the app's file storage
(dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy). A preview column is copied as an ordinary column read for every document, since the
copy is read from the start: the PM's answer to q.legal-review-column-a-preview-column-in-a-duplicate (group 10, Hitansh
Chandra, 2026-11-30, who kept the old rule for a duplicate).

#### legal-review-table.duplicate.r.each-press-makes-its-own-numbered-copy · Each press of Duplicate makes its own copy, numbered
**When** Duplicate is pressed twice quickly, or two people duplicate one table at once, **the system shall** make one copy for each press, each owned by the person who pressed, and name a second copy that the same person owns "<name> (copy) (2)", a third "<name> (copy) (3)", and so on.

```rule
id: legal-review-table.duplicate.r.each-press-makes-its-own-numbered-copy
ears: event
uses: [legal-review-table.f.name, legal-review-table.f.owner]
cases: [same-time]
states: [legal-review-table.s.active]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.duplicate.x.grace-presses-twice]
sources:
  - pm:request-2026-11-30-review-tables.md "Named"
  - pm:request-2026-11-30-review-tables.md "Yes, everywhere (Rec.)"
```

It answers q.legal-review-table-duplicate-twice (group 13): two presses of the same thing do it once, except Duplicate, where each press makes its own numbered copy.

#### legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away · A copy that fails part way is taken away, with Try again
**If** a duplicate has made the new table but fails, or gets no answer, while copying its rows, columns or instructions, **then the system shall** take the half-made copy away, leave the original untouched, and say legal-review-table.duplicate.t.couldnt-duplicate with **Try again**, which makes one new copy and never a second one beside a copy that landed.

```rule
id: legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away
ears: unwanted
uses: [legal-review-table.f.name, legal-review-table.duplicate.t.couldnt-duplicate]
cases: [part-done, call-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.duplicate.x.the-copy-fails-part-way]
sources:
  - pm:request-2026-11-30-review-tables.md "B8 Duplicate copies documents, columns, instructions and reads fresh; nothing of the review (verifications, edits, comments, assignments, sharing) is copied;"
  - pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)"
```

It answers q.legal-review-table-duplicate-stops-part-way (group 6): as for
a table start, a half-made copy is taken away and Try again is offered. The words of the message are ours (group 1).

#### legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders · The copy keeps the templates used and watches the same folders
**When** a table is duplicated, **the system shall** record on the copy the templates the original used, each copied column keeping the template it came from, so Add columns › From a template shows those columns as Already in the table; and, when the original watches folders, make the copy watch the same folders, its rows keeping their folder, with its New and Changed marks starting at zero.

```rule
id: legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders
ears: event
uses: [legal-review-table.f.templates-used, legal-review-table.l.templates-used, legal-review-column.l.from-template, legal-review-watched-folder.l.table, legal-review-row.l.watched-folder]
cases: [copy]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.duplicate.x.the-copy-of-nda-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "Yes, remember (Rec.)"
  - pm:request-2026-11-30-review-tables.md "Yes, watches too (Rec.)"
  - pm:request-2026-12-02-review-tables-new-design.md "In a table, a field already in the table says "
```

#### legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults · Every view of the copy starts from the defaults
**When** a table is duplicated, **the system shall** copy no one's view of the original, the duplicator's included: everyone sees the copy with the defaults (wrap, widths, nothing hidden, the table's own order, no filters).

```rule
id: legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults
ears: event
uses: [legal-review-view.l.table, legal-review-view.l.sort-column, legal-review-view.l.filter-columns]
cases: [copy]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.duplicate.x.the-copy-of-nda-renewals]
sources:
  - pm:request-2026-11-30-review-tables.md "No, defaults (Rec.)"
```

#### legal-review-table.duplicate.r.the-copy-points-at-its-own-columns · A copied mention points at the copy's own column
**When** a column is copied into a duplicate, **the system shall** point each @mention in its prompt at the matching column of the copy, never at the original table's column.

```rule
id: legal-review-table.duplicate.r.the-copy-points-at-its-own-columns
ears: event
uses: [legal-review-column.f.mentions, legal-review-column.l.mentions]
cases: [copied-ids]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.duplicate.x.the-deadline-mention]
sources:
  - pm:request-2026-11-30-review-tables.md "Makes a new Active table with the same documents, columns and instructions, **read again from the start**."
```

A mention names a column of the same table (legal-review-column.l.mentions), so a mention that pointed
back at the original would read answers of another table.

## 3. Examples

```example
id: legal-review-table.duplicate.x.grace-presses-twice
rules: [legal-review-table.duplicate.r.each-press-makes-its-own-numbered-copy]
case: same-time
states: [legal-review-table.s.active]
given:
  - Grace owns Supplier renewals and already owns Supplier renewals (copy)
when: she picks Duplicate on its row ⋯ twice quickly
then:
  - two new tables are made, Supplier renewals (copy) (2) and Supplier renewals (copy) (3), both owned by Grace
  - read back: the list shows the original and three copies
proof: none
```

```example
id: legal-review-table.duplicate.x.the-copy-fails-part-way
rules: [legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away]
case: part-done
states: []
given:
  - Grace duplicates Supplier renewals (54 rows, 6 columns, 2 instructions)
when: the copy is made, but copying its columns fails
then:
  - no Supplier renewals (copy) stays in the list; the original is untouched
  - the message reads Couldn’t duplicate “Supplier renewals”. with Try again
  - after Try again there is one Supplier renewals (copy), read from the start
proof: none
```

```example
id: legal-review-table.duplicate.x.grace-duplicates-supplier-renewals
rules: [legal-review-table.duplicate.r.list-row-owner-edit-legal-admin, legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments, legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns, legal-review-table.duplicate.r.what-is-copied-and-what-is-not]
case: happy path
states: [legal-review-table.s.active, legal-review-row.s.assigned]
given:
  - Matt owns "Supplier renewals": 40 rows, 3 columns, 1 instruction, 25 verified answers, 2 flags, 4 comments, 10 rows assigned to Omar (Review), shared with Grace (Edit)
when: Grace picks Duplicate in its row ⋯
then:
  - "Duplicated as “Supplier renewals (copy)”" shows, and the copy opens beside a new chat
  - the copy has the 40 documents, the 3 columns in the same order and instruction 1, and every cell is being read
  - Grace owns the copy; its Share lists only her as owner, General access Restricted; Omar has no rows in it and no notice
  - "Supplier renewals" still has its 25 verified answers, its flags, comments and Omar's rows
  - read back: Grace opens Review Tables; "Supplier renewals (copy)" is listed, Owner Grace (You), Documents 40; once read, its answers all show Not yet verified
proof: none
```

```example
id: legal-review-table.duplicate.x.omar-has-no-duplicate
rules: [legal-review-table.duplicate.r.list-row-owner-edit-legal-admin]
case: who-may
states: [legal-review-table.s.active]
given:
  - Omar has Review on "Supplier renewals"; Nina has View
when: each opens its row ⋯ on the list
then:
  - neither sees Duplicate
  - a duplicate call sent for Omar straight to the server is refused, and no copy is made
proof: none
```

```example
id: legal-review-table.duplicate.x.roger-restores-before-he-copies
rules: [legal-review-table.duplicate.r.an-archived-table-is-restored-first]
case: archived
states: [legal-review-table.s.archived]
given:
  - Matt's "Old NDAs" is Archived; Roger is a Legal Admin
when: Roger opens its row ⋯ in the Archived view, a duplicate call for it is sent straight to the server, and then Roger picks Restore and, on the Active table's row ⋯, Duplicate
then:
  - the archived row's ⋯ shows no Duplicate
  - the direct call is refused and no copy is made
  - after Restore, Duplicate shows and makes "Old NDAs (copy)", Active and owned by Roger
  - read back: Roger opens Review Tables; "Old NDAs" is Active and "Old NDAs (copy)" is listed once
proof: none
```

```example
id: legal-review-table.duplicate.x.the-deadline-mention
rules: [legal-review-table.duplicate.r.the-copy-points-at-its-own-columns]
case: copied-ids
states: []
given:
  - "Supplier renewals" has a column Notice deadline whose prompt mentions @End date
when: Grace duplicates it
then:
  - the copy's Notice deadline prompt mentions the copy's own End date column
  - read back: Grace edits End date's answer in a copy row; that row's Notice deadline is marked Needs review in the copy, and nothing changes in "Supplier renewals"
proof: none
```

```example
id: legal-review-table.duplicate.x.the-copy-of-nda-renewals
rules: [legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders, legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults]
case: copy
states: []
given:
  - Grace's "NDA renewals" has the NDA basics template's columns, watches the SharePoint folder NDAs 2026 with 2 rows marked New, and Grace sorts it by Renewal date and hides one column
when: Grace duplicates it
then:
  - in "NDA renewals (copy)", Add columns › From a template shows NDA basics's fields as Already in the table, and each of its columns keeps that template
  - the copy watches NDAs 2026; its rows keep their folder, and it shows no New or Changed mark
  - Grace sees the copy in the table's own order with nothing hidden
  - read back: Grace reloads the copy; NDA basics's fields still say Already in the table, the folder is still watched, and her view of the original is unchanged
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.duplicate~legal-review-table.l.owner | legal-review-table.l.owner | clear | the copy's owner is the person who duplicated it, not the original's owner | legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns | decided | see legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns |
| legal-review-table.duplicate~legal-review-table.l.people | legal-review-table.l.people | clear | the copy is shared with nobody; the original's people keep their roles on the original only | legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments | decided | see legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments |
| legal-review-table.duplicate~legal-review-table.l.chat | legal-review-table.l.chat | clear | the copy lives beside a new chat; the original's chat keeps only the original | legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns | decided | see legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns |
| legal-review-table.duplicate~legal-review-table.l.templates-used | legal-review-table.l.templates-used | copy | the copy records the templates the original used, so Add columns › From a template shows their columns as Already in the table | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | decided | see legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-table.duplicate~legal-review-row.l.table | legal-review-row.l.table | copy | each document becomes a row of the copy, in the same order, read fresh | legal-review-table.duplicate.r.what-is-copied-and-what-is-not | decided | see legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate~legal-review-row.l.repository-document | legal-review-row.l.repository-document | copy | a copied Repository row links the same Repository document, which does not change | legal-review-table.duplicate.r.what-is-copied-and-what-is-not | decided | see legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate~legal-review-row.l.assignee | legal-review-row.l.assignee | clear | no row of the copy is assigned; the original's assignee keeps their rows there | legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments | decided | see legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments |
| legal-review-table.duplicate~legal-review-row.l.watched-folder | legal-review-row.l.watched-folder | copy | a copied row keeps the folder it came from, now the copy's watched folder | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | decided | see legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-table.duplicate~legal-review-column.l.table | legal-review-column.l.table | copy | each column becomes a column of the copy, in the same order | legal-review-table.duplicate.r.what-is-copied-and-what-is-not | decided | see legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate~legal-review-column.l.mentions | legal-review-column.l.mentions | copy | each mention is copied, pointing at the copy's own column | legal-review-table.duplicate.r.the-copy-points-at-its-own-columns | decided | see legal-review-table.duplicate.r.the-copy-points-at-its-own-columns |
| legal-review-table.duplicate~legal-review-column.l.from-template | legal-review-column.l.from-template | copy | each copied column keeps the template it came from | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | decided | see legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-table.duplicate~legal-review-instruction.l.table | legal-review-instruction.l.table | copy | each instruction becomes an instruction of the copy, with the same number and words, so "instruction 2" names the same rule in both | legal-review-table.duplicate.r.what-is-copied-and-what-is-not | decided | see legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate~legal-review-watched-folder.l.table | legal-review-watched-folder.l.table | copy | the copy watches the same folders, with its marks starting at zero; the original keeps watching them too | legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders | decided | see legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders |
| legal-review-table.duplicate~legal-review-view.l.table | legal-review-view.l.table | clear | no view of the original carries to the copy; everyone starts from the defaults there | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults | decided | see legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-table.duplicate~legal-review-view.l.sort-column | legal-review-view.l.sort-column | clear | a sort on a column of the original is not carried; the copy shows the table's own order | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults | decided | see legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-table.duplicate~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | clear | a filter on a column of the original is not carried; the copy shows every row | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults | decided | see legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.duplicate~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a Review person keeps their rows in the original and gets none in the copy | legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments | decided | see legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.duplicate.k.same-time | same-time | legal-review-table.duplicate.r.each-press-makes-its-own-numbered-copy |
| legal-review-table.duplicate.k.copy | copy | legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate.k.copied-ids | copied-ids | legal-review-table.duplicate.r.the-copy-points-at-its-own-columns |
| legal-review-table.duplicate.k.numeric-range | numeric-range | legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-table.duplicate.k.outside | outside | n/a: a duplicate sends nothing out of the app and tells nobody |
| legal-review-table.duplicate.k.who-may | who-may | legal-review-table.duplicate.r.list-row-owner-edit-legal-admin |
| legal-review-table.duplicate.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-table.duplicate.k.time | time | n/a: the copy is made at once and its message has no Undo |
| legal-review-table.duplicate.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-table.duplicate.k.empty-input | empty-input | n/a: Duplicate takes no input; a table with no rows or no columns is copied as it is |
| legal-review-table.duplicate.k.deleted-link | deleted-link | legal-review-row.r.a-gone-repository-document-leaves-the-row-marked |
| legal-review-table.duplicate.k.part-done | part-done | legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away |
| legal-review-table.duplicate.k.call-fails | call-fails | legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away |
| legal-review-table.duplicate.k.archived | archived | legal-review-table.duplicate.r.an-archived-table-is-restored-first |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.duplicate.t.duplicated-as | screen.review-tables-list.row-duplicate | Duplicated as “<name> (copy)” | a new Active table of the same documents, columns and instructions, owned by the person who duplicated it, opens beside a new chat and is read from the start; no review work, people or history come with it; this message has no Undo | legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns | n/a: no code yet |
| legal-review-table.duplicate.t.couldnt-duplicate | screen.review-tables-list.row-duplicate | Couldn’t duplicate “<name>”. Try again | the half-made copy is taken away and the original is untouched; Try again makes one new copy | legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-duplicate-twice
blocks: [legal-review-table.duplicate.r.list-row-owner-edit-legal-admin]
ask: A person presses Duplicate twice quickly, or two people duplicate one table at once. How many copies, and what are they named?
options: [each press makes a copy; a second copy the same person owns is named "<name> (copy) (2)" (recommended) | the second press in the same second is ignored | every copy is named "<name> (copy)"]
recommended: each press makes a copy; a second copy the same person owns is named "<name> (copy) (2)"
default_if_no_answer: each press makes a copy; a second copy the same person owns is named "<name> (copy) (2)"
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 13 of the open-question groups, given for every question of the group (owner rule: the later save wins and both see it live; each act writes its own History line; two presses of the same thing do it once, except Duplicate, where each press makes its own numbered copy); for this question it means the recommended option: each press makes a copy; a second copy the same person owns is named "<name> (copy) (2)", carried into legal-review-table.duplicate.r.each-press-makes-its-own-numbered-copy (new), legal-review-table.duplicate.r.list-row-owner-edit-legal-admin
```

```question
id: q.legal-review-table-duplicate-stops-part-way
blocks: [legal-review-table.duplicate.r.what-is-copied-and-what-is-not]
ask: A duplicate has made the new table but fails while copying its rows, columns or instructions. What is left?
options: [the half-made copy is taken away and the person is told the duplicate failed, with Try again; the original is untouched (recommended) | the copy stays with what was copied, marked as incomplete]
recommended: the half-made copy is taken away and the person is told the duplicate failed, with Try again; the original is untouched
default_if_no_answer: the half-made copy is taken away and the person is told the duplicate failed, with Try again; the original is untouched
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 6 of the open-question groups, given for every question of the group (owner rule: as the start's answer: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry); for this question it means the recommended option: the half-made copy is taken away and the person is told the duplicate failed, with Try again; the original is untouched, carried into legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away (new), legal-review-table.duplicate.r.what-is-copied-and-what-is-not
```
