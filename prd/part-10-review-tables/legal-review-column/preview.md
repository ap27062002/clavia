---
id: legal-review-column.preview
kind: action
thing: legal-review-column
verb: create
title: Preview a new column on the first 5 documents
feature: feat.review-table-columns.scope.preview
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-column-card.preview, screen.review-add-columns-dialog.preview-on-5]
started_by: []
touches: [legal-review-column.l.mentions, legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.table, legal-review-column.f.name, legal-review-column.f.prompt, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-column.f.position, legal-review-column.f.preview, legal-review-column.f.mentions, legal-review-column.f.made-by, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-view]
ours: no-code-yet
status: draft
old_ids: []
---

# Preview a new column on the first 5 documents

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-preview.md](../../answers/legal-review-column-preview.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Preview** in the column card, or **Preview on 5** in the Add columns dialog, adds the new column or
columns now, tagged **Preview**, moves the table to them and reads only the first 5 documents in the
table's current order. The other rows wait with "···" until the person runs the preview on the rest
(legal-review-column.run-preview), reads the same 5 again after a change
(legal-review-column.preview-again), or discards it (legal-review-column.discard-preview). Preview is
offered only in + Add column and Add columns; a column added from the chat, a suggestion or the first
request is read on every document at once. The card's checks of Add hold for Preview too: the prompt
(legal-review-column.add.r.the-prompt-is-required), the name
(legal-review-column.add.r.a-name-already-in-the-table-is-refused) and the 100 columns
(legal-review-column.add.r.at-100-columns-it-is-refused). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order · Preview adds the column tagged Preview and reads 5 documents
**When** a person presses **Preview** in the column card, **the system shall** add the column now as a preview column, tagged Preview in its header, move the table to it, read it for the first 5 rows of the table in the order the person sees (legal-review-table.r.preview-reads-the-first-5-in-the-current-order), and show legal-review-column.preview.t.previewed.

```rule
id: legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order
ears: event
uses: [legal-review-column.f.preview, legal-review-column.f.position, legal-review-view.f.sort, legal-review-reading.start, legal-review-table.r.preview-reads-the-first-5-in-the-current-order, legal-review-column.preview.t.previewed]
cases: [lands-where]
states: [legal-review-column.s.preview]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.preview.x.grace-previews-cap-amount]
sources:
  - pm:request-2026-11-30-review-tables.md "**Preview** adds the column now, tagged **Preview**, moves the table to it, and reads **only the first 5 documents in the table's current order** ("
  - pm:request-2026-11-30-review-tables.md "previewed on 5 documents. Run it when you are happy."
```

While the 5 are read the card says "Reading the first 5 documents…", then "Answers are in the first 5
rows. Run it on the rest when you are happy." (legal-review-column.preview.t.reading-the-first-5).

#### legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole · A table of 5 rows or fewer is read whole, and Run only takes the tag off
**While** a table has 5 rows or fewer, **when** a person previews a column, **the system shall** read it for every row, keep the column tagged Preview, and on Run read nothing more and only take the Preview tag off.

```rule
id: legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole
ears: state
uses: [legal-review-column.f.preview, legal-review-column.run-preview, legal-review-reading.start]
cases: [fewer-than-5-rows]
states: [legal-review-column.s.preview]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.preview.x.a-table-of-3]
sources:
  - pm:request-2026-11-30-review-tables.md "previewed on 5 documents. Run it when you are happy."
  - pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)"
```

It answers q.legal-review-column-a-preview-of-a-small-table (group 3): a reading reads only what it needs to, so Run has nothing left to read.

#### legal-review-column.preview.r.preview-on-5-from-the-dialog · Preview on 5 from the Add columns dialog
**When** a person presses **Preview on 5** in the Add columns dialog, **the system shall** add every column of its list as a preview column, move the table to them, close the dialog, read each for the same first 5 rows, and show legal-review-column.preview.t.n-columns-previewed.

```rule
id: legal-review-column.preview.r.preview-on-5-from-the-dialog
ears: event
uses: [legal-review-column.f.preview, legal-review-reading.start, legal-review-column.preview.t.n-columns-previewed]
cases: []
states: [legal-review-column.s.preview]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.preview.x.three-columns-on-5]
sources:
  - pm:request-2026-11-30-review-tables.md "**Preview on 5** adds them as preview columns (15.3), moves the table to them and closes the dialog."
  - pm:request-2026-11-30-review-tables.md "columns previewed on 5 documents. Run them when you are happy."
```

The dialog's own checks of its list hold first
(legal-review-column.add-several.r.names-must-unique-table-list-already): while a Generate draft still has a table
column's name, Preview on 5 adds nothing until it is renamed or removed. Preview columns count toward the table's
100 columns (legal-review-table.r.at-most-100-columns).

#### legal-review-column.preview.r.preview-only-from-add-column-and-add-columns · Only the card and the dialog preview
**The system shall** offer a preview only in + Add column and the toolbar's Add columns; a column added from the chat, a clicked suggestion or the first request is read on every document at once, with no preview.

```rule
id: legal-review-column.preview.r.preview-only-from-add-column-and-add-columns
ears: ubiquitous
uses: [legal-review-column.add-from-chat, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.offer-from-a-question]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.preview.x.the-chat-never-previews]
sources:
  - pm:request-2026-11-30-review-tables.md "D3/P7 Preview (on 5 documents, or Run on all) only in + Add column and toolbar Add columns."
  - pm:request-2026-11-30-review-tables.md "Columns added from chat, clicked suggestions and the first request are read on every document at once."
```

#### legal-review-column.preview.r.other-rows-show-not-run-yet · The other rows show ··· until the preview runs
**While** a column is in preview, **the system shall** show "···" in its cells outside the first 5 rows, with the hover "Not run yet".

```rule
id: legal-review-column.preview.r.other-rows-show-not-run-yet
ears: state
uses: [legal-review-column.f.preview]
cases: []
states: [legal-review-column.s.preview]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.preview.x.grace-previews-cap-amount]
sources:
  - pm:request-2026-11-30-review-tables.md "- the other rows show "
  - pm:request-2026-11-30-review-tables.md "Preview, outside the first 5"
```

#### legal-review-column.preview.r.while-in-preview · The toolbar's one box while columns are in preview
**While** one or more columns of the table are in preview, **the system shall** show one box in the toolbar, "N columns in preview · Discard · Run all", which reads "Previewing N columns…" while the 5 are read, with Discard off until they are.

```rule
id: legal-review-column.preview.r.while-in-preview
ears: state
uses: [legal-review-column.f.preview, legal-review-column.discard-preview, legal-review-column.run-preview, legal-review-reading.s.running]
cases: [input-while-busy]
states: [legal-review-column.s.preview, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.preview.x.three-columns-on-5]
sources:
  - pm:request-2026-11-30-review-tables.md "- **In the table, while columns are in preview:**"
  - pm:request-2026-11-30-review-tables.md "- the toolbar shows one box: "
  - pm:request-2026-11-30-review-tables.md "while the 5 are read; Discard is off then)."
```

The box shows to the people who may change columns (legal-review-table.c.may-change-columns); what
Review and View people see of a preview column is its "···" cells.

## 3. Examples

```example
id: legal-review-column.preview.x.a-table-of-3
rules: [legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole]
case: fewer-than-5-rows
states: [legal-review-column.s.preview]
given:
  - DPA review has 3 rows; Grace has Edit
when: she previews Breach notice, then presses Run
then:
  - all 3 rows are read by the preview, and the column is tagged Preview
  - Run reads nothing more and takes the tag off
  - read back: Grace reloads; Breach notice has 3 answers and no Preview tag
proof: none
```

```example
id: legal-review-column.preview.x.grace-previews-cap-amount
rules: [legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order, legal-review-column.preview.r.other-rows-show-not-run-yet]
case: happy path
states: [legal-review-column.s.preview]
given:
  - Supplier renewals has 54 rows; Grace has it sorted by Document name, A to Z, so Acme, Brightline, Cobalt, Delta and Ember are first
when: Grace types the prompt "What is the cap amount?" in the column card, picks Currency and presses Preview
then:
  - a Cap amount column is added at the end, tagged Preview, and the table moves to it
  - the cells of Acme, Brightline, Cobalt, Delta and Ember are read; the other 49 show "···", hover "Not run yet"
  - the message reads "Cap amount previewed on 5 documents. Run it when you are happy."
  - read back: Grace reloads the table; Cap amount still reads Preview with 5 answers and 49 "···"
proof: none
```

```example
id: legal-review-column.preview.x.three-columns-on-5
rules: [legal-review-column.preview.r.preview-on-5-from-the-dialog, legal-review-column.preview.r.while-in-preview]
case: happy path
states: [legal-review-column.s.preview, legal-review-reading.s.running]
given:
  - Matt has Liability cap, Governing law and Termination rights in the Add columns dialog's list
when: he presses Preview on 5
then:
  - the dialog closes, the three columns are added tagged Preview, and the table moves to them
  - the toolbar box reads "Previewing 3 columns…" with Discard off, then "3 columns in preview · Discard · Run all"
  - the message reads "3 columns previewed on 5 documents. Run them when you are happy."
  - read back: Grace opens the table; the same three columns read Preview with the toolbar box
proof: none
```

```example
id: legal-review-column.preview.x.the-chat-never-previews
rules: [legal-review-column.preview.r.preview-only-from-add-column-and-add-columns]
case: happy path
states: [legal-review-column.s.on-every-document]
given:
  - Supplier renewals has 54 rows
when: Grace writes in the chat "add a governing law column"
then:
  - Governing law is added and read for all 54 documents at once
  - it is never tagged Preview, and no toolbar box shows
  - read back: Matt reloads the table; Governing law has 54 answers and no Preview tag
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.preview~legal-review-column.l.mentions | legal-review-column.l.mentions | keep | the columns a preview prompt mentions are not changed; the preview column is read after them on its 5 rows | legal-review-column.r.column-read-after-columns-mentions-column | decided | see legal-review-column.r.column-read-after-columns-mentions-column |
| legal-review-column.preview~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | no sort names the column before it is added; the person's sort decides which 5 rows are read | legal-review-table.r.preview-reads-the-first-5-in-the-current-order | decided | see legal-review-table.r.preview-reads-the-first-5-in-the-current-order |
| legal-review-column.preview~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | no filter names the column before it is added, so every view's filters stay as they were | legal-review-view.r.settings-kept-per-person-per-table | decided | see legal-review-view.r.settings-kept-per-person-per-table |
| legal-review-column.preview~legal-review-reading.l.columns | legal-review-reading.l.columns | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn | legal-review-reading.start.r.one-reading-at-a-time-per-table | decided | see legal-review-reading.start.r.one-reading-at-a-time-per-table |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.preview.k.same-time | same-time | legal-review-column.add.x.governing-law-twice |
| legal-review-column.preview.k.copy | copy | legal-review-table.duplicate.r.what-is-copied-and-what-is-not |
| legal-review-column.preview.k.outside | outside | n/a: a preview saves inside the app and sends nothing to anyone; its reading asks Clavia's model only about documents the person may open (dec.2026-11-29.the-model-sees-only-what-the-person-may-open) |
| legal-review-column.preview.k.who-may | who-may | legal-review-column.add.r.owner-edit-legal-admin-add-column |
| legal-review-column.preview.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.preview.k.time | time | n/a: a preview column waits for Run, Preview again or Discard with no time limit; nothing runs on a clock |
| legal-review-column.preview.k.empty-input | empty-input | legal-review-column.add.r.the-prompt-is-required |
| legal-review-column.preview.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-column.preview.k.read-cap | read-cap | legal-review-table.r.preview-reads-the-first-5-in-the-current-order |
| legal-review-column.preview.k.numeric-range | numeric-range | legal-review-column.add.r.at-100-columns-it-is-refused |
| legal-review-column.preview.k.lands-where | lands-where | legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order |
| legal-review-column.preview.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.preview.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.preview.k.lost-answer | lost-answer | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.preview.k.fewer-than-5-rows | fewer-than-5-rows | legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.preview.t.previewed | screen.review-column-card.preview | <name> previewed on 5 documents. Run it when you are happy. | shown once the 5 rows are read; the column stays a preview until Run, Run all, Preview again or Discard | legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order | yes |
| legal-review-column.preview.t.n-columns-previewed | screen.review-add-columns-dialog.preview-on-5 | N columns previewed on 5 documents. Run them when you are happy. | every column of the dialog's list is a preview column read for the same 5 rows | legal-review-column.preview.r.preview-on-5-from-the-dialog | yes |
| legal-review-column.preview.t.reading-the-first-5 | screen.review-column-card.preview | Reading the first 5 documents… then Answers are in the first 5 rows. Run it on the rest when you are happy. | the card's line while and after the 5 rows are read, in the order the person sees | legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order | yes |
| legal-review-column.preview.t.not-run-yet | screen.review-table.cell | ··· (hover: Not run yet) | the cell is not read; Run under the column or Run all in the box reads it | legal-review-column.preview.r.other-rows-show-not-run-yet | yes |
| legal-review-column.preview.t.in-preview-box | screen.review-table.preview-box-run-all | N columns in preview · Discard · Run all, or Previewing N columns… while the 5 are read | one box for every preview column of the table; Discard is off while the 5 are read | legal-review-column.preview.r.while-in-preview | yes |

## 8. Open questions

```question
id: q.legal-review-column-a-preview-of-a-small-table
blocks: [legal-review-column.preview.k.fewer-than-5-rows]
ask: A table has 5 rows or fewer, and a person previews a column. What happens?
options: [the preview reads every row, the column stays tagged Preview, and Run has nothing left to read, so it only takes the tag off (recommended) | Preview is off when the table has 5 rows or fewer, and Add is the only way]
recommended: the preview reads every row, the column stays tagged Preview, and Run has nothing left to read, so it only takes the tag off
default_if_no_answer: the preview reads every row, the column stays tagged Preview, and Run has nothing left to read, so it only takes the tag off
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: the preview reads every row, the column stays tagged Preview, and Run has nothing left to read, so it only takes the tag off, carried into legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole (new), legal-review-column.preview.k.fewer-than-5-rows
```
