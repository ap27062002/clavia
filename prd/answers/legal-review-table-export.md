---
id: book.answer-legal-review-table-export
kind: generated
title: What happens when someone does this: Export a review table to Excel, CSV or a PDF report
status: generated
---

# What happens when: Export a review table to Excel, CSV or a PDF report

Action `legal-review-table.export`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/export.md](../part-10-review-tables/legal-review-table/export.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Export" on Selection bar (ours: the selection bar, after Re-run); "Export" on Share and Export box (ours: the Export tab's foot); the CSV — the same columns as Excel: a Document column, then for each answer column the answer, its Status and its Citation; no links kind on Export formats of a review table; the Excel — a Document column, then for each answer column the answer, its Status and its Citation (the clause heading, page and quote); each citation links to that clause in Clavia, which opens for people with access kind on Export formats of a review table; the PDF report — each document, then each answer with its status and its clause quoted kind on Export formats of a review table.
- **Where the code starts it:** `screen.review-share-box.export`, `screen.review-selection-bar.export`.
- **Its own rules:** 11 (11 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin exports the whole table; a Review person exports their own rows;
View has no export. Export is a tab in the Share box (pick Excel, CSV or PDF report, then Export), and a
button on the selection bar for ticked rows. The file holds the ticked rows, or else the rows in view
after the person's own filters, in the shown order, and the shown columns in the shown order. Excel and
CSV give a Document column, then for each answer column the answer, its Status and its Citation; a PDF
report gives each document, then each answer with its status and its clause quoted. Up to 10,000 cells
the file is handed over at once; over that it is emailed (legal-review-table.email-export). Nothing is
stored, and nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/export.md](../part-10-review-tables/legal-review-table/export.md))

## 2. Rules it follows

#### legal-review-table.export.r.who-exports-what · Who exports what
**The system shall** let the owner, Edit people and Legal Admins export the whole table, a Review person export only the rows assigned to them, and View export nothing, and the server shall refuse any other export.
- Status: decided.
- Uses the test [legal-review-table.c.may-export](../part-10-review-tables/legal-review-table/00-about.md) (may export): the owner, a Legal Admin or Edit export the whole table; a Review person exports their own rows only; View never. An archived table can still be exported by the owner and Legal Admins
- Example legal-review-table.export.x.nina-has-no-export: Given Nina has View on "Supplier renewals". When Nina opens the table and ticks a row. Then no Export tab and no Export button show for her; an export call sent for Nina straight to the server is refused, and no file is made.
- Example legal-review-table.export.x.omar-exports-his-rows: Given Omar has Review on "Supplier renewals", with 10 of its 40 rows assigned to him. When Omar exports to CSV with no filter and nothing ticked. Then the file holds his 10 rows only, and none of the other 30; read back: Omar opens the file; it has 10 rows.
- Example legal-review-table.export.x.grace-exports-to-excel: Given Grace has Edit on "Supplier renewals": 40 rows, the columns Renewal date, Notice period and Governing law; she has hidden Governing law and filtered to Counterparty contains "Bright", which shows 3 rows; 2 of the 6 answers in view are not verified; the table has 12 comments. When Grace opens Share ▾ › Export, picks Excel and presses Export. Then the file has 3 rows and the columns Document, Renewal date, Status, Citation, Notice period, Status, Citation, in that order; no Governing law, no comments, no source; a Citation reads like "Renewal, p. 4: “This Agreement renews automatically…”", and in Excel it links to that clause in Clavia; "Exported 3 rows to Excel, with a Status and Citation column after each answer. 2 answers aren’t verified yet." shows; read back: Grace opens the downloaded file; it holds those 3 rows and 7 columns.

#### legal-review-table.export.r.owner-edit-legal-admins-export-whole · The whole table, or a Review person's own rows
**When** a person exports with no row ticked, **the system shall** put in the file every row in their view, for the owner, Edit and Legal Admins, and only the rows in their view assigned to them, for a Review person.
- Status: decided.
- Uses the test [legal-review-table.c.may-export](../part-10-review-tables/legal-review-table/00-about.md) (may export): the owner, a Legal Admin or Edit export the whole table; a Review person exports their own rows only; View never. An archived table can still be exported by the owner and Legal Admins
- Example legal-review-table.export.x.omar-exports-his-rows: Given Omar has Review on "Supplier renewals", with 10 of its 40 rows assigned to him. When Omar exports to CSV with no filter and nothing ticked. Then the file holds his 10 rows only, and none of the other 30; read back: Omar opens the file; it has 10 rows.
- Example legal-review-table.export.x.grace-exports-to-excel: Given Grace has Edit on "Supplier renewals": 40 rows, the columns Renewal date, Notice period and Governing law; she has hidden Governing law and filtered to Counterparty contains "Bright", which shows 3 rows; 2 of the 6 answers in view are not verified; the table has 12 comments. When Grace opens Share ▾ › Export, picks Excel and presses Export. Then the file has 3 rows and the columns Document, Renewal date, Status, Citation, Notice period, Status, Citation, in that order; no Governing law, no comments, no source; a Citation reads like "Renewal, p. 4: “This Agreement renews automatically…”", and in Excel it links to that clause in Clavia; "Exported 3 rows to Excel, with a Status and Citation column after each answer. 2 answers aren’t verified yet." shows; read back: Grace opens the downloaded file; it holds those 3 rows and 7 columns.

#### legal-review-table.export.r.export-tab-share-box-selection-bar · Export lives in the Share box and on the selection bar
**The system shall** offer Export as a tab of the Share box, with its format and an Export button, and as a button on the selection bar while rows are ticked, to the people who may export.
- Status: decided.
- Example legal-review-table.export.x.grace-exports-to-excel: Given Grace has Edit on "Supplier renewals": 40 rows, the columns Renewal date, Notice period and Governing law; she has hidden Governing law and filtered to Counterparty contains "Bright", which shows 3 rows; 2 of the 6 answers in view are not verified; the table has 12 comments. When Grace opens Share ▾ › Export, picks Excel and presses Export. Then the file has 3 rows and the columns Document, Renewal date, Status, Citation, Notice period, Status, Citation, in that order; no Governing law, no comments, no source; a Citation reads like "Renewal, p. 4: “This Agreement renews automatically…”", and in Excel it links to that clause in Clavia; "Exported 3 rows to Excel, with a Status and Citation column after each answer. 2 answers aren’t verified yet." shows; read back: Grace opens the downloaded file; it holds those 3 rows and 7 columns.

#### legal-review-table.export.r.the-selection-bar-exports-the-ticked-rows · The selection bar's Export exports the ticked rows
**When** a person presses Export on the selection bar, **the system shall** export the ticked rows, of those they may export, and the bar's Export shows to the owner, Edit and Legal Admins, and to a Review person for their own rows.
- Status: decided.
- Uses the test [legal-review-table.c.may-export](../part-10-review-tables/legal-review-table/00-about.md) (may export): the owner, a Legal Admin or Edit export the whole table; a Review person exports their own rows only; View never. An archived table can still be exported by the owner and Legal Admins
- Example legal-review-table.export.x.three-ticked-rows: Given Grace ticks 3 rows of "Supplier renewals". When she presses Export on the selection bar, picking CSV. Then the box says "Exports the 3 selected rows."; read back: the CSV holds those 3 rows, in the order the table shows them.

#### legal-review-table.export.r.archived-table-can-still-exported-owner · An Archived table still exports for the owner and Legal Admins
**While** a table is Archived, **the system shall** still let its owner and Legal Admins export it, as it stood when it was archived.
- Status: decided.
- Uses the test [legal-review-table.c.may-export](../part-10-review-tables/legal-review-table/00-about.md) (may export): the owner, a Legal Admin or Edit export the whole table; a Review person exports their own rows only; View never. An archived table can still be exported by the owner and Legal Admins
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-table.export.x.matt-exports-an-archived-table: Given "Old NDAs" is Archived; Matt owns it. When Matt opens it and exports it to a PDF report with legal-review-table.export. Then the PDF report is made, though nothing else in the table can be changed; read back: Matt opens the file; it holds every row of "Old NDAs".

#### legal-review-table.export.r.rows-ticked-rows-exports-selected-rows · Which rows: the ticked ones, or those in view, in the shown order
**When** a person exports, **the system shall** put in the file the ticked rows, saying legal-review-table.export.t.exports-the-selected-rows, or, with none ticked, the rows in view after the person's own filters, in the order shown.
- Status: decided; open: q.legal-review-table-export-with-no-rows.
- Example legal-review-table.export.x.three-ticked-rows: Given Grace ticks 3 rows of "Supplier renewals". When she presses Export on the selection bar, picking CSV. Then the box says "Exports the 3 selected rows."; read back: the CSV holds those 3 rows, in the order the table shows them.
- Example legal-review-table.export.x.grace-exports-to-excel: Given Grace has Edit on "Supplier renewals": 40 rows, the columns Renewal date, Notice period and Governing law; she has hidden Governing law and filtered to Counterparty contains "Bright", which shows 3 rows; 2 of the 6 answers in view are not verified; the table has 12 comments. When Grace opens Share ▾ › Export, picks Excel and presses Export. Then the file has 3 rows and the columns Document, Renewal date, Status, Citation, Notice period, Status, Citation, in that order; no Governing law, no comments, no source; a Citation reads like "Renewal, p. 4: “This Agreement renews automatically…”", and in Excel it links to that clause in Clavia; "Exported 3 rows to Excel, with a Status and Citation column after each answer. 2 answers aren’t verified yet." shows; read back: Grace opens the downloaded file; it holds those 3 rows and 7 columns.

#### legal-review-table.export.r.columns-shown-columns-shown-order · Which columns: those shown, in the shown order
**When** a person exports, **the system shall** put in the file the columns shown to that person, in the order shown, leaving out the columns they have hidden.
- Status: decided.
- Example legal-review-table.export.x.grace-exports-to-excel: Given Grace has Edit on "Supplier renewals": 40 rows, the columns Renewal date, Notice period and Governing law; she has hidden Governing law and filtered to Counterparty contains "Bright", which shows 3 rows; 2 of the 6 answers in view are not verified; the table has 12 comments. When Grace opens Share ▾ › Export, picks Excel and presses Export. Then the file has 3 rows and the columns Document, Renewal date, Status, Citation, Notice period, Status, Citation, in that order; no Governing law, no comments, no source; a Citation reads like "Renewal, p. 4: “This Agreement renews automatically…”", and in Excel it links to that clause in Clavia; "Exported 3 rows to Excel, with a Status and Citation column after each answer. 2 answers aren’t verified yet." shows; read back: Grace opens the downloaded file; it holds those 3 rows and 7 columns.

#### legal-review-table.export.r.excel-csv-document-column-answer-column · Excel and CSV: Document, then answer, Status and Citation for each column
**When** the format is Excel or CSV, **the system shall** write a Document column, then for each answer column the answer, its Status (Verified, Needs review, Flagged, Not yet verified, Not found, Not applicable or Unreadable) and its Citation ("<clause heading>, p. N: “<quote>”"); in Excel each citation links to that clause in Clavia, which opens for people with access only.
- Status: decided; open: q.legal-review-cell-status-of-a-reviewed-empty-answer.
- Example legal-review-table.export.x.grace-exports-to-excel: Given Grace has Edit on "Supplier renewals": 40 rows, the columns Renewal date, Notice period and Governing law; she has hidden Governing law and filtered to Counterparty contains "Bright", which shows 3 rows; 2 of the 6 answers in view are not verified; the table has 12 comments. When Grace opens Share ▾ › Export, picks Excel and presses Export. Then the file has 3 rows and the columns Document, Renewal date, Status, Citation, Notice period, Status, Citation, in that order; no Governing law, no comments, no source; a Citation reads like "Renewal, p. 4: “This Agreement renews automatically…”", and in Excel it links to that clause in Clavia; "Exported 3 rows to Excel, with a Status and Citation column after each answer. 2 answers aren’t verified yet." shows; read back: Grace opens the downloaded file; it holds those 3 rows and 7 columns.

#### legal-review-table.export.r.pdf-report-document-answer-status-clause · PDF report: each document, then each answer with its status and clause
**When** the format is PDF report, **the system shall** write each document in turn, then each of its answers with its status and its clause quoted.
- Status: decided.
- Example legal-review-table.export.x.a-pdf-report: Given "DPA review" has 2 rows and the columns Governing law and Sub-processors. When Grace exports it to a PDF report. Then the report shows the first DPA, then its 2 answers each with its status and its clause quoted, then the second DPA the same way; "Exported 2 rows to a PDF report, with each answer's clause." shows; read back: Grace opens the PDF; it has the 2 documents in table order.

#### legal-review-table.export.r.what-the-file-never-holds · What an export never holds
**The system shall** keep out of every export the comments, the history and where each document came from, and every row or column the person may not export.
- Status: decided.
- Uses the test [legal-review-table.c.may-export](../part-10-review-tables/legal-review-table/00-about.md) (may export): the owner, a Legal Admin or Edit export the whole table; a Review person exports their own rows only; View never. An archived table can still be exported by the owner and Legal Admins
- Example legal-review-table.export.x.grace-exports-to-excel: Given Grace has Edit on "Supplier renewals": 40 rows, the columns Renewal date, Notice period and Governing law; she has hidden Governing law and filtered to Counterparty contains "Bright", which shows 3 rows; 2 of the 6 answers in view are not verified; the table has 12 comments. When Grace opens Share ▾ › Export, picks Excel and presses Export. Then the file has 3 rows and the columns Document, Renewal date, Status, Citation, Notice period, Status, Citation, in that order; no Governing law, no comments, no source; a Citation reads like "Renewal, p. 4: “This Agreement renews automatically…”", and in Excel it links to that clause in Clavia; "Exported 3 rows to Excel, with a Status and Citation column after each answer. 2 answers aren’t verified yet." shows; read back: Grace opens the downloaded file; it holds those 3 rows and 7 columns.
- Example legal-review-table.export.x.omar-exports-his-rows: Given Omar has Review on "Supplier renewals", with 10 of its 40 rows assigned to him. When Omar exports to CSV with no filter and nothing ticked. Then the file holds his 10 rows only, and none of the other 30; read back: Omar opens the file; it has 10 rows.

#### legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over · Up to 10,000 cells, the file is handed over at once
**When** an export holds 10,000 cells (rows × columns) or fewer, **the system shall** hand the file to the person at once and say legal-review-table.export.t.exported-to-excel-or-csv or legal-review-table.export.t.exported-to-a-pdf-report, adding legal-review-table.export.t.not-verified-yet when some of its answers are not verified; over 10,000 cells it is emailed (legal-review-table.email-export).
- Status: decided.
- Example legal-review-table.export.x.grace-exports-to-excel: Given Grace has Edit on "Supplier renewals": 40 rows, the columns Renewal date, Notice period and Governing law; she has hidden Governing law and filtered to Counterparty contains "Bright", which shows 3 rows; 2 of the 6 answers in view are not verified; the table has 12 comments. When Grace opens Share ▾ › Export, picks Excel and presses Export. Then the file has 3 rows and the columns Document, Renewal date, Status, Citation, Notice period, Status, Citation, in that order; no Governing law, no comments, no source; a Citation reads like "Renewal, p. 4: “This Agreement renews automatically…”", and in Excel it links to that clause in Clavia; "Exported 3 rows to Excel, with a Status and Citation column after each answer. 2 answers aren’t verified yet." shows; read back: Grace opens the downloaded file; it holds those 3 rows and 7 columns.
- Example legal-review-table.export.x.exactly-10000-cells: Given a table shows 1,000 rows and 10 columns to Matt, 10,000 cells; another shows 1,001 rows and 10 columns. When Matt exports each to Excel. Then the first file is handed over at once; the second is emailed, with "Exporting 1,001 rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working."; read back: Matt opens the first file; it holds 1,000 rows.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A Review person part way through their rows exports them as they stand; nothing of their work changes.
  - Rule [legal-review-table.export.r.owner-edit-legal-admins-export-whole](../part-10-review-tables/legal-review-table/export.md) · The whole table, or a Review person's own rows (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- CSV — the same columns as Excel: a Document column, then for each answer column the answer, its Status and its Citation; no links (kind.legal-review-export-format.csv): the CSV — the same columns as Excel: a Document column, then for each answer column the answer, its Status and its Citation; no links kind on Export formats of a review table. Home: [kind.legal-review-export-format.csv](../part-10-review-tables/kinds-legal-review-export-format.md).
- Excel — a Document column, then for each answer column the answer, its Status and its Citation (the clause heading, page and quote); each citation links to that clause in Clavia, which opens for people with access (kind.legal-review-export-format.excel): the Excel — a Document column, then for each answer column the answer, its Status and its Citation (the clause heading, page and quote); each citation links to that clause in Clavia, which opens for people with access kind on Export formats of a review table. Home: [kind.legal-review-export-format.excel](../part-10-review-tables/kinds-legal-review-export-format.md).
- PDF report — each document, then each answer with its status and its clause quoted (kind.legal-review-export-format.pdf-report): the PDF report — each document, then each answer with its status and its clause quoted kind on Export formats of a review table. Home: [kind.legal-review-export-format.pdf-report](../part-10-review-tables/kinds-legal-review-export-format.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **archived**: [legal-review-table.export.r.archived-table-can-still-exported-owner](../part-10-review-tables/legal-review-table/export.md) · An Archived table still exports for the owner and Legal Admins (decided).
- **changed-while-open**: [q.legal-review-table-export-while-reading](../part-10-review-tables/legal-review-table/export.md). Open question: A person exports while a reading is still filling cells, or while someone else is changing answers, or presses Export again before the first file is ready. What goes in the file?
- **copy**: n/a, an export is a file handed over; the table itself is not copied.
- **deleted-link**: n/a, the file is made from the table as it stands when Export is pressed; a row or column removed before that is simply not in it.
- **empty-input**: [q.legal-review-table-export-with-no-rows](../part-10-review-tables/legal-review-table/export.md). Open question: A person's filters leave no row in view (or a Review person has no rows assigned) and nothing is ticked. What does Export do?
- **input-while-busy**: [q.legal-review-table-export-while-reading](../part-10-review-tables/legal-review-table/export.md). Open question: A person exports while a reading is still filling cells, or while someone else is changing answers, or presses Export again before the first file is ready. What goes in the file?
- **numeric-range**: [legal-review-table.export.x.exactly-10000-cells](../part-10-review-tables/legal-review-table/export.md). Given a table shows 1,000 rows and 10 columns to Matt, 10,000 cells; another shows 1,001 rows and 10 columns. When Matt exports each to Excel. Then the first file is handed over at once; the second is emailed, with "Exporting 1,001 rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working."; read back: Matt opens the first file; it holds 1,000 rows.
- **outside**: [legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over](../part-10-review-tables/legal-review-table/export.md) · Up to 10,000 cells, the file is handed over at once (decided).
- **outside-must-not-hold**: [legal-review-table.export.r.what-the-file-never-holds](../part-10-review-tables/legal-review-table/export.md) · What an export never holds (decided).
- **outside-value**: [legal-review-table.export.r.excel-csv-document-column-answer-column](../part-10-review-tables/legal-review-table/export.md) · Excel and CSV: Document, then answer, Status and Citation for each column (decided; open: q.legal-review-cell-status-of-a-reviewed-empty-answer).
- **read-cap**: [legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over](../part-10-review-tables/legal-review-table/export.md) · Up to 10,000 cells, the file is handed over at once (decided).
- **same-time**: [q.legal-review-table-export-while-reading](../part-10-review-tables/legal-review-table/export.md). Open question: A person exports while a reading is still filling cells, or while someone else is changing answers, or presses Export again before the first file is ready. What goes in the file?
- **server-check**: [legal-review-table.export.r.who-exports-what](../part-10-review-tables/legal-review-table/export.md) · Who exports what (decided).
- **time**: n/a, a file of up to 10,000 cells is handed over at once; a larger one is emailed (legal-review-table.email-export).
- **who-may**: [legal-review-table.export.r.who-exports-what](../part-10-review-tables/legal-review-table/export.md) · Who exports what (decided).

## 8. Where the screen says something else

- screen.review-share-box.export shows: Exported N rows to Excel, with a Status and Citation column after each answer. (or "to CSV"). What really happens: the file is handed over at once: N counts its rows (ticked, or in view after the person's filters, of those they may export); each shown answer column is followed by its Status and Citation (rule [legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over](../part-10-review-tables/legal-review-table/export.md)).
- screen.review-share-box.export shows: Exported N rows to a PDF report, with each answer's clause.. What really happens: the PDF report is handed over at once: each of the N documents, then each answer with its status and its clause quoted (rule [legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over](../part-10-review-tables/legal-review-table/export.md)).
- screen.review-share-box.export shows: . N answers aren’t verified yet.. What really happens: added to either message when N of the exported answers are not Verified at the moment of export, Needs review and Flagged ones included (rule [legal-review-table.export.r.up-to-10000-cells-the-file-is-handed-over](../part-10-review-tables/legal-review-table/export.md)).
- screen.review-selection-bar.export shows: Exports the N selected rows.. What really happens: said in the Export tab when rows are ticked: N counts the ticked rows the person may export, and only they go in the file (rule [legal-review-table.export.r.rows-ticked-rows-exports-selected-rows](../part-10-review-tables/legal-review-table/export.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-review-cell-status-of-a-reviewed-empty-answer](../part-10-review-tables/kinds-legal-review-cell-status.md) (two-way door, open): An empty answer (Not found or Not applicable) is reviewed like any other, so a person can verify or flag it. Its cell then has two statuses at once, for example Not found and Verified. Which does a Cell status filter match, and what does the export's Status column say for it? If no answer: both: the filter matches it for Not found and for Verified, and the export's Status says Verified (or Flagged) once a person has reviewed it, Not found or Not applicable until then.
- [q.legal-review-table-export-while-reading](../part-10-review-tables/legal-review-table/export.md) (two-way door, open): A person exports while a reading is still filling cells, or while someone else is changing answers, or presses Export again before the first file is ready. What goes in the file? If no answer: each answer as it stands when Export is pressed; a cell still being read is exported empty with Status Not yet verified, and each press makes its own file.
- [q.legal-review-table-export-with-no-rows](../part-10-review-tables/legal-review-table/export.md) (two-way door, open): A person's filters leave no row in view (or a Review person has no rows assigned) and nothing is ticked. What does Export do? If no answer: Export is off, with a hover saying there are no rows to export.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
