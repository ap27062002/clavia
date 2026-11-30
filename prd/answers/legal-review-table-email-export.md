---
id: book.answer-legal-review-table-email-export
kind: generated
title: What happens when someone does this: Email a large export when it is ready
status: generated
---

# What happens when: Email a large export when it is ready

Action `legal-review-table.email-export`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/email-export.md](../part-10-review-tables/legal-review-table/email-export.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** the CSV — the same columns as Excel: a Document column, then for each answer column the answer, its Status and its Citation; no links kind on Export formats of a review table; the Excel — a Document column, then for each answer column the answer, its Status and its Citation (the clause heading, page and quote); each citation links to that clause in Clavia, which opens for people with access kind on Export formats of a review table; the PDF report — each document, then each answer with its status and its clause quoted kind on Export formats of a review table; the action Export a review table to Excel, CSV or a PDF report.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

When an export holds more than 10,000 cells (rows × columns), the file is not handed over at once. The
person is told "Exporting N rows. We’ll email you the file when it’s ready, usually within 10 minutes. You
can keep working.", and the file, made from the same rows and columns Export chose
(legal-review-table.export), is emailed to that person alone when it is ready. The email holds a link that
opens the file for that person alone, signed in, kept 7 days; a file that can't be made is told by email, with Try
again in the app. Nothing of it is
built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/email-export.md](../part-10-review-tables/legal-review-table/email-export.md))

## 2. Rules it follows

#### legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed · Over 10,000 cells, the file is emailed to the person who exported
**When** an export holds more than 10,000 cells, **the system shall** say legal-review-table.email-export.t.well-email-you, let the person keep working, make the file from the rows and columns Export chose at the moment it was pressed, and email it, when ready, to the person who exported and to nobody else.
- Status: decided.
- Example legal-review-table.email-export.x.matt-exports-12000-cells: Given "All contracts 2027" shows Matt 1,200 rows and 10 columns, 12,000 cells. When Matt exports it to Excel. Then "Exporting 1,200 rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working." shows, and the table stays usable; a few minutes later one email reaches Matt alone, with a link that opens the file for him; read back: Matt opens the link; the file has the 1,200 rows and the columns he had shown when he pressed Export.

#### legal-review-table.email-export.r.how-the-file-reaches-the-person · The email holds a private link that lasts 7 days
**When** the emailed export is ready, **the system shall** send the person a link that opens the file for that person alone, signed in, kept for 7 days, rather than the file itself, and the email shall hold no answer of the table; if the file can't be made, it shall send the person an email saying so, and offer Try again in the app.
- Status: decided.
- Uses the test [legal-review-table.c.may-export](../part-10-review-tables/legal-review-table/00-about.md) (may export): the owner, a Legal Admin or Edit export the whole table; a Review person exports their own rows only; View never. An archived table can still be exported by the owner and Legal Admins
- Example legal-review-table.email-export.x.matt-exports-12000-cells: Given "All contracts 2027" shows Matt 1,200 rows and 10 columns, 12,000 cells. When Matt exports it to Excel. Then "Exporting 1,200 rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working." shows, and the table stays usable; a few minutes later one email reaches Matt alone, with a link that opens the file for him; read back: Matt opens the link; the file has the 1,200 rows and the columns he had shown when he pressed Export.
- Example legal-review-table.email-export.x.the-file-cannot-be-made: Given Matt exports 12,000 cells of "All contracts 2027" and the file can't be made. When the background export fails. Then one email reaches Matt alone, saying the export couldn't be made, with no answer of the table in it; read back: Matt opens the table; Try again is offered for the export, and pressing it shows the Exporting message again.

#### legal-review-table.email-export.r.access-is-checked-when-the-file-is-made · Who may export is asked again when the file is made
**If** the person loses the right to export the rows before the file is ready (removed from the table, the table deleted, or their role changed), **then the system shall** send no file.
- Status: decided.
- Uses the test [legal-review-table.c.may-export](../part-10-review-tables/legal-review-table/00-about.md) (may export): the owner, a Legal Admin or Edit export the whole table; a Review person exports their own rows only; View never. An archived table can still be exported by the owner and Legal Admins
- Example legal-review-table.email-export.x.matt-removed-before-it-is-ready: Given Grace (Edit) exports 12,000 cells of Matt's table. When Matt removes Grace's access before the file is ready. Then no email with the file reaches Grace.
- Example legal-review-table.email-export.x.matt-exports-12000-cells: Given "All contracts 2027" shows Matt 1,200 rows and 10 columns, 12,000 cells. When Matt exports it to Excel. Then "Exporting 1,200 rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working." shows, and the table stays usable; a few minutes later one email reaches Matt alone, with a link that opens the file for him; read back: Matt opens the link; the file has the 1,200 rows and the columns he had shown when he pressed Export.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A Review person exporting their own rows gets those rows only, emailed; nothing of their work changes.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- CSV — the same columns as Excel: a Document column, then for each answer column the answer, its Status and its Citation; no links (kind.legal-review-export-format.csv): the CSV — the same columns as Excel: a Document column, then for each answer column the answer, its Status and its Citation; no links kind on Export formats of a review table. Home: [kind.legal-review-export-format.csv](../part-10-review-tables/kinds-legal-review-export-format.md).
- Excel — a Document column, then for each answer column the answer, its Status and its Citation (the clause heading, page and quote); each citation links to that clause in Clavia, which opens for people with access (kind.legal-review-export-format.excel): the Excel — a Document column, then for each answer column the answer, its Status and its Citation (the clause heading, page and quote); each citation links to that clause in Clavia, which opens for people with access kind on Export formats of a review table. Home: [kind.legal-review-export-format.excel](../part-10-review-tables/kinds-legal-review-export-format.md).
- PDF report — each document, then each answer with its status and its clause quoted (kind.legal-review-export-format.pdf-report): the PDF report — each document, then each answer with its status and its clause quoted kind on Export formats of a review table. Home: [kind.legal-review-export-format.pdf-report](../part-10-review-tables/kinds-legal-review-export-format.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, the file is made and sent; the table is not copied.
- **deleted-link**: [legal-review-table.email-export.r.access-is-checked-when-the-file-is-made](../part-10-review-tables/legal-review-table/email-export.md) · Who may export is asked again when the file is made (decided).
- **empty-input**: [q.legal-review-table-export-with-no-rows](../part-10-review-tables/legal-review-table/export.md). Open question: A person's filters leave no row in view (or a Review person has no rows assigned) and nothing is ticked. What does Export do?
- **fails**: [legal-review-table.email-export.r.how-the-file-reaches-the-person](../part-10-review-tables/legal-review-table/email-export.md) · The email holds a private link that lasts 7 days (decided).
- **outside**: [legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed](../part-10-review-tables/legal-review-table/email-export.md) · Over 10,000 cells, the file is emailed to the person who exported (decided).
- **outside-must-not-hold**: [legal-review-table.email-export.r.how-the-file-reaches-the-person](../part-10-review-tables/legal-review-table/email-export.md) · The email holds a private link that lasts 7 days (decided).
- **outside-value**: [legal-review-table.email-export.r.how-the-file-reaches-the-person](../part-10-review-tables/legal-review-table/email-export.md) · The email holds a private link that lasts 7 days (decided).
- **read-cap**: n/a, the file holds every row and column Export chose; a table holds at most 10,000 documents and 100 columns (legal-review-table.r.the-limits), so the read is bounded and never cut short.
- **same-time**: [q.legal-review-table-export-while-reading](../part-10-review-tables/legal-review-table/export.md). Open question: A person exports while a reading is still filling cells, or while someone else is changing answers, or presses Export again before the first file is ready. What goes in the file?
- **server-check**: [legal-review-table.email-export.r.access-is-checked-when-the-file-is-made](../part-10-review-tables/legal-review-table/email-export.md) · Who may export is asked again when the file is made (decided).
- **time**: [legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed](../part-10-review-tables/legal-review-table/email-export.md) · Over 10,000 cells, the file is emailed to the person who exported (decided).
- **who-may**: [legal-review-table.export.r.who-exports-what](../part-10-review-tables/legal-review-table/export.md) · Who exports what (decided).
- **who-receives**: [legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed](../part-10-review-tables/legal-review-table/email-export.md) · Over 10,000 cells, the file is emailed to the person who exported (decided).

## 8. Where the screen says something else

- screen.review-share-box.export shows: Exporting N rows. We’ll email you the file when it’s ready, usually within 10 minutes. You can keep working.. What really happens: the file of N rows is made in the background from what Export chose, and emailed to this person alone, as a link that opens it for them only, signed in, for 7 days (legal-review-table.email-export.r.how-the-file-reaches-the-person) (rule [legal-review-table.email-export.r.over-10000-cells-the-file-is-emailed](../part-10-review-tables/legal-review-table/email-export.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.the-limits](../part-10-review-tables/legal-review-table/00-about.md) · The limits of a table (decided).
- [legal-review-table.export.r.who-exports-what](../part-10-review-tables/legal-review-table/export.md) · Who exports what (decided).

## 10. Open questions on the way

- [q.legal-review-table-email-export-access-lost](../part-10-review-tables/legal-review-table/email-export.md) (one-way door, answered): A person's export is being made for email, and before it is ready they are removed from the table, their role changes, or the table is deleted. Is the file still sent? If no answer: wait.
- [q.legal-review-table-export-file](../part-10-review-tables/legal-review-table/email-export.md) (one-way door, answered): The emailed export of a large review table: is the file attached, or sent as a link, and how long does it last? What does the person get if it fails? If no answer: wait.
- [q.legal-review-table-export-while-reading](../part-10-review-tables/legal-review-table/export.md) (two-way door, open): A person exports while a reading is still filling cells, or while someone else is changing answers, or presses Export again before the first file is ready. What goes in the file? If no answer: each answer as it stands when Export is pressed; a cell still being read is exported empty with Status Not yet verified, and each press makes its own file.
- [q.legal-review-table-export-with-no-rows](../part-10-review-tables/legal-review-table/export.md) (two-way door, open): A person's filters leave no row in view (or a Review person has no rows assigned) and nothing is ticked. What does Export do? If no answer: Export is off, with a hover saying there are no rows to export.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
