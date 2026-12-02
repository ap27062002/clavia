---
id: legal-review-table.export
kind: action
thing: legal-review-table
verb: domain
title: Export a review table to Excel, CSV or a PDF report
feature: feat.review-table-share-and-export.scope.export-who
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-share-box.export]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-row, legal-review-column, legal-review-answer, legal-review-view]
ours: no-code-yet
status: draft
old_ids: [legal-review-table.export.r.export-tab-share-box-selection-bar -> legal-review-table.export.r.export-is-a-tab-of-the-share-box, legal-review-table.export.r.rows-ticked-rows-exports-selected-rows -> legal-review-table.export.r.which-rows-go-in-the-file, legal-review-table.export.x.three-ticked-rows -> legal-review-table.export.x.grace-ticks-three-rows-and-exports]
---

# Export a review table to Excel, CSV or a PDF report

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-table-export.md](../../answers/legal-review-table-export.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin exports the whole table; a Review person exports their own rows;
View has no export. Export is a tab in the Share box (pick Excel, CSV or PDF report, then Export); export is for
the whole table, and the selection bar has no Export (dec.2026-12-02.export-is-for-the-whole-table). Ticked rows no
longer narrow the file; the person's own filters still do.
The file holds the shown columns in the shown order. Excel and
CSV give a Document column, then for each answer column the answer, its Status and its Citation; a PDF
report gives each document, then each answer with its status and its clause quoted. Up to 10,000 cells
the file is handed over at once; over that it is emailed (legal-review-table.email-export). Nothing is
stored, and nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-table.export.r.who-exports-what · Who exports what
**The system shall** let the owner, Edit people and Legal Admins export the whole table, a Review person export only the rows assigned to them, and View export nothing, and the server shall refuse any other export.

```rule
id: legal-review-table.export.r.who-exports-what
ears: ubiquitous
uses: [legal-review-table.c.may-export, legal-review-row.f.assignee, legal-review-table.f.people]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.export.x.nina-has-no-export, legal-review-table.export.x.omar-exports-his-rows, legal-review-table.export.x.grace-exports-to-excel]
sources:
  - pm:request-2026-11-30-review-tables.md "F3 Owner, Edit, Legal Admins export the whole table; Review their own rows; View none."
  - pm:request-2026-11-30-review-tables.md "S6 Keep Edit / Review / View; no verified-only box; View doesn't export."
```

Clavia never exports (conv.review-table-chat.r.share-change-roles-export-save-template).

#### legal-review-table.export.r.owner-edit-legal-admins-export-whole · The whole table, or a Review person's own rows
**When** a person exports, **the system shall** put in the file every row in their view, for the owner, Edit and Legal Admins, and only the rows in their view assigned to them, for a Review person.

```rule
id: legal-review-table.export.r.owner-edit-legal-admins-export-whole
ears: event
uses: [legal-review-table.c.may-export, legal-review-row.f.assignee, legal-review-view.f.filters]
cases: [who-may]
states: [legal-review-row.s.assigned]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-table.export.x.omar-exports-his-rows, legal-review-table.export.x.grace-exports-to-excel]
sources:
  - pm:request-2026-11-30-review-tables.md "The owner, Edit and Legal Admins export the whole table; a Review person exports their own rows; View has no export."
```

#### legal-review-table.export.r.export-is-a-tab-of-the-share-box · Export is a tab of the Share box, for the whole table
**The system shall** offer Export as a tab of the Share box (Share › Export), with its format and an Export button, to the people who may export, and shall offer no Export on the selection bar.

```rule
id: legal-review-table.export.r.export-is-a-tab-of-the-share-box
ears: ubiquitous
uses: [screen.review-share-box.tab-export, screen.review-share-box.export-format]
cases: []
states: []
status: decided
decision: dec.2026-12-02.export-is-for-the-whole-table
questions: []
examples: [legal-review-table.export.x.grace-exports-to-excel, legal-review-table.export.x.grace-ticks-three-rows-and-exports]
sources:
  - pm:request-2026-11-30-review-tables.md "**Export** is a tab in the Share box, and on the selection bar for ticked rows."
  - pm:request-2026-12-02-review-tables-new-design.md "Export from the selection bar (export is for the whole table, from Share › Export)."
```

#### legal-review-table.export.r.the-selection-bar-exports-the-ticked-rows · The selection bar's Export exports the ticked rows
Removed on 2026-12-02 by dec.2026-12-02.export-is-for-the-whole-table: the selection bar has no Export. What it said:
**When** a person presses Export on the selection bar, **the system shall** export the ticked rows, of those they may export, and the bar's Export shows to the owner, Edit and Legal Admins, and to a Review person for their own rows.

```rule
id: legal-review-table.export.r.the-selection-bar-exports-the-ticked-rows
ears: event
uses: [legal-review-table.c.may-export]
cases: []
states: []
status: removed
decision: dec.2026-12-02.export-is-for-the-whole-table
questions: []
examples: []
sources:
  - pm:request-2026-11-30-review-tables.md "**Export** (owner, Edit, Legal Admin; Review on own rows) — exports the ticked rows (26)"
```

#### legal-review-table.export.r.archived-table-can-still-exported-owner · An Archived table still exports for the owner and Legal Admins
**While** a table is Archived, **the system shall** still let its owner and Legal Admins export it, as it stood when it was archived.

```rule
id: legal-review-table.export.r.archived-table-can-still-exported-owner
ears: state
uses: [legal-review-table.c.may-export, legal-review-table.c.is-read-only]
cases: [archived]
states: [legal-review-table.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.export.x.matt-exports-an-archived-table]
sources:
  - pm:request-2026-11-30-review-tables.md "An archived table can still be exported by the owner and Legal Admins."
```

#### legal-review-table.export.r.which-rows-go-in-the-file · Which rows go in the file: ticked rows no longer narrow it
**When** a person exports from Share › Export, **the system shall** put in the file the rows the person's own filters leave in view, in the order shown, whatever rows are ticked; with no row to export, Export is off, with a hover saying there are no rows to export.

```rule
id: legal-review-table.export.r.which-rows-go-in-the-file
ears: event
uses: [legal-review-view.f.filters, legal-review-view.f.sort]
cases: [scope]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.export.x.grace-ticks-three-rows-and-exports, legal-review-table.export.x.grace-exports-to-excel]
sources:
  - pm:request-2026-11-30-review-tables.md "otherwise the rows in view after the person's filters, in the shown order."
  - pm:request-2026-11-30-review-tables.md "Do what fits"
  - pm:request-2026-12-02-review-tables-new-design.md "Export from the selection bar (export is for the whole table, from Share › Export)."
  - pm:request-2026-12-02-review-tables-new-design.md "the person's own filters still narrow the export. Only ticks no longer count."
```

#### legal-review-table.export.r.columns-shown-columns-shown-order · Which columns: those shown, in the shown order
**When** a person exports, **the system shall** put in the file the columns shown to that person, in the order shown, leaving out the columns they have hidden.

```rule
id: legal-review-table.export.r.columns-shown-columns-shown-order
ears: event
uses: [legal-review-view.f.hidden-columns, legal-review-column.f.position]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.export.x.grace-exports-to-excel]
sources:
  - pm:request-2026-11-30-review-tables.md "**Columns:** the shown columns, in the shown order."
```

#### legal-review-table.export.r.excel-csv-document-column-answer-column · Excel and CSV: Document, then answer, Status and Citation for each column
**When** the format is Excel or CSV, **the system shall** write a Document column, then for each answer column the answer, its Status (Verified, Needs review, Flagged, Not yet verified, Not found, Not applicable or Unreadable) and its Citation ("<clause heading>, p. N: “<quote>”"); in Excel each citation links to that clause in Clavia, which opens for people with access only; an empty answer's Status says Verified (or Flagged) once a person has reviewed it, and Not found or Not applicable until then.

```rule
id: legal-review-table.export.r.excel-csv-document-column-answer-column
ears: event
uses: [kind.legal-review-export-format.excel, kind.legal-review-export-format.csv, kind.legal-review-cell-status, legal-review-answer.f.citations, legal-review-row.f.name]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.export.x.grace-exports-to-excel]
sources:
  - pm:request-2026-11-30-review-tables.md "**Excel and CSV:** a **Document** column, then for each answer column: the answer, its **Status** (Verified, Needs review, Flagged, Not yet verified, Not found, Not applicable, Unreadable) and its **Citation** ("
  - pm:request-2026-11-30-review-tables.md "In Excel each citation links to that clause in Clavia, which opens for people with access."
  - pm:request-2026-11-30-review-tables.md "Both (Rec.)"
```

#### legal-review-table.export.r.pdf-report-document-answer-status-clause · PDF report: each document, then each answer with its status and clause
**When** the format is PDF report, **the system shall** write each document in turn, then each of its answers with its status and its clause quoted.

```rule
id: legal-review-table.export.r.pdf-report-document-answer-status-clause
ears: event
uses: [kind.legal-review-export-format.pdf-report, kind.legal-review-cell-status, legal-review-answer.f.citations]
cases: [outside-value]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.export.x.a-pdf-report]
sources:
  - pm:request-2026-11-30-review-tables.md "**PDF report:** each document, then each answer with its status and its clause quoted."
```

#### legal-review-table.export.r.what-the-file-never-holds · What an export never holds
**The system shall** keep out of every export the comments, the history and where each document came from, and every row or column the person may not export.

```rule
id: legal-review-table.export.r.what-the-file-never-holds
ears: ubiquitous
uses: [legal-review-row.f.source, legal-review-table.c.may-export]
cases: [outside-must-not-hold]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.export.x.grace-exports-to-excel, legal-review-table.export.x.omar-exports-his-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "Not in this version: comments, history, where each document came from."
  - pm:request-2026-11-30-review-tables.md "No source shown on the list, in the document view or in exports."
```

They wait for a later version (feat.review-table-share-and-export.scope.comments-and-history-in-exports,
feat.review-table-share-and-export.scope.document-source).

#### legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over · Up to 10,000 cells, the file is handed over at once
**When** an export holds 10,000 cells (rows × columns) or fewer, **the system shall** hand the file to the person at once and say legal-review-table.export.t.exported-to-excel-or-csv or legal-review-table.export.t.exported-to-a-pdf-report, adding legal-review-table.export.t.not-verified-yet when some of its answers are not verified; over 10,000 cells it is emailed (legal-review-table.email-export). Each answer goes in as it stands when Export is pressed: a cell still being read is exported empty with Status Not yet verified, and each press makes its own file.

```rule
id: legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over
ears: event
uses: [legal-review-table.r.an-export-over-10000-cells-is-emailed, legal-review-answer.f.review-state, legal-review-table.email-export]
cases: [numeric-range, read-cap]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-table.export.x.grace-exports-to-excel, legal-review-table.export.x.exactly-10000-cells]
sources:
  - pm:request-2026-11-30-review-tables.md "Up to 10,000 cells:"
```

Each Status, Needs review included, is read as the answer stands at the moment Export is pressed; a cell still
being read goes in empty, Not yet verified, and each press makes its own file: group 6's answer (q.legal-review-table-export-while-reading). Export with no row to export is off, with its reason
on hover: group 7 (q.legal-review-table-export-with-no-rows).

## 3. Examples

```example
id: legal-review-table.export.x.grace-exports-to-excel
rules: [legal-review-table.export.r.who-exports-what, legal-review-table.export.r.owner-edit-legal-admins-export-whole, legal-review-table.export.r.export-is-a-tab-of-the-share-box, legal-review-table.export.r.which-rows-go-in-the-file, legal-review-table.export.r.columns-shown-columns-shown-order, legal-review-table.export.r.excel-csv-document-column-answer-column, legal-review-table.export.r.what-the-file-never-holds, legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over]
case: happy path
states: []
given:
  - Grace has Edit on "Supplier renewals": 40 rows, the columns Renewal date, Notice period and Governing law; she has hidden Governing law and filtered to Counterparty contains "Bright", which shows 3 rows; 2 of the 6 answers in view are not verified; the table has 12 comments
when: Grace opens Share ▾ › Export, picks Excel and presses Export
then:
  - the file has 3 rows and the columns Document, Renewal date, Status, Citation, Notice period, Status, Citation, in that order; no Governing law, no comments, no source
  - a Citation reads like "Renewal, p. 4: “This Agreement renews automatically…”", and in Excel it links to that clause in Clavia
  - "Exported 3 rows to Excel, with a Status and Citation column after each answer. 2 answers aren’t verified yet." shows
  - read back: Grace opens the downloaded file; it holds those 3 rows and 7 columns
proof: none
```

```example
id: legal-review-table.export.x.nina-has-no-export
rules: [legal-review-table.export.r.who-exports-what]
case: who-may
states: []
given:
  - Nina has View on "Supplier renewals"
when: Nina opens the table and ticks a row
then:
  - no Export tab and no Export button show for her
  - an export call sent for Nina straight to the server is refused, and no file is made
proof: none
```

```example
id: legal-review-table.export.x.omar-exports-his-rows
rules: [legal-review-table.export.r.who-exports-what, legal-review-table.export.r.owner-edit-legal-admins-export-whole, legal-review-table.export.r.what-the-file-never-holds]
case: who-may
states: [legal-review-row.s.assigned]
given:
  - Omar has Review on "Supplier renewals", with 10 of its 40 rows assigned to him
when: Omar exports to CSV with no filter and nothing ticked
then:
  - the file holds his 10 rows only, and none of the other 30
  - read back: Omar opens the file; it has 10 rows
proof: none
```

```example
id: legal-review-table.export.x.grace-ticks-three-rows-and-exports
rules: [legal-review-table.export.r.export-is-a-tab-of-the-share-box, legal-review-table.export.r.which-rows-go-in-the-file]
case: happy path
states: []
given:
  - Grace ticks 3 of the 40 rows of "Supplier renewals", with no filter on
when: she looks at the selection bar, then opens Share › Export, picks CSV and presses Export
then:
  - the selection bar has no Export
  - the file is not narrowed to the 3 ticked rows
  - read back: the CSV holds the 40 rows, in the order the table shows them
proof: none
```

```example
id: legal-review-table.export.x.matt-exports-an-archived-table
rules: [legal-review-table.export.r.archived-table-can-still-exported-owner]
case: archived
states: [legal-review-table.s.archived]
given:
  - "Old NDAs" is Archived; Matt owns it
when: Matt opens it and exports it to a PDF report with legal-review-table.export
then:
  - the PDF report is made, though nothing else in the table can be changed
  - read back: Matt opens the file; it holds every row of "Old NDAs"
proof: none
```

```example
id: legal-review-table.export.x.a-pdf-report
rules: [legal-review-table.export.r.pdf-report-document-answer-status-clause]
case: happy path
states: []
given:
  - "DPA review" has 2 rows and the columns Governing law and Sub-processors
when: Grace exports it to a PDF report
then:
  - the report shows the first DPA, then its 2 answers each with its status and its clause quoted, then the second DPA the same way
  - "Exported 2 rows to a PDF report, with each answer's clause." shows
  - read back: Grace opens the PDF; it has the 2 documents in table order
proof: none
```

```example
id: legal-review-table.export.x.exactly-10000-cells
rules: [legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over]
case: numeric-range
states: []
given:
  - a table shows 1,000 rows and 10 columns to Matt, 10,000 cells; another shows 1,001 rows and 10 columns
when: Matt exports each to Excel
then:
  - the first file is handed over at once
  - the second is emailed, with "Exporting 1,001 rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working."
  - read back: Matt opens the first file; it holds 1,000 rows
proof: none
```

## 4. Ripple
None: an export reads the table and changes nothing; it writes no link of any thing.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-table.export~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | a Review person part way through their rows exports them as they stand; nothing of their work changes | legal-review-table.export.r.owner-edit-legal-admins-export-whole | decided | see legal-review-table.export.r.owner-edit-legal-admins-export-whole |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-table.export.k.same-time | same-time | legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over |
| legal-review-table.export.k.copy | copy | n/a: an export is a file handed over; the table itself is not copied |
| legal-review-table.export.k.outside | outside | legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over |
| legal-review-table.export.k.outside-value | outside-value | legal-review-table.export.r.excel-csv-document-column-answer-column |
| legal-review-table.export.k.outside-must-not-hold | outside-must-not-hold | legal-review-table.export.r.what-the-file-never-holds |
| legal-review-table.export.k.who-may | who-may | legal-review-table.export.r.who-exports-what |
| legal-review-table.export.k.server-check | server-check | legal-review-table.export.r.who-exports-what |
| legal-review-table.export.k.time | time | n/a: a file of up to 10,000 cells is handed over at once; a larger one is emailed (legal-review-table.email-export) |
| legal-review-table.export.k.changed-while-open | changed-while-open | legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over |
| legal-review-table.export.k.input-while-busy | input-while-busy | legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over |
| legal-review-table.export.k.empty-input | empty-input | legal-review-table.export.r.which-rows-go-in-the-file |
| legal-review-table.export.k.deleted-link | deleted-link | n/a: the file is made from the table as it stands when Export is pressed; a row or column removed before that is simply not in it |
| legal-review-table.export.k.read-cap | read-cap | legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over |
| legal-review-table.export.k.numeric-range | numeric-range | legal-review-table.export.x.exactly-10000-cells |
| legal-review-table.export.k.archived | archived | legal-review-table.export.r.archived-table-can-still-exported-owner |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-table.export.t.exported-to-excel-or-csv | screen.review-share-box.export | Exported N rows to Excel, with a Status and Citation column after each answer. (or "to CSV") | the file is handed over at once: N counts its rows (those legal-review-table.export.r.which-rows-go-in-the-file puts in, of those they may export); each shown answer column is followed by its Status and Citation | legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over | n/a: no code yet |
| legal-review-table.export.t.exported-to-a-pdf-report | screen.review-share-box.export | Exported N rows to a PDF report, with each answer's clause. | the PDF report is handed over at once: each of the N documents, then each answer with its status and its clause quoted | legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over | n/a: no code yet |
| legal-review-table.export.t.not-verified-yet | screen.review-share-box.export | . N answers aren’t verified yet. | added to either message when N of the exported answers are not Verified at the moment of export, Needs review and Flagged ones included | legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-table-export-while-reading
blocks: [legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over]
ask: A person exports while a reading is still filling cells, or while someone else is changing answers, or presses Export again before the first file is ready. What goes in the file?
options: [each answer as it stands when Export is pressed; a cell still being read is exported empty with Status Not yet verified, and each press makes its own file (recommended) | Export waits until the reading is done]
recommended: each answer as it stands when Export is pressed; a cell still being read is exported empty with Status Not yet verified, and each press makes its own file
default_if_no_answer: each answer as it stands when Export is pressed; a cell still being read is exported empty with Status Not yet verified, and each press makes its own file
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same everywhere (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 6 of the open-question groups, given for every question of the group (owner rule: as the start's answer: keep showing the work while it looks again briefly, keep what was made and offer Try again for the step that failed (or take away a half-made copy), end with one short error in place, keep the person's words, and never make a second copy on a retry); for this question it means the recommended option: each answer as it stands when Export is pressed; a cell still being read is exported empty with Status Not yet verified, and each press makes its own file, carried into legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over
```

```question
id: q.legal-review-table-export-with-no-rows
blocks: [legal-review-table.export.r.which-rows-go-in-the-file]
ask: A person's filters leave no row in view (or a Review person has no rows assigned) and nothing is ticked. What does Export do?
options: [Export is off, with a hover saying there are no rows to export (recommended) | it makes a file with the headings only]
recommended: Export is off, with a hover saying there are no rows to export
default_if_no_answer: Export is off, with a hover saying there are no rows to export
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Do what fits": Hitansh Chandra, 2026-11-30, his answer for group 7 of the open-question groups, given for every question of the group (owner rule: past a limit, do as much as fits within it and say what was left out, never refuse the whole step; a long list shows the first part and says how many more; a control with nothing to act on is off with its reason on hover); for this question it means the recommended option: Export is off, with a hover saying there are no rows to export, carried into legal-review-table.export.r.which-rows-go-in-the-file
```

```question
id: q.legal-review-table-export-whole-table-rows
blocks: [legal-review-table.export.r.which-rows-go-in-the-file]
ask: Export is now for the whole table, from Share › Export, and the selection bar has no Export. Ticked rows no longer narrow the file. Do the person's own filters still narrow it, as the 30 Nov request said for an export with nothing ticked?
options: [yes: the rows in view after the person's own filters, in the shown order, as before; only ticks no longer count (recommended) | no: every row the person may export, whatever their filters, in the shown order]
recommended: yes: the rows in view after the person's own filters, in the shown order, as before; only ticks no longer count
default_if_no_answer: yes: the rows in view after the person's own filters, in the shown order, as before; only ticks no longer count
door: two-way
level: main
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "the person's own filters still narrow the export. Only ticks no longer count.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-table.export.r.which-rows-go-in-the-file
```
